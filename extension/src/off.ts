/* release-downloader (Apache-2.0), adapted for authenticated worker messages and verified anonymous ranges.
 * 隐藏文档里的分片下载器（多源并发版）
 *
 * 浏览器自带的下载是单连接，镜像一慢就没辙。这里把一个文件切成 N 片，
 * 同时向「多条镜像线路」并发要 Range：
 *   · 每条线路各有限速时，只有多线路并行才能把带宽叠起来；
 *   · 浏览器对同一个域名最多 6 条连接，所以每条线路最多占 4 条，剩下的配额给别的线；
 *   · 哪条线路/哪一片慢，就把它的「剩余区间」挪到更快的线路上，已经下好的字节一个不丢。
 *
 * 片级调度是这里的核心：所有片共用一个线路池，谁快谁多拿连接，
 * 慢线路会被自动抽走分片，不必等整个任务重来。
 */
/* 后缀 → MIME：拼好的 blob 必须带上真实类型。
 * 带上以后即使文件名被别的扩展抢走（参见 worker.js 的 onDeterminingFilename 监听器），
 * 浏览器至少能按类型补出 .zip / .exe 后缀，文件还是能双击打开。 */
var MIME_BY_EXT: Record<string, string> = {
  zip: 'application/zip', '7z': 'application/x-7z-compressed', rar: 'application/vnd.rar',
  gz: 'application/gzip', tgz: 'application/gzip', xz: 'application/x-xz',
  bz2: 'application/x-bzip2', tar: 'application/x-tar', zst: 'application/zstd',
  exe: 'application/vnd.microsoft.portable-executable', msi: 'application/x-msi',
  msix: 'application/msix', appx: 'application/appx', dmg: 'application/x-apple-diskimage',
  apk: 'application/vnd.android.package-archive', aab: 'application/octet-stream',
  deb: 'application/vnd.debian.binary-package', rpm: 'application/x-rpm',
  appimage: 'application/octet-stream', snap: 'application/octet-stream',
  jar: 'application/java-archive', pdf: 'application/pdf',
  txt: 'text/plain', md: 'text/markdown', json: 'application/json',
  xml: 'application/xml', csv: 'text/csv',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
  svg: 'image/svg+xml', webp: 'image/webp', ico: 'image/x-icon',
  mp4: 'video/mp4', webm: 'video/webm', mkv: 'video/x-matroska',
  mp3: 'audio/mpeg', wav: 'audio/wav', flac: 'audio/flac', m4a: 'audio/mp4'
};
function mimeOf(name: unknown): string {
  var m = String(name || '').toLowerCase().match(/\.([a-z0-9]+)$/);
  return (m && MIME_BY_EXT[m[1]]) || 'application/octet-stream';
}

(function () {
  'use strict';

  interface OffPart {
    i: number; start: number; end: number; need: number; got: number; chunks: Uint8Array[];
    curLane: OffLane | null; lane: number; wantLane: number; avoidLane: number; moves: number; fails: number;
    ctrl: AbortController | null; startedAt: number; lastByteAt: number; lastT: number; lastGot: number;
    bps: number; bornAt: number; doneAt?: number; doneBps?: number;
  }
  interface OffLane {
    i: number; url: string; name: string; prefix: string; hint: number;
    active: number; max: number; fails: number; deadUntil: number; bps: number; movesOut: number;
  }
  interface OffJob {
    id: string; name: string; assetUrl: string; total: number; preferred: number; digest: string; perLane: number;
    lanes: OffLane[]; received: number; speed: number; lastT: number; lastB: number; aborted: boolean;
    aborts: Array<() => void>; parts: OffPart[]; tick: number; paused: boolean; waiters: Array<() => void>;
    startedAt: number; starveAt: number; slowTicks?: number;
  }
  interface OffDone { type: 'seg-done'; id: string; url: string; total: number; }

  var jobs = new Map<string, OffJob>(), completed = new Map<string, OffDone>();
  var MAX_BYTES = 512 * 1024 * 1024, MAX_MIRROR_BYTES = 128 * 1024 * 1024;

  function checkedLanes(msg: OffMessage): OffLaneInput[] {
    var asset = cleanAssetUrl(msg.assetUrl);
    if (!asset || !Number.isSafeInteger(msg.size) || msg.size < 1 || msg.size > MAX_BYTES) return [];
    var hash = typeof msg.digest === 'string' && /^[a-f0-9]{64}$/.test(msg.digest);
    if (!Array.isArray(msg.urls) || msg.urls.length > 5) return [];
    var seen = new Set<string>();
    return (msg.urls as any[]).flatMap(function (r: any): OffLaneInput[] {
      if (!r || seen.has(r.url) || (r.prefix === '' ? r.url !== asset :
          !hash || msg.size > MAX_MIRROR_BYTES || !validRoutePrefix(r.prefix) || r.url !== r.prefix + asset)) return [];
      seen.add(r.url);
      return [{ url: r.url, name: typeof r.name === 'string' ? r.name.slice(0, 128) : '', prefix: r.prefix,
        hint: Number.isFinite(r.bps) ? Math.max(0, r.bps) : 0 }];
    });
  }

  async function digestBlob(blob: Blob): Promise<string> {
    var hash = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
    return Array.from(new Uint8Array(hash), function (n) { return n.toString(16).padStart(2, '0'); }).join('');
  }

  function clearBlob(url: unknown): void {
    if (typeof url !== 'string' || !url.startsWith('blob:' + chrome.runtime.getURL(''))) return;
    for (var [id, info] of completed) if (info.url === url) completed.delete(id);
    URL.revokeObjectURL(url);
  }

  var PART_MIN = 512 * 1024;      // 每片最小 512KB，太碎了握手开销占大头
  var PART_MAX = 20;              // 最多切几片
  var LANE_CONC = 4;              // 每条线路默认并发（Chrome 同域上限 6，留余量给别的请求）
  var LANE_MAX_CONC = 6;          // 每条线路并发上限
  var TICK_MS = 1500;             // 调度器节拍：越快发现掉队，越早把带宽抢回来
  var MOVE_AFTER_MS = 1800;       // 一片至少跑这么久才允许被迁走，避免来回抖
  var MOVE_MAX = 6;               // 单片最多迁移次数
  var STALL_MS = 6000;            // 这么久没有新字节 → 换线
  var LANE_DEAD_FAILS = 3;        // 同一线路连续失败几次就判死
  var LANE_DEAD_MS = 90000;       // 判死后冷却多久（线路池由后台轮换）
  var PART_OK_BPS = 320 * 1024;   // 单片的绝对速度门槛，够快就不折腾
  var STARVE_MS = 25000;          // 全线无空位且无进展，这么久就认输交给后台


  function post(payload: Record<string, any>): void {
    chrome.runtime.sendMessage({ target: 'bg', ...payload }).catch(function () {});
  }

  function sleep(ms: number): Promise<void> {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  function isHtml(res: Response): boolean {
    var ct = (res.headers.get('content-type') || '').toLowerCase();
    return ct.indexOf('text/html') >= 0;
  }

  function newLane(o: OffLaneInput, i: number, conc: number): OffLane {
    return {
      i: i, url: o.url, name: o.name, prefix: o.prefix, hint: o.hint || 0,
      active: 0, max: conc, fails: 0, deadUntil: 0, bps: 0, movesOut: 0
    };
  }

  /* 片数：每片约 1MB 起步，但不超过「线路数 × 每线并发」，多出来的片只会排队。
   * 片多一点对尾巴更友好：最后剩几 MB 时不会被一片 30MB 的大块拖住。 */
  function partCount(total: number, lanes: number, conc: number): number {
    var cap = Math.min(PART_MAX, Math.max(4, lanes * conc));
    var want = Math.ceil(total / (1024 * 1024));
    var n = Math.max(1, Math.min(cap, want));
    while (n > 1 && total / n < PART_MIN) n--;
    return n;
  }

  function makeParts(total: number, n: number): OffPart[] {
    var step = Math.floor(total / n);
    var parts: OffPart[] = [];
    for (var i = 0; i < n; i++) {
      var start = i * step;
      var end = i === n - 1 ? total - 1 : start + step - 1;
      parts.push({
        i: i, start: start, end: end, need: end - start + 1,
        got: 0, chunks: [],
        curLane: null, lane: -1, wantLane: -1, avoidLane: -1,
        moves: 0, fails: 0, ctrl: null,
        startedAt: 0, lastByteAt: 0, lastT: 0, lastGot: 0, bps: 0, bornAt: Date.now()
      });
    }
    return parts;
  }

  /* ---------------- 线路池调度 ---------------- */

  function laneAlive(lane: OffLane | null | undefined): boolean {
    return !!lane && lane.deadUntil <= Date.now();
  }

  /* 指定线路优先；它满槽时在同一线路上排队，不把初始分片偷偷分给未选线路。
   * 只有指定线路失效时才由调度器选择其他线路。 */
  function pickLane(job: OffJob, part: OffPart): OffLane | null {
    var lanes = job.lanes;
    if (part.wantLane >= 0) {
      var w = lanes[part.wantLane];
      if (laneAlive(w)) return w;
    }
    if (job.preferred >= 0) {
      var preferred = lanes[job.preferred];
      if (laneAlive(preferred)) return preferred;
    }
    var cur = part.curLane;
    if (cur && laneAlive(cur) && cur.active < cur.max) return cur;
    var best: OffLane | null = null;
    for (var i = 0; i < lanes.length; i++) {
      var l = lanes[i];
      if (!laneAlive(l) || l.active >= l.max) continue;
      if (part.avoidLane === l.i && lanes.length > 1) continue;
      if (!best) { best = l; continue; }
      var d = (l.bps || 0) - (best.bps || 0);
      if (d > 8192) best = l;
      else if (d > -8192 && l.active < best.active) best = l;
    }
    if (best) return best;
    /* 空位都被 avoid 挡住了（比如唯一的另一条线刚失败）→ 放宽，别把任务卡死 */
    for (var j = 0; j < lanes.length; j++) {
      var l2 = lanes[j];
      if (!laneAlive(l2) || l2.active >= l2.max) continue;
      if (!best || (l2.bps || 0) > (best.bps || 0)) best = l2;
    }
    return best;
  }

  /* 把一片的剩余区间挪到别的线路。abort 之后 fetchPart 会按新线路从断点续，
   * 之前 push 进 chunks 的字节原样保留。 */
  function movePart(job: OffJob, part: OffPart, laneIdx: number): boolean {
    if (!part.ctrl || part.got >= part.need) return false;
    if ((part.moves || 0) >= MOVE_MAX) return false;
    part.moves++;
    /* 从哪条线上抽走的，给它记一笔：一条线被抽三次还慢，就只给它一个连接位置。
     * 不然它空出来的位置马上又被派一片，派一片又被抽走，白白折腾。 */
    if (part.curLane && part.curLane.i !== laneIdx) {
      part.curLane.movesOut = (part.curLane.movesOut || 0) + 1;
      if (part.curLane.movesOut >= 3 && part.curLane.max > 1) part.curLane.max = 1;
    }
    if (laneIdx >= 0) part.wantLane = laneIdx;
    else if (part.curLane) part.avoidLane = part.curLane.i;
    part.lastByteAt = Date.now();       // 别让看门狗下个节拍又掐一次
    part.startedAt = Date.now();        // 迁移后重新计冷却，防止来回抖
    try { part.ctrl.abort(); } catch (e) {}
    return true;
  }

  function slowestPartOn(job: OffJob, lane: OffLane, exclude: OffPart | null): OffPart | null {
    var v: OffPart | null = null;
    for (var i = 0; i < job.parts.length; i++) {
      var p = job.parts[i];
      if (p === exclude) continue;
      if (p.curLane !== lane || p.got >= p.need || !p.ctrl) continue;
      if (!v || (p.bps || 0) < (v.bps || 0)) v = p;
    }
    return v;
  }

  /* 线路评分：优先用「当下正在跑的分片速率之和」，
   * 这条线上没有在飞的分片时，退回「最近在这里下完的分片速度」。
   * 少了后半段会出大问题：快的片 0.5 秒就下完了，之后全线只剩慢片在爬，
   * 没有参照就会把最慢的那条当成基准，于是永远不触发换线（实测卡到 28 秒）。 */
  function laneScore(job: OffJob, lane: OffLane): number {
    if (lane.active > 0 && (lane.bps || 0) > 0) return lane.bps;
    var best = 0;
    for (var i = 0; i < job.parts.length; i++) {
      var p = job.parts[i];
      if (p.lane !== lane.i || !p.doneAt) continue;
      if (Date.now() - p.doneAt > 20000) continue;
      if ((p.doneBps || 0) > best) best = p.doneBps || 0;
    }
    return best;
  }

  /* 每 2.5 秒重排一次：
   *   A. 单片掉队（比最快的参照慢一大截，且绝对值也不快）→ 单片迁到最快线路；
   *   B. 整条线路掉队（吞吐只有最快线路的 30%）→ 抽走它的一片交给最快线路。
   * 两道闸门都要求「已经跑够 MOVE_AFTER_MS」，避免刚连上还没热就误判。 */
  function rebalance(job: OffJob): void {
    if (job.preferred >= 0) return;
    var now = Date.now();
    var lanes: OffLane[] = [];
    for (var i = 0; i < job.lanes.length; i++) if (laneAlive(job.lanes[i])) lanes.push(job.lanes[i]);
    if (lanes.length < 2) return;

    var topLane = lanes[0], topScore = 0;
    for (var a = 0; a < lanes.length; a++) {
      var s = laneScore(job, lanes[a]);
      if (s > topScore) { topScore = s; topLane = lanes[a]; }
    }
    if (!topScore) return;

    /* A. 单片掉队：只把慢线路上的慢片迁到最快线路。
     * 最快线路上仍可能有慢片，但它的其余分片正在贡献最高吞吐，
     * 不能因为这一片慢，就把它送去测速和实时速度都更低的线路。 */
    if (topScore >= 96 * 1024) {
      for (var c = 0; c < job.parts.length; c++) {
        var p = job.parts[c];
        if (p.got >= p.need || !p.ctrl) continue;
        if (p.lane === topLane.i) continue;
        if (now - (p.startedAt || 0) < MOVE_AFTER_MS) continue;
        if (!p.bps) continue;
        if (p.bps > PART_OK_BPS) continue;
        if (p.bps > topScore * 0.3) continue;
        if (topLane.active >= topLane.max) continue;
        movePart(job, p, topLane.i);
      }
    }

    /* B. 整条线路掉队：把它的分片逐个让给更快的线路（每次节拍最多抽一片）。
     * 只抽「有在飞分片」的线路 —— 空闲线路已经在排队等活，不用管。 */
    if (topScore >= 128 * 1024) {
      for (var e = 0; e < lanes.length; e++) {
        var l = lanes[e];
        if (l.i === topLane.i || l.active <= 0) continue;
        if (laneScore(job, l) >= topScore * 0.3) continue;
        if (topLane.active >= topLane.max) break;
        var v = slowestPartOn(job, l, null);
        if (!v || now - (v.startedAt || 0) < MOVE_AFTER_MS) continue;
        movePart(job, v, topLane.i);
        break;
      }
    }
  }

  function startTick(job: OffJob): void {
    stopTick(job);
    job.tick = setInterval(function () {
      if (job.aborted || job.paused || !job.parts) return;
      var now = Date.now();
      /* 算每片的瞬时速率；线路速率 = 它上面所有片之和，用来判断「这条线值不值多给连接」 */
      for (var i = 0; i < job.parts.length; i++) {
        var p = job.parts[i];
        if (!p.lastT) { p.lastT = p.startedAt || job.startedAt || now; p.lastGot = 0; }
        var dt = (now - p.lastT) / 1000;
        if (dt < 0.9) continue;
        p.bps = Math.max(0, (p.got - (p.lastGot || 0)) / dt);
        p.lastGot = p.got;
        p.lastT = now;
      }
      for (var m = 0; m < job.lanes.length; m++) job.lanes[m].bps = 0;
      for (var k = 0; k < job.parts.length; k++) {
        var q = job.parts[k];
        if (q.curLane && q.got < q.need) q.curLane.bps += q.bps || 0;
      }
      /* 全线都慢（总吞吐不到 200KB/s）时，把每线连接数一路顶到浏览器上限 6。
       * 镜像按「每条连接」限速时，这是唯一还能榨的余量；一旦跑起来就不再往上加，
       * 免得正常线路被多余的排队连接拖累。 */
      if (job.perLane < LANE_MAX_CONC && (job.speed || 0) > 0 && job.speed < 200 * 1024) {
        job.slowTicks = (job.slowTicks || 0) + 1;
        if (job.slowTicks >= 4) {
          job.perLane++;
          job.slowTicks = 0;
          for (var v = 0; v < job.lanes.length; v++) {
            if (job.lanes[v].max < job.perLane) job.lanes[v].max = job.perLane;
          }
        }
      } else {
        job.slowTicks = 0;
      }
      rebalance(job);
    }, TICK_MS);
  }

  function stopTick(job: OffJob | null | undefined): void {
    if (job && job.tick) {
      clearInterval(job.tick);
      job.tick = 0;
    }
  }

  /* 卡死看门狗：镜像限速到 0 时连接会一直挂着不报错，速度事件本身也就没了。
   * 这里直接看「多久没有新字节」，比看速度可靠。 */
  var watchdog = setInterval(function () {
    var now = Date.now();
    jobs.forEach(function (job) {
      if (job.aborted || job.paused || !job.parts) return;
      for (var i = 0; i < job.parts.length; i++) {
        var p = job.parts[i];
        if (!p.ctrl || p.got >= p.need) continue;
        if (now - (p.lastByteAt || job.startedAt || now) < STALL_MS) continue;
        movePart(job, p, -1);
      }
    });
  }, 2000);

  function reportSpeed(job: OffJob): void {
    var now = Date.now();
    if (!job.lastT) { job.lastT = now; job.lastB = job.received; return; }
    var dt = (now - job.lastT) / 1000;
    if (dt < 0.8) return;
    job.speed = Math.round(Math.max(0, job.received - job.lastB) / dt);
    job.lastT = now;
    job.lastB = job.received;
  }

  function laneInfo(job: OffJob): TaskLane[] {
    var out: TaskLane[] = [];
    for (var i = 0; i < job.lanes.length; i++) {
      var l = job.lanes[i];
      out.push({
        n: l.name || l.url,
        p: l.prefix,
        bps: Math.round(l.bps || 0),
        on: l.active,
        dead: l.deadUntil > Date.now()
      });
    }
    return out;
  }

  function flush(job: OffJob): void {
    reportSpeed(job);
    post({
      type: 'seg-progress',
      id: job.id,
      received: job.received,
      total: job.total,
      speed: job.speed || 0,
      paused: !!job.paused,
      lanes: laneInfo(job)
    });
  }

  /* 用户点了暂停：所有在飞的连接已经被 abort，这里原地挂着等继续，
   * 已经下好的 chunks 一个字节都不丢（暂停 ≠ 重来）。 */
  function waitResume(job: OffJob): Promise<void> {
    if (!job.paused) return Promise.resolve();
    return new Promise(function (resolve) { job.waiters.push(resolve); });
  }

  async function fetchPart(job: OffJob, part: OffPart): Promise<void> {
    var need = part.need;
    while (part.got < need) {
      if (job.aborted) return;
      if (job.paused) { await waitResume(job); continue; }
      var lane = pickLane(job, part);
      if (!lane) {
        /* 所有线路都满了（或都在冷却）。全死光且没有在飞的连接就别干等了，
         * 直接报错，让后台退回单连接/换池子。 */
        var alive = 0, flying = 0;
        for (var i = 0; i < job.lanes.length; i++) {
          if (laneAlive(job.lanes[i])) alive++;
          if (job.lanes[i].active > 0) flying++;
        }
        if (!alive && !flying) throw new Error('所有线路都用不了');
        if (!job.starveAt) job.starveAt = Date.now();
        if (Date.now() - job.starveAt > STARVE_MS) throw new Error('线路一直排不上队');
        await sleep(60);
        continue;
      }
      job.starveAt = 0;

      if (lane.active >= lane.max) {
        await sleep(30);
        continue;
      }
      lane.active++;
      part.curLane = lane;
      part.lane = lane.i;
      part.wantLane = -1;
      part.avoidLane = -1;
      part.lastByteAt = Date.now();
      if (!part.startedAt) part.startedAt = Date.now();
      var once = new AbortController();
      part.ctrl = once;
      var onAbort = function () { try { once.abort(); } catch (e) {} };
      job.aborts.push(onAbort);
      try {
        await fetchRange(job, part, part.start + part.got, part.end, once, lane);
        lane.fails = 0;
      } catch (e: any) {
        if (job.aborted) return;
        if (!e || e.name !== 'AbortError') {
          // 这条线路真的出错了（网页/404/连接重置）：记一笔，换下一条接着要
          lane.fails++;
          if (lane.fails >= LANE_DEAD_FAILS) lane.deadUntil = Date.now() + LANE_DEAD_MS;
          part.fails++;
          part.avoidLane = lane.i;
          if (part.fails > job.lanes.length * 4) throw e;
          part.lastByteAt = Date.now();
        }
      } finally {
        lane.active = Math.max(0, lane.active - 1);
        part.curLane = null;
        part.ctrl = null;
        var idx = job.aborts.indexOf(onAbort);
        if (idx >= 0) job.aborts.splice(idx, 1);
      }
    }
    /* 这一片下完了：记下它跑出多少速度，给「谁在拖后腿」当参照。
     * 没有这个，快的片早下完了、慢的片就成了唯一还在跑的，调度器没有对比对象，
     * 会把最慢的那条线路当成基准，于是永远不换线（实测能卡到 28 秒）。 */
    part.bps = 0;
    part.curLane = null;
    part.doneAt = Date.now();
    part.doneBps = part.got / Math.max(0.15, (part.doneAt - (part.bornAt || part.doneAt)) / 1000);
  }

  /* 拉一段连续区间 */
  async function fetchRange(job: OffJob, part: OffPart, start: number, end: number, ctrl: AbortController, lane: OffLane): Promise<void> {
    var timer: number | undefined, timedOut = false, reader: ReadableStreamDefaultReader<Uint8Array> | undefined, remaining = end - start + 1, lastFlush = 0;
    var checkpoint = part.chunks.length, previous = part.got;
    function discardAttempt() {
      job.received -= part.got - previous;
      part.got = previous;
      part.chunks.length = checkpoint;
    }
    function resetTimer() {
      clearTimeout(timer);
      timer = setTimeout(function () { timedOut = true; ctrl.abort(); }, 11000);
    }
    try {
      resetTimer();
      var res = await fetch(lane.url, { headers: { Range: 'bytes=' + start + '-' + end },
        credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
        redirect: lane.prefix ? 'error' : 'follow', signal: ctrl.signal });
      if (res.status !== 206 || (lane.prefix ? res.url !== lane.url : !officialAssetResponse(res.url, job.assetUrl)) ||
          res.headers.get('content-range') !== 'bytes ' + start + '-' + end + '/' + job.total || !res.body || isHtml(res)) {
        await res.body?.cancel();
        throw new Error('线路未返回有效的分片');
      }
      reader = res.body.getReader();
      while (true) {
        var r = await reader.read();
        if (r.done) break;
        if (job.aborted) return;
        if (r.value.byteLength > remaining) { discardAttempt(); throw new Error('分片超过预期长度'); }
        remaining -= r.value.byteLength;
        part.chunks.push(r.value);
        part.got += r.value.byteLength;
        job.received += r.value.byteLength;
        part.lastByteAt = Date.now(); resetTimer();
        if (part.lastByteAt - lastFlush > 400) { lastFlush = part.lastByteAt; flush(job); }
      }
      if (remaining) { discardAttempt(); throw new Error('分片提前结束'); }
    } catch (e: any) {
      if (remaining === 0 && part.got > previous) discardAttempt();
      if (timedOut) throw new Error('分片连接等待超时');
      throw e;
    } finally {
      clearTimeout(timer);
      if (reader) { try { await reader.cancel(); } catch (e) {} reader.releaseLock(); }
    }
  }

  /* 初始分配：有测速结果时按实测速度加权分配，最快线路拿最多分片；
   * 测速为 0 的线路（例如无代理时直连超时）不再强行分一片，只留作故障兜底。
   * 没有任何测速结果时才退化成轮询，把分片打散。 */
  function assignInitial(job: OffJob): void {
    if (job.preferred >= 0) {
      var chosen = job.lanes[job.preferred];
      for (var p = 0; p < job.parts.length; p++) job.parts[p].wantLane = chosen.i;
      return;
    }
    assignPartLanes(job.parts, job.lanes);
  }

  async function run(job: OffJob): Promise<void> {
    try {
      var total = job.total;
      var n = partCount(total, job.lanes.length, job.perLane);
      job.parts = makeParts(total, n);
      job.startedAt = Date.now();
      assignInitial(job);
      startTick(job);
      await Promise.all(job.parts.map(function (p) { return fetchPart(job, p); }));
      stopTick(job);
      if (job.aborted) return;
      var all = new Blob(job.parts.flatMap(function (p) { return p.chunks; }) as BlobPart[], { type: mimeOf(job.name) });
      job.parts = [];
      if (all.size !== total) throw new Error('附件拼装大小不符');
      if (job.digest && await digestBlob(all) !== job.digest) throw new Error('附件校验失败，已弃用该分片结果');
      while (job.paused && !job.aborted) await waitResume(job);
      if (job.aborted) return;
      var result: OffDone = { type: 'seg-done', id: job.id, url: URL.createObjectURL(all), total: total };
      completed.set(job.id, result);
      jobs.delete(job.id);
      post(result);
    } catch (e: any) {
      if (job.aborted) return;
      stopJob(job);
      post({ type: 'seg-error', id: job.id, message: (e && e.message) || '分片失败' });
    }
  }

  function startJob(msg: OffMessage): boolean {
    if (typeof msg.id !== 'string' || !/^[a-f0-9-]{36}$/.test(msg.id)) return false;
    if (jobs.has(msg.id) || completed.has(msg.id)) return true;
    var lanes = checkedLanes(msg);
    if (!lanes.length) return false;
    var used = 0;
    for (var j of jobs.values()) used += j.total;
    for (var b of completed.values()) used += b.total;
    if (used + msg.size > MAX_BYTES) return false;
    var perLane = Math.max(2, Math.min(LANE_MAX_CONC, Number.isSafeInteger(msg.threads) ? msg.threads! : LANE_CONC));
    var preferred = Number.isSafeInteger(msg.preferred) ? msg.preferred! : -1;
    var job: OffJob = { id: msg.id, name: parseAssetUrl(msg.assetUrl)!.asset, assetUrl: msg.assetUrl, total: msg.size,
      preferred: preferred >= 0 && preferred < lanes.length ? preferred : -1,
      digest: msg.size <= MAX_MIRROR_BYTES && /^[a-f0-9]{64}$/.test(msg.digest) ? msg.digest : '', perLane: perLane,
      lanes: lanes.map(function (o, i) { return newLane(o, i, perLane); }), received: 0, speed: 0,
      lastT: 0, lastB: 0, aborted: false, aborts: [], parts: [], tick: 0,
      paused: false, waiters: [], startedAt: 0, starveAt: 0 };
    jobs.set(msg.id, job);
    void run(job);
    return true;
  }
  function wakeJob(job: OffJob): void {
    var waiters = job.waiters;
    job.waiters = [];
    waiters.forEach(function (resolve) { resolve(); });
  }
  function stopJob(job: OffJob): void {
    job.aborted = true;
    stopTick(job);
    job.aborts.slice().forEach(function (abort) { abort(); });
    wakeJob(job);
    jobs.delete(job.id);
  }
  function handleMsg(msg: OffMessage): any {
    var job = jobs.get(msg.id || '');
    switch (msg.type) {
      case 'seg-start': return { ok: startJob(msg) };
      case 'seg-status':
        return { ids: [...jobs.keys()], completed: [...completed.values()] };
      case 'seg-pause':
        if (!job) return { ok: completed.has(msg.id) };
        job.paused = true;
        job.speed = 0;
        job.lastT = 0;
        job.aborts.slice().forEach(function (abort) { abort(); });
        flush(job);
        return { ok: true };
      case 'seg-resume':
        if (!job) return { ok: completed.has(msg.id) };
        job.paused = false;
        job.lastT = job.starveAt = 0;
        wakeJob(job);
        return { ok: true };
      case 'seg-abort':
        if (job) stopJob(job);
        if (msg.id && completed.has(msg.id)) clearBlob(completed.get(msg.id)!.url);
        return { ok: true };
      case 'seg-revoke': clearBlob(msg.url); return { ok: true };
      default: return { ok: false };
    }
  }

  chrome.runtime.onMessage.addListener(function (msg: OffMessage, sender: chrome.runtime.MessageSender, respond: (response?: any) => void) {
    if (msg?.target !== 'offscreen' || sender.id !== chrome.runtime.id || sender.tab ||
        sender.url !== chrome.runtime.getURL('src/worker.js')) return false;
    respond(handleMsg(msg));
    return false;
  });
})();

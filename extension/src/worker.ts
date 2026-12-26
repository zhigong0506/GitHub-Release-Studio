/* Queue, browser downloads and message routing, adapted from release-downloader (Apache-2.0). */
importScripts('common.js', 'github-api.js');

interface WorkerProbeState { entries: Record<string, ProbeEntry>; site: SiteProbeEntry | null; stats: Record<string, MirrorStatRecord>; }
interface WorkerProbeData { routeCache?: { entries?: Record<string, ProbeEntry> }; siteProbe?: SiteProbeEntry | null; mirrorStats?: Record<string, MirrorStatRecord>; }

var tasks: Task[] = [], active = new Map<number, Task>(), segments = new Map<string, Task>(), fileNames = new Map<string, string>(), log: Record<string, { url: string; ts: number }> = {};
var logVersion = 0, completed = 0, polling: number | null = null, creating: Promise<void> | null = null, pumping = false, restoring = true;
var OFF = chrome.runtime.getURL('src/off.html'), ROOT = chrome.runtime.getURL('');
var MB = 1048576, MIRROR_CAP = 128 * MB, SEG_CAP = 512 * MB;
var DIRECT: RouteChoice = { name: 'GitHub 直连', prefix: '' };
var LIVE = new Set<TaskStatus>(['queued', 'probing', 'downloading', 'paused']);
var PAGE = new Set<string>(['page-settings', 'enqueue', 'state', 'history', 'release-counts', 'pause-task', 'resume-task', 'cancel-task', 'open-options', 'ping']);
var SEG = new Set<string>(['seg-progress', 'seg-done', 'seg-error']);
var MIRROR = new Set<string>(['mirror-enqueue', 'mirror-switch']);
var PROBE_BYTES = 262144, PROBE_TIMEOUT = 6000;
var PROBE_TTL_OK = 5 * 60 * 1000, PROBE_TTL_FAIL = 90 * 1000;
var SITE_PROBE_TTL = 10 * 60 * 1000, MIRROR_SCRIPT_ID = 'grs-mirror', PROBE_ALARM = 'grs-probe-expiry';
var SITE_PROBE_FAIL_TTL = 2 * 60 * 1000, PRE_PROBE_TTL = 5 * 60 * 1000;
var AUTO_FALLBACK_TTL = 15000, autoFallbackAt = new Map<number, number>();
var FAILED_NAV_TTL = 60000, failedNavs = new Map<number, { url: string; ts: number }>();
async function failedNavUrl(tabId: number): Promise<string> {
  var tab = await chrome.tabs.get(tabId).catch(function () { return null; });
  var current = tab?.url || '';
  if (current && !current.startsWith('chrome-error://')) return current;
  var frame = await chrome.webNavigation?.getFrame?.({ tabId: tabId, frameId: 0 }).catch(function () { return null; });
  if (frame?.url && !frame.url.startsWith('chrome-error://')) return frame.url;
  var cached = failedNavs.get(tabId);
  return cached && Date.now() - cached.ts < FAILED_NAV_TTL ? cached.url : '';
}
function webStatFresh(entry: MirrorWebStat | null | undefined): boolean {
  var ts = entry?.ts;
  return !!entry && typeof ts === 'number' && Number.isFinite(ts) && ts + (entry.ok ? SITE_PROBE_TTL : SITE_PROBE_FAIL_TTL) > Date.now();
}
function preStatFresh(entry: MirrorPreStat | null | undefined): boolean {
  var ts = entry?.ts;
  return !!entry && typeof ts === 'number' && Number.isFinite(ts) && ts + PRE_PROBE_TTL > Date.now();
}
function dlStatFresh(entry: MirrorDlStat | null | undefined): boolean {
  return !!entry && Number.isFinite(entry.ts) && entry.ts + (entry.ok ? PROBE_TTL_OK : PROBE_TTL_FAIL) > Date.now();
}
function mirrorStatStorage(update?: ((stats: Record<string, MirrorStatRecord>) => void) | null): Promise<Record<string, MirrorStatRecord>> {
  return probeStorage(function (state) {
    if (update) update(state.stats);
    return state;
  }, true).then(function (s) { return s.stats; });
}
async function candidatePool(): Promise<MirrorRow[]> {
  var s = await getSettings(), granted = await grantedMirrorOrigins();
  var all = allMirrorCandidates(s, granted), set = poolOriginSet(s);
  var flags = await Promise.all(all.map(function (x) { return hasOrigin(x.origin); }));
  return all.map(function (x, i) {
    var enabled = flags[i] && (set ? set.has(x.origin) : true);
    return Object.assign({}, x, { authorized: flags[i], enabled: enabled });
  });
}
var LOOKS_GITHUB = /data-color-mode\s*=|octolytics|<title>[^<]*GitHub/i;
var ASSET_PATH = /\/releases\/download\//i;
var mirrorRevision = 0;

function dl(method: 'download', arg: chrome.downloads.DownloadOptions): Promise<number>;
function dl(method: 'search', arg: chrome.downloads.DownloadQuery): Promise<chrome.downloads.DownloadItem[]>;
function dl(method: 'cancel' | 'pause' | 'resume', id: number): Promise<void>;
function dl(method: string, arg: any): Promise<any> {
  return new Promise(function (resolve, reject) {
    (chrome.downloads as any)[method](arg, function (result: any) {
      var error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message)); else resolve(result);
    });
  });
}
function viewerOf(sender: chrome.runtime.MessageSender): Viewer | null {
  if (sender?.id !== chrome.runtime.id) return null;
  var u: URL;
  try { u = new URL(sender.url as string); } catch (e) { return null; }
  var href = u.href.split(/[?#]/, 1)[0];
  if (href === ROOT + 'src/popup.html' || href === ROOT + 'src/options.html') return { role: 'ui' };
  if (href === OFF && !sender.tab) return { role: 'off' };
  if (u.origin !== GITHUB_ORIGIN) {
    if (sender.tab && sender.frameId === 0 && u.protocol === 'https:') return { role: 'mirror', url: u.href };
    return null;
  }
  if (!sender.tab || sender.frameId !== 0) return null;
  var page = releasePage(u.href);
  return { role: 'page', repo: page?.repo, releases: !!page };
}
function own(url: string, v: Viewer): boolean { return v.role === 'ui' || (!!v.releases && sameRepo(v.repo, assetRepo(url))); }
var keyOf = assetKey;
function pending(list: Task[]): number { return list.filter(function (t) { return LIVE.has(t.status) && t.status !== 'paused'; }).length; }
function running(): number { return tasks.filter(function (t) { return t.status === 'probing' || t.status === 'downloading' || !!t.opening; }).length; }
function badge(): void {
  var n = pending(tasks);
  chrome.action.setBadgeText({ text: n ? String(n) : '' }).catch(function () {});
  if (n) chrome.action.setBadgeBackgroundColor({ color: '#207FC7' }).catch(function () {});
  if (active.size && !polling) polling = setInterval(syncProgress, 1200);
  if (!active.size && polling) { clearInterval(polling); polling = null; }
}
function persist(): Promise<void> {
  badge();
  var live = tasks.filter(function (t) { return LIVE.has(t.status); });
  var old = tasks.filter(function (t) { return !LIVE.has(t.status); }).slice(-50);
  if (tasks.length > 200) tasks = old.concat(live);
  return chrome.storage.session.set({ tasks: old.concat(live).map(function ({ opening, controlling, sample, ...t }) { return t; }) }).catch(function () {});
}
function taskView(t: Task): TaskView {
  return { id: t.id, name: t.name, url: t.url, status: t.status, route: t.route, size: t.size, total: t.total,
    received: t.received, speed: t.speed || 0, error: t.error, segmented: !!t.segmented, lanes: t.lanes };
}
function saveHistory(t: Task): void {
  var k = keyOf(t.url);
  delete log[k]; log[k] = { url: t.url, ts: Date.now() }; logVersion++;
  var keys = Object.keys(log);
  for (var x of keys.slice(0, Math.max(0, keys.length - 400))) delete log[x];
  chrome.storage.local.set({ studioHistory: log }).catch(function () {});
}
function finish(t: Task, status: TaskStatus, error?: string): void {
  if (!LIVE.has(t.status)) return;
  if (t.dlId != null) active.delete(t.dlId);
  fileNames.delete(t.url); if (t.blob) fileNames.delete(t.blob);
  if (t.blob) off({ type: 'seg-revoke', url: t.blob }).catch(function () {});
  segments.delete(t.id); delete t.dlId; delete t.blob; delete t.mirrorOrigins;
  t.status = status; t.segmented = false; t.speed = 0; t.error = error || '';
  if (status === 'done') { t.received = t.total || t.size || t.received; saveHistory(t); completed++; }
  persist(); pump();
  if (!pending(tasks) && completed) {
    var count = completed; completed = 0;
    getSettings().then(function (s) {
      if (s.notify) chrome.notifications.create({ type: 'basic', iconUrl: ROOT + 'icons/icon128.png',
        title: APP_INFO.name, message: count + ' 个附件已下载完成' }).catch(function () {});
    }).catch(function () {});
  }
}
async function enqueue(items: unknown, viewer: Viewer): Promise<EnqueueReply> {
  if (!Array.isArray(items) || items.length > 100) throw new Error('一次最多加入 100 个附件');
  var s = await getSettings(), added = 0, invalid = 0, duplicate = 0, full = 0;
  var keys = new Set(tasks.filter(function (t) { return LIVE.has(t.status); }).map(function (t) { return keyOf(t.url); }));
  for (var it of items) {
    var url = cleanAssetUrl(it?.url), p = parseAssetUrl(url);
    if (!p || !own(url, viewer)) { invalid++; continue; }
    var key = keyOf(url);
    if (keys.has(key)) { duplicate++; continue; }
    if (keys.size >= 100) { full++; continue; }
    keys.add(key);
    var size = Number.isSafeInteger(it.size) && it.size > 0 ? it.size : 0;
    tasks.push({ id: crypto.randomUUID(), url: url, name: p.asset, path: buildPath(p, s), size: size, total: size,
      received: 0, status: 'queued', tries: 0, route: '', error: '' });
    added++;
  }
  await persist(); pump();
  return { added: added, invalid: invalid, duplicate: duplicate, full: full };
}
function pump(): void {
  if (pumping || restoring) return;
  pumping = true;
  getSettings().then(function (s) {
    while (running() < s.concurrency) {
      var t = tasks.find(function (x) { return x.status === 'queued' && !x.opening; });
      if (!t) break;
      t.status = 'probing'; start(t, s);
    }
  }).catch(function () {}).finally(function () { pumping = false; badge(); });
}

/* An anonymous response from the official API is the only evidence accepted for mirror routing. */
function poolAllows(s: Settings, origin: string): boolean {
  var set = poolOriginSet(s);
  return !set || set.has(origin);
}
async function allowedRoutes(s: Settings, asset?: ReleaseAsset | null): Promise<RouteChoice[]> {
  if (!mirrorEnabled(s) || !s.segEnabled || !asset?.digest || !(asset.size > 0 && asset.size <= Math.min(MIRROR_CAP, s.segMaxMB * MB))) return [DIRECT];
  var pool = poolOriginSet(s);
  var origins = pool || new Set(allRoutes(s).map(function (r) { return siteBase(r.prefix); }));
  var list = Array.from(origins).filter(Boolean).map(function (origin) { return { name: new URL(origin).host, prefix: origin + '/' }; });
  var routes = await Promise.all(list.map(async function (r): Promise<RouteChoice | null> {
    return await hasOrigin(r.prefix) ? r : null;
  }));
  return [DIRECT].concat(routes.filter(function (r): r is RouteChoice { return r !== null; }));
}
/* Tail-window speed: mirrors often burst the first packet and then throttle.
 * An average over the whole probe would hide the throttle and pick the wrong route. */
async function probeOne(r: RouteChoice, url: string, size: number): Promise<ProbeRow> {
  var limit = Math.min(size, PROBE_BYTES);
  var c = new AbortController(), timer = setTimeout(function () { c.abort(); }, PROBE_TIMEOUT);
  var t0 = performance.now(), bytes = 0, samples: Array<{ t: number; b: number }> = [], reader: ReadableStreamDefaultReader<Uint8Array> | undefined, valid = false, err = '', code = 0, ttfb = 0;
  function measure() {
    return probeSpeed(bytes, limit, samples, t0, performance.now());
  }
  try {
    var target = routeUrl(r, url);
    var res = await fetch(target, { headers: { Range: 'bytes=0-' + (limit - 1), Accept: 'application/octet-stream' },
      credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
      redirect: r.prefix ? 'error' : 'follow', signal: c.signal });
    ttfb = Math.round(performance.now() - t0); code = res.status;
    var ct = (res.headers.get('content-type') || '').toLowerCase();
    if (res.status !== 206) { await res.body?.cancel(); err = 'http:' + res.status; }
    else if (r.prefix ? res.url !== target : !officialAssetResponse(res.url, url)) { await res.body?.cancel(); err = 'redirect'; }
    else if (res.headers.get('content-range') !== 'bytes 0-' + (limit - 1) + '/' + size) { await res.body?.cancel(); err = 'range'; }
    else if (ct.includes('text/html')) { await res.body?.cancel(); err = 'html'; }
    else if (!res.body) { err = 'empty'; }
    else {
      valid = true; reader = res.body.getReader();
      while (bytes < limit) {
        var part = await reader.read();
        if (part.done) break;
        bytes += part.value.byteLength;
        samples.push({ t: performance.now(), b: bytes });
        if (samples.length > 24) samples.shift();
      }
      if (bytes < limit) err = 'truncated';
    }
  } catch (e: any) { err = e?.name === 'AbortError' ? 'timeout' : 'dead'; }
  finally { clearTimeout(timer); if (reader) { try { await reader.cancel(); } catch (e) {} } }
  var complete = bytes === limit;
  var tailBps = measure();
  var partial = valid && !complete && err === 'timeout' && bytes > 0 && tailBps > 0;
  var ok = complete || partial;
  return { name: r.name, prefix: r.prefix, ok: ok, bps: ok ? tailBps : 0, bytes: bytes, partial: partial,
    ms: ttfb, elapsed: Math.round(performance.now() - t0), code: code, err: ok ? '' : (err || 'empty') };
}
var probeCache = new Map<string, ProbeEntry>(), probeStore: Promise<WorkerProbeState> = Promise.resolve({ entries: {}, site: null, stats: {} });
function probeKeyOf(url: string, allowed: RouteChoice[], size: number, digest: string): string {
  var p = parseAssetUrl(url), base = p ? (p.owner + '/' + p.repo).toLowerCase() + '@' + p.tag + '/' + p.asset : url;
  return base + '\n' + (size || 0) + '\n' + (digest || '') + '\n' + allowed.map(function (r) { return r.prefix; }).join('\n');
}
function probeExpiry(entry: { ts: number; list: unknown[] } | null | undefined, site: boolean): number {
  if (!entry || !Number.isFinite(entry.ts) || !Array.isArray(entry.list) || !entry.list.length) return 0;
  return entry.ts + (site ? SITE_PROBE_TTL : entry.list.some(function (r: any) { return r?.ok; }) ? PROBE_TTL_OK : PROBE_TTL_FAIL);
}
function freshReport<T>(entry: { ts: number; list: T[] } | null | undefined, site: boolean): { ts: number; expiresAt: number; list: T[] } | null {
  if (!entry) return null;
  var expiresAt = probeExpiry(entry, site);
  return expiresAt > Date.now() ? { ts: entry.ts, expiresAt: expiresAt, list: entry.list } : null;
}
function memoryReport(key: string, site: boolean): ProbeReport | null {
  var hit = probeCache.get(key), report = freshReport(hit, site);
  if (!report) probeCache.delete(key);
  return report;
}
function rememberReport(key: string, entry: ProbeEntry | null | undefined, site: boolean): ProbeReport | null {
  var report = freshReport(entry, site);
  if (report) probeCache.set(key, entry!);
  return report;
}
async function readStoredProbe(key: string): Promise<{ list: ProbeRow[]; remaining: number } | null> {
  var entry = (await probeStorage()).entries[key];
  var report = freshReport(entry, false);
  return report ? { list: report.list, remaining: report.expiresAt - Date.now() } : null;
}
// Keep disk cleanup and probe writes in one queue so expiry cannot erase a newly measured result.
function probeStorage(update?: ((state: WorkerProbeState) => void) | null, rearm?: boolean): Promise<WorkerProbeState> {
  var work = probeStore.then(async function () {
    var data: any = await chrome.storage.local.get(['routeCache', 'siteProbe', 'mirrorStats']);
    // Snapshot before update(): state.stats aliases data.mirrorStats, so mutating it in place would hide real changes.
    var origStatsJson = JSON.stringify(data.mirrorStats || {});
    var original: Record<string, ProbeEntry> = data.routeCache?.entries || {};
    var state: WorkerProbeState = { entries: Object.assign(Object.create(null), original), site: data.siteProbe || null, stats: data.mirrorStats || {} };
    if (update) update(state);
    var now = Date.now();
    for (var [memoryKey, memoryEntry] of probeCache) if (probeExpiry(memoryEntry, false) <= now) probeCache.delete(memoryKey);
    var keys = Object.keys(state.entries).filter(function (k) { return probeExpiry(state.entries[k], false) > now; })
      .sort(function (a, b) { return state.entries[b].ts - state.entries[a].ts; }).slice(0, 12);
    var keep = new Set(keys);
    for (var k of Object.keys(state.entries)) if (!keep.has(k)) delete state.entries[k];
    if (probeExpiry(state.site, true) <= now) state.site = null;
    var cleanStats: Record<string, MirrorStatRecord> = {};
    for (var [origin, rec] of Object.entries(state.stats || {})) {
      if (siteBase(origin) !== origin || !rec || typeof rec !== 'object') continue;
      var nextRec: MirrorStatRecord = {};
      if (webStatFresh(rec.web)) nextRec.web = rec.web;
      if (preStatFresh(rec.pre)) nextRec.pre = rec.pre;
      if (dlStatFresh(rec.dl)) nextRec.dl = rec.dl;
      if (nextRec.web || nextRec.pre || nextRec.dl) cleanStats[origin] = nextRec;
    }
    state.stats = cleanStats;
    var statsJson = JSON.stringify(cleanStats);
    var statLimit = 80;
    if (Object.keys(cleanStats).length > statLimit) {
      var ordered = Object.keys(cleanStats).sort(function (a, b) {
        return Math.max(cleanStats[b].web?.ts || 0, cleanStats[b].dl?.ts || 0, cleanStats[b].pre?.ts || 0) -
          Math.max(cleanStats[a].web?.ts || 0, cleanStats[a].dl?.ts || 0, cleanStats[a].pre?.ts || 0);
      });
      cleanStats = Object.fromEntries(ordered.slice(0, statLimit).map(function (k) { return [k, cleanStats[k]]; })) as Record<string, MirrorStatRecord>;
      statsJson = JSON.stringify(cleanStats);
    }
    var put: Record<string, unknown> = {}, remove: string[] = [];
    if (!keys.length && data.routeCache) remove.push('routeCache');
    else if (keys.length !== Object.keys(original).length || keys.some(function (k) { return original[k] !== state.entries[k]; })) {
      put.routeCache = { entries: state.entries };
    }
    if (!state.site && Object.hasOwn(data, 'siteProbe')) remove.push('siteProbe');
    else if (state.site && data.siteProbe !== state.site) put.siteProbe = state.site;
    if (statsJson !== origStatsJson) put.mirrorStats = cleanStats;
    var writes = Object.keys(put).length;
    if (writes) await chrome.storage.local.set(put);
    if (remove.length) await chrome.storage.local.remove(remove);
    if (rearm || writes || remove.length) {
      var statExp = Object.values(cleanStats).flatMap(function (r) {
        return [r.web && ((r.web.ts || 0) + (r.web.ok ? SITE_PROBE_TTL : SITE_PROBE_FAIL_TTL)),
          r.pre && (r.pre.ts + PRE_PROBE_TTL), r.dl && (r.dl.ts + (r.dl.ok ? PROBE_TTL_OK : PROBE_TTL_FAIL))].filter(function (n): n is number { return Number.isFinite(n); });
      });
      var next = Math.min(probeExpiry(state.site, true) || Infinity, ...statExp, ...keys.map(function (k) { return probeExpiry(state.entries[k], false); }));
      try {
        if (Number.isFinite(next)) await chrome.alarms.create(PROBE_ALARM, { when: next });
        else await chrome.alarms.clear(PROBE_ALARM);
      } catch (e) {}
    }
    return state;
  });
  probeStore = work.then(function (s) { return s; }, function (e: any) {
    console.error('[GRS] probe storage failed:', e);
    return { entries: {}, site: null, stats: {} } as WorkerProbeState;
  });
  return work;
}
async function measure(url: string, asset: ReleaseAsset, allowed: RouteChoice[], force?: boolean, allowFetch?: boolean): Promise<ProbeReport | null> {
  var current = await getSettings();
  var selected = allowed.slice();
  var pref = prefPrefix(current.preferRoute);
  if (pref) {
    var first = allowed.find(function (r) { return r.prefix === pref; });
    selected = first ? [first].concat(selected.filter(function (r) { return r.prefix !== pref; })) : selected;
  }
  selected = selected.slice(0, 24);
  var key = probeKeyOf(url, selected, asset.size, asset.digest);
  if (!force) {
    var stored = memoryReport(key, false) || rememberReport(key, (await probeStorage()).entries[key], false);
    if (stored) return stored;
    if (allowFetch === false) return null;
  }
  return onceApi('probe:' + key, async function () {
    var routes = await Promise.all(selected.map(async function (r): Promise<ProbeRow | null> {
      return !r.prefix || await hasOrigin(r.prefix) ? probeOne(r, url, asset.size) : null;
    }));
    var rows = routes.filter(function (r): r is ProbeRow { return !!r; }).sort(function (a, b) {
      if (a.ok !== b.ok) return a.ok ? -1 : 1;
      if (a.ok) return (b.bps || 0) - (a.bps || 0);
      return (a.ms || 99999) - (b.ms || 99999);
    });
    var entry: ProbeEntry = { ts: Date.now(), list: rows };
    await probeStorage(function (state) { state.entries[key] = entry; });
    return rememberReport(key, entry, false);
  });
}
function measuredRow(rows: MeasureRow[] | null | undefined, prefix: string): MeasureRow | null { return rows ? rows.find(function (r) { return r.prefix === prefix; }) || null : null; }
async function routeOrder(t: Task, s: Settings, publicAsset: ReleaseAsset): Promise<RouteChoice[]> {
  var all = await allowedRoutes(s, publicAsset), pref = prefPrefix(s.preferRoute);
  if (pref === '' || all.length === 1) return [DIRECT];
  var storedStats: Record<string, MirrorStatRecord> = (await probeStorage()).stats || {};
  // Reuse fresh unified-probe download speeds so probing once benefits downloads right away.
  var cachedBps: Record<string, number> = {};
  for (var m of all) {
    if (!m.prefix) continue;
    var dl = storedStats[siteBase(m.prefix)]?.dl;
    if (dl && dlStatFresh(dl) && dl.ok && dl.bps > 0) cachedBps[m.prefix] = dl.bps;
  }
  var measured: MeasureRow[] | undefined = (await measure(t.url, publicAsset, all, false, !!s.autoProbe))?.list;
  if (Object.keys(cachedBps).length) {
    measured = (measured || []).filter(function (r) { return !cachedBps[r.prefix]; });
    for (var m2 of all) if (cachedBps[m2.prefix]) measured.push({ prefix: m2.prefix, ok: true, bps: cachedBps[m2.prefix] });
  }
  var verified = await allowedRoutes(await getSettings(), publicAsset);
  function stillAllowed(prefix: string): boolean { return !prefix || verified.some(function (x) { return x.prefix === prefix; }); }
  var directRow = measuredRow(measured, '');
  var direct: RouteChoice = { name: DIRECT.name, prefix: '', bps: directRow?.ok ? directRow.bps || 0 : 0 };
  if (pref) {
    var chosen = all.find(function (r) { return r.prefix === pref; });
    if (!chosen || !stillAllowed(pref)) return [DIRECT];
    var row = measuredRow(measured, pref);
    if (measured && (!row || !row.ok)) return [DIRECT];
    return [{ name: chosen.name, prefix: chosen.prefix, bps: row?.ok ? row.bps || 0 : 0, preferred: true },
      { name: direct.name, prefix: '', bps: 0 }];
  }
  var mirrors = all.filter(function (r) { return r.prefix && stillAllowed(r.prefix); });
  if (!measured) {
    if (!mirrors.length) return [DIRECT];
    return [{ name: mirrors[0].name, prefix: mirrors[0].prefix, bps: 0 }, direct];
  }
  var okMirrors: RouteChoice[] = mirrors.map(function (r) { return { name: r.name, prefix: r.prefix, row: measuredRow(measured, r.prefix) }; })
    .filter(function (x) { return x.row?.ok; })
    .sort(function (a, b) { return (b.row?.bps || 0) - (a.row?.bps || 0); })
    .slice(0, 4)
    .map(function (x): RouteChoice { return { name: x.name, prefix: x.prefix, bps: x.row?.bps || 0 }; });
  if (!okMirrors.length) return [DIRECT];
  if (!directRow?.ok) return okMirrors.concat([direct]);
  return okMirrors.concat([direct]).sort(function (a, b) { return (b.bps || 0) - (a.bps || 0); });
}
function off(payload: Record<string, any>): Promise<any> { return chrome.runtime.sendMessage(Object.assign({ target: 'offscreen' }, payload)); }
async function hasOff(): Promise<boolean> { return (await chrome.runtime.getContexts({ contextTypes: ['OFFSCREEN_DOCUMENT'], documentUrls: [OFF] })).length > 0; }
async function ensureOff(): Promise<void> {
  if (await hasOff()) return;
  if (!creating) creating = chrome.offscreen.createDocument({ url: 'src/off.html', reasons: ['BLOBS'],
    justification: '匿名请求公开 Release 附件分片，在本地校验和拼接文件' }).finally(function () { creating = null; });
  await creating;
}
async function start(t: Task, s: Settings): Promise<void> {
  var attempt = (t.attempt || 0) + 1, mirrorEpoch = mirrorRevision; t.attempt = attempt;
  function alive() { return LIVE.has(t.status) && t.attempt === attempt; }
  function current() { return alive() && t.status === 'probing'; }
  function abandoned() { return !alive() || mirrorRevision !== mirrorEpoch; }
  try {
    var check = !t.single && s.segEnabled && (mirrorEnabled(s) || (t.size > MB && t.size <= s.segMaxMB * MB));
    var pub: ReleaseAsset | null = check ? await verifiedPublicAsset(t.url) : null;
    if (abandoned() || !current()) return;
    if (pub?.size && pub.size <= s.segMaxMB * MB) {
      var order = await routeOrder(t, await getSettings(), pub);
      if (abandoned() || !current()) return;
      if (pub.size > MB || order.length > 1) {
        await ensureOff();
        if (abandoned() || !current()) return;
        var latest = await getSettings(), allowed = await allowedRoutes(latest, pub);
        order = order.filter(function (r) { return allowed.some(function (x) { return x.prefix === r.prefix; }); });
        if (abandoned() || !current()) return;
        if (latest.segEnabled && pub.size <= latest.segMaxMB * MB && (pub.size > MB || order.length > 1) &&
            tasks.reduce(function (sum, x) { return sum + (x.segmented || x.blob ? x.size : 0); }, pub.size) <= SEG_CAP) {
          t.size = t.total = pub.size; t.segmented = true; t.status = 'downloading'; t.mirrorEpoch = mirrorEpoch;
          t.mirrorOrigins = order.filter(function (r) { return r.prefix; }).map(function (r) { return siteBase(r.prefix); });
          t.route = order.length ? order[0].name + ' · 多线路分片' : 'GitHub 直连 · 分片'; segments.set(t.id, t);
          var saved = await persist();
          var preferred = order.findIndex(function (x) { return x.preferred === true; });
          if (abandoned()) return;
          var r = await off({ type: 'seg-start', id: t.id, assetUrl: t.url, size: t.size, threads: latest.threads,
            digest: t.size <= MIRROR_CAP ? pub.digest : '', preferred: preferred,
            urls: order.map(function (x) { return { name: x.name, prefix: x.prefix, bps: x.bps, url: routeUrl(x, t.url) }; }) }).catch(function () { return null; });
          await saved;
          if (segments.get(t.id) === t && t.attempt === attempt && LIVE.has(t.status) && !r?.ok) {
            await off({ type: 'seg-abort', id: t.id }).catch(function () {});
            fallback(t);
          }
          return;
        }
      }
    }
    if (current() && !abandoned()) await native(t, t.url, DIRECT.name);
  } catch (e) {
    if (t.attempt === attempt && t.segmented) { await off({ type: 'seg-abort', id: t.id }).catch(function () {}); fallback(t); }
    else if (current() && !abandoned()) await native(t, t.url, DIRECT.name);
  }
}
async function native(t: Task, url: string, route: string): Promise<void> {
  t.opening = true; t.route = route; fileNames.set(url, t.path);
  try {
    var id = await dl('download', { url: url, filename: t.path, conflictAction: 'uniquify', saveAs: false });
    if (!LIVE.has(t.status)) { await dl('cancel', id).catch(function () {}); return; }
    t.dlId = id; active.set(id, t);
    if (t.status === 'paused') { try { await dl('pause', id); } catch (e) { t.status = 'downloading'; } }
    else t.status = 'downloading';
    var savedDownload = persist();
    var [item] = await dl('search', { id: id }).catch(function () { return []; });
    await savedDownload;
    if (item) reconcile(item, t);
  } catch (e) { nativeIssue(t, 'NETWORK_FAILED'); }
  finally { t.opening = false; await persist(); pump(); }
}
function nativeIssue(t: Task, error: string): void {
  if (!LIVE.has(t.status)) return;
  if (t.dlId != null) active.delete(t.dlId);
  delete t.dlId;
  if (error === 'USER_CANCELED') { finish(t, 'canceled', '已取消'); return; }
  var terminal: Record<string, string> = { SERVER_BAD_CONTENT: '附件不存在或没有访问权限。私有附件请先在 GitHub 网页登录。',
    SERVER_FORBIDDEN: 'GitHub 拒绝下载。私有附件请先在 GitHub 网页登录。', SERVER_UNAUTHORIZED: '请先在 GitHub 网页登录。',
    FILE_NO_SPACE: '下载目录空间不足', FILE_ACCESS_DENIED: '无法写入下载目录',
    FILE_NAME_TOO_LONG: '文件名过长', FILE_BLOCKED: '浏览器阻止了此文件', FILE_FAILED: '浏览器无法写入下载文件' };
  if (terminal[error]) { finish(t, 'failed', terminal[error]); return; }
  if (t.blob) { fallback(t); return; }
  t.tries++;
  getSettings().then(function (s) {
    if (!LIVE.has(t.status)) return;
    if (t.tries >= s.maxRetries) { finish(t, 'failed', '下载中断，已尝试 ' + t.tries + ' 次'); return; }
    t.single = true; t.received = 0; t.speed = 0; delete t.sample;
    if (t.status !== 'paused') t.status = 'queued';
    persist(); pump();
  }).catch(function () { finish(t, 'failed', '无法读取下载设置'); });
}
function reconcile(item: chrome.downloads.DownloadItem, t: Task): void {
  if (!t || t.dlId !== item.id || !LIVE.has(t.status)) return;
  if (item.totalBytes > 0) t.total = item.totalBytes;
  if (Number.isFinite(item.bytesReceived)) {
    var now = Date.now();
    if (t.sample && now - t.sample.now >= 350) {
      t.speed = Math.round(1000 * Math.max(0, item.bytesReceived - t.sample.n) / (now - t.sample.now)); t.sample = null;
    }
    if (!t.sample) t.sample = { now: now, n: item.bytesReceived };
    t.received = item.bytesReceived;
  }
  if (item.state === 'complete') finish(t, 'done');
  else if (item.paused || (item.error as string) === 'USER_PAUSED') { t.status = 'paused'; t.speed = 0; }
  else if (item.state === 'interrupted') nativeIssue(t, item.error || 'NETWORK_FAILED');
  else if (!t.controlling && !t.opening) t.status = 'downloading';
}
function syncProgress(): void {
  for (var id of active.keys()) dl('search', { id: id }).then(function (rows) {
    if (rows[0]) reconcile(rows[0], active.get(rows[0].id)!);
  }).catch(function () {});
}
function fallback(t: Task): void {
  if (!LIVE.has(t.status)) return;
  if (t.blob) { fileNames.delete(t.blob); off({ type: 'seg-revoke', url: t.blob }).catch(function () {}); }
  if (t.dlId != null) active.delete(t.dlId);
  delete t.dlId; delete t.blob; delete t.mirrorOrigins; delete t.mirrorRevoked;
  segments.delete(t.id); t.segmented = false; t.single = true; t.speed = 0; t.received = 0;
  t.route = ''; delete t.sample;
  if (t.status !== 'paused') t.status = 'queued';
  persist(); pump();
}
async function segmentResult(m: OffMessage): Promise<Record<string, any>> {
  var t = segments.get(m.id);
  if (!t || !LIVE.has(t.status) || t.mirrorRevoked) {
    if (m.type === 'seg-done' && !tasks.some(function (x) { return x.blob === m.url; })) off({ type: 'seg-revoke', url: m.url }).catch(function () {});
    return {};
  }
  if (m.type === 'seg-progress') {
    if (m.total === t.size && Number.isFinite(m.received)) t.received = Math.min(t.size, Math.max(0, m.received!));
    if (Array.isArray(m.lanes)) t.lanes = m.lanes;
    if (t.status !== 'paused') t.speed = Math.max(0, Number(m.speed) || 0);
  } else if (m.type === 'seg-done') {
    if (m.total !== t.size || typeof m.url !== 'string' || !m.url.startsWith('blob:' + ROOT)) fallback(t);
    else {
      segments.delete(t.id); t.segmented = false; t.blob = m.url; t.received = m.total!;
      var savedBlob = persist();
      await savedBlob;
      if (!LIVE.has(t.status) || t.blob !== m.url) return { ok: true };
      await native(t, t.blob, t.route);
      if (t.blob === m.url && t.dlId != null) await persist();
    }
  } else fallback(t);
  return { ok: true };
}
async function control(t: Task | undefined, type: string): Promise<SimpleReply> {
  if (!t || !LIVE.has(t.status)) throw new Error('该任务已结束或不存在');
  if (t.controlling) throw new Error('正在处理该任务，请稍后再试');
  t.controlling = true;
  try {
    if (type === 'cancel-task') {
      var id = t.dlId, seg = t.segmented;
      if (id != null) {
        try { await dl('cancel', id); }
        catch (e) { throw new Error('无法取消，此任务可能已结束'); }
      }
      finish(t, 'canceled', '已取消');
      if (seg) await off({ type: 'seg-abort', id: t.id }).catch(function () {});
    } else if (type === 'pause-task' && t.status !== 'paused') {
      var old = t.status; t.status = 'paused'; t.speed = 0;
      try {
        if (t.segmented) {
          var paused = await off({ type: 'seg-pause', id: t.id });
          if (!paused?.ok && t.segmented) fallback(t);
        } else if (t.dlId != null) await dl('pause', t.dlId);
      } catch (e) { if (t.status === 'paused') t.status = old; throw new Error('无法暂停，此任务可能已结束'); }
    } else if (type === 'resume-task' && t.status === 'paused') {
      var s = await getSettings();
      if (t.status !== 'paused') return { ok: true };
      if ((t.segmented || t.dlId != null) && running() >= s.concurrency) throw new Error('并发已满，请等一个下载结束后继续');
      delete t.sample;
      if (t.segmented) {
        t.status = 'downloading';
        var reply = await off({ type: 'seg-resume', id: t.id }).catch(function () { return null; });
        if (!reply?.ok && t.segmented) fallback(t);
      } else if (t.dlId != null) {
        t.status = 'downloading';
        try { await dl('resume', t.dlId); }
        catch (e) { if (t.status === 'downloading') t.status = 'paused'; throw new Error('无法继续该下载'); }
      } else t.status = t.opening ? 'probing' : 'queued';
    }
    return { ok: true };
  } finally { delete t.controlling; persist(); pump(); }
}

async function stopMirrorSegments(match: (origin: string) => boolean): Promise<void> {
  var changed = [];
  for (var t of Array.from(segments.values())) {
    if (!t.mirrorOrigins?.some(match)) continue;
    segments.delete(t.id); t.mirrorRevoked = true; changed.push(t);
  }
  for (var t of changed) {
    if (t.blob) off({ type: 'seg-revoke', url: t.blob }).catch(function () {});
    try { await off({ type: 'seg-abort', id: t.id }); } catch (e) {}
    fallback(t);
  }
  for (var t of tasks) {
    if (t.status !== 'probing' || t.mirrorEpoch === mirrorRevision) continue;
    t.attempt = (t.attempt || 0) + 1; t.status = 'queued';
  }
  pump();
}

function mirrorEnabled(s: Settings): boolean { return !!(s.ghBoost || s.useMirrors); }
var saveChain: Promise<unknown> = Promise.resolve();
function saveAndNotify(patch?: Record<string, any>): Promise<{ settings: Settings }> {
  patch = Object.assign({}, patch || {});
  if (typeof patch.ghBoost === 'boolean' && typeof patch.useMirrors !== 'boolean') patch.useMirrors = patch.ghBoost;
  if (typeof patch.useMirrors === 'boolean' && typeof patch.ghBoost !== 'boolean') patch.ghBoost = patch.useMirrors;
  if (Array.isArray(patch.enabledMirrors)) { patch.poolCustomized = true; patch.enabledMirrors = cleanEnabledMirrors(patch.enabledMirrors); }
  if (patch.poolCustomized === false) patch.enabledMirrors = [];
  var work = saveChain.then(async function () {
    var before = allRoutes(await getSettings());
    var settings = await saveSettings(patch);
    var after = new Set(allRoutes(settings).map(function (r) { return r.prefix; }));
    var removed = new Set(before.filter(function (r) { return !after.has(r.prefix); }).map(function (r) { return siteBase(r.prefix); }));
    var set = poolOriginSet(settings);
    var poolRevoked = set ? set : null;
    if (!mirrorEnabled(settings) || !settings.segEnabled || removed.size || poolRevoked) {
      mirrorRevision++;
      await stopMirrorSegments(function (origin) {
        return !mirrorEnabled(settings) || !settings.segEnabled || removed.has(origin) || !!(poolRevoked && !poolRevoked.has(origin));
      });
    }
    await syncMirrorScript();
    var tabs = await chrome.tabs.query({ url: GITHUB_ORIGIN + '/*' }).catch(function () { return []; });
    for (var t of tabs) chrome.tabs.sendMessage(t.id!, { type: 'settings-updated', settings: pageSettings(settings) }, { frameId: 0 }).catch(function () {});
    pump(); return { settings: settings };
  });
  saveChain = work.catch(function () {}); return work;
}
function candidateKind(stats: Record<string, MirrorStatRecord>, origin: string, fallback: string): string {
  return stats[origin]?.web?.kind || fallback || 'path';
}
function poolSiteFor(origin: string, kind: string): Site | null {
  var base = siteBase(origin);
  return base ? { name: new URL(base).host, base: base, kind: kind === 'prefix' ? 'prefix' : 'path' } : null;
}
async function uiRoutes(): Promise<MirrorPoolState> {
  var s = await getSettings(), [cands, stored] = await Promise.all([candidatePool(), probeStorage()]);
  var stats = stored.stats || {};
  function pruneFresh() {
    var fresh = (stored.stats || {}), dirty = false;
    for (var k of Object.keys(fresh)) {
      var rec: MirrorStatRecord = fresh[k] || {};
      if (rec.web && !webStatFresh(rec.web)) { delete rec.web; dirty = true; }
      if (rec.pre && !preStatFresh(rec.pre)) { delete rec.pre; dirty = true; }
      if (rec.dl && !dlStatFresh(rec.dl)) { delete rec.dl; dirty = true; }
      if (!rec.web && !rec.pre && !rec.dl) { delete fresh[k]; dirty = true; }
    }
    if (dirty) stats = fresh;
    return dirty;
  }
  if (pruneFresh()) {
    var snap = stats;
    await mirrorStatStorage(function (live) {
      for (var k2 of Object.keys(live)) {
        var rec2: MirrorStatRecord = live[k2] || {};
        if (rec2.web && !webStatFresh(rec2.web)) delete rec2.web;
        if (rec2.pre && !preStatFresh(rec2.pre)) delete rec2.pre;
        if (rec2.dl && !dlStatFresh(rec2.dl)) delete rec2.dl;
        if (!rec2.web && !rec2.pre && !rec2.dl) delete live[k2];
      }
    });
  }
  var set = poolOriginSet(s);
  var candidates: MirrorRow[] = cands.map(function (c) {
    var enabled = c.authorized && (set ? set.has(c.origin) : true);
    return Object.assign({}, c, { enabled: enabled, web: stats[c.origin]?.web || null, pre: stats[c.origin]?.pre || null, dl: stats[c.origin]?.dl || null });
  });
  var sites = cands.filter(function (c) { return c.authorized; }).map(function (c) {
    return poolSiteFor(c.origin, candidateKind(stats, c.origin, c.knownKind ? c.kind : 'path'));
  });
  var siteRows: SiteProbeRow[] = candidates.filter(function (c) { return c.authorized && c.web; }).map(function (c): SiteProbeRow {
    var w = c.web!;
    return { name: c.host, base: c.origin, kind: w.kind || 'path', ok: !!w.ok, ms: w.ms, ttfb: w.ttfb || w.ms, code: w.code || 0, reason: w.reason || '', final: w.final || '', ts: w.ts };
  });
  siteRows.sort(function (a, b) { return (b.ok ? 1 : 0) - (a.ok ? 1 : 0) || a.ms - b.ms; });
  var siteProbe: SiteProbeEntry | null = siteRows.length ? { ts: siteRows[0].ts || Date.now(), list: siteRows } : null;
  var routes: RouteRow[] = [DIRECT].concat(cands.filter(function (c) { return c.inRoutes || c.authorized; }).map(function (c): RouteRow { return { name: c.name, prefix: c.prefix, authorized: c.authorized, enabled: c.enabled }; }));
  return { pool: POOL_INFO, settings: s, candidates: candidates, routes: routes, sites: sites, siteProbe: siteProbe };
}
// User confirmed a set of backups (and usually granted permissions for them in the UI).
async function poolSet(patch: Record<string, any>): Promise<MirrorPoolState> {
  var p: Record<string, any> = {};
  if (Array.isArray(patch.enabledMirrors)) {
    var clean = cleanEnabledMirrors(patch.enabledMirrors);
    var flags = await Promise.all(clean.map(function (o) { return hasOrigin(o); }));
    // Unauthorized origins can never serve traffic; keep them out of the stored pool.
    p.enabledMirrors = clean.filter(function (_, i) { return flags[i]; });
    p.poolCustomized = true;
  }
  if (typeof patch.enabled === 'boolean') { p.useMirrors = patch.enabled; p.ghBoost = patch.enabled; }
  var saved = await saveAndNotify(p);
  return Object.assign({}, saved, await uiRoutes());
}
async function enabledPoolSites(s: Settings, stats?: Record<string, MirrorStatRecord> | null): Promise<Site[]> {
  var set = poolOriginSet(s), cands = await candidatePool(), out: Array<Site | null> = [];
  for (var c of cands) {
    if (!c.authorized) continue;
    if (set ? set.has(c.origin) : true) out.push(poolSiteFor(c.origin, candidateKind(stats || (await probeStorage()).stats || {}, c.origin, c.knownKind ? c.kind : 'path')));
  }
  return out.filter(function (site): site is Site { return !!site; });
}
function siteReason(r: { reason?: string; err?: string; final?: string } | null | undefined): string {
  var reason = r?.reason || r?.err || '';
  if (reason === 'redirect') return '跳转到 ' + (r?.final || '其他站点');
  if (reason === 'timeout') return '连接超时';
  if (reason === 'dead') return '无法连接';
  if (reason === 'rate-limit') return '限流页';
  if (reason === 'not-github') return '返回的不是 GitHub 页面';
  if (reason === 'unauthorized') return '未授权或已关闭';
  if (reason === 'not-html') return '返回的不是网页';
  if (reason === 'range') return '不支持分片';
  if (reason === 'html') return '返回网页';
  if (reason === 'truncated') return '提前结束';
  if (reason.startsWith('http:')) return 'HTTP ' + reason.slice(5);
  return '不可用';
}
function candidateWebStillOk(origin: unknown): boolean | Promise<boolean> {
  var base = siteBase(origin);
  if (!base) return false;
  try { if (UNSAFE_SITE_HOSTS.includes(new URL(base).hostname)) return false; } catch (e) { return false; }
  return hasOrigin(base);
}
async function siteStillAvailable(site: Site | null | undefined): Promise<boolean> {
  return candidateWebStillOk(site?.base);
}
async function siteStillAuthorized(site: Site | null | undefined): Promise<boolean> {
  var s = await getSettings();
  if (!mirrorEnabled(s)) return false;
  var base = siteBase(site?.base);
  if (!base || !poolAllows(s, base)) return false;
  return candidateWebStillOk(base);
}
async function probeSiteOne(site: Site, githubPath?: string, guard?: () => boolean | Promise<boolean>): Promise<SiteProbeRow> {
  var t0 = Date.now(), perfStart = performance.now(), c = new AbortController(), timer = setTimeout(function () { c.abort(); }, 4500);
  var base = siteBase(site?.base), code = 0, ttfb = 0, target = '';
  function result(reason: string, final?: string): SiteProbeRow {
    return { name: site.name, base: base, kind: site.kind, ok: !reason, ms: Date.now() - t0, ttfb: ttfb || Math.max(1, Date.now() - t0), code: code, reason: reason, final: final || target || '' };
  }
  try {
    if (!base) throw new Error('镜像地址无效');
    if (guard && !await guard()) { ttfb = Math.round(performance.now() - perfStart); return result('unauthorized'); }
    target = siteUrl(site, typeof githubPath === 'string' && githubPath ? githubPath : (GITHUB_ORIGIN + '/octocat/Hello-World'));
    var res = await fetch(target, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
      redirect: 'error', signal: c.signal });
    ttfb = Math.max(1, Math.round(performance.now() - perfStart));
    code = res.status;
    var finalUrl: URL | null = null;
    try { finalUrl = new URL(res.url); } catch (e) {}
    if (!finalUrl || finalUrl.origin !== base) {
      await res.body?.cancel();
      return result('redirect', finalUrl?.href || '');
    }
    // A mirror homepage (e.g. gh-proxy.com / kkgithub.com) is not the requested repository page.
    var expectedUrl = new URL(target), actualPath = decodeURIComponent(finalUrl.pathname).replace(/\/+$/, '') || '/';
    var expectedPath = expectedUrl.pathname.replace(/\/+$/, '') || '/';
    var okPath = actualPath === expectedPath || actualPath === '/https://github.com' + expectedPath;
    if (!okPath) {
      await res.body?.cancel();
      return result('redirect', finalUrl.href);
    }
    if (!res.ok) {
      await res.body?.cancel();
      return result('http:' + code);
    }
    var ct = (res.headers.get('content-type') || '').toLowerCase();
    if (ct && !ct.includes('text/html')) {
      await res.body?.cancel();
      return result('not-html');
    }
    var text = '', reader = res.body?.getReader(), dec = new TextDecoder();
    if (reader) {
      for (var i = 0; i < 4 && text.length < 65536; i++) {
        var part = await reader.read();
        if (part.done) break;
        text += dec.decode(part.value, { stream: true });
      }
      try { await reader.cancel(); } catch (e) {}
    } else text = String(await res.text()).slice(0, 65536);
    var limited = /too many requests|rate limit exceeded|请求过于频繁|访问过于频繁|访问人数过多/i.test(text.slice(0, 1200));
    return result(limited ? 'rate-limit' : (LOOKS_GITHUB.test(text) ? '' : 'not-github'));
  } catch (e: any) {
    ttfb = Math.max(1, Math.round(performance.now() - perfStart));
    return result(e?.name === 'AbortError' ? 'timeout' : 'dead');
  } finally { clearTimeout(timer); }
}
async function probeCandidateWeb(cand: any, githubPath?: string, guard?: () => boolean | Promise<boolean>): Promise<SiteProbeRow> {
  var base = siteBase(cand?.base || cand?.origin || cand);
  if (!base) return { base: '', kind: 'path', ok: false, reason: 'invalid', ms: 0, ttfb: 0, code: 0, final: '' };
  var name = new URL(base).host;
  var stats = (await probeStorage()).stats || {};
  var knownKind = cand?.kind && cand.kind !== 'auto' ? cand.kind : (stats[base]?.web?.kind || (cand?.knownKind ? cand.kind : null));
  var kinds: SiteKind[] = knownKind ? [knownKind, knownKind === 'path' ? 'prefix' : 'path'] : (cand?.inSites && !cand?.inRoutes ? ['path', 'prefix'] : ['prefix', 'path']);
  var target = typeof githubPath === 'string' && githubPath ? githubPath : GITHUB_ORIGIN + '/octocat/Hello-World';
  var isDefault = target.endsWith('/octocat/Hello-World');
  var last: SiteProbeRow | null = null;
  for (var kind of kinds) {
    var site: Site = { name: name, base: base, kind: kind };
    last = await probeSiteOne(site, target, guard);
    if (last.ok) return Object.assign({}, last, { kind: kind });
    if (last.reason === 'timeout' || last.reason === 'dead' || last.reason === 'unauthorized') return last;
  }
  if (isDefault && (!guard || await guard())) {
    for (var k2 of kinds) {
      last = await probeSiteOne({ name: name, base: base, kind: k2 }, GITHUB_ORIGIN + '/github/docs', guard);
      if (last.ok) return Object.assign({}, last, { kind: k2 });
      if (last.reason === 'timeout' || last.reason === 'dead' || last.reason === 'unauthorized') return last;
    }
  }
  return last || { name: name, base: base, kind: kinds[0], ok: false, reason: 'dead', ms: 0, ttfb: 0, code: 0, final: '' };
}
function precheckCandidate(origin: unknown): Promise<PrecheckResult> {
  var base = siteBase(origin);
  if (!base) return Promise.resolve({ ok: false, ms: 0, reason: 'invalid' });
  var c = new AbortController(), timer = setTimeout(function () { c.abort(); }, 4000), start = performance.now();
  return (async function (): Promise<PrecheckResult> {
    try {
      var res = await fetch(base + '/octocat/Hello-World', {
        mode: 'no-cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: c.signal
      });
      var ms = Math.max(1, Math.round(performance.now() - start));
      return { ok: true, ms: ms, opaque: res.type === 'opaque' };
    } catch (e: any) {
      return { ok: false, ms: Math.max(1, Math.round(performance.now() - start)), reason: e?.name === 'AbortError' ? 'timeout' : 'dead' };
    } finally { clearTimeout(timer); }
  })();
}
function runPool<T, R>(items: T[], size: number, fn: (item: T, i: number) => Promise<R>): Promise<R[]> {
  var out = new Array<R>(items.length), index = 0, n = Math.max(1, Math.min(size, items.length));
  if (!items.length) return Promise.resolve([]);
  return Promise.all(Array.from({ length: n }, async function (): Promise<void> {
    while (index < items.length) { var i = index++; out[i] = await fn(items[i], i); }
  })).then(function () { return out; });
}
function matchedSiteReport(entry: SiteProbeEntry | null | undefined, sites: Site[]): SiteProbeReport | null {
  var report = freshReport(entry, true);
  if (!report || report.list.length !== sites.length) return null;
  var list = report.list;
  return sites.every(function (site) {
    return list.some(function (r) { return r?.base === site.base && r.kind === site.kind; });
  }) ? report : null;
}
async function authorizedSites(): Promise<Site[]> {
  var s = await getSettings();
  return enabledPoolSites(s);
}
async function probeSites(force: boolean): Promise<SiteProbeReport> {
  var sites = await authorizedSites();
  if (!sites.length) return { list: [] };
  var stats: Record<string, MirrorStatRecord> = (await probeStorage()).stats || {};
  if (!force) {
    var cached = matchedSiteReport((await probeStorage()).site, sites);
    if (cached) return cached;
    var cachedList: SiteProbeRow[] = [];
    for (var site of sites) {
      var w = stats[site.base]?.web;
      if (!webStatFresh(w) || w!.kind !== site.kind) { cachedList = []; break; }
      cachedList.push(Object.assign({}, site, { ok: !!w!.ok, ms: w!.ms, ttfb: w!.ttfb || w!.ms, code: w!.code || 0, reason: w!.reason || '', final: w!.final || '' }));
    }
    if (cachedList.length) {
      cachedList.sort(function (a, b) { if (a.ok !== b.ok) return a.ok ? -1 : 1; return a.ms - b.ms; });
      return { ts: stats[sites[0].base]?.web?.ts || Date.now(), expiresAt: Date.now() + SITE_PROBE_TTL, list: cachedList, cached: true };
    }
  }
  var list = await Promise.all(sites.map(async function (site): Promise<SiteProbeRow> {
    var r = await probeCandidateWeb(site, GITHUB_ORIGIN + '/octocat/Hello-World', function () { return siteStillAvailable(site); });
    return Object.assign({}, site, r, { ms: r.ms });
  }));
  list.sort(function (a, b) { if (a.ok !== b.ok) return a.ok ? -1 : 1; return a.ms - b.ms; });
  var entry: SiteProbeEntry = { ts: Date.now(), list: list }, report = matchedSiteReport(entry, await authorizedSites());
  if (!report) throw new Error('镜像地址或授权已变化，请重新检测');
  await probeStorage(function (state) { state.site = entry; });
  await mirrorStatStorage(function (stats) {
    for (var r of list) stats[r.base] = Object.assign({}, stats[r.base], { web: { ok: r.ok, ms: r.ms, ttfb: r.ttfb || r.ms, kind: r.kind, reason: r.reason || '', code: r.code || 0, final: r.final || '', ts: entry.ts } });
  });
  return report;
}
// Main unified speed test: probes EVERY candidate, not only already-granted ones.
// Unauthorized origins get an anonymous no-cors reachability/TTFB pre-check.
// Authorized origins get full GitHub page validation and (when an asset is available) Range speed tests.
async function probePool(input?: Record<string, any>): Promise<ProbePoolReply> {
  input = input || {};
  var all = await candidatePool(), targets: MirrorRow[] = all;
  if (Array.isArray(input.origins) && input.origins.length) {
    var wanted = new Set<string>(input.origins.map(siteBase).filter(Boolean));
    targets = all.filter(function (c) { return wanted.has(c.origin); });
  }
  var githubPath = '', force = input.force !== false, wantDl = input.download !== false;
  var repoCheck: Promise<boolean> = typeof input.repo === 'string' && repoId(input.repo) ? isPublicRepo(repoId(input.repo)) : Promise.resolve(false);
  var hasAnyAuth = targets.some(function (c) { return c.authorized; });
  var dlAssetPromise: Promise<ReleaseAsset | null> = wantDl && hasAnyAuth ? (async function (): Promise<ReleaseAsset | null> {
    if (input.url && cleanAssetUrl(input.url)) {
      var exact = await verifiedPublicAsset(cleanAssetUrl(input.url));
      if (exact?.size && exact.digest && exact.size <= PROBE_DL_CAP) return exact;
    }
    return defaultProbeAsset();
  })() : Promise.resolve(null);
  var [repoPublic, dlAsset] = await Promise.all([repoCheck, dlAssetPromise]);
  if (repoPublic) githubPath = GITHUB_ORIGIN + '/' + repoId(input.repo);
  // MV3 service workers idle out after ~30s without extension API calls; probing is mostly fetch.
  var keepAlive = setInterval(function () { try { chrome.runtime.getPlatformInfo().catch(function () {}); } catch (e) {} }, 20000);
  var results: MirrorRow[];
  try {
    results = await runPool(targets, 6, async function (c): Promise<MirrorRow> {
      var authorized = false, rec: MirrorStatRecord = {}, saveErr = '';
      try {
        authorized = await hasOrigin(c.origin);
        var st = (await probeStorage()).stats || {};
        if (!authorized) {
          if (!force && preStatFresh(st[c.origin]?.pre)) rec.pre = st[c.origin].pre;
          else {
            var pre = await precheckCandidate(c.origin);
            rec.pre = Object.assign({}, pre, { ts: Date.now() });
          }
        } else {
          if (!force && webStatFresh(st[c.origin]?.web) && st[c.origin].web!.kind) {
            rec.web = st[c.origin].web!;
          } else {
            var web = await probeCandidateWeb(Object.assign({}, c, { kind: c.knownKind ? c.kind : 'auto' }), githubPath, function () { return hasOrigin(c.origin); });
            rec.web = Object.assign({}, web, { ok: !!web.ok, kind: web.kind || 'path', ms: web.ms, ttfb: web.ttfb || web.ms, reason: web.reason || '', code: web.code || 0, final: web.final || '', ts: Date.now() });
          }
          if (dlAsset?.size && dlAsset.digest && dlAsset.size <= PROBE_DL_CAP) {
            if (!force && dlStatFresh(st[c.origin]?.dl)) rec.dl = st[c.origin].dl!;
            else {
              var d = await probeOne({ name: c.name, prefix: c.prefix }, dlAsset.url, dlAsset.size).catch(function () { return { ok: false, bps: 0, ms: 0, code: 0, err: 'dead' }; });
              rec.dl = { ok: !!d.ok, bps: d.bps || 0, ms: d.ms || 0, code: d.code || 0, err: d.err || '', ts: Date.now() };
            }
          }
        }
        // One read-merge-write per origin so every finished row is durable even if the worker dies mid-run.
        var patchRec: MirrorStatRecord = {};
        if (rec.pre) patchRec.pre = rec.pre;
        if (rec.web) patchRec.web = rec.web;
        if (rec.dl) patchRec.dl = rec.dl;
        if (Object.keys(patchRec).length) {
          try { await mirrorStatStorage(function (stats) { stats[c.origin] = Object.assign({}, stats[c.origin], patchRec); }); }
          catch (e: any) { saveErr = e?.message || 'storage-failed'; }
        }
      } catch (e: any) {
        // Never drop a row silently: keep an explicit failure record instead of omitting the origin.
        if (authorized) rec.web = rec.web || { ok: false, kind: c.knownKind ? c.kind : 'path', ms: 0, ttfb: 0, reason: 'dead', code: 0, final: '', ts: Date.now() };
        else rec.pre = rec.pre || { ok: false, ms: 0, reason: 'dead', ts: Date.now() };
        saveErr = saveErr || e?.message || 'probe-failed';
      }
      return {
        origin: c.origin, base: c.origin, prefix: c.prefix, host: c.host, name: c.name,
        kind: rec.web?.kind || (c.knownKind ? c.kind : 'path'), knownKind: c.knownKind, inRoutes: c.inRoutes, inSites: c.inSites,
        authorized: authorized, enabled: c.enabled,
        web: rec.web || null, pre: rec.pre || null, dl: rec.dl || null,
        saveError: saveErr || ''
      };
    });
  } finally { clearInterval(keepAlive); }
  results = results.filter(function (r): r is MirrorRow { return !!r; });
  results.sort(function (a, b) { return scoreOf(b) - scoreOf(a) || rowMs(a) - rowMs(b); });
  return { list: results, ts: Date.now(), dlAttempted: !!(wantDl && hasAnyAuth), dlMeasured: !!dlAsset?.size && dlAsset.size <= PROBE_DL_CAP };
}
var PROBE_DL_CAP = 64 * 1048576;
function rowMs(x: MirrorRow): number { return (x.web?.ok ? (x.web.ttfb || x.web.ms) : 0) || (x.pre?.ok ? x.pre.ms : 0) || x.dl?.ms || 999999; }
function scoreOf(x: MirrorRow): number {
  if (x.web?.ok && x.dl?.ok) return 4;
  if (x.web?.ok) return 3;
  if (x.pre?.ok) return 2;
  if (x.dl?.ok) return 1;
  return 0;
}
async function syncMirrorScript(): Promise<boolean> {
  if (!chrome.scripting?.registerContentScripts) return false;
  try { await chrome.scripting.unregisterContentScripts({ ids: [MIRROR_SCRIPT_ID] }); } catch (e) {}
  try {
    var s = await getSettings();
    if (!mirrorEnabled(s)) return true;
    var pool = await enabledPoolSites(s), matches: string[] = [];
    for (var site of pool) if (await hasOrigin(site.base)) matches.push(mirrorPermissionPattern(site.base));
    if (!matches.length) return true;
    var spec: chrome.scripting.RegisteredContentScript = { id: MIRROR_SCRIPT_ID, matches: matches, js: ['src/common.js', 'src/mirror.js'], runAt: 'document_start' };
    try { await chrome.scripting.registerContentScripts([Object.assign({ persistAcrossSessions: true }, spec)]); }
    catch (e) { await chrome.scripting.registerContentScripts([spec]); }
    return true;
  } catch (e) { return false; }
}
async function poolStillUsable(s: Settings, origin: unknown): Promise<boolean> {
  var base = siteBase(origin);
  return !!base && mirrorEnabled(s) && poolAllows(s, base) && await candidateWebStillOk(base);
}
async function chooseMirrorFor(repo: string, targetUrl: string, guard: () => boolean | Promise<boolean>) {
  var s = await getSettings();
  if (!mirrorEnabled(s)) throw new Error('请先开启 GitHub 国内访问');
  var pool = await enabledPoolSites(s), stats: Record<string, MirrorStatRecord> = (await probeStorage()).stats || {};
  if (!pool.length) throw new Error('备用池为空：请先点击「测速」，勾选可用线路并授权加入备用');
  if (!await isPublicRepo(repo)) throw new Error('GitHub 官方匿名接口未确认此仓库公开，未将地址发给镜像');
  var pinnedOrigin = siteBase(s.ghSite), pinned: Site | null = pinnedOrigin ? (pool.find(function (x) { return x.base === pinnedOrigin; }) || null) : null;
  // Also honour a legacy explicit ghSite even if enabledMirrors was set to a narrower list.
  if (!pinned && pinnedOrigin && !poolOriginSet(s) && await poolStillUsable(s, pinnedOrigin)) pinned = poolSiteFor(pinnedOrigin, candidateKind(stats, pinnedOrigin, 'path'));
  var chosen: Site | null = null, chosenKind = pinned?.kind || 'path', failed: string[] = [];
  if (pinned) {
    var pr = await probeCandidateWeb(Object.assign({}, pinned, { kind: pinned.kind }), targetUrl, function () { return siteStillAuthorized(pinned); });
    if (pr.ok) { chosen = poolSiteFor(pinned.base, pr.kind as SiteKind); chosenKind = pr.kind as SiteKind; }
    else failed.push(pinned.name + '（' + siteReason(pr) + '）');
  }
  if (!chosen && await guard()) {
    var rest = pool.filter(function (x) { return !pinned || x.base !== pinned.base; });
    var results = await runPool(rest, 4, async function (site) {
      return { site: site, r: await probeCandidateWeb(site, targetUrl, function () { return siteStillAuthorized(site); }) };
    });
    var okList: Array<{ site: Site; r: SiteProbeRow }> = [];
    for (var x of results) {
      if (x?.r.ok) okList.push(x); else if (x) failed.push(x.site.name + '（' + siteReason(x.r) + '）');
    }
    // Automatic selection strictly picks the lowest-latency healthy mirror in the backup pool.
    okList.sort(function (a, b) { return (a.r.ttfb || a.r.ms) - (b.r.ttfb || b.r.ms) || a.r.ms - b.r.ms; });
    if (okList.length) { chosen = poolSiteFor(okList[0].site.base, okList[0].r.kind as SiteKind); chosenKind = okList[0].r.kind as SiteKind; }
  }
  if (!chosen) throw new Error('镜像站均不可用：' + failed.join('、'));
  var finalSettings = await getSettings();
  if (!await guard() || !mirrorEnabled(finalSettings) || finalSettings.ghSite !== s.ghSite || !await poolStillUsable(finalSettings, chosen.base) || !await hasOrigin(chosen.base)) {
    throw new Error('镜像设置或域名授权已更改，请重试');
  }
  await syncMirrorScript();
  var navSettings = await getSettings();
  if (!await guard() || !mirrorEnabled(navSettings) || navSettings.ghSite !== s.ghSite || !await poolStillUsable(navSettings, chosen.base) || !await hasOrigin(chosen.base)) {
    throw new Error('镜像设置或域名授权已更改，请重试');
  }
  if (navSettings.ghSiteCache !== chosen.base) await saveAndNotify({ ghSiteCache: chosen.base });
  return { chosen: chosen, kind: chosenKind, fallback: !!pinned && chosen.base !== pinned.base };
}
async function openMirror(input: unknown, tabId?: unknown) {
  var repo = repoId(input), s = await getSettings();
  if (!repo || !mirrorEnabled(s)) throw new Error('请先输入仓库，并在顶部开启 GitHub 国内访问');
  var targetUrl = GITHUB_ORIGIN + '/' + repo;
  var guard = async function () { return true; };
  var reuseTab = false;
  if (Number.isSafeInteger(tabId)) {
    var currentUrl = await failedNavUrl(tabId as number);
    var originUrl = cleanGithubUrl(currentUrl);
    if (originUrl && sameRepo(repoId(originUrl), repo)) {
      reuseTab = true;
      guard = async function () {
        var url = await failedNavUrl(tabId as number);
        return url === currentUrl || (!!cleanGithubUrl(url) && sameRepo(repoId(url), repo));
      };
    }
  }
  var picked = await chooseMirrorFor(repo, targetUrl, guard);
  var mirrorUrl = siteUrl(picked.chosen, targetUrl);
  var reused = false;
  if (reuseTab && await guard() && !autoFallbackAt.has(tabId as number)) {
    try { await chrome.tabs.update(tabId as number, { url: mirrorUrl }); reused = true; } catch (e) {}
  }
  if (!reused) await chrome.tabs.create({ url: mirrorUrl });
  return { ok: true, site: { name: picked.chosen.name, base: picked.chosen.base, kind: picked.kind }, fallback: picked.fallback, reused: reused };
}
async function autoMirrorFallback(details: chrome.webNavigation.WebNavigationFramedErrorCallbackDetails): Promise<void> {
  if (details.frameId !== 0 || details.tabId < 0) return;
  var netError = String(details.error || '');
  if (!netError || netError === 'net::ERR_ABORTED') return;
  var url = details.url || '';
  if (!url.startsWith(GITHUB_ORIGIN + '/')) return;
  var cleanUrl = cleanGithubUrl(url);
  if (!cleanUrl || ASSET_PATH.test(cleanUrl) || sensitiveGithubPath(new URL(cleanUrl).pathname)) return;
  var repo = repoId(cleanUrl);
  if (!repo) return;
  failedNavs.set(details.tabId, { url: cleanUrl, ts: Date.now() });
  var s = await getSettings();
  if (!mirrorEnabled(s)) return;
  var now = Date.now(), last = autoFallbackAt.get(details.tabId) || 0;
  if (now - last < AUTO_FALLBACK_TTL) return;
  autoFallbackAt.set(details.tabId, now);
  try {
    var guard = async function (): Promise<boolean> {
      var current = await failedNavUrl(details.tabId);
      return current === cleanUrl || (!!cleanGithubUrl(current) && sameRepo(repoId(current), repo));
    };
    if (!await guard()) return;
    var picked = await chooseMirrorFor(repo, cleanUrl, guard);
    if (!await guard()) return;
    var finalSettings = await getSettings();
    if (!mirrorEnabled(finalSettings) || !await poolStillUsable(finalSettings, picked.chosen.base) || !await guard()) {
      autoFallbackAt.delete(details.tabId); return;
    }
    await chrome.tabs.update(details.tabId, { url: siteUrl(picked.chosen, cleanUrl) });
  } catch (e: any) {
    if (autoFallbackAt.get(details.tabId) === now) autoFallbackAt.delete(details.tabId);
  }
}
chrome.webNavigation?.onErrorOccurred?.addListener(function (details) {
  failedNavs.set(details.tabId, { url: details.url || '', ts: Date.now() });
  ready.then(function () { return autoMirrorFallback(details); }).catch(function () {});
});
function mapMirrorUrl(site: Site, githubUrl: string): string {
  return siteUrl(site, githubUrl);
}
async function mirrorViewer(url: string, s: Settings): Promise<{ original: string; site: Site }> {
  var origin = '';
  try { origin = new URL(url).origin; } catch (e) {}
  if (!origin || !await hasOrigin(origin)) throw new Error('当前页面不是已授权的 GitHub 镜像页');
  var pool = (await enabledPoolSites(s)).filter(function (site) { return site.base === origin; });
  var extra = [poolSiteFor(origin, 'path'), poolSiteFor(origin, 'prefix')].filter(function (site): site is Site { return !!site; });
  var candidates: Site[] = pool.concat(extra), seen = new Set<string>();
  for (var site of candidates) {
    var tag = site.base + '|' + site.kind;
    if (seen.has(tag)) continue;
    seen.add(tag);
    var original = githubFromMirror(url, [site]);
    if (original) return { original: original, site: site };
  }
  throw new Error('当前页面不是可识别的 GitHub 镜像页');
}
async function requireMirrorPage(url: string, s: Settings): Promise<{ original: string; site: Site }> {
  var page = await mirrorViewer(url, s);
  var path = new URL(page.original).pathname;
  var decodedPath = decodedGithubPath(path);
  if (!decodedPath) throw new Error('GitHub 路径编码无效，请返回官方站点');
  if (ASSET_PATH.test(decodedPath)) throw new Error('附件页面请使用下载队列');
  if (sensitiveGithubPath(path)) throw new Error('账号和敏感页面请返回 GitHub 官方站点');
  if (!await isPublicRepo(repoId(page.original))) throw new Error('GitHub 官方匿名接口未确认此仓库公开');
  return page;
}
async function mirrorSwitch(pageUrl: string) {
  var s = await getSettings();
  if (!mirrorEnabled(s)) throw new Error('未开启网页镜像');
  var page = await requireMirrorPage(pageUrl, s), current = new URL(pageUrl).origin;
  // Keep the repository path, but do not forward a source query or fragment to another provider.
  var target = new URL(page.original);
  target.search = ''; target.hash = '';
  var switchUrl = target.href;
  var candidates = (await enabledPoolSites(s)).filter(function (site) { return site.base !== current; });
  if (!candidates.length) throw new Error('备用池里暂时没有其它已启用的镜像');
  var results = await runPool(candidates, 4, async function (site) {
    return { site: site, r: await probeCandidateWeb(site, switchUrl, function () { return siteStillAuthorized(site); }) };
  });
  var ok = results.filter(function (x) { return x.r.ok; }).sort(function (a, b) {
    return (a.r.ttfb || a.r.ms) - (b.r.ttfb || b.r.ms) || a.r.ms - b.r.ms;
  });
  if (!ok.length) throw new Error('暂时没有其他可用镜像');
  var next = poolSiteFor(ok[0].site.base, ok[0].r.kind)!;
  var finalSettings = await getSettings();
  if (!mirrorEnabled(finalSettings) || !await poolStillUsable(finalSettings, next.base) || !await hasOrigin(next.base)) throw new Error('镜像设置或域名授权已更改，请重试');
  if (s.ghSiteCache !== next.base) await saveAndNotify({ ghSiteCache: next.base });
  var navSettings = await getSettings();
  if (!mirrorEnabled(navSettings) || !await poolStillUsable(navSettings, next.base) || !await hasOrigin(next.base) || !await mirrorViewer(pageUrl, navSettings)) {
    throw new Error('镜像设置或域名授权已更改，请重试');
  }
  return { ok: true, site: { name: next.name, base: next.base, kind: next.kind }, url: mapMirrorUrl(next, switchUrl) };
}
async function mirrorEnqueue(m: Record<string, any>, v: Viewer) {
  var s = await getSettings();
  if (!mirrorEnabled(s)) throw new Error('未开启网页镜像');
  var page = await mirrorViewer(v.url!, s);
  var asset = cleanAssetUrl(m.url), repo = repoId(page.original);
  if (!asset) throw new Error('附件地址无效');
  if (!repo || !sameRepo(repo, assetRepo(asset))) throw new Error('只能下载当前仓库的公开附件');
  if (!await isPublicRepo(repo)) throw new Error('GitHub 官方匿名接口未确认此仓库公开');
  var pub = await verifiedPublicAsset(asset);
  if (!pub) throw new Error('GitHub 官方匿名接口未确认此附件公开');
  var finalSettings = await getSettings();
  if (!mirrorEnabled(finalSettings) || !await mirrorViewer(v.url!, finalSettings)) {
    throw new Error('镜像设置或域名授权已更改，请重试');
  }
  return enqueue([{ url: asset, size: pub.size }], { role: 'ui' });
}
async function openSource(input: unknown, tabId: unknown) {
  var url = cleanGithubUrl(input);
  if (!url) throw new Error('没有可返回的 GitHub 源站地址');
  if (Number.isInteger(tabId)) {
    var tab = await chrome.tabs.get(tabId as number).catch(function () { return null; });
    if (tab?.url) {
      var s = await getSettings();
      if (githubFromMirror(tab.url, allSites(s))) {
        try { await chrome.tabs.update(tabId as number, { url: url }); return { ok: true, reused: true }; }
        catch (e) {}
      }
    }
  }
  await chrome.tabs.create({ url: url }); return { ok: true, reused: false };
}
async function allowedRoutesForProbe(asset: ReleaseAsset): Promise<RouteChoice[]> {
  var s = await getSettings();
  var routes = allRoutes(s);
  var extra = await grantedMirrorOrigins();
  for (var origin of extra) if (!routes.some(function (r) { return siteBase(r.prefix) === origin; })) routes.push({ name: new URL(origin).host, prefix: origin + '/' });
  var flags = await Promise.all(routes.map(function (r) { return hasOrigin(r.prefix); }));
  return [DIRECT].concat(routes.filter(function (_, i) { return flags[i]; }));
}
function defaultProbeAsset(): Promise<ReleaseAsset | null> {
  return onceApi('default-probe-asset', async function (): Promise<ReleaseAsset | null> {
    // Pick a recent official release whose assets carry GitHub sha256 digests; hardcoded tags go stale.
    for (var repo of ['cli/cli', 'notepad-plus-plus/notepad-plus-plus', 'BurntSushi/ripgrep']) {
      try {
        var out = await listReleases(repo, false, false);
        var rels = (out?.releases || []).filter(function (r) { return !r.prerelease; }).slice(0, 3);
        for (var rel of rels) {
          var file = rel.assets.find(function (a) { return a.digest && a.size > PROBE_BYTES && a.size <= PROBE_DL_CAP && /\.(?:tar\.gz|zip|deb|rpm|exe)$/.test(a.name); }) ||
            rel.assets.find(function (a) { return a.digest && a.size > PROBE_BYTES && a.size <= PROBE_DL_CAP; });
          if (file) return file;
        }
      } catch (e) {}
    }
    return null;
  });
}
async function dispatch(m: any, v: Viewer): Promise<any> {
  if (v.role === 'off') return segmentResult(m);
  switch (m.type) {
    case 'ping': return { ok: true, version: APP_INFO.version };
    case 'page-settings': return { settings: pageSettings(await getSettings()) };
    case 'settings': return { settings: await getSettings(), configured: !!await storedToken() };
    case 'save-settings': return saveAndNotify(m.patch);
    case 'token-set': return changeToken(m.token);
    case 'list-releases': return listReleases(m.repo, true, !!m.force);
    case 'list-assets': return listAssets(m.repo, m.tag, true);
    case 'release-counts': {
      if (!v.releases || !v.repo || !cleanTag(m.tag) || !sameRepo(v.repo, m.repo) || !(await getSettings()).downloadCount) return { assets: [] };
      var rel = await publicRelease(v.repo, m.tag);
      return { limitedUntil: Date.now() < publicRetryAt ? publicRetryAt : 0,
        assets: rel ? rel.assets.map(function (a) { return { name: a.name, url: a.url, downloads: a.downloads }; }) : [] };
    }
    case 'enqueue': return enqueue(m.items, v);
    case 'state': {
      var rows = tasks.filter(function (t) { return own(t.url, v); });
      return { tasks: rows.map(taskView), pending: pending(rows), histVer: logVersion, historyTotal: Object.values(log).filter(function (r) { return own(r.url, v); }).length };
    }
    case 'history': {
      var hist: Record<string, number> = {};
      for (var u of Array.isArray(m.urls) ? m.urls.slice(0, 1000) : []) {
        var url = cleanAssetUrl(u), h = log[keyOf(url)]; if (h && own(url, v)) hist[url] = h.ts;
      }
      return { hist: hist, ver: logVersion };
    }
    case 'clear-history': log = {}; logVersion++; await chrome.storage.local.set({ studioHistory: {} }); return { ok: true };
    case 'pause-task': case 'resume-task': case 'cancel-task': return control(tasks.find(function (t) { return t.id === m.id && own(t.url, v); }), m.type);
    case 'open-options': await chrome.runtime.openOptionsPage(); return { ok: true };
    case 'routes': return uiRoutes();
    case 'refresh-pool': return loadRoutePool();
    case 'probe': {
      var pub: ReleaseAsset | null = null, targetUrl = cleanAssetUrl(m.url);
      if (targetUrl) pub = await verifiedPublicAsset(targetUrl);
      if (!pub?.size) {
        var fallbackAsset = await defaultProbeAsset();
        if (!fallbackAsset) throw new Error('未能从 GitHub 官方获取公开测速目标，请检查网络');
        targetUrl = fallbackAsset.url; pub = fallbackAsset;
      }
      return await measure(targetUrl, pub, await allowedRoutesForProbe(pub), true);
    }
    case 'probe-sites': return probeSites(!!m.force);
    case 'probe-pool': return probePool(m);
    case 'pool-set': return poolSet(m);
    case 'open-mirror': return openMirror(m.repo, m.tabId);
    case 'open-source': return openSource(m.url, m.tabId);
    case 'mirror-switch': return mirrorSwitch(v.url!);
    case 'mirror-enqueue': return mirrorEnqueue(m, v);
    default: return { error: '该操作不可用' };
  }
}
function bgDispatch(m: any, sender: chrome.runtime.MessageSender, respond: (response?: any) => void): boolean {
  if (!m || typeof m.type !== 'string' || m.target === 'offscreen') return false;
  var v = viewerOf(sender);
  if (!v || (v.role === 'off' ? !SEG.has(m.type) : SEG.has(m.type)) ||
      (v.role === 'page' && !PAGE.has(m.type)) || (v.role === 'mirror' && !MIRROR.has(m.type))) {
    respond({ error: '此页面无权发起该操作' }); return false;
  }
  ready.then(function () { return dispatch(m, v!); }).then(respond, function (e: any) { respond({ error: e?.message || '操作未完成' }); });
  return true;
}
chrome.runtime.onMessage.addListener(bgDispatch);
chrome.permissions.onRemoved.addListener(function (change) {
  var origins = change.origins || [];
  if (!origins.length) return;
  mirrorRevision++;
  ready.then(async function () {
    var removedSet = new Set<string>(origins.map(function (o) { return siteBase(o.replace(/\/\*$/, '')); }).filter(Boolean));
    var current = await getSettings();
    if (current.enabledMirrors.some(function (o) { return removedSet.has(o); })) {
      await saveAndNotify({ enabledMirrors: current.enabledMirrors.filter(function (o) { return !removedSet.has(o); }) });
    }
    if (current.ghSite && removedSet.has(current.ghSite)) await saveAndNotify({ ghSite: '' });
    var activeOrigins = new Set(Array.from(segments.values()).flatMap(function (t) { return t.mirrorOrigins || []; }));
    var revoked = new Set<string>();
    await Promise.all(Array.from(activeOrigins, async function (origin) { if (!await hasOrigin(origin)) revoked.add(origin); }));
    await stopMirrorSegments(function (origin) { return revoked.has(origin); });
    await syncMirrorScript();
  }).catch(function () {});
});
chrome.permissions.onAdded?.addListener(function () {
  ready.then(function () { return syncMirrorScript(); }).catch(function () {});
});
chrome.alarms?.onAlarm?.addListener(function (alarm) {
  if (alarm.name === PROBE_ALARM) probeStorage(null, true).catch(function () {});
});
chrome.downloads.onDeterminingFilename.addListener(function (item, suggest) {
  var path = active.get(item.id)?.path;
  var blobUrl = typeof item.url === 'string' && item.url.startsWith('blob:' + ROOT);
  var filename = path || (blobUrl ? fileNames.get(item.url) : item.byExtensionId === chrome.runtime.id && fileNames.get(item.url));
  if (filename) suggest({ filename: filename, conflictAction: 'uniquify' }); else suggest();
});
chrome.downloads.onChanged.addListener(function (d) {
  ready.then(async function () {
    var t = active.get(d.id);
    if (t && (d.state || d.paused)) { var [item] = await dl('search', { id: d.id }); if (item) { reconcile(item, t); persist(); } }
  }).catch(function () {});
});
function menus() {
  chrome.contextMenus.removeAll(function () {
    if (chrome.runtime.lastError) return;
    chrome.contextMenus.create({ id: 'studio-link', title: '加入 Release Studio 下载队列', contexts: ['link'], targetUrlPatterns: ['https://github.com/*/releases/download/*'] }, function () { void chrome.runtime.lastError; });
    chrome.contextMenus.create({ id: 'studio-page', title: '打开 Release Studio 下载面板', contexts: ['page'], documentUrlPatterns: ['https://github.com/*/releases*'] }, function () { void chrome.runtime.lastError; });
  });
}
chrome.runtime.onInstalled.addListener(menus);
chrome.runtime.onStartup.addListener(menus);
chrome.contextMenus.onClicked.addListener(function (info, tab) {
  ready.then(async function () {
    if (info.menuItemId === 'studio-link') await enqueue([{ url: info.linkUrl }], { role: 'ui' });
    if (tab?.id != null) await chrome.tabs.sendMessage(tab.id, { type: 'open-panel' });
  }).catch(function () {});
});
async function restore(): Promise<any[]> {
  await trustedLocal;
  var data: any = await chrome.storage.local.get(['settings', 'studioHistory', 'routePool']);
  if (data.settings && Object.hasOwn(data.settings, 'token')) await saveSettings({});
  if (data.routePool) applyPool(data.routePool);
  if (data.studioHistory) log = data.studioHistory;
  var restoreSettings = await getSettings();
  var [saved, status]: [any, any] = await Promise.all([chrome.storage.session.get('tasks'), hasOff().then(function (exists) {
    return exists ? off({ type: 'seg-status' }) : null;
  }).catch(function () { return null; })]);
  var done: any[] = status?.completed || [], segIds = new Set<string>([...(status?.ids || []), ...done.map(function (d: any) { return d.id; })]);
  tasks = (Array.isArray(saved.tasks) ? saved.tasks : []).filter(function (t: Task) { return t.id && cleanAssetUrl(t.url); });
  for (var t of tasks) {
    if (!LIVE.has(t.status)) continue;
    if (t.segmented && segIds.has(t.id)) {
      var currentSettings = await getSettings();
      var currentAsset = await verifiedPublicAsset(t.url).catch(function () { return null; });
      var origins = Array.isArray(t.mirrorOrigins) ? t.mirrorOrigins : [];
      var currentRoutes = await allowedRoutes(currentSettings, currentAsset);
      var mirrorAllowed = !origins.length || origins.every(function (origin) {
        return currentRoutes.some(function (r) { return siteBase(r.prefix) === origin; });
      });
      var sizeAllowed = !currentAsset || currentAsset.size === t.size || (t.size > MIRROR_CAP && !origins.length);
      if (!currentSettings.segEnabled || !sizeAllowed || t.size > currentSettings.segMaxMB * MB ||
          (origins.length && (!mirrorEnabled(currentSettings) || !mirrorAllowed))) {
        t.mirrorRevoked = true;
        try { await off({ type: 'seg-abort', id: t.id }); } catch (e) {}
        fallback(t);
        continue;
      }
      segments.set(t.id, t); continue;
    }
    if (t.dlId != null) {
      var [item] = await dl('search', { id: t.dlId }).catch(function () { return []; });
      if (item && (item.state === 'in_progress' || item.state === 'complete' || item.paused)) { active.set(item.id, t); reconcile(item, t); continue; }
    }
    if (t.status !== 'paused') t.status = 'queued';
    delete t.dlId; delete t.blob;
    t.segmented = false; t.speed = 0; t.received = 0;
  }
  var attached = new Set(segments.keys());
  for (var id of status?.ids || []) {
    if (!attached.has(id)) { try { await off({ type: 'seg-abort', id: id }); } catch (e) {} }
  }
  return done;
}
var ready: Promise<any[]> = restore().catch(function () { return []; });
ready.then(function (done) {
  restoring = false;
  for (var d of done) segmentResult(d).catch(function () {});
  persist(); pump();
  syncMirrorScript().catch(function () {});
  probeStorage(null, true).catch(function () {});
});

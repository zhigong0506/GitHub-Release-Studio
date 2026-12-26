/* Release Studio toolbar: official scan, filters, unified mirror pool and queue (Apache-2.0 adaptation). */
(function () {
  'use strict';
  var $ = function (id: string): any { return document.getElementById(id); }, ui = StudioUI;
  var s: Settings = DEFAULT_SETTINGS, assets: ReleaseAsset[] = [], releases: Release[] = [], filter = 'all', onlyNew = false;
  var selection = new Set<string>(), history: Record<string, number> = {}, taskIndex = new Map<string, TaskView>(), assetRows = new Map<string, AssetRowRef>();
  var scanning = false, queueing = false, probing = false, opening = false, sourcing = false, polling = false;
  var generation = 0, historyVersion: number | undefined, historyCount = 0, initial = $('assets').firstElementChild;
  var emptyMessage = '', routeResult: ProbeReply | null = null, scanRepo = '';
  var cands: MirrorRow[] = [], siteProbing = false, ghBusy = false, picker: MirrorPanelInstance | null = null, pickerOpen = false;
  var activeTab: { id?: number } | null = null, activeSource = '', activeRepo = '', activeFromMirror = false, copyTimer: number | undefined;
  var RESERVED_REPO = /^(?:orgs|settings|marketplace|topics|features|sponsors|login|notifications|search|collections)\//i;
  function report(message: string, error?: boolean): void { ui.status($('status'), message, error); }
  var paintQueue = ui.queue($('queueRows'), report, poll);
  function mirrorEnabled(): boolean { return !!(s.ghBoost || s.useMirrors); }

  function sourceState(): { url: string; repo: string; fromMirror: boolean } | null {
    var repo = repoId($('repo').value);
    if (!repo) return null;
    if (activeSource && sameRepo(repo, activeRepo)) return { url: activeSource, repo: activeRepo, fromMirror: activeFromMirror };
    return { url: GITHUB_ORIGIN + '/' + repo, repo: repo, fromMirror: false };
  }
  function paintSource(): void {
    var state = sourceState();
    $('btnSource').disabled = sourcing || !state;
    $('btnCopy').disabled = !state;
    $('btnSource').title = state ? (state.fromMirror ? '在当前标签页返回 GitHub 源站' : '打开 GitHub 源站') : '请先输入有效的 GitHub 仓库地址';
    $('btnCopy').title = state ? state.url : '请先输入有效的 GitHub 仓库地址';
  }
  async function copyText(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) {}
    try {
      var area = document.createElement('textarea');
      area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.append(area); area.select();
      var ok = document.execCommand('copy'); area.remove(); return ok;
    } catch (e) { return false; }
  }
  function probeReason(r: ProbeRow): string {
    var err = r.err || '';
    if (err === 'timeout') return '连接超时';
    if (err === 'dead') return '无法连接';
    if (err === 'range') return '不支持分片';
    if (err === 'redirect') return '地址跳转';
    if (err === 'html') return '返回网页';
    if (err === 'truncated') return '提前结束';
    if (err.startsWith('http:')) return 'HTTP ' + err.slice(5);
    return '不可用';
  }
  function probeRow(r: ProbeRow): HTMLDivElement {
    var row = document.createElement('div');
    row.className = 'probe-row ' + (r.ok ? 'ok' : 'fail');
    var name = document.createElement('strong');
    name.textContent = r.prefix ? r.name : 'GitHub 直连';
    var main = document.createElement('span');
    main.textContent = r.ok ? fmtSpeed(r.bps) + (r.partial ? ' · 部分响应' : '') : probeReason(r);
    var meta = document.createElement('small');
    var bits: string[] = [];
    if (r.code) bits.push('HTTP ' + r.code);
    if (r.ms) bits.push('首字节 ' + r.ms + ' ms');
    if (r.elapsed) bits.push('总耗时 ' + r.elapsed + ' ms');
    if (Number.isFinite(r.bytes)) bits.push('采样 ' + fmtSize(r.bytes));
    meta.textContent = bits.join(' · ');
    row.title = r.prefix || 'GitHub 官方直连';
    row.append(name, main, meta);
    return row;
  }
  function paintProbeList(): void {
    var list = routeResult?.list || [], box = $('probeReport');
    box.hidden = !list.length;
    if (!list.length) { $('probeList').replaceChildren(); return; }
    $('probeList').replaceChildren(...list.map(probeRow));
    var good = list.filter(function (r) { return r.ok; }).length;
    box.querySelector('summary').textContent = '测速报告 · ' + good + '/' + list.length + ' 条可用';
  }
  function opt(value: any, label: any): HTMLOptionElement { var o = document.createElement('option'); o.value = value; o.textContent = label; return o; }
  function poolCandidates(): Array<MirrorRow & { delay: number }> {
    return cands.filter(function (c) { return c.enabled && c.authorized; }).map(function (c) {
      var ms = c.web?.ok ? (c.web.ttfb || c.web.ms) : 0;
      return Object.assign({}, c, { delay: ms });
    }).sort(function (a, b) { return (b.web?.ok ? 1 : 0) - (a.web?.ok ? 1 : 0) || (a.delay || 999999) - (b.delay || 999999); });
  }
  function paintGh(): void {
    var pool = poolCandidates(), enabled = mirrorEnabled();
    var current = s.ghSite || '', selected = pool.find(function (x) { return x.base === current; });
    $('ghBoost').checked = enabled;
    $('ghBoost').disabled = ghBusy;
    $('ghSite').disabled = ghBusy || !pool.length;
    var best = pool.find(function (x) { return x.delay > 0; });
    var state: string;
    if (!enabled) state = pool.length ? '未开启 · 直连（备用池 ' + pool.length + ' 条）' : '未开启 · 直连（点测速挑备用线路）';
    else if (selected) state = '已开启 · 优先 ' + new URL(selected.base).host + (selected.delay ? '（' + selected.delay + ' ms）' : '') + (pool.length > 1 ? '，失效自动回退' : '');
    else state = '已开启 · 自动选最低延迟' + (best ? '（当前最快 ' + best.delay + ' ms）' : '') + ' · 备用 ' + pool.length + ' 条';
    $('ghDesc').textContent = state;
    var options: HTMLOptionElement[] = [opt('', enabled ? '自动选择（延迟最低）' : '自动选择（开启后生效）')];
    for (var site of pool) {
      options.push(opt(site.base, new URL(site.base).host + (site.delay ? ' · ' + site.delay + ' ms' : '') + (site.dl?.ok ? ' · ' + fmtSpeed(site.dl.bps) : '')));
    }
    if (current && !pool.some(function (x) { return x.base === current; })) {
      var fallbackItem = cands.find(function (x) { return x.base === current && x.authorized; });
      options.push(opt(current, new URL(current).host + (fallbackItem ? '（未加入备用）' : '（未授权）')));
    }
    $('ghSite').replaceChildren(...options);
    $('ghSite').value = current;
    $('btnProbeSites').disabled = siteProbing;
    $('btnProbeSites').textContent = siteProbing ? '测速中…' : (pickerOpen ? '收起' : '测速');
    $('siteReport').hidden = !pickerOpen;
    $('mirror').hidden = !enabled || !pool.length;
    $('mirror').disabled = opening || ghBusy || !repoId($('repo').value);
  }
  function paintRoute(): void {
    var list = routeResult?.list || [];
    var okList = list.filter(function (r) { return r.ok; });
    var best = okList[0];
    $('routeTitle').textContent = probing ? '正在测量线路…' : best ? best.name + ' · ' + fmtSpeed(best.bps) : (mirrorEnabled() ? '镜像加速已开启 · 自动选最快线路' : 'GitHub 官方直连');
    $('routeDesc').textContent = probing ? '正在匿名测量附件线路…' :
      best ? '测速参考 · ' + okList.length + ' 条可用' + (s.preferRoute ? ' · 下载按首选线路' : ' · 自动跟随最快线路') :
      routeResult ? '测速完成 · 未找到可用镜像线路，将使用 GitHub 直连' :
      mirrorEnabled() ? '公开附件与网页加速已开启，私有附件仍走官方链路' : '附件下载线路 · 仓库和 Release 数据来自 GitHub';
    paintProbeList();
    paintGh();
    paintSource();
  }
  function visible(): ReleaseAsset[] {
    return assets.filter(function (a) { return (!onlyNew || !history[a.url]) && (filter === 'all' || platformOf(a.name) === filter); });
  }
  function pick(a: ReleaseAsset, on: boolean): void {
    if (on) selection.add(a.url); else selection.delete(a.url);
    paintSelection();
  }
  function paintSelection(): void {
    var list = visible(), valid = list.filter(function (a) { return !taskIndex.has(assetKey(a.url)); });
    var chosen = valid.filter(function (a) { return selection.has(a.url); });
    for (var [url, row] of assetRows) ui.paintAsset(row, selection.has(url), taskIndex.get(assetKey(url)), history[url]);
    $('assetCount').textContent = list.length === assets.length ? String(assets.length) : list.length + '/' + assets.length;
    $('btnAll').disabled = scanning || !valid.length;
    $('btnAll').textContent = valid.length && chosen.length === valid.length ? '取消全选' : '全选当前';
    $('btnGo').disabled = !chosen.length || queueing || scanning;
    $('btnGo').textContent = queueing ? '正在加入队列…' : chosen.length ? '下载 ' + chosen.length + ' 个附件' : '选择文件后下载';
    var bytes = chosen.reduce(function (n, a) { return n + a.size; }, 0);
    $('selected').textContent = chosen.length ? '已选 ' + chosen.length + (bytes ? ' · ' + fmtSize(bytes) : '') : '未选择附件';
    $('downloaded').textContent = assets.length ? '本版本已下载 ' + assets.filter(function (a) { return !!history[a.url]; }).length : '历史记录 ' + historyCount;
    $('btnProbe').disabled = probing || scanning;
    $('btnProbe').textContent = probing ? '测速中…' : '测速';
  }
  function renderAssets(force?: boolean): void {
    var list = visible();
    if (force || list.length !== assetRows.size || list.some(function (a) { return !assetRows.has(a.url); })) {
      assetRows.clear();
      if (!list.length) {
        var message = scanning ? '正在扫描仓库…' : emptyMessage || (assets.length ? '当前筛选没有附件' : '这个版本没有单独上传的附件');
        $('assets').replaceChildren(!scanRepo && !scanning ? initial : ui.el('div', 'empty minor', message));
      } else {
        var frag = document.createDocumentFragment();
        for (var a of list) {
          var row = ui.assetRow(a, pick, s.downloadCount);
          frag.append(row.row); assetRows.set(a.url, row);
        }
        $('assets').replaceChildren(frag);
      }
    }
    paintSelection();
  }
  async function fetchHistory(): Promise<void> {
    var seq = generation;
    if (!assets.length) return;
    var result = await bgSend<HistoryReply>('history', { urls: assets.map(function (a) { return a.url; }) });
    if (seq !== generation || result.error || (historyVersion != null && result.ver < historyVersion)) return;
    history = result.hist || {};
    historyVersion = result.ver;
    renderAssets(false);
  }
  async function poll(): Promise<void> {
    if (polling) return;
    polling = true;
    try {
      var r = await bgSend<StateReply>('state');
      if (!Array.isArray(r.tasks)) return;
      var counts = paintQueue(r.tasks);
      $('queueCount').textContent = String(counts.active);
      $('queueText').textContent = counts.active ? (counts.paused ? counts.paused + ' 个已暂停' : '运行中') : '空闲';
      taskIndex = ui.taskIndex(r.tasks); historyCount = r.historyTotal || 0;
      if (r.histVer !== historyVersion) { historyVersion = undefined; await fetchHistory(); }
      paintSelection();
    } finally { polling = false; }
  }
  function useRelease(release: Release | null | undefined): void {
    generation++;
    assets = release?.assets || []; selection.clear(); history = {}; historyVersion = undefined;
    routeResult = null;
    renderAssets(true); paintRoute(); void fetchHistory();
  }
  async function scan(force?: boolean, preferredTag?: string): Promise<void> {
    if (scanning || queueing) return;
    var repo = repoId($('repo').value);
    if (!repo) { report('请输入 GitHub 仓库地址或 owner/repo', true); return; }
    var same = sameRepo(repo, scanRepo), old = preferredTag || (force && same ? $('rel').value : '');
    scanning = true; scanRepo = repo;
    $('repo').value = repo;
    $('repo').disabled = $('btnScan').disabled = $('rel').disabled = $('rescan').disabled = true;
    $('releaseBar').hidden = true;
    report(''); emptyMessage = ''; useRelease(null);
    try {
      var result = await bgSend<ListReleasesReply>('list-releases', { repo: repo, force: force });
      if (result.error) { emptyMessage = '未能读取 Release'; report(result.error, true); return; }
      releases = result.releases || [];
      if (old && !releases.some(function (r) { return r.tag === old; })) {
        var extra = await bgSend<ListAssetsReply>('list-assets', { repo: repo, tag: old });
        if (extra.release?.tag === old) releases = [extra.release].concat(releases);
      }
      if (!releases.length) { emptyMessage = '该仓库没有已发布的 Release'; return; }
      $('rel').replaceChildren(...releases.map(function (r) {
        var opt = ui.el('option', '', r.tag + (r.prerelease ? '（预发布）' : ''));
        opt.value = r.tag; opt.title = r.name || r.tag; return opt;
      }));
      var selected = releases.find(function (r) { return r.tag === old; }) || releases.find(function (r) { return !r.prerelease; }) || releases[0];
      $('rel').value = selected.tag; $('releaseBar').hidden = false;
      useRelease(selected);
    } finally {
      scanning = false; $('repo').disabled = $('btnScan').disabled = $('rel').disabled = $('rescan').disabled = false;
      renderAssets(!assets.length); paintRoute();
    }
  }
  async function add(): Promise<void> {
    if (queueing) return;
    var items = visible().filter(function (a) { return selection.has(a.url) && !taskIndex.has(assetKey(a.url)); });
    if (items.length > 100) { report('一次最多加入 100 个附件，请分批选择', true); return; }
    if (!items.length) return;
    queueing = true; paintSelection();
    var r = await bgSend<EnqueueReply>('enqueue', { items: items.map(function (a) { return { url: a.url, size: a.size }; }) });
    queueing = false;
    report(r.error || ui.enqueueMessage(r), !!(r.error || (!r.added && r.full)));
    if (!r.error && !r.full) for (var a of items) selection.delete(a.url);
    paintSelection(); void poll();
  }
  async function probe(): Promise<void> {
    if (probing) return;
    var list = visible().filter(function (a) { return a.size > 0; });
    var target = list.find(function (a) { return selection.has(a.url); }) || list.find(function (a) { return a.size >= 262144; }) || list[0];
    var seq = generation;
    probing = true; paintRoute(); paintSelection(); report('');
    var r = await bgSend<ProbeReply>('probe', target ? { url: target.url } : {}, 60000);
    probing = false;
    if (seq === generation) {
      routeResult = r.error ? null : r;
      var ok = r.list?.filter(function (x) { return x.ok; }) || [];
      report(r.error || (ok.length ? '测速完成 · 最快 ' + ok[0].name + ' ' + fmtSpeed(ok[0].bps) : '未找到可用镜像线路，将使用 GitHub 直连'), !!r.error);
    }
    paintRoute(); paintSelection();
  }
  function knownMirrorBases(): Site[] {
    var bases = cands.filter(function (x) { return x.authorized; }).map(function (x): Site { return { base: x.base, kind: (x.web?.kind || x.kind || 'path') as SiteKind } as Site; });
    return bases.concat(allSites(s));
  }

  $('scan').addEventListener('submit', function (e: Event) { e.preventDefault(); void scan(false); });
  $('rescan').addEventListener('click', function () { void scan(true); });
  $('rel').addEventListener('change', function () { report(''); useRelease(releases.find(function (r) { return r.tag === $('rel').value; })); });
  $('repo').addEventListener('input', paintRoute);
  $('btnOptions').addEventListener('click', async function () { var r = await bgSend<SimpleReply>('open-options'); if (r.error) report(r.error, true); });
  $('onlyNew').addEventListener('click', function (this: HTMLElement) {
    onlyNew = !onlyNew; selection.clear(); this.setAttribute('aria-pressed', String(onlyNew)); renderAssets(false);
  });
  for (var b of $('filters').querySelectorAll('[data-filter]')) b.addEventListener('click', function (this: HTMLElement) {
    filter = this.dataset.filter || 'all'; selection.clear();
    for (var chip of $('filters').querySelectorAll('[data-filter]')) chip.setAttribute('aria-pressed', String(chip === this));
    renderAssets(false);
  });
  $('btnAll').addEventListener('click', function () {
    var list = visible().filter(function (a) { return !taskIndex.has(assetKey(a.url)); });
    var all = list.every(function (a) { return selection.has(a.url); });
    for (var a of list) if (all) selection.delete(a.url); else selection.add(a.url);
    paintSelection();
  });
  $('btnGo').addEventListener('click', add);
  $('btnProbe').addEventListener('click', probe);
  async function openPicker(): Promise<void> {
    if (pickerOpen) { pickerOpen = false; paintGh(); return; }
    pickerOpen = true;
    if (!picker) {
      picker = MirrorPanel.create({
        root: $('popupMirrorRoot'),
        summaryEl: $('popupPoolSummary'),
        onStatus: function (msg, err) { report(msg, err); },
        onChanged: function (r) { if (Array.isArray(r.candidates)) cands = r.candidates; if (r.settings) s = r.settings; paintRoute(); }
      });
    }
    pickerOpen = true; paintGh();
    var r = await picker.refresh(false);
    if (r && !(r.candidates || []).some(function (x) { return x.web || x.pre; })) await picker.probeAll();
  }
  async function refreshWebStats(): Promise<void> {
    if (!mirrorEnabled() || !poolCandidates().length) return;
    var r = await bgSend<SiteProbeReport>('probe-sites', { force: false });
    if (r?.list) {
      var byBase = new Map<string, SiteProbeRow>(r.list.map(function (x): [string, SiteProbeRow] { return [x.base, x]; }));
      cands = cands.map(function (c) {
        var hit = byBase.get(c.origin);
        return hit ? Object.assign({}, c, { web: Object.assign({}, c.web || {}, hit) }) : c;
      });
      paintGh();
    }
  }

  $('ghBoost').addEventListener('change', async function (this: HTMLInputElement) {
    if (ghBusy) return;
    var wanted = this.checked, before = s;
    s = Object.assign({}, s, { ghBoost: wanted, useMirrors: wanted });
    ghBusy = true; paintGh();
    var r = await bgSend<MirrorPoolState>('pool-set', { enabled: wanted });
    ghBusy = false;
    if (r.error) { s = before; report(r.error, true); paintRoute(); return; }
    if (r.settings) s = r.settings;
    if (Array.isArray(r.candidates)) cands = r.candidates;
    report(wanted ? (poolCandidates().length ? '已开启 GitHub 国内访问，自动选最低延迟备用线路' : '已开启镜像加速，先测速再勾选备用线路') : '已关闭镜像加速，使用 GitHub 官方直连', false);
    paintRoute();
    if (wanted && !poolCandidates().length && !pickerOpen) await openPicker();
    else if (wanted) void refreshWebStats();
  });
  $('ghSite').addEventListener('change', async function (this: HTMLSelectElement) {
    if (ghBusy) return;
    var value = this.value, before = s;
    s = Object.assign({}, s, { ghSite: value });
    ghBusy = true; paintGh();
    var r = await bgSend<SettingsReply>('save-settings', { patch: { ghSite: value } });
    ghBusy = false;
    if (r.error) { s = before; report(r.error, true); paintRoute(); return; }
    s = r.settings;
    report(value ? '已优先指定 ' + new URL(value).host + '（不可用时自动换备用）' : '已改为自动选择延迟最低的备用线路');
    paintRoute();
  });
  $('btnProbeSites').addEventListener('click', openPicker);
  $('btnClosePicker').addEventListener('click', function () { pickerOpen = false; paintGh(); void refreshWebStats(); });
  $('mirror').addEventListener('click', async function () {
    opening = true; paintRoute();
    var r = await bgSend<OpenMirrorReply>('open-mirror', { repo: $('repo').value, tabId: activeTab?.id });
    opening = false; paintRoute();
    var message = r.error || (r.reused ? '已在当前标签页打开镜像 ' : '已打开镜像 ') +
      (r.fallback ? '（所选镜像不可用，已自动改用 ' + (r.site?.name || '') + '）' : (r.site?.name || '')) + '，请勿输入 GitHub 凭据';
    report(message, !!r.error);
  });
  $('btnSource').addEventListener('click', async function () {
    var state = sourceState();
    if (!state || sourcing) return;
    sourcing = true; paintSource();
    var target = state.fromMirror ? state.url : GITHUB_ORIGIN + '/' + state.repo;
    var r = await bgSend<OpenSourceReply>('open-source', { url: target, tabId: state.fromMirror ? activeTab?.id : null });
    sourcing = false; paintSource();
    if (r.error) report(r.error, true); else report(r.reused ? '已返回 GitHub 源站' : '已打开 GitHub 源站');
  });
  $('btnCopy').addEventListener('click', async function () {
    var state = sourceState();
    if (!state) { report('请先输入有效的 GitHub 仓库地址', true); return; }
    var ok = await copyText(state.url);
    if (!ok) { report('复制失败，请检查剪贴板权限', true); return; }
    report('已复制原 GitHub 地址');
    $('btnCopy').textContent = '已复制';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(function () { $('btnCopy').textContent = '复制原GitHub地址'; }, 1600);
  });
  async function init(): Promise<void> {
    void poll();
    setInterval(function () { if (!document.hidden) void poll(); }, 1050);
    var [reply, tabs, routeInfo] = await Promise.all([
      bgSend<SettingsReply>('settings'),
      EXT.tabs.query({ active: true, currentWindow: true }).catch(function (): chrome.tabs.Tab[] { return []; }),
      bgSend<MirrorPoolReply>('routes').catch(function (): Partial<MirrorPoolReply> { return {}; })
    ]);
    if (reply.error) { report(reply.error, true); return; }
    s = reply.settings;
    cands = Array.isArray(routeInfo?.candidates) ? routeInfo.candidates : [];
    var tab = tabs[0], url = tab?.url;
    var direct = cleanGithubUrl(url), mirror = direct ? '' : githubFromMirror(url, knownMirrorBases());
    var source = direct || mirror, page = releasePage(source), repo = repoId(source);
    activeTab = tab ? { id: tab.id } : null;
    if (repo && !RESERVED_REPO.test(repo)) {
      activeSource = source; activeRepo = repo; activeFromMirror = !!mirror;
      if (!$('repo').value) {
        $('repo').value = repo;
        if (page) void scan(false, page.tag);
      }
    }
    renderAssets(false); paintRoute();
    void refreshWebStats();
  }
  void init();
})();

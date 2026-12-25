/* Release Studio on github.com, adapted from release-downloader (Apache-2.0). */
(function () {
  'use strict';
  var ui = StudioUI, page: PageInfo | null = null, view: ContentPanelView | null = null, pathname: string | undefined, canCapture = false, refreshTimer: number | null | undefined, polling = false, clock: number | null | undefined;
  var pending = false, chosen = new Set<string>(), entries: ContentAsset[] = [], rows = new Map<string, AssetRowRef>(), live = new Map<string, TaskView>(), history: Record<string, number> = {}, histVersion: number | undefined;
  var filter = 'all', onlyNew = false, copyTimer: number | undefined;
  var ASSET = 'a[href*="/releases/download/"]';
  var ATTACHMENT_ROW = '.Box-row, [data-testid="release-asset"], include-fragment[src*="/releases/expanded_assets/"], [id^="release-assets"]';
  var SKIP = '.markdown-body, .comment-body, [contenteditable="true"]';
  var CSS = `
    :host { all:initial; color-scheme:light }
    *,*::before,*::after { box-sizing:border-box }
    [hidden] { display:none!important }
    .wrap { position:fixed; bottom:18px; right:18px; z-index:2147482900; color:#1c2735; font-size:13px; line-height:1.45 }
    h2,h3,p { margin:0 }
    button { font:inherit; cursor:pointer; border:1px solid #c6dff6; border-radius:10px; background:#eef7ff; color:#145d99; font-weight:650; padding:5px 9px }
    button[disabled] { opacity:.58; cursor:default }
    button:hover:not(:disabled) { filter:brightness(.96) }
    :focus-visible { outline:2px solid #247fc5; outline-offset:3px }
    .fab { display:flex; align-items:center; gap:6px; padding:8px 12px; border-radius:999px; background:#e9f5ff; box-shadow:0 6px 22px #164b8040 }
    .fab span:first-child { font-size:19px; line-height:1 }
    .card { width:min(376px,calc(100vw - 36px)); max-height:calc(100vh - 36px); overflow:auto; border:1px solid #c7def3;
      border-radius:18px; padding:11px; background:#f2f7fd; box-shadow:0 12px 35px #193d6550; display:grid; gap:8px }
    .head,.section-title,.task-head { display:flex; align-items:center; justify-content:space-between; gap:8px }
    .head { padding:3px 3px 5px }
    .head-title { flex:1; min-width:0 }
    .head-actions { display:flex; align-items:center; gap:4px; flex:none }
    .head h2 { font-size:15px }
    .head p { color:#54677e; font-size:11px; overflow-wrap:anywhere }
    .head button { flex:none }
    .filters { display:flex; gap:4px; flex-wrap:wrap; margin:2px 0 5px }
    .chip { font-size:10px; padding:2px 7px; border-radius:999px; color:#54677e; background:#f6faff; border-color:#dce9f6 }
    .chip[aria-pressed=true] { background:#e8f4fe; border-color:#a2cff2; color:#145d99 }
    .section { background:#fff; border:1px solid #dce9f6; border-radius:14px; padding:8px }
    .section-title h3 { font-size:13px }
    .minor,.task-meta,.file-meta { font-size:11px; color:#54677e; overflow-wrap:anywhere }
    .hint { padding:10px 3px; color:#54677e }
    .list,.queue { max-height:196px; overflow:auto; margin-top:6px; display:grid; gap:4px }
    .queue { max-height:146px }
    .asset-row,.task-row { border:1px solid #dce9f6; border-radius:9px; padding:6px; background:#f9fcff; min-width:0 }
    .asset-row { display:flex; gap:6px; align-items:start; cursor:pointer }
    .asset-row:has(input:checked) { border-color:#a8d2f4; background:#edf7ff }
    input[type=checkbox] { accent-color:#247fc5; margin:3px 2px 0 0 }
    .file { flex:1; min-width:0 }
    .file-name,.task-name { display:block; overflow-wrap:anywhere; font-size:12px; font-weight:650 }
    .file-meta { display:block }
    .tag { flex:none; color:#145d99; background:#e8f4fe; border-radius:999px; padding:1px 6px; font-size:10px }
    .tag.done { color:#216855; background:#e4f6ee }
    .tag.fail { color:#a23440; background:#fff0f0 }
    .tag.paused { color:#4d5d71; background:#eff1f6 }
    .task-progress { width:100%; height:7px; accent-color:#247fc5; margin:3px 0 0 }
    .task-actions { display:flex; justify-content:flex-end; gap:5px; margin-top:2px }
    .text-button { padding:1px 4px; border-color:transparent; background:transparent; font-size:11px }
    .primary { background:linear-gradient(112deg,#2485cf,#3179c8 65%,#506fcf); color:white; padding:7px; width:100% }
    .primary:disabled { background:#dbe9f7; color:#526b83; opacity:1 }
    .error { color:#a23440!important }
  `;
  function readAsset(a: HTMLAnchorElement | null | undefined): ContentAsset | null {
    if (!a || !page || !a.closest(ATTACHMENT_ROW) || a.closest(SKIP)) return null;
    var url = cleanAssetUrl(a.href), p = parseAssetUrl(url);
    if (!p || !sameRepo(assetRepo(url), page.repo) || (page.tag && p.tag !== page.tag)) return null;
    var box = a.closest('.Box-row, [data-testid="release-asset"]'), size: number | null = null;
    if (box) for (var node of box.querySelectorAll('span')) {
      if (node.children.length) continue;
      var m = /^([\d.]+)\s*(B|KB|MB|GB|TB)$/.exec(node.textContent!.trim());
      if (!m) continue;
      var bytes = Math.round(Number(m[1]) * 1024 ** ['B', 'KB', 'MB', 'GB', 'TB'].indexOf(m[2]));
      if (Number.isSafeInteger(bytes)) { size = bytes; break; }
    }
    return { url: url, name: p.asset, size: size, tag: p.tag };
  }
  function visible(): ContentAsset[] {
    return entries.filter(function (a) {
      return (!onlyNew || !history[a.url]) && (filter === 'all' || platformOf(a.name) === filter);
    });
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
  function collect(): void {
    if (!view || view.card.hidden) return;
    var unique = new Map<string, ContentAsset>();
    for (var link of document.querySelectorAll<HTMLAnchorElement>(ASSET)) {
      var a = readAsset(link);
      if (a) unique.set(a.url, a);
      if (unique.size >= 1000) break;
    }
    var next = Array.from(unique.values());
    if (entries.length === next.length && entries.every(function (a, i) { return a.url === next[i].url && a.size === next[i].size; })) return;
    entries = next;
    for (var selected of chosen) if (!unique.has(selected)) chosen.delete(selected);
    rebuild(); histVersion = undefined; void poll();
  }
  function select(a: ContentAsset, on: boolean): void { if (on) chosen.add(a.url); else chosen.delete(a.url); paint(); }
  function rebuild(): void {
    rows.clear(); var frag = document.createDocumentFragment(), list = visible();
    for (var a of list) {
      var r = ui.assetRow(a, select, false);
      if (!page || !page.tag) {
        var meta = r.row.querySelector('.file-meta')!;
        meta.textContent = a.tag + ' · ' + meta.textContent;
      }
      rows.set(a.url, r); frag.append(r.row);
    }
    if (!list.length) frag.append(ui.el('div', 'hint', entries.length ? '当前筛选没有附件' : '暂无已加载的附件。可展开 GitHub 的 Assets 区域，或用工具栏弹窗扫描。'));
    if (!view) return;
    view.list.replaceChildren(frag); paint();
  }
  function report(message: string, bad?: boolean): void { if (view) ui.status(view.status, message, bad); }
  function paint(): void {
    if (!view) return;
    var list = visible(), available = list.filter(function (a) { return !live.has(assetKey(a.url)); });
    var count = available.filter(function (a) { return chosen.has(a.url); }).length;
    for (var [url, ref] of rows) ui.paintAsset(ref, chosen.has(url), live.get(assetKey(url)), history[url]);
    ui.text(view.assetTitle, list.length === entries.length ? '附件 · ' + entries.length : '附件 · ' + list.length + '/' + entries.length);
    view.all.disabled = !available.length;
    ui.text(view.all, available.length && count === available.length ? '取消全选' : '全选');
    view.go.disabled = pending || !count;
    ui.text(view.go, pending ? '正在加入队列…' : count ? '下载 ' + count + ' 个附件' : '选择文件后下载');
  }
  async function poll(): Promise<void> {
    if (!view || view.card.hidden || polling || document.hidden) return;
    polling = true;
    var url = pathname, current = view;
    try {
      var r = await bgSend<StateReply>('state');
      if (!view || view !== current || pathname !== url || !Array.isArray(r.tasks)) return;
      live = ui.taskIndex(r.tasks);
      var count = view.queuePainter(r.tasks);
      ui.text(view.queueTitle, '本仓库队列 · ' + count.active);
      var historyChanged = false;
      if (histVersion !== r.histVer && entries.length) {
        var files = entries;
        var h = await bgSend<HistoryReply>('history', { urls: files.map(function (a) { return a.url; }) });
        if (pathname !== url || current !== view) return;
        if (files === entries && h.hist) { history = h.hist; histVersion = h.ver; historyChanged = true; }
      }
      if (historyChanged && onlyNew) rebuild(); else paint();
    } finally { polling = false; }
  }
  async function enqueue(list: ContentAsset[]): Promise<void> {
    if (!list.length) return;
    if (pending) { report('正在加入上一批，请稍后再试'); return; }
    if (list.length > 100) { report('一次最多加入 100 个附件，请分批选择', true); return; }
    var path = pathname;
    pending = true; paint();
    var r = await bgSend<EnqueueReply>('enqueue', { items: list.map(function (a) { return { url: a.url, size: a.size }; }) });
    if (!view || pathname !== path) return;
    pending = false;
    if (!r.error && !r.full) for (var a of list) chosen.delete(a.url);
    report(r.error || ui.enqueueMessage(r), !!(r.error || (!r.added && r.full)));
    paint(); void poll();
  }
  function setOpen(open: boolean, focus?: boolean): void {
    if (!view) return;
    view.card.hidden = !open; view.fab.hidden = open;
    if (open) {
      collect(); void poll();
      if (!clock) clock = setInterval(poll, 1100);
      if (focus) view.close.focus();
    } else {
      clearInterval(clock ?? undefined); clock = null;
      if (focus) view.fab.focus();
    }
  }
  function mount(): void {
    if (!page || !document.body) return;
    if (view) { if (!view.host.isConnected) document.body.append(view.host); return; }
    var host = ui.el('div');
    host.id = 'release-studio-panel'; host.setAttribute('translate', 'no'); host.setAttribute('data-turbo-temporary', '');
    var shadow = host.attachShadow({ mode: 'closed' }), css = new CSSStyleSheet();
    css.replaceSync(CSS); shadow.adoptedStyleSheets = [css];
    var wrap = ui.el('div', 'wrap'), fab = ui.button('fab', ''), close = ui.button('', '收起'), options = ui.button('text-button', '设置');
    var copy = ui.button('text-button', '复制 Releases 链接'); copy.title = '复制当前 Releases 页面链接';
    var arrow = ui.el('span', '', '↓'); arrow.setAttribute('aria-hidden', 'true');
    fab.append(arrow, ui.el('span', '', 'Release Studio')); fab.setAttribute('aria-label', '打开 Release Studio 下载面板');
    var card = ui.el('section', 'card'); card.setAttribute('aria-label', 'Release Studio 下载面板'); card.hidden = true;
    var title = ui.el('div', 'head-title'); title.append(ui.el('h2', '', 'Release Studio'), ui.el('p', '', page.repo + (page.tag ? ' · ' + page.tag : '')));
    var actions = ui.el('div', 'head-actions'); actions.append(copy, options, close);
    var head = ui.el('header', 'head'); head.append(title, actions);
    var files = ui.el('section', 'section'), top = ui.el('div', 'section-title'), assetTitle = ui.el('h3', '', '附件 · 0');
    var all = ui.button('text-button', '全选'), list = ui.el('div', 'list');
    var filters = ui.el('div', 'filters'), onlyNewBtn = ui.button('chip', '未下载');
    for (var item of [['all', '全部'], ['win', 'Windows'], ['mac', 'macOS'], ['linux', 'Linux'], ['android', '安卓']] as Array<[string, string]>) {
      var chip = ui.button('chip', item[1]); chip.dataset.filter = item[0];
      chip.setAttribute('aria-pressed', String(item[0] === filter));
      chip.addEventListener('click', function (this: HTMLButtonElement) {
        filter = this.dataset.filter || 'all'; chosen.clear();
        for (var each of filters.querySelectorAll('.chip[data-filter]')) each.setAttribute('aria-pressed', String(each === this));
        rebuild();
      });
      filters.append(chip);
    }
    onlyNewBtn.setAttribute('aria-pressed', String(onlyNew));
    onlyNewBtn.addEventListener('click', function (this: HTMLButtonElement) {
      onlyNew = !onlyNew; chosen.clear(); this.setAttribute('aria-pressed', String(onlyNew)); rebuild();
    });
    filters.append(onlyNewBtn);
    top.append(assetTitle, all); files.append(top, filters, list);
    var queue = ui.el('section', 'section'), queueTitle = ui.el('h3', '', '本仓库队列 · 0'), queueList = ui.el('div', 'queue');
    var queueHead = ui.el('div', 'section-title'); queueHead.append(queueTitle); queue.append(queueHead, queueList);
    var go = ui.button('primary', '选择文件后下载'), status = ui.el('div', 'minor'); status.setAttribute('role', 'status');
    card.append(head, files, queue, status, go); wrap.append(fab, card); shadow.append(wrap);
    view = { host: host, fab: fab, card: card, close: close, list: list, all: all, go: go, status: status,
      assetTitle: assetTitle, queueTitle: queueTitle, queuePainter: ui.queue(queueList, report, poll) };
    fab.addEventListener('click', function () { setOpen(true, true); });
    close.addEventListener('click', function () { setOpen(false, true); });
    card.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false, true); } });
    options.addEventListener('click', async function () { var r = await bgSend<SimpleReply>('open-options'); if (r.error) report(r.error, true); });
    copy.addEventListener('click', async function () {
      var ok = await copyText(GITHUB_ORIGIN + location.pathname);
      if (!ok) { report('复制失败，请检查剪贴板权限', true); return; }
      report('已复制 Releases 链接');
      copy.textContent = '已复制';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () { copy.textContent = '复制 Releases 链接'; }, 1600);
    });
    all.addEventListener('click', function () {
      var enabled = visible().filter(function (a) { return !live.has(assetKey(a.url)); });
      var every = enabled.every(function (a) { return chosen.has(a.url); });
      for (var a of enabled) if (every) chosen.delete(a.url); else chosen.add(a.url);
      paint();
    });
    go.addEventListener('click', function () { void enqueue(visible().filter(function (a) { return chosen.has(a.url) && !live.has(assetKey(a.url)); })); });
    rebuild(); document.body.append(host);
  }
  function reconcile(): void {
    if (location.pathname !== pathname) {
      pathname = location.pathname;
      if (view) { setOpen(false, false); view.host.remove(); }
      view = null; entries = []; chosen.clear(); live.clear(); history = {}; histVersion = undefined; pending = false;
      filter = 'all'; onlyNew = false;
      page = releasePage(location.href);
    }
    if (!page) return;
    mount(); collect();
  }
  function schedule(): void { if (!refreshTimer) refreshTimer = setTimeout(function () { refreshTimer = null; reconcile(); }, 160); }
  new MutationObserver(function () { if (page || location.pathname !== pathname) schedule(); }).observe(document.documentElement, { childList: true, subtree: true });
  for (var name of ['turbo:load', 'soft-nav:success', 'pjax:end']) document.addEventListener(name, schedule);
  addEventListener('popstate', schedule);
  window.addEventListener('click', function (e) {
    if (!canCapture || !e.isTrusted || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    if (pathname !== location.pathname) reconcile();
    var target = e.target as Element | null;
    var a = target?.closest?.(ASSET) as HTMLAnchorElement | null;
    if (!a || (a.target && a.target !== '_self')) return;
    var item = readAsset(a);
    if (!item) return;
    e.preventDefault(); e.stopPropagation();
    mount(); setOpen(true, false); void enqueue([item]);
  }, true);
  var revision = 0;
  EXT.runtime.onMessage.addListener(function (m: any, sender) {
    if (sender.id !== EXT.runtime.id || sender.tab || sender.url !== EXT.runtime.getURL('src/worker.js')) return;
    if (m.type === 'settings-updated') { revision++; canCapture = m.settings?.captureLinks === true; }
    if (m.type === 'open-panel') { reconcile(); setOpen(true, true); }
  });
  void bgSend<PageSettingsReply>('page-settings').then(function (s) { if (!revision) canCapture = s.settings?.captureLinks === true; });
  reconcile();
})();

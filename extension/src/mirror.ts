/* Mirror page helper: notice, safe link rewriting, rate-limit fallback and release download capture. */
(function () {
  'use strict';
  if (window.__grsMirrorUi) return;
  window.__grsMirrorUi = true;
  var PREFIX_MODE = /^\/https?:\/\//i.test(location.pathname), ORIGIN = location.origin;
  var ASSET_PATH = /\/releases\/download\//i;
  var host = document.createElement('div');
  host.id = 'grs-mirror-ui';
  host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483600';
  var shadow = host.attachShadow({ mode: 'open' });
  var style = document.createElement('style');
  style.textContent = `
    :host{all:initial}
    .slot{position:fixed;right:18px;bottom:18px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;font-size:13px;line-height:1.45;color:#1c2735}
    .card{pointer-events:auto;max-width:min(420px,calc(100vw - 36px));background:#fff;border:1px solid #c7def3;border-radius:14px;padding:10px 12px;box-shadow:0 10px 30px #193d6533;display:grid;gap:8px}
    .card.bad{border-color:#f0c2c2;background:#fffafa}
    .text{font-size:12px;line-height:1.5;overflow-wrap:anywhere}
    .text b{font-weight:700;color:#145d99}
    .card.bad .text b{color:#a23440}
    .row{display:flex;gap:6px;flex-wrap:wrap}
    button{font:inherit;cursor:pointer;border:1px solid #c6dff6;border-radius:9px;background:#eef7ff;color:#145d99;font-weight:650;padding:4px 9px}
    button:hover{filter:brightness(.96)}
    button.primary{background:linear-gradient(112deg,#2485cf,#3179c8 65%,#506fcf);border-color:transparent;color:#fff}
    :focus-visible{outline:2px solid #247fc5;outline-offset:2px}
  `;
  var slot = document.createElement('div');
  slot.className = 'slot';
  shadow.append(style, slot);
  var mounted = false;
  function mount(): void {
    if (mounted) return;
    var root = document.body || document.documentElement;
    if (!root) return;
    root.append(host); mounted = true;
  }
  mount();
  if (!mounted) document.addEventListener('DOMContentLoaded', mount, { once: true });

  function originalOf(href: string): string {
    try {
      var u = new URL(href, location.href);
      if (u.protocol !== 'https:') return '';
      if (u.origin === location.origin) {
        if (/^\/https?:\/\//i.test(u.pathname)) return cleanGithubUrl(u.pathname.slice(1) + u.search + u.hash);
        return cleanGithubUrl(GITHUB_ORIGIN + u.pathname + u.search + u.hash);
      }
      if (u.hostname === 'github.com') return cleanGithubUrl(u.href);
      return '';
    } catch (e) { return ''; }
  }
  var currentRepo = repoId(originalOf(location.href));
  function trusted(event: Event | null | undefined, action: () => void): void {
    if (!event?.isTrusted) return;
    action();
  }
  function goOriginal(event?: Event | null): void {
    trusted(event, function () {
      var target = originalOf(location.href);
      location.href = target || (GITHUB_ORIGIN + '/');
    });
  }
  function makeButton(label: string, primary: boolean | undefined, onClick: (e: MouseEvent) => void): HTMLButtonElement {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    if (primary) b.className = 'primary';
    b.addEventListener('click', onClick);
    return b;
  }
  var active: HTMLElement | null = null, timer: number = 0;
  function notify(message: string, bad: boolean, ms: number, actions?: Array<{ label: string; primary?: boolean; onClick: (e: MouseEvent) => void }>): HTMLElement {
    mount();
    clearTimeout(timer);
    if (active) active.remove();
    var card = document.createElement('div');
    card.className = 'card' + (bad ? ' bad' : '');
    var text = document.createElement('div'); text.className = 'text';
    var strong = document.createElement('b'); strong.textContent = message;
    text.append(strong);
    card.append(text);
    if (actions?.length) {
      var row = document.createElement('div'); row.className = 'row';
      actions.forEach(function (a) { row.append(makeButton(a.label, a.primary, a.onClick)); });
      card.append(row);
    }
    slot.append(card); active = card;
    if (ms) timer = setTimeout(function () { if (active === card) { card.remove(); active = null; } }, ms);
    return card;
  }

  var seenKey = 'grsMirrorToast:' + location.host, seen = false;
  try { seen = sessionStorage.getItem(seenKey) === '1'; } catch (e) {}
  if (!seen && originalOf(location.href)) {
    notify('已通过镜像 ' + location.host + ' 打开 GitHub', false, 6000,
      [{ label: '返回源站', primary: true, onClick: goOriginal }]);
    try { sessionStorage.setItem(seenKey, '1'); } catch (e) {}
  }

  var limitedNotified = false;
  function looksLimited(): boolean {
    if (/^\s*429|too many requests|rate limit/i.test(document.title || '')) return true;
    var body = (document.body && document.body.innerText) || '';
    return body.trim().length < 1200 && /too many requests|rate limit exceeded|请求过于频繁|访问过于频繁/i.test(body.slice(0, 600));
  }
  function checkLimited(): void {
    if (!limitedNotified && looksLimited()) {
      limitedNotified = true;
      notify('这个镜像暂时被限流了（HTTP 429）', true, 0, [
        { label: '换个镜像', primary: true, onClick: function (e) { trusted(e, function () { void switchSite(); }); } },
        { label: '返回源站', onClick: goOriginal },
        { label: '刷新', onClick: function (e) { trusted(e, function () { location.reload(); }); } }
      ]);
    }
  }
  async function switchSite(): Promise<void> {
    var res = await bgSend<MirrorSwitchReply>('mirror-switch', {});
    if (res?.ok && res.url) { location.replace(res.url); return; }
    notify('暂时没有其他可用镜像' + (res?.error ? '：' + res.error : ''), true, 6000,
      [{ label: '返回源站', primary: true, onClick: goOriginal }]);
  }

  // @ts-ignore: keep the untyped signature required by tests.
  function sensitiveUrl(abs) {
    try {
      if (abs.origin === location.origin && PREFIX_MODE && /^\/https?:\/\//i.test(abs.pathname)) {
        return sensitiveUrl(new URL(abs.pathname.slice(1) + abs.search + abs.hash));
      }
      if ((abs.origin === location.origin || abs.hostname === 'github.com' || abs.hostname === 'www.github.com') && sensitiveGithubPath(abs.pathname)) {
        return GITHUB_ORIGIN + abs.pathname + abs.search + abs.hash;
      }
    } catch (e) {}
    return '';
  }
  function mapHref(href: string | null): string | null {
    if (!href || /^(#|mailto:|javascript:|data:|blob:)/i.test(href)) return null;
    var abs;
    try { abs = new URL(href, location.href); } catch (e) { return null; }
    var secure = sensitiveUrl(abs);
    if (secure) return secure;
    var gh = '';
    if (abs.hostname === 'github.com' || abs.hostname === 'www.github.com') gh = GITHUB_ORIGIN + abs.pathname + abs.search + abs.hash;
    else if (abs.origin === location.origin) {
      if (PREFIX_MODE && /^\/https?:\/\//i.test(abs.pathname)) gh = cleanGithubUrl(abs.pathname.slice(1) + abs.search + abs.hash);
      else gh = GITHUB_ORIGIN + abs.pathname + abs.search + abs.hash;
    }
    if (!gh) return null;
    // Keep other repositories on the official site rather than sending their URLs to the mirror.
    if (gh && currentRepo && repoId(gh) && !sameRepo(currentRepo, repoId(gh))) return gh;
    // Attachments always stay on GitHub or enter the verified queue; never fetch them from a mirror.
    if (ASSET_PATH.test(new URL(gh).pathname)) return gh;
    if (PREFIX_MODE) return ORIGIN + '/' + gh;
    return gh.replace(/^https:\/\/github\.com/, '') || '/';
  }
  function rewrite(): void {
    for (var a of document.querySelectorAll('a[href]')) {
      var next = mapHref(a.getAttribute('href'));
      if (next && next !== a.getAttribute('href')) a.setAttribute('href', next);
    }
    for (var f of document.querySelectorAll('form')) {
      var action = f.getAttribute('action');
      var nextAct = mapHref(action);
      var method = (f.getAttribute('method') || 'get').toLowerCase();
      if (!action && (method !== 'get' || f.querySelector('input[type="password"]'))) nextAct = GITHUB_ORIGIN + '/login';
      if (nextAct && nextAct !== action) f.setAttribute('action', nextAct);
    }
  }
  function eventMethod(submitter: HTMLElement | null, form: HTMLFormElement): string {
    return submitter?.getAttribute?.('formmethod') || form.getAttribute('method') || 'get';
  }
function submitUrl(event: SubmitEvent, form: HTMLFormElement): URL | null {
  var raw = event.submitter?.hasAttribute?.('formaction') ? event.submitter.getAttribute('formaction') : form.getAttribute('action');
  if (raw == null || raw === '') return new URL(document.URL);
  try { return new URL(raw, document.baseURI); } catch (e) { return null; }
}
  document.addEventListener('submit', function (e) {
    var form = e.target as HTMLFormElement | null;
    if (!form?.tagName || form.tagName.toUpperCase() !== 'FORM') return;
    var method = (eventMethod(e.submitter, form) || 'get').toLowerCase();
    var credential = !!form.querySelector('input[type="password"]') || method !== 'get';
    if (!credential) return;
    var action = submitUrl(e, form);
    if (!action || action.origin !== GITHUB_ORIGIN) {
      e.preventDefault(); e.stopImmediatePropagation();
      notify('为保护账号，登录和密码表单只能提交到 GitHub 官方站点', true, 6000,
        [{ label: '前往 GitHub 登录', primary: true, onClick: function (event) {
          trusted(event, function () { location.href = GITHUB_ORIGIN + '/login'; });
        } }]);
    }
  }, true);
  var currentSensitive = sensitiveUrl(new URL(location.href));
  if (currentSensitive) {
    location.replace(currentSensitive);
    return;
  }
  function refresh(): void { try { rewrite(); } catch (e) {} checkLimited(); }
  refresh();
  document.addEventListener('DOMContentLoaded', refresh, { once: true });
  window.addEventListener('load', refresh, { once: true });
  try {
    var mo = new MutationObserver(refresh);
    mo.observe(document, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 45000);
  } catch (e) {}

  function assetOf(href: string): string {
    try {
      var abs = new URL(href, location.href);
      var gh = abs.hostname === 'github.com' ? abs.href : originalOf(abs.href);
      return gh ? cleanAssetUrl(gh) : '';
    } catch (e) { return ''; }
  }
  async function takeDownload(e: MouseEvent): Promise<void> {
    if (e.defaultPrevented || !e.isTrusted || (e.type === 'click' ? e.button !== 0 : e.button !== 1)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = e.target as Element | null;
    var a = target?.closest?.('a[href*="/releases/download/"]') as HTMLAnchorElement | null;
    if (!a || !a.href || (a.target && a.target !== '_self')) return;
    var asset = assetOf(a.href);
    if (!asset) return;
    e.preventDefault(); e.stopPropagation();
    var res = await bgSend<EnqueueReply>('mirror-enqueue', { url: asset });
    if (res?.error) {
      notify('加入下载队列失败：' + res.error, true, 5000);
      location.href = asset;
      return;
    }
    var parsed = parseAssetUrl(asset);
    if (res.added) notify('已加入下载队列：' + (parsed?.asset || '附件'), false, 4000);
    else if (res.duplicate) notify('该附件已在下载队列中', false, 4000);
    else notify('未加入下载队列', true, 4000);
  }
  document.addEventListener('click', function (e) { if (e.button === 0) void takeDownload(e); }, true);
  document.addEventListener('auxclick', function (e) { if (e.button === 1) void takeDownload(e); }, true);
})();

/* Release Studio settings page (Apache-2.0 adaptation of release-downloader options).
 * All settings auto-save on change. Mirror section: one master switch + unified probe/backup picker. */
(function () {
  'use strict';
  interface AuthState { origin: string; host: string; authorized: boolean; }
  var $ = function (id: string): any { return document.getElementById(id); };
  var bools = ['translation', 'chineseReadme', 'bilingual', 'translateTime', 'downloadCount', 'subfolder', 'captureLinks', 'segEnabled', 'notify', 'autoProbe', 'ghBoost'] as const;
  var nums = ['concurrency', 'maxRetries', 'threads', 'segMaxMB'] as const;
  var strings = ['bilingualStyle', 'timeFormat', 'customTimeFormat'] as const;
  var pool: PoolState = { candidates: [], routes: [], sites: [] }, current: Settings = DEFAULT_SETTINGS, canEdit = false, saving = false, configured = false, tokenBusy = false;
  var authOrigins = new Map<string, AuthState>(), authSelected = new Set<string>(), authBusy = false, authStateRun = 0, authRendered = '';
  var mirrorPicker: MirrorPanelInstance | null = null, saveTimer: number = 0, savedTimer: number = 0, authInfoDefault = '';
  function status(id: string, message: string, error?: boolean): void {
    var node = $(id);
    if (!node) return;
    node.textContent = message || '';
    node.classList.toggle('error', !!error);
  }
  function flashSaved(text?: string): void {
    clearTimeout(savedTimer);
    status('saved', text || '已自动保存');
    savedTimer = setTimeout(function () { status('saved', ''); }, 1800);
  }
  function configureToken(isConfigured?: boolean): void {
    configured = !!isConfigured;
    $('token').disabled = $('saveToken').disabled = tokenBusy || !canEdit;
    $('removeToken').disabled = tokenBusy || !canEdit || !configured;
    status('tokenInfo', configured ? '已保存 Token（不回显）' : '未配置 Token');
  }
  function conditional(): void {
    $('bilingualPanel').hidden = !$('bilingual').checked;
    $('timePanel').hidden = !$('translateTime').checked;
    $('patternPanel').hidden = $('timeFormat').value !== 'custom';
    $('segPanel').hidden = !$('segEnabled').checked;
    $('pathPreview').textContent = $('subfolder').checked ? '保存到：仓库名 / 系统 / 文件名（平台可识别时）' : '保存到浏览器下载目录，不另外创建子目录';
  }
  function opt(value: any, label: any): HTMLOptionElement { var o = document.createElement('option'); o.value = value; o.textContent = label; return o; }
  function syncAuthRows(): void {
    for (var label of $('authList').querySelectorAll('.auth-option') as NodeListOf<HTMLLabelElement>) {
      var origin = label.dataset.origin;
      if (!origin) continue;
      var state = authOrigins.get(origin);
      if (!state) continue;
      var input = label.querySelector('input');
      if (input) input.checked = authSelected.has(state.origin);
      label.classList.toggle('granted', state.authorized);
      var badge = label.querySelector('.auth-state');
      if (badge) badge.textContent = state.authorized ? '已授权' : '未授权';
    }
  }
  function paintAuthActions(): void {
    var selected = Array.from(authSelected).filter(function (origin) { return authOrigins.has(origin); });
    var granted = selected.filter(function (origin) { return !!authOrigins.get(origin)?.authorized; });
    var pending = selected.filter(function (origin) { return !authOrigins.get(origin)?.authorized; });
    var grantedTotal = 0;
    for (var state of authOrigins.values()) if (state.authorized) grantedTotal++;
    $('authSummary').textContent = '选择镜像地址（已授权 ' + grantedTotal + ' / 共 ' + authOrigins.size + '）' + (selected.length ? ' · 已选 ' + selected.length : '');
    var locked = !canEdit || authBusy;
    $('grant').disabled = locked || !pending.length;
    $('revoke').disabled = locked || !granted.length;
    $('grant').textContent = '授权所选' + (pending.length ? '（' + pending.length + '）' : '');
    $('revoke').textContent = '撤销所选' + (granted.length ? '（' + granted.length + '）' : '');
    $('selectUnauthorized').disabled = locked || grantedTotal === authOrigins.size;
    $('selectAuthorized').disabled = locked || !grantedTotal;
    $('clearAuthSelection').disabled = !selected.length;
  }
  function renderAuthList(): void {
    var list = $('authList'), key = Array.from(authOrigins.keys()).join('\n');
    if (key !== authRendered) {
      authRendered = key;
      if (!authOrigins.size) {
        var empty = document.createElement('p');
        empty.className = 'minor auth-empty';
        empty.textContent = '暂无可授权地址。可在上方添加自定义镜像地址。';
        list.replaceChildren(empty);
      } else {
        list.replaceChildren(...Array.from(authOrigins.values(), function (state): HTMLLabelElement {
          var label = document.createElement('label');
          label.className = 'auth-option' + (state.authorized ? ' granted' : '');
          label.dataset.origin = state.origin;
          var input = document.createElement('input');
          input.type = 'checkbox'; input.value = state.origin;
          input.checked = authSelected.has(state.origin);
          var host = document.createElement('span');
          host.className = 'auth-host'; host.textContent = state.host;
          var badge = document.createElement('span');
          badge.className = 'auth-state'; badge.textContent = state.authorized ? '已授权' : '未授权';
          label.append(input, host, badge);
          return label;
        }));
      }
    }
    syncAuthRows();
    paintAuthActions();
  }
  async function refreshAuthStates(): Promise<void> {
    var run = ++authStateRun, origins = Array.from(authOrigins.keys()), granted: Set<string> | null = null;
    try {
      var all = await EXT.permissions.getAll?.();
      if (all && Array.isArray(all.origins)) {
        granted = new Set<string>();
        for (var raw of all.origins) {
          var origin = siteBase(String(raw).replace(/\/\*$/, ''));
          if (origin && !isOfficialOrigin(origin)) granted.add(origin);
        }
      }
    } catch (e) {}
    var checks = await Promise.all(origins.map(async function (origin): Promise<[string, boolean]> {
      return [origin, granted ? granted.has(origin) : await hasOrigin(origin)];
    }));
    if (run !== authStateRun) return;
    for (var pair of checks) {
      var state = authOrigins.get(pair[0]);
      if (state) state.authorized = pair[1];
    }
    if (granted) {
      for (var extraOrigin of granted) if (!authOrigins.has(extraOrigin)) authOrigins.set(extraOrigin, { origin: extraOrigin, host: new URL(extraOrigin).host, authorized: true });
    }
    renderAuthList();
  }
  function enabledItems(): MirrorRow[] {
    return (pool.candidates || []).filter(function (c) { return c.enabled && c.authorized; }).sort(function (a, b) {
      return (b.web?.ok ? 1 : 0) - (a.web?.ok ? 1 : 0) || ((a.web?.ok ? a.web.ttfb || a.web.ms : 99999) - (b.web?.ok ? b.web.ttfb || b.web.ms : 99999));
    });
  }
  function refreshSelectors(): void {
    var prevRoute = $('preferRoute').value || current.preferRoute || '';
    var nextAuth = new Map<string, AuthState>(), routeOpts: HTMLOptionElement[] = [opt('', '自动选择（最快带宽）'), opt(PREF_DIRECT, '仅 GitHub 直连')];
    var enabled = enabledItems();
    for (var c of pool.candidates || []) nextAuth.set(c.origin, { origin: c.origin, host: c.host, authorized: !!c.authorized });
    for (var r of pool.routes || []) {
      if (!r.prefix) continue;
      var o = siteBase(r.prefix);
      if (o && !nextAuth.has(o)) nextAuth.set(o, { origin: o, host: new URL(o).host, authorized: !!r.authorized });
    }
    for (var site of enabled) {
      routeOpts.push(opt(site.prefix, site.host + (site.dl?.ok ? '（' + fmtSpeed(site.dl.bps) + '）' : '（备用线路）')));
    }
    if (prevRoute && prevRoute !== PREF_DIRECT && !routeOpts.some(function (o) { return o.value === prevRoute; })) {
      var po = siteBase(prevRoute);
      if (po) routeOpts.push(opt(prevRoute, new URL(po).host + (nextAuth.get(po)?.authorized ? '（已授权·未入备用）' : '（未授权）')));
    }
    authOrigins = nextAuth;
    for (var selected of Array.from(authSelected)) if (!authOrigins.has(selected)) authSelected.delete(selected);
    $('preferRoute').replaceChildren(...routeOpts);
    $('preferRoute').value = prevRoute;

    var siteOpts: HTMLOptionElement[] = [opt('', '自动选择（延迟最低）')];
    for (var sItem of enabled) {
      var label = sItem.host + (sItem.web?.ok ? ' · ' + (sItem.web.ttfb || sItem.web.ms) + ' ms' : '') + (!sItem.web?.ok && sItem.pre?.ok ? ' · 预检 ' + sItem.pre.ms + ' ms' : '');
      siteOpts.push(opt(sItem.base, label));
    }
    var gh = current.ghSite || '';
    if (gh && !enabled.some(function (x) { return x.base === gh; })) siteOpts.push(opt(gh, new URL(gh).host + '（未加入备用）'));
    $('ghSite').replaceChildren(...siteOpts);
    $('ghSite').value = gh;
    renderAuthList();
    void refreshAuthStates();
  }
  function fill(s: Settings): void {
    current = s;
    for (var key of bools) $(key).checked = key === 'ghBoost' ? !!(s.ghBoost || s.useMirrors) : !!s[key];
    for (var n of nums) {
      var input = $(n);
      if (input.tagName === 'SELECT' && !Array.from(input.options as ArrayLike<HTMLOptionElement>).some(function (o) { return Number(o.value) === s[n]; })) input.append(opt(s[n], s[n]));
      input.value = s[n];
    }
    for (var k of strings) $(k).value = s[k];
    conditional();
    refreshSelectors();
  }
  async function getRoutes(): Promise<void> {
    var r = await bgSend<MirrorPoolReply>('routes');
    if (r.error) { status('routesInfo', r.error, true); return; }
    pool = r;
    if (r.settings) current = r.settings;
    refreshSelectors();
  }
  function formPatch(): Record<string, any> {
    var p: Record<string, any> = {};
    for (var key of bools) p[key] = $(key).checked;
    p.useMirrors = p.ghBoost;
    for (var n of nums) p[n] = $(n).value === '' ? DEFAULT_SETTINGS[n] : Number($(n).value);
    for (var k of strings) p[k] = $(k).value;
    p.preferRoute = $('preferRoute').value || '';
    p.ghSite = $('ghSite').value || '';
    return p;
  }
  async function autoSave(patch?: Record<string, any>, message?: string): Promise<void> {
    if (!canEdit || saving) return;
    saving = true;
    status('saved', '保存中…');
    var r = await bgSend<SettingsReply>('save-settings', { patch: patch || formPatch() });
    saving = false;
    if (r.error) { status('saved', r.error, true); return; }
    current = r.settings;
    conditional();
    flashSaved(message || '已自动保存');
    if (!patch || patch.preferRoute !== undefined || patch.ghSite !== undefined || patch.extraRoutes !== undefined) refreshSelectors();
  }
  function scheduleAutoSave(): void {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { void autoSave(); }, 200);
  }

  $('preferences').addEventListener('submit', function (e: Event) {
    e.preventDefault();
    clearTimeout(saveTimer);
    void autoSave();
  });
  $('preferences').addEventListener('change', function (e: Event) {
    var t = e.target as HTMLInputElement | null;
    if (!t || t.closest('#optionsMirrorRoot')) return;
    if (t.id === 'ghBoost' || t.id === 'ghSite' || t.id === 'preferRoute') return;
    conditional();
    scheduleAutoSave();
  });
  $('ghSite').addEventListener('change', function () {
    current.ghSite = $('ghSite').value;
    void autoSave({ ghSite: current.ghSite }, current.ghSite ? '网页镜像已指定为 ' + new URL(current.ghSite).host + '（失效自动回退）' : '网页镜像已改为自动选最低延迟');
  });
  $('preferRoute').addEventListener('change', function () {
    current.preferRoute = $('preferRoute').value;
    void autoSave({ preferRoute: current.preferRoute }, current.preferRoute === PREF_DIRECT ? '下载已设为仅走官方直连' : (current.preferRoute ? '下载已优先指定 ' + new URL(current.preferRoute).host : '下载已改为自动选最快线路'));
  });
  $('ghBoost').addEventListener('change', async function () {
    if (!canEdit) return;
    var on = $('ghBoost').checked;
    $('ghBoost').disabled = true;
    var r = await bgSend<MirrorPoolState>('pool-set', { enabled: on });
    $('ghBoost').disabled = false;
    if (r.error) { $('ghBoost').checked = !on; status('routesInfo', r.error, true); return; }
    pool = r;
    current = r.settings;
    $('ghBoost').checked = !!(current.ghBoost || current.useMirrors);
    if (mirrorPicker) await mirrorPicker.refresh(true);
    refreshSelectors();
    flashSaved(on ? '已开启 GitHub 国内访问镜像加速' : '已关闭镜像加速，回到 GitHub 直连');
  });

  $('authList').addEventListener('change', function (e: Event) {
    var input = e.target as HTMLInputElement | null;
    if (!input || input.type !== 'checkbox') return;
    if (input.checked) authSelected.add(input.value); else authSelected.delete(input.value);
    paintAuthActions();
  });
  $('selectUnauthorized').addEventListener('click', function () {
    authSelected.clear();
    for (var [origin, state] of authOrigins) if (!state.authorized) authSelected.add(origin);
    syncAuthRows(); paintAuthActions();
  });
  $('selectAuthorized').addEventListener('click', function () {
    authSelected.clear();
    for (var [origin, state] of authOrigins) if (state.authorized) authSelected.add(origin);
    syncAuthRows(); paintAuthActions();
  });
  $('clearAuthSelection').addEventListener('click', function () {
    authSelected.clear(); syncAuthRows(); paintAuthActions();
  });
  $('reset').addEventListener('click', async function () {
    if (!canEdit || saving) return;
    saving = true;
    var r = await bgSend<SettingsReply>('save-settings', { patch: DEFAULT_SETTINGS });
    saving = false;
    if (r.error) { status('saved', r.error, true); return; }
    fill(r.settings);
    await getRoutes();
    if (mirrorPicker) await mirrorPicker.refresh(false);
    status('saved', '已恢复默认设置；域名授权、Token 和下载记录未更改');
  });
  $('grant').addEventListener('click', async function () {
    if (!canEdit || authBusy) return;
    var targets = Array.from(authSelected).filter(function (origin) { return authOrigins.has(origin) && !authOrigins.get(origin)!.authorized; });
    var patterns = targets.map(mirrorPermissionPattern).filter(Boolean);
    if (!patterns.length) return;
    authBusy = true; paintAuthActions();
    try {
      var ok = await EXT.permissions.request({ origins: patterns });
      if (ok) {
        authSelected.clear();
        var checks = await Promise.all(targets.map(async function (o): Promise<string | null> { return (await hasOrigin(o)) ? o : null; }));
        var grantedChecks = checks.filter(function (o): o is string { return !!o; });
        var merged = Array.from(new Set((current.enabledMirrors || []).concat(grantedChecks)));
        await bgSend<MirrorPoolState>('pool-set', { enabledMirrors: merged });
        status('authInfo', '已授权并加入备用池 ' + grantedChecks.length + ' 个域名，可点击「测速」测真实速度');
      } else status('authInfo', '未授予镜像访问权限', true);
    } catch (e) { status('authInfo', '浏览器没有授予镜像访问权限', true); }
    authBusy = false;
    await getRoutes();
    if (mirrorPicker) await mirrorPicker.refresh(true);
  });
  $('revoke').addEventListener('click', async function () {
    if (!canEdit || authBusy) return;
    var targets = Array.from(authSelected).filter(function (origin) { return authOrigins.has(origin) && authOrigins.get(origin)!.authorized; });
    var patterns = targets.map(mirrorPermissionPattern).filter(Boolean);
    if (!patterns.length) return;
    authBusy = true; paintAuthActions();
    try {
      var ok = await EXT.permissions.remove({ origins: patterns });
      status('authInfo', ok ? '已撤销 ' + targets.length + ' 个域名的访问权限' : '没有可撤销的权限', !ok);
      authSelected.clear();
    } catch (e) { status('authInfo', '撤销授权失败', true); }
    authBusy = false;
    await getRoutes();
    if (mirrorPicker) await mirrorPicker.refresh(true);
  });
  $('refreshPool').addEventListener('click', async function (this: HTMLButtonElement) {
    this.disabled = true; status('routesInfo', '正在读取在线候选列表…');
    var r = await bgSend<RefreshPoolReply>('refresh-pool');
    await getRoutes();
    if (mirrorPicker) await mirrorPicker.refresh(true);
    status('routesInfo', r.error || (r.from === 'remote' ? '已更新候选线路；新候选不会自动授权，点「测速」后再挑选备用' : '刷新未成功，继续使用已有内置线路'), r.from !== 'remote');
    this.disabled = false;
  });
  $('clearHistory').addEventListener('click', async function (this: HTMLButtonElement) {
    if (!canEdit || !confirm('清除扩展的下载历史？已下载的文件及浏览器下载历史不会被删除。')) return;
    this.disabled = true;
    var r = await bgSend<SimpleReply>('clear-history');
    status('historyInfo', r.error || '已清除扩展记录，磁盘文件未更改', !!r.error);
    this.disabled = false;
  });
  async function setToken(value: string): Promise<void> {
    if (!canEdit || tokenBusy) return;
    tokenBusy = true;
    $('token').value = '';
    configureToken(configured);
    var result = await bgSend<TokenReply>('token-set', { token: value });
    tokenBusy = false;
    configureToken(result.error ? configured : !!result.configured);
    if (result.error) status('tokenInfo', result.error, true);
  }
  $('tokenForm').addEventListener('submit', function (e: Event) {
    e.preventDefault();
    var value = $('token').value.trim();
    if (!value || !tokenFormat(value)) { status('tokenInfo', 'Token 格式不正确，未保存', true); return; }
    void setToken(value);
  });
  $('removeToken').addEventListener('click', function () { void setToken(''); });
  function renderSiteReport(reportBox: HTMLElement, list: MirrorRow[]): void {
    var body = reportBox.querySelector('.probe-list')!, summary = reportBox.querySelector('summary')!;
    var tested = list.filter(function (x) { return x.authorized && (x.web || x.dl); });
    reportBox.hidden = !tested.length;
    if (!tested.length) { body.replaceChildren(); return; }
    var webOk = tested.filter(function (x) { return x.web?.ok; }).length;
    summary.textContent = '网页镜像检测报告 · 网页可用 ' + webOk + '/' + tested.length + ' 条已授权线路';
    tested.sort(function (a, b) { return (b.web?.ok ? 1 : 0) - (a.web?.ok ? 1 : 0) || (a.web?.ms || 99999) - (b.web?.ms || 99999); });
    body.replaceChildren(...tested.map(function (x) {
      var ok = !!(x.web?.ok || x.dl?.ok), row = document.createElement('div');
      row.className = 'probe-row ' + (ok ? 'ok' : 'fail');
      var name = document.createElement('strong'); name.textContent = x.host;
      var main = document.createElement('span');
      main.textContent = x.web?.ok ? '网页可用 · ' + (x.web.ttfb || x.web.ms) + ' ms' : (x.web ? '网页不可用' : '网页未测');
      var meta = document.createElement('small');
      var bits: string[] = [];
      if (x.web) {
        bits.push('拼接 ' + (x.web.kind === 'prefix' ? '前缀代理' : '路径直连'));
        if (x.web.code) bits.push('HTTP ' + x.web.code);
        bits.push('耗时 ' + x.web.ms + ' ms');
      }
      if (x.dl) bits.push(x.dl.ok ? '带宽 ' + fmtSpeed(x.dl.bps) : '下载未通过');
      var target = (x.web?.kind || x.kind) === 'prefix' ? x.origin + '/https://github.com/octocat/Hello-World' : x.origin + '/octocat/Hello-World';
      var finalUrl = x.web?.final || target;
      bits.push('最终地址：' + finalUrl);
      meta.textContent = bits.join(' · ');
      row.title = finalUrl;
      row.append(name, main, meta);
      return row;
    }));
  }
  async function init(): Promise<void> {
    authInfoDefault = $('routesInfo').textContent;
    $('ver').textContent = 'v' + APP_INFO.version;
    $('reset').disabled = $('clearHistory').disabled = $('refreshPool').disabled = $('probeSites').disabled = true;
    configureToken(false); fill(DEFAULT_SETTINGS);
    var result = await bgSend<SettingsReply>('settings');
    if (result.error) { status('saved', result.error, true); return; }
    canEdit = true;
    $('reset').disabled = $('clearHistory').disabled = $('refreshPool').disabled = false;
    fill(result.settings); configureToken(result.configured);
    await getRoutes();
    mirrorPicker = MirrorPanel.create({
      root: $('optionsMirrorRoot'),
      summaryEl: $('optionsPoolSummary'),
      statusEl: $('routesInfo'),
      renderReport: renderSiteReport,
      onChanged: function (r) {
        if (r.candidates) pool.candidates = r.candidates;
        if (r.routes) pool.routes = r.routes;
        if (r.settings) {
          current = r.settings;
          // Picker actions (grant / set as backup) can turn the master switch on; keep the checkbox in sync.
          if (!$('ghBoost').disabled) $('ghBoost').checked = !!(current.ghBoost || current.useMirrors);
        }
        refreshSelectors();
      }
    });
    status('routesInfo', authInfoDefault, false);
    $('probeSites').disabled = false;
    await mirrorPicker.refresh(false);
  }
  void init();
})();

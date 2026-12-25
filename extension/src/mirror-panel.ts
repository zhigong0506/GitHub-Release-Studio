/* Shared mirror candidate picker: speed-test all candidates first, then grant & enable backups.
 * Mental model: checked rows ARE the backup pool. Used identically by popup and options. */
(function () {
  'use strict';
  function el(tag: string, className?: string | null, text?: string | null): HTMLElement {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function siteFail(reason: unknown): string {
    var r = String(reason || '');
    if (r === 'timeout') return '超时';
    if (r === 'dead') return '连不上';
    if (r === 'range') return '不支持分片';
    if (r === 'redirect') return '跳转';
    if (r === 'html' || r === 'not-html') return '非文件响应';
    if (r === 'truncated') return '提前结束';
    if (r === 'rate-limit') return '被限流';
    if (r === 'not-github') return '非 GitHub 页';
    if (r === 'unauthorized') return '未授权';
    if (r.startsWith('http:')) return 'HTTP ' + r.slice(5);
    return r ? '不可用' : '未通过';
  }
  function create(opts: MirrorPanelOptions): MirrorPanelInstance {
    var root = opts.root, onStatus = opts.onStatus || function () {}, onChanged = opts.onChanged || function () {};
    var list: MirrorRow[] = [], selected = new Set<string>(), busy = false, probing = false, filter: 'all' | 'reachable' | 'enabled' = 'all', userTouched = false;
    var ui: {
      summary: Element | null; status: Element | null;
      primaryBtn: HTMLButtonElement | null; applyBtn: HTMLButtonElement | null; revokeBtn: HTMLButtonElement | null; probeBtn: HTMLButtonElement | null;
    } = {
      summary: opts.summaryEl || root.querySelector('[data-mirror-summary]'),
      status: opts.statusEl || root.querySelector('.mirror-status'),
      primaryBtn: null, applyBtn: null, revokeBtn: null, probeBtn: null
    };
    // Authorized rows only count as reachable with a passing real web probe; stale prechecks must not re-select a broken mirror.
    function reachable(x: MirrorRow): boolean { return x.authorized ? !!x.web?.ok : !!x.pre?.ok; }
    function enabledCount(): number { return list.filter(function (x) { return x.enabled; }).length; }
    function authorizedCount(): number { return list.filter(function (x) { return x.authorized; }).length; }
    function visibleItems(): MirrorRow[] {
      if (filter === 'reachable') return list.filter(reachable);
      if (filter === 'enabled') return list.filter(function (x) { return x.enabled; });
      return list.slice();
    }
    function notice(message: string, error?: boolean): void {
      if (ui.status) { ui.status.textContent = message || ''; ui.status.classList.toggle('error', !!error); }
      onStatus(message, error);
    }
    function pageFail(x: MirrorRow): string {
      var r = x.web;
      if (!r || r.ok) return '';
      if (r.reason === 'redirect') return '返回首页或跳转';
      if (r.reason === 'not-github') return '非网页镜像';
      return '网页 ' + siteFail(r.reason);
    }
    function delayText(x: MirrorRow): string {
      if (x.web?.ok) return '网页 ' + (x.web.ttfb || x.web.ms) + ' ms';
      if (x.web) return pageFail(x);
      if (x.pre?.ok) return (x.authorized ? '可达 ' : '预检 ') + x.pre.ms + ' ms';
      if (!x.pre) return '未测速';
      return siteFail(x.pre?.reason || '');
    }
    function speedText(x: MirrorRow): string {
      if (!x.authorized) return '授权后测带宽';
      if (x.dl?.ok) return '下载 ' + fmtSpeed(x.dl.bps);
      if (x.dl && !x.dl.ok) return '下载 ' + siteFail(x.dl.err);
      return x.web ? '带宽待测' : '下载待测';
    }
    function pendingState() {
      var sel = list.filter(function (x) { return selected.has(x.origin); });
      var ungranted = sel.filter(function (x) { return !x.authorized; });
      // Only authorized rows can enter the backup pool; checked-but-unauthorized rows wait for the grant button.
      var targetEnabled = new Set(sel.filter(function (x) { return x.authorized; }).map(function (x) { return x.origin; }));
      var curEnabled = new Set(list.filter(function (x) { return x.enabled; }).map(function (x) { return x.origin; }));
      var changed = targetEnabled.size !== curEnabled.size || Array.from(targetEnabled).some(function (o) { return !curEnabled.has(o); });
      return { sel: sel, ungranted: ungranted, targetEnabled: targetEnabled, changed: changed };
    }
    function renderReport(): void {
      var reportBox = root.querySelector<HTMLElement>('[data-mirror-report]');
      if (!reportBox) return;
      if (typeof opts.renderReport === 'function') { opts.renderReport(reportBox, list.slice()); return; }
      var body = reportBox.querySelector('.probe-list'), summary = reportBox.querySelector('summary');
      var tested = list.filter(function (x) { return x.authorized && (x.web || x.dl); });
      reportBox.hidden = !tested.length;
      if (!tested.length) { if (body) body.replaceChildren(); return; }
      var webOk = tested.filter(function (x) { return x.web?.ok; }).length;
      if (summary) summary.textContent = '网页镜像检测报告 · 网页可用 ' + webOk + '/' + tested.length + ' 条已授权线路';
      var rows = tested.slice().sort(function (a, b) {
        return (b.web?.ok ? 1 : 0) - (a.web?.ok ? 1 : 0) || (a.web?.ms || 99999) - (b.web?.ms || 99999);
      }).map(function (x) {
        var ok = !!(x.web?.ok || x.dl?.ok), row = el('div', 'probe-row ' + (ok ? 'ok' : 'fail'));
        var bits: string[] = [];
        if (x.web) {
          bits.push('拼接 ' + (x.web.kind === 'prefix' ? '前缀代理' : '路径直连'));
          if (x.web.code) bits.push('HTTP ' + x.web.code);
          if (x.web.ms) bits.push('网页总耗时 ' + x.web.ms + ' ms');
        }
        if (x.dl) bits.push(x.dl.ok ? '采样带宽 ' + fmtSpeed(x.dl.bps) : '下载探测 ' + siteFail(x.dl.err));
        var target = x.kind === 'prefix' || x.web?.kind === 'prefix'
          ? x.origin + '/https://github.com/octocat/Hello-World'
          : x.origin + '/octocat/Hello-World';
        var finalUrl = x.web?.final || target;
        bits.push('最终地址：' + finalUrl);
        var main = x.web?.ok ? '网页可用 · ' + (x.web.ttfb || x.web.ms) + ' ms' : (x.web ? siteFail(x.web.reason) : '网页未测');
        row.append(el('strong', '', x.host), el('span', '', main), el('small', '', bits.join(' · ')));
        row.title = finalUrl;
        return row;
      });
      if (body) body.replaceChildren(...rows);
    }
    function syncButtons(): void {
      var st = pendingState();
      if (ui.primaryBtn) {
        ui.primaryBtn.hidden = !st.ungranted.length;
        ui.primaryBtn.disabled = busy || probing || !st.ungranted.length;
        ui.primaryBtn.textContent = '授权并设为备用' + (st.ungranted.length ? '（' + st.ungranted.length + '）' : '');
      }
      if (ui.applyBtn) {
        ui.applyBtn.hidden = !st.changed;
        ui.applyBtn.disabled = busy || probing || !st.changed;
        ui.applyBtn.textContent = '应用备用选择' + (st.ungranted.length ? '（已授权 ' + st.targetEnabled.size + ' 条）' : '');
      }
      if (ui.revokeBtn) ui.revokeBtn.disabled = busy || probing || !st.sel.some(function (x) { return x.authorized; });
      if (ui.probeBtn) {
        ui.probeBtn.disabled = probing || busy;
        ui.probeBtn.textContent = probing ? '测速中…' : '测速';
      }
      if (ui.summary) {
        var usable = list.filter(function (x) { return x.enabled && x.web?.ok; }).length;
        ui.summary.textContent = '备用 ' + enabledCount() + ' 条（网页可用 ' + usable + '） · 已授权 ' + authorizedCount() + '/' + list.length + ' · 已勾选 ' + st.sel.length;
      }
      for (var label of root.querySelectorAll<HTMLLabelElement>('.mirror-cand')) {
        var origin = label.dataset.origin, item = list.find(function (x) { return x.origin === origin; });
        if (!item) continue;
        var cb = label.querySelector<HTMLInputElement>('input[type=checkbox]');
        if (cb) { cb.checked = selected.has(origin || ''); cb.disabled = busy || probing; }
        label.classList.toggle('checked', selected.has(origin || ''));
      }
    }
    function renderRows(): void {
      var box = root.querySelector<HTMLElement>('.mirror-cand-list');
      if (!box) { syncButtons(); renderReport(); return; }
      var items = visibleItems();
      if (!items.length) {
        box.replaceChildren(el('div', 'mirror-cand-empty', list.length ? '当前筛选下没有线路' : '暂无候选线路，点「测速」或添加自定义地址'));
        syncButtons(); renderReport();
        return;
      }
      box.replaceChildren(...items.map(function (x) {
        var label = el('label', 'mirror-cand' + (selected.has(x.origin) ? ' checked' : '') + (x.enabled ? ' enabled' : '')) as HTMLLabelElement;
        label.dataset.origin = x.origin;
        var cb = document.createElement('input');
        cb.type = 'checkbox'; cb.checked = selected.has(x.origin); cb.value = x.origin;
        cb.disabled = busy || probing;
        var body = el('span', 'mirror-cand-body');
        var top = el('span', 'mirror-cand-top');
        top.append(el('strong', '', x.host));
        if (x.enabled) top.append(el('em', 'mirror-pill pool', '备用'));
        top.append(el('em', 'mirror-pill ' + (x.authorized ? 'auth' : 'anon'), x.authorized ? '已授权' : '未授权'));
        var meta = el('span', 'mirror-cand-meta');
        var delayOk = x.web ? !!x.web.ok : !!(x.pre?.ok), hasProbe = !!(x.web || x.pre);
        meta.append(el('span', delayOk ? 'ok-text' : (hasProbe ? 'bad-text' : ''), delayText(x)));
        meta.append(el('span', x.dl?.ok ? 'ok-text' : '', speedText(x)));
        body.append(top, meta);
        label.append(cb, body);
        return label;
      }));
      syncButtons();
      renderReport();
    }
    function mergeRows(rows: MirrorRow[] | null | undefined): void {
      var byOrigin = new Map<string, MirrorRow>(list.map(function (x): [string, MirrorRow] { return [x.origin, x]; }));
      for (var r of rows || []) {
        var prev = byOrigin.get(r.origin);
        byOrigin.set(r.origin, prev ? Object.assign({}, prev, r) : r);
      }
      list = Array.from(byOrigin.values()).sort(function (a, b) {
        var sa = a.enabled ? 2 : 0, sb = b.enabled ? 2 : 0;
        return sb - sa || (b.web?.ok || b.pre?.ok ? 1 : 0) - (a.web?.ok || a.pre?.ok ? 1 : 0) ||
          ((a.web?.ok ? (a.web.ttfb || a.web.ms) : a.pre?.ms || 99999) - (b.web?.ok ? (b.web.ttfb || b.web.ms) : b.pre?.ms || 99999));
      });
    }
    function emitChanged(settings: Settings | null | undefined): void {
      onChanged({ candidates: list.slice(), settings: settings || null });
    }
    async function refresh(keepSelection?: boolean): Promise<MirrorPoolReply | null> {
      var prevSel = new Set(selected);
      var r = await bgSend<MirrorPoolReply>('routes');
      if (r.error) { notice(r.error, true); return null; }
      list = (r.candidates || []).slice();
      selected.clear();
      if (keepSelection) {
        for (var x of list) if (prevSel.has(x.origin)) selected.add(x.origin);
      } else {
        for (var x2 of list) if (x2.enabled || reachable(x2)) selected.add(x2.origin);
        userTouched = false;
      }
      renderRows();
      onChanged(r);
      return r;
    }
    async function probeAll(extra?: { origins?: string[] }): Promise<MirrorPoolReply | null> {
      if (probing || busy) return null;
      probing = true;
      renderRows();
      var extraOrigins = Array.isArray(extra?.origins) ? extra!.origins! : [];
      var onlyOrigins: string[] | null = extraOrigins.length ? extraOrigins : null;
      notice(onlyOrigins ? '正在补测新授权线路的真实网页与下载带宽…' : '正在测速全部候选（未授权测可达延迟，已授权测网页与带宽）…');
      var payload = Object.assign({ force: true }, extra || {});
      var r = await bgSend<MirrorPoolReply>('probe-pool', payload, 150000);
      probing = false;
      if (r.error) { notice(r.error, true); renderRows(); emitChanged(null); return r; }
      mergeRows(r.list);
      // First auto-probe pre-checks reachable rows for a one-click grant; after any manual checkbox edit keep the user's selection untouched.
      if (!userTouched) for (var x of list) if (reachable(x)) selected.add(x.origin);
      renderRows();
      var reachableNow = list.filter(reachable).length;
      var dlNote = r.dlAttempted && !r.dlMeasured ? '（官方测速附件暂未取到摘要，本次只测网页）' : '';
      if (onlyOrigins) {
        var tested = r.list || [];
        var okNow = tested.filter(function (row: MirrorRow) { return row.authorized ? !!(row.web?.ok || row.dl?.ok) : !!row.pre?.ok; }).length;
        notice('补测完成：本次测速 ' + tested.length + ' 条中 ' + okNow + ' 条可用，全部候选累计 ' + reachableNow + '/' + list.length + ' 条可达' + dlNote + '。勾选即备用池，点下方按钮生效。');
      } else {
        notice('测速完成：' + reachableNow + '/' + list.length + ' 条可达' + dlNote + '。勾选即备用池，点下方按钮生效。');
      }
      emitChanged(null);
      return r;
    }
    root.addEventListener('change', function (e) {
      var t = e.target as HTMLInputElement | null;
      if (!t) return;
      if (t.name === 'mirrorFilter' || t.dataset?.mirrorFilter) {
        filter = (t.value || 'all') as 'all' | 'reachable' | 'enabled';
        renderRows();
        return;
      }
      if (t.type !== 'checkbox' || !t.closest('.mirror-cand')) return;
      if (t.checked) selected.add(t.value); else selected.delete(t.value);
      userTouched = true;
      syncButtons();
    });
    function wire<T extends HTMLElement = HTMLElement>(sel: string, fn: (e: Event) => void): T | null { var b = root.querySelector<T>(sel); if (b) b.addEventListener('click', fn); return b; }
    ui.primaryBtn = wire<HTMLButtonElement>('[data-mirror-act=primary]', async function () {
      if (busy || probing) return;
      var ungranted = list.filter(function (x) { return selected.has(x.origin) && !x.authorized; });
      var patterns = ungranted.map(function (x) { return mirrorPermissionPattern(x.origin); }).filter(Boolean);
      // Keep user gesture: request permissions synchronously before the first await.
      var reqPromise = patterns.length ? EXT.permissions.request({ origins: patterns }).catch(function () { return false; }) : Promise.resolve(true);
      busy = true; renderRows();
      notice('正在请求 ' + patterns.length + ' 个镜像域名的访问权限，请在浏览器弹窗中点击「允许」…');
      var ok = await reqPromise;
      if (!ok && patterns.length) {
        busy = false;
        notice('浏览器未授予所选域名权限，未更改备用池', true);
        await refresh(true);
        return;
      }
      // Verify each origin individually in case Chrome granted only a subset.
      var checks = await Promise.all(ungranted.map(async function (u): Promise<string | null> { return (await hasOrigin(u.origin)) ? u.origin : null; }));
      var grantedNow = new Set(checks.filter(function (o): o is string { return !!o; }));
      var merged = new Set<string>();
      for (var x of list) if (selected.has(x.origin) && (x.authorized || grantedNow.has(x.origin))) merged.add(x.origin);
      var pr = await bgSend<MirrorPoolReply>('pool-set', { enabledMirrors: Array.from(merged), enabled: true });
      if (pr.error) {
        busy = false;
        notice(pr.error, true);
        await refresh(true);
        return;
      }
      busy = false;
      notice('已将 ' + merged.size + ' 条线路设为备用并开启加速，正在补测新授权线路的网页与下载能力…');
      await refresh(true);
      var newly = ungranted.map(function (u) { return u.origin; }).filter(function (o) { return grantedNow.has(o); });
      if (newly.length) await probeAll({ origins: newly });
      else emitChanged(pr.settings || null);
      if (grantedNow.size < ungranted.length) notice('部分域名未获浏览器授权，已仅把已授权线路加入备用池', true);
    });
    ui.applyBtn = wire<HTMLButtonElement>('[data-mirror-act=apply]', async function () {
      if (busy || probing || ui.applyBtn?.hidden) return;
      var st = pendingState();
      var target = Array.from(st.targetEnabled);
      if (!target.length && st.ungranted.length) { notice('勾选的线路尚未授权，请先点「授权并设为备用」完成授权', true); return; }
      busy = true; renderRows();
      notice('正在保存备用池选择…');
      var pr = await bgSend<MirrorPoolReply>('pool-set', { enabledMirrors: target });
      busy = false;
      if (pr.error) notice(pr.error, true);
      else notice('备用池已更新为 ' + target.length + ' 条已授权线路' + (st.ungranted.length ? '（另有 ' + st.ungranted.length + ' 条未授权，未加入备用池）' : '') + (mirrorOn(pr.settings) ? '' : '（总开关未开启）'));
      await refresh(true);
    });
    function mirrorOn(settings: Settings | null | undefined): boolean { return !!(settings && (settings.ghBoost || settings.useMirrors)); }
    ui.revokeBtn = wire<HTMLButtonElement>('[data-mirror-act=revoke]', async function () {
      if (busy || probing) return;
      var granted = list.filter(function (x) { return selected.has(x.origin) && x.authorized; });
      var patterns = granted.map(function (x) { return mirrorPermissionPattern(x.origin); }).filter(Boolean);
      if (!patterns.length) { notice('请先勾选要撤销授权的已授权线路'); return; }
      busy = true; renderRows();
      notice('正在撤销所选域名权限…');
      var ok = false;
      try { ok = await EXT.permissions.remove({ origins: patterns }); } catch (e) { ok = false; }
      busy = false;
      notice(ok ? '已撤销 ' + patterns.length + ' 个域名权限（其分片已回退官方直连）' : '撤销权限未完成', !ok);
      await refresh(true);
    });
    ui.probeBtn = wire<HTMLButtonElement>('[data-mirror-act=probe]', function () { void probeAll(); });
    wire('[data-mirror-act=select-ok]', function () {
      for (var x of list) if (reachable(x)) selected.add(x.origin);
      userTouched = true;
      renderRows();
    });
    wire('[data-mirror-act=select-none]', function () { selected.clear(); userTouched = true; renderRows(); });
    var customBox = root.querySelector<HTMLElement>('[data-mirror-custom]');
    if (customBox) {
      var customBusy = false;
      var submitCustom = async function () {
        if (customBusy || busy || probing) return;
        var input = customBox!.querySelector<HTMLInputElement>('input'), raw = (input?.value || '').trim(), origin = siteBase(raw);
        if (!origin || isOfficialOrigin(origin)) { notice('请输入有效的 HTTPS 镜像地址（可带公网端口，不能是 GitHub 官方域名）', true); return; }
        customBusy = true;
        try {
          var settingsReply = await bgSend<SettingsReply>('settings');
          if (settingsReply.error) { notice(settingsReply.error, true); return; }
          var existing = settingsReply.settings.extraRoutes || [];
          var next = existing.some(function (r) { return siteBase(r.prefix) === origin; })
            ? existing
            : existing.concat([{ prefix: origin + '/' } as Route]).slice(-20);
          var r = await bgSend<SimpleReply>('save-settings', { patch: { extraRoutes: next } });
          if (r.error) { notice(r.error, true); return; }
          if (input) input.value = '';
          notice('已加入候选：' + new URL(origin).host + '，正在测速…');
          selected.add(origin);
          await refresh(true);
          selected.add(origin);
          renderRows();
          await probeAll({ origins: [origin] });
        } finally { customBusy = false; }
      };
      var customBtn = customBox.querySelector<HTMLButtonElement>('button');
      if (customBtn) customBtn.addEventListener('click', function (e) { e.preventDefault(); void submitCustom(); });
      var customInput = customBox.querySelector<HTMLInputElement>('input');
      if (customInput) customInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); void submitCustom(); }
      });
    }
    return {
      refresh: refresh,
      probeAll: probeAll
    };
  }
  globalThis.MirrorPanel = { create: create };
})();

import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const dir = new URL('../extension/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dir), 'utf8');
const root = 'chrome-extension://abcdefghijklmnopabcdefghijklmnop/';
const github = 'https://github.com';
const api = 'https://api.github.com';
const asset = `${github}/account/project/releases/download/v1/build-linux.zip`;
const tagPage = `${github}/account/project/releases/tag/v1`;
const prefix = 'https://mirror.example.org/';
const customPrefix = 'https://1.1.1.1:8092/';
const credentialFixture = 'fixture_only_not_a_real_token';
const mib = 1024 * 1024;
const digest = 'a'.repeat(64);
const ui = { id: 'abcdefghijklmnopabcdefghijklmnop', url: root + 'src/popup.html' };
const tab = { ...ui, url: tagPage, tab: { id: 2 }, frameId: 0 };
const offscreen = { ...ui, url: root + 'src/off.html' };

function area(store = {}) {
  return {
    async get(keys) {
      return Object.fromEntries((Array.isArray(keys) ? keys : [keys]).filter(k => k in store).map(k => [k, structuredClone(store[k])]));
    },
    async set(values) { Object.assign(store, structuredClone(values)); },
    async remove(key) { for (const name of Array.isArray(key) ? key : [key]) delete store[name]; },
  };
}
function event() {
  return { listeners: [], addListener(fn) { this.listeners.push(fn); }, emit(...args) { return this.listeners.map(fn => fn(...args)); } };
}
function determineFilename(emitter, item) {
  let result;
  emitter.emit(item, value => { result = value; });
  return result && JSON.parse(JSON.stringify(result));
}
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
function responseWithUrl(url, body, init = {}) {
  const res = new Response(body, init);
  Object.defineProperty(res, 'url', { value: url });
  return res;
}
const html = (url, body = '<!doctype html><html data-color-mode="dark"><title>GitHub</title></html>', status = 200) =>
  responseWithUrl(url, body, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });
const range = (url, size, bytes = 262144, delay = 0) => new Promise(resolve => {
  const make = () => responseWithUrl(url, new Uint8Array(bytes), { status: 206, headers: {
    'content-type': 'application/octet-stream', 'content-range': `bytes 0-${bytes - 1}/${size}`,
  } });
  if (delay) setTimeout(() => resolve(make()), delay); else resolve(make());
});
const release = (overrides = {}) => ({
  draft: false, tag_name: 'v1', name: 'Fixture 1', assets: [{ name: 'build-linux.zip', size: 3 * mib,
    browser_download_url: asset, download_count: 0, digest: `sha256:${digest}` }], ...overrides,
});
function publicApi(url) {
  if (url.endsWith('/releases?per_page=30')) return json([release()]);
  if (url.endsWith('/releases/tags/v1')) return json(release());
  if (url === `${api}/repos/account/project`) return json({ private: false, visibility: 'public', full_name: 'account/project' });
  return json({}, 404);
}
async function harness({ options = {}, approved = [], fetcher = publicApi, isolated = true, session = {}, status = null, initial = [] } = {}) {
  const requests = [], off = [], broadcasts = [], opened = [], updated = [], operations = [], suggestions = [], scripts = [];
  const tabRecords = new Map([[2, { id: 2, url: tagPage }]]);
  const determining = event();
  const navError = event();
  const local = { settings: { notify: false, ...options } };
  const granted = new Set(approved);
  const records = new Map(initial.map(item => [item.id, item]));
  const failedNavs = new Map();
  const alarms = { onAlarm: event(), created: [], cleared: [], async create(name, info) { this.created.push([name, structuredClone(info)]); }, async clear(name) { this.cleared.push(name); return true; } };
  let serial = 0;
  const chrome = {
    runtime: { id: ui.id, getURL: (p) => root + p, getContexts: async () => status ? [{}] : [],
      onMessage: event(), onInstalled: event(), onStartup: event(),
      async sendMessage(message) { off.push(message); return message.type === 'seg-status' ? status : { ok: true }; } },
    storage: { local: { ...area(local), async setAccessLevel(info) {
      assert.equal(info.accessLevel, 'TRUSTED_CONTEXTS'); if (!isolated) throw new Error('not available');
    } }, session: area(session) },
    permissions: {
      onRemoved: event(), onAdded: event(),
      contains: async ({ origins }) => origins.every(origin => granted.has(origin)),
      getAll: async () => ({ origins: Array.from(granted), permissions: [] }),
      request: async ({ origins }) => { for (const o of origins) granted.add(o); return true; },
      remove: async ({ origins }) => {
        for (const o of origins) {
          for (const g of Array.from(granted)) if (g === o || g === o.replace(/\/\*$/, '/*') || g.replace(/\/\*$/, '') === o.replace(/\/\*$/, '')) granted.delete(g);
        }
        chrome.permissions.onRemoved.emit({ origins });
        return true;
      },
    },
    action: { setBadgeText: async () => {}, setBadgeBackgroundColor: async () => {} },
    contextMenus: { onClicked: event() },
    webNavigation: { onErrorOccurred: navError, getFrame: async ({ tabId }) => ({ tabId, frameId: 0, url: failedNavs.get(tabId) || '' }) },
    downloads: { onChanged: event(), onDeterminingFilename: determining,
      download(details, cb) {
        operations.push(['download', structuredClone(details)]);
        const id = ++serial;
        records.set(id, { id, url: details.url, state: 'in_progress', bytesReceived: 0, totalBytes: 0, paused: false });
        const item = { id, url: details.url, byExtensionId: details.url.startsWith('blob:') ? undefined : ui.id };
        let filename;
        determining.emit(item, value => { filename = value; });
        suggestions.push({ item, filename });
        cb(id);
      },
      search({ id }, cb) { cb(records.has(id) ? [{ ...records.get(id) }] : []); },
      pause(id, cb) { operations.push(['pause', id]); records.get(id).paused = true; cb(); },
      resume(id, cb) { operations.push(['resume', id]); records.get(id).paused = false; cb(); },
      cancel(id, cb) { operations.push(['cancel', id]); records.get(id).state = 'interrupted'; cb(); },
    },
    offscreen: { createDocument: async () => {} },
    alarms,
    scripting: {
      async registerContentScripts(specs) {
        for (const spec of specs) {
          const i = scripts.findIndex(x => x.id === spec.id);
          if (i >= 0) scripts.splice(i, 1);
          scripts.push(structuredClone(spec));
        }
      },
      async unregisterContentScripts({ ids }) {
        for (const id of ids || []) {
          const i = scripts.findIndex(x => x.id === id);
          if (i >= 0) scripts.splice(i, 1);
        }
      },
      async getRegisteredContentScripts() { return structuredClone(scripts); },
    },
    tabs: {
      query: async () => [{ id: 2, url: tabRecords.get(2)?.url }],
      get: async (id) => { if (!tabRecords.has(id)) throw new Error('No tab'); return { ...tabRecords.get(id) }; },
      update: async (id, patch) => {
        updated.push([id, structuredClone(patch)]);
        tabRecords.set(id, { ...(tabRecords.get(id) || { id }), ...patch });
        return { ...tabRecords.get(id) };
      },
      sendMessage: async (...args) => { broadcasts.push(args); },
      create: async (arg) => { opened.push(arg); },
    },  };
  const context = createContext({ chrome, URL, AbortController, crypto, performance, setTimeout, clearTimeout,
    TextDecoder, setInterval: () => 1, clearInterval: () => {},
    fetch: async (url, init) => { requests.push({ url, init }); return fetcher(url, init); } });
  const evaluate = (code) => runInContext(code, context);
  context.importScripts = (...files) => files.forEach(name => evaluate(read(`src/${name}`)));
  evaluate(read('src/worker.js'));
  await evaluate('ready');
  const call = (message, sender = ui) => new Promise(resolve => {
    const [handled] = chrome.runtime.onMessage.emit(message, sender, value => resolve(structuredClone(value)));
    if (!handled) resolve(null);
  });
  async function state(sender = ui) { return call({ type: 'state' }, sender); }
  return { evaluate, call, state, requests, off, broadcasts, opened, updated, tabRecords, operations, suggestions, local, granted, records, chrome, scripts, alarms, navError, failedNavs };
}
async function until(condition) {
  for (let i = 0; i < 120; i++) {
    if (await condition()) return;
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  assert.fail('The expected asynchronous state did not arrive');
}

test('manifest scopes translation to GitHub top-level frames and loads local files only', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.version, '1.1.0');
  assert.equal(manifest.background.service_worker, 'src/worker.js');
  assert.deepEqual(manifest.permissions.sort(), ['alarms', 'contextMenus', 'downloads', 'notifications', 'offscreen', 'scripting', 'storage', 'webNavigation']);
  assert(!manifest.externally_connectable && !manifest.declarative_net_request && !manifest.update_url);
  const paths = [...Object.values(manifest.icons), manifest.background.service_worker,
    manifest.action.default_popup, manifest.options_ui.page];
  for (const entry of manifest.content_scripts) {
    assert.deepEqual(entry.matches, ['https://github.com/*']);
    assert(!entry.all_frames);
    if (entry.world === 'MAIN') assert.deepEqual(entry.js, ['src/translation-turbo.js']);
    paths.push(...entry.js);
  }
  const idle = manifest.content_scripts.find(entry => entry.run_at === 'document_idle');
  assert.deepEqual(idle.js, ['src/ui.js', 'src/content.js']);
  for (const path of paths) assert(statSync(new URL(path, dir)).size > 0, path);
  assert(statSync(new URL('src/mirror.js', dir)).size > 0);
  assert(!manifest.host_permissions.includes('https://*/*'));
  for (const path of ['src/worker.js', 'src/popup.html', 'src/options.html', 'src/content.js']) {
    assert.doesNotMatch(read(path), /bilibili\.com|checkUpd|update_url|webRequest|declarativeNetRequest|<script[^>]*src=["']https?:/i);
  }
  assert.doesNotMatch(read('src/translation-turbo.js'), /(?:chrome\.runtime|\.location\.reload\()/);
});

test('popup includes source return and copy actions', () => {
  const html = read('src/popup.html');
  assert.match(html, /id="btnSource"[^>]*disabled[^>]*>返回源站</);
  assert.match(html, /id="btnCopy"[^>]*disabled[^>]*>复制原GitHub地址</);
  assert.match(html, /<details id="probeReport"[^>]*>/);
  assert.match(read('src/popup.js'), /open-source/);
  assert.match(read('src/popup.js'), /clipboard\?\.writeText/);
  assert.match(read('src/popup.js'), /首字节/);
  assert.match(read('src/popup.js'), /总耗时/);
  assert.match(read('src/popup.js'), /采样/);
});

test('popup offers webpage mirror toggle, mirror selection and site probe', () => {
  const html = read('src/popup.html'), js = read('src/popup.js');
  assert.match(html, /id="ghBoost"[^>]*type="checkbox"|type="checkbox"[^>]*id="ghBoost"/);
  assert.match(html, /id="ghSite"/);
  assert.match(html, /id="btnProbeSites"/);
  assert.match(html, /id="siteReport"[^>]*hidden/);
  assert.match(js, /probe-sites/);
  assert.match(js, /save-settings/);
  assert.match(js, /ghBoost/);
  assert.match(js, /ghSite/);
});

test('release panel offers platform filters and a Releases link copy button', () => {
  const js = read('src/content.js');
  for (const label of ['全部', 'Windows', 'macOS', 'Linux', '安卓', '未下载']) assert.match(js, new RegExp(label));
  assert.match(js, /platformOf\(a\.name\)/);
  assert.match(js, /复制 Releases 链接/);
  assert.match(js, /navigator\.clipboard\?\.writeText/);
  assert.match(js, /aria-pressed/);
});

test('options exposes a collapsible webpage probe report with detailed status fields', () => {
  assert.match(read('src/options.html'), /<details id="siteReport"[^>]*>/);
  assert.match(read('src/options.js'), /网页镜像检测报告/);
  assert.match(read('src/options.js'), /最终地址/);
  assert.match(read('src/studio.css'), /\.probe-report/);
  assert.match(read('src/studio.css'), /grid-template-columns:minmax\(0,1\.2fr\)/);
});

test('options offers multi-select authorization and extension pages follow the browser font', () => {
  const html = read('src/options.html'), js = read('src/options.js');
  assert.match(html, /<details id="authMenu"[^>]*>/);
  assert.match(html, /id="authList"/);
  assert.match(html, /id="selectUnauthorized"/);
  assert.match(html, /id="selectAuthorized"/);
  assert.match(html, /id="grant"[^>]*>授权所选</);
  assert.match(html, /id="revoke"[^>]*>撤销所选</);
  assert.match(html, /id="chineseReadme"/);
  assert.doesNotMatch(html, /id="authorize"/);
  assert.match(js, /EXT\.permissions\.request\(\{ origins: patterns \}\)/);
  assert.match(js, /EXT\.permissions\.remove\(\{ origins: patterns \}\)/);
  assert.match(js, /authSelected\.add/);
  for (const path of ['src/studio.css', 'src/content.js', 'src/mirror.js']) {
    assert.doesNotMatch(read(path), /system-ui|Segoe UI|-apple-system/i, path);
  }
  for (const match of read('src/studio.css').matchAll(/font-family\s*:\s*([^;}]+)/gi)) {
    assert.equal(match[1].trim(), 'inherit');
  }
  assert.doesNotMatch(read('src/content.js'), /font-family/i);
  assert.doesNotMatch(read('src/mirror.js'), /font-family/i);
});

test('resolves original GitHub addresses from GitHub and recognized mirror pages', async () => {
  const { evaluate } = await harness();
  const sites = [
    { base: 'https://kkgithub.com', kind: 'path' },
    { base: 'https://cors.isteed.cc', kind: 'prefix' },
  ];
  const source = (url, list = sites) => evaluate(`githubSourceUrl(${JSON.stringify(url)}, ${JSON.stringify(list)})`);
  assert.equal(source(`${github}/account/project/releases/tag/v1?tab=assets#top`), `${github}/account/project/releases/tag/v1?tab=assets#top`);
  assert.equal(source('https://kkgithub.com/account/project/releases/tag/v1'), `${github}/account/project/releases/tag/v1`);
  assert.equal(source('https://cors.isteed.cc/https://github.com/account/project?tab=readme'), `${github}/account/project?tab=readme`);
  assert.equal(source('https://kkgithub.com/account/project', []), '');
  assert.equal(source('https://github.com.evil.example/account/project'), '');
  assert.equal(source('https://user:fixture@github.com/account/project'), '');
  assert.equal(source('https://user:fixture@kkgithub.com/account/project'), '');
  assert.equal(source('http://kkgithub.com/account/project'), '');
  assert.equal(source('https://kkgithub.com/'), '');
  assert.equal(source('https://cors.isteed.cc/https://github.com.evil.example/account/project'), '');
  assert.equal(source('https://kkgithub.com/settings/profile'), `${github}/settings/profile`);
});

test('normalizes Release pages, exact attachment keys and safe filenames', async () => {  const { evaluate } = await harness();
  assert.equal(evaluate(`releasePage(${JSON.stringify(tagPage)}).tag`), 'v1');
  assert.equal(evaluate(`releasePage('${github}/account/project/releases/tag/')`), null);
  assert.equal(evaluate(`releasePage('${github}/account/project/releases/expanded_assets/v1')`), null);
  assert.equal(evaluate(`assetKey('${asset}?signature=no#x')`), 'account/project\nv1\nbuild-linux.zip');
  assert.equal(evaluate(`cleanAssetUrl('${github}/account/project/releases/download/build%2Fmain/hello%20world.zip')`),
    `${github}/account/project/releases/download/build/main/hello%20world.zip`);
  assert.equal(evaluate(`cleanAssetUrl('${github}/account/project/releases/download/v1/parent%2Ffile')`), '');
  assert.equal(evaluate(`cleanAssetUrl('https://github.example.net/account/project/releases/download/v1/build-linux.zip')`), '');
  assert.equal(evaluate('buildPath({ repo: "project", asset: "CON.exe" }, { subfolder: true })'), 'project/Windows/_CON.exe');
});

test('allows only explicit custom HTTPS IP/port origins and keeps built-in routes strict', async () => {
  const { call, evaluate } = await harness();
  for (const candidate of ['http://mirror.example.org/', 'https://mirror.example.org:8888/', 'https://127.0.0.1/', 'https://10.0.0.2:8092/', 'https://192.0.2.20:8092/', 'https://203.0.113.10:8092/', 'https://300.1.1.1:8092/', 'https://api.github.com/', 'https://mirror.example.org/a', 'https://mirror.example.org/?a=b', 'https://1.1.1.1:8092/path']) {
    assert.equal(evaluate(`mirrorOrigin(${JSON.stringify(candidate)})`), '', candidate);
  }
  assert.equal(evaluate(`siteBase('${customPrefix}')`), customPrefix.slice(0, -1));
  assert.equal(evaluate(`validRoutePrefix('${customPrefix}')`), true);
  assert.equal(evaluate(`mirrorPermissionPattern('${customPrefix}')`), customPrefix + '*');
  assert.equal(evaluate(`siteBase('https://mirror.example.org:8888/')`), 'https://mirror.example.org:8888');
  const saved = await call({ type: 'save-settings', patch: { extraRoutes: [{ prefix: customPrefix }], ghSiteCustom: customPrefix, ghSite: customPrefix } });
  assert.deepEqual(saved.settings.extraRoutes, [{ name: '1.1.1.1:8092', prefix: customPrefix }]);
  assert.equal(saved.settings.ghSiteCustom, customPrefix.slice(0, -1) + '/');
  assert.equal(saved.settings.ghSite, customPrefix.slice(0, -1));
  assert.equal((await call({ type: 'routes' })).routes.some(x => x.prefix === customPrefix), true);
});

test('Token only reaches official API, is not returned, and suggests no public provenance', async () => {
  const { call, evaluate, requests, local } = await harness();
  assert.deepEqual(await call({ type: 'token-set', token: credentialFixture }), { ok: true, configured: true });
  assert.equal(local.githubToken, credentialFixture);
  const result = await call({ type: 'list-releases', repo: 'account/project' });
  assert.equal(result.releases[0].assets[0].digest, digest);
  assert.equal(requests[0].url, `${api}/repos/account/project/releases?per_page=30`);
  assert.equal(requests[0].init.headers.Authorization, `Bearer ${credentialFixture}`);
  assert.equal(requests[0].init.redirect, 'error');
  assert.equal(requests[0].init.credentials, 'omit');
  assert.equal(evaluate('publicReleases.size'), 0);
  await assert.rejects(evaluate(`getApiJson('${prefix}', '/repos/account/project', '${credentialFixture}')`), /官方/);
  assert(!JSON.stringify(await call({ type: 'settings' })).includes(credentialFixture));
  assert.equal((await call({ type: 'settings' })).configured, true);
  await call({ type: 'token-set', token: '' });
  assert(!('githubToken' in local));
});

test('Token save fails closed if trusted-only storage is unavailable', async () => {
  const { call, local, requests } = await harness({ isolated: false });
  assert.match((await call({ type: 'token-set', token: credentialFixture })).error, /凭据隔离/);
  await call({ type: 'list-releases', repo: 'account/project' });
  assert(!('githubToken' in local));
  assert(!requests[0].init.headers.Authorization);
});

test('counts are anonymous, same-repository and do not treat zero as missing', async () => {
  const { call, requests, broadcasts } = await harness();
  await call({ type: 'token-set', token: credentialFixture });
  const msg = { type: 'release-counts', repo: 'ACCOUNT/project', tag: 'v1' };
  assert.deepEqual(await call(msg, tab), { limitedUntil: 0, assets: [{ name: 'build-linux.zip', url: asset, downloads: 0 }] });
  assert.equal(requests.length, 1);
  assert(!requests[0].init.headers.Authorization);
  const excluded = await call({ ...msg, repo: 'other/project' }, tab);
  assert.deepEqual(excluded.assets, []);
  await call({ type: 'save-settings', patch: { downloadCount: false, bilingualStyle: 'hover' } });
  assert.deepEqual((await call(msg, tab)).assets, []);
  assert.equal(requests.length, 1);
  assert.equal(broadcasts[0][1].settings.bilingualStyle, 'hover');
  assert(!JSON.stringify(broadcasts).includes(credentialFixture));
});

test('does not repeat anonymous requests during the API rate-limit window', async () => {
  const h = await harness({ fetcher: () => json({}, 429) });
  const first = await h.call({ type: 'release-counts', repo: 'account/project', tag: 'v1' }, tab);
  assert(first.limitedUntil > Date.now());
  const next = await h.call({ type: 'release-counts', repo: 'account/project', tag: 'v2' }, tab);
  assert.equal(next.limitedUntil, first.limitedUntil);
  assert.equal(h.requests.length, 1);
});

test('content scripts cannot access settings, Token writes or cross-repository download state', async () => {
  const { call, state } = await harness({ options: { segEnabled: false } });
  for (const type of ['settings', 'save-settings', 'token-set', 'open-mirror', 'open-source', 'probe', 'list-releases', 'seg-done']) {
    assert.match((await call({ type }, tab)).error, /无权/);
  }
  assert.match((await call({ type: 'page-settings' }, { ...tab, frameId: 1 })).error, /无权/);
  assert.match((await call({ type: 'page-settings' }, { ...tab, url: prefix })).error, /无权/);
  assert.equal((await call({ type: 'enqueue', items: [{ url: asset.replace('/account/', '/other/') }] }, tab)).invalid, 1);
  assert.deepEqual((await state({ ...tab, url: github })).tasks, []);
  assert.match((await call({ type: 'save-settings' }, offscreen)).error, /无权/);
});

test('anonymous repository and exact Release proofs are required for mirror routes', async () => {
  const { evaluate, requests } = await harness({ options: { useMirrors: true, extraRoutes: [{ prefix }] }, approved: [prefix + '*'] });
  const permitted = (size, hash = digest, overrides = '') => evaluate(`allowedRoutes({ ...DEFAULT_SETTINGS, useMirrors: true, extraRoutes: [{ prefix: '${prefix}' }], ${overrides} }, {size: ${size}, digest: '${hash}'})`);
  assert.equal((await permitted(3 * mib)).length, 2);
  assert.equal((await permitted(3 * mib, '')).length, 1);
  assert.equal((await permitted(129 * mib)).length, 1);
  assert.equal((await permitted(3 * mib, digest, 'useMirrors: false')).length, 1);
  assert.equal((await permitted(3 * mib, digest, 'segEnabled: false')).length, 1);
  assert.equal((await evaluate(`verifiedPublicAsset('${asset}')`)).name, 'build-linux.zip');
  assert.equal(await evaluate(`verifiedPublicAsset('${asset.replace('build-linux.zip', 'another.zip')}')`), null);
  assert.equal(requests.length, 2);
  assert(requests.every(x => x.url.startsWith(`${api}/repos/`) && !x.init.headers.Authorization));
});

test('a private repository cannot open a website mirror even when opted in', async () => {
  const { call, opened, requests } = await harness({ options: { ghBoost: true, ghSiteCustom: prefix, ghSite: prefix },
    approved: [prefix + '*'], fetcher: () => json({}, 404) });
  await call({ type: 'token-set', token: credentialFixture });
  assert.match((await call({ type: 'open-mirror', repo: 'account/project' })).error, /未确认/);
  assert.equal(opened.length, 0);
  assert(!requests[0].init.headers.Authorization);
});

test('open-source returns a mirror tab to GitHub and otherwise opens a new tab', async () => {
  const h = await harness({ options: { ghSiteCustom: prefix, ghSite: prefix } });
  h.tabRecords.set(2, { id: 2, url: 'https://kkgithub.com/account/project' });
  assert.deepEqual(await h.call({ type: 'open-source', url: `${github}/account/project`, tabId: 2 }), { ok: true, reused: true });
  assert.deepEqual(h.updated, [[2, { url: `${github}/account/project` }]]);
  assert.equal(h.opened.length, 0);
  h.tabRecords.set(2, { id: 2, url: tagPage });
  assert.deepEqual(await h.call({ type: 'open-source', url: `${github}/account/project`, tabId: 2 }), { ok: true, reused: false });
  assert.equal(h.opened.at(-1).url, `${github}/account/project`);
  assert.equal(h.updated.length, 1);
  assert.match((await h.call({ type: 'open-source', url: 'https://kkgithub.com/account/project' })).error, /源站/);
  assert.match((await h.call({ type: 'open-source', url: 'https://github.com.evil.example/account/project' })).error, /源站/);
});

test('native queue deduplicates, pauses, resumes and records only completed work', async () => {
  const { call, state, operations, records, chrome } = await harness({ options: { segEnabled: false } });
  const added = await call({ type: 'enqueue', items: [{ url: asset }, { url: asset + '?duplicate=true' }] }, tab);
  assert.deepEqual(added, { added: 1, duplicate: 1, invalid: 0, full: 0 });
  await until(async () => (await state()).tasks[0].status === 'downloading');
  const id = (await state()).tasks[0].id;
  assert.deepEqual(operations[0], ['download', { url: asset, filename: 'project/Linux/build-linux.zip', conflictAction: 'uniquify', saveAs: false }]);
  assert.deepEqual(await call({ type: 'pause-task', id }, tab), { ok: true });
  assert.equal((await state()).tasks[0].status, 'paused');
  assert.equal((await state()).historyTotal, 0);
  assert.deepEqual(await call({ type: 'resume-task', id }, tab), { ok: true });
  assert.equal((await state()).tasks[0].status, 'downloading');
  records.get(1).state = 'complete';
  chrome.downloads.onChanged.emit({ id: 1, state: { current: 'complete' } });
  await until(async () => (await state()).historyTotal === 1);
  assert.equal((await state()).tasks[0].status, 'done');
});

test('segmented blob downloads keep the requested archive path before and after download creation', async () => {
  const { call, state, off, chrome, operations, suggestions } = await harness({
    options: { subfolder: true, useMirrors: true, autoProbe: false, extraRoutes: [{ prefix } ] }, approved: [prefix + '*'],
  });
  await call({ type: 'enqueue', items: [{ url: asset, size: 3 * mib }] }, tab);
  await until(() => off.some(x => x.type === 'seg-start'));
  const task = (await state()).tasks[0];
  const blobUrl = `blob:${root}1234-5678`;
  const response = await call({ type: 'seg-done', id: task.id, url: blobUrl, total: task.size }, offscreen);
  assert.deepEqual(response, { ok: true });
  await until(() => operations.some(x => x[0] === 'download'));
  assert.equal(JSON.stringify(suggestions.at(-1).filename), JSON.stringify({ filename: 'project/Linux/build-linux.zip', conflictAction: 'uniquify' }));
  assert.deepEqual(determineFilename(chrome.downloads.onDeterminingFilename, { id: 1, url: blobUrl }), {
    filename: 'project/Linux/build-linux.zip', conflictAction: 'uniquify',
  });
  assert.deepEqual(determineFilename(chrome.downloads.onDeterminingFilename, { id: 1, url: blobUrl, byExtensionId: ui.id }), {
    filename: 'project/Linux/build-linux.zip', conflictAction: 'uniquify',
  });
});

test('a rejected seg-start aborts the pending segment job and falls back to official direct', async () => {
  const h = await harness({ status: {}, options: { useMirrors: true, autoProbe: false, extraRoutes: [{ prefix }] }, approved: [prefix + '*'] });
  h.chrome.runtime.sendMessage = async message => {
    h.off.push(message);
    if (message.type === 'seg-status') return {};
    if (message.type === 'seg-start') {
      await new Promise(resolve => setTimeout(resolve, 20));
      return { error: 'offscreen unavailable' };
    }
    return { ok: true };
  };
  await h.call({ type: 'enqueue', items: [{ url: asset, size: 3 * mib }] }, tab);
  await until(() => h.off.some(x => x.type === 'seg-start'));
  assert.equal(h.operations.length, 0);
  const start = h.off.find(x => x.type === 'seg-start');
  await until(() => h.off.some(x => x.type === 'seg-abort' && x.id === start.id));
  await until(() => h.operations.some(x => x[0] === 'download'));
  assert.equal(h.operations[0][1].url, asset);
  assert.equal((await h.state()).tasks[0].segmented, false);
  assert.equal((await h.state()).tasks[0].status, 'downloading');
});

test('unrelated blob downloads do not receive an extension path suggestion', async () => {
  const { chrome } = await harness({ options: { segEnabled: false } });
  assert.equal(determineFilename(chrome.downloads.onDeterminingFilename, {
    id: 99, url: `blob:${root}foreign`, byExtensionId: 'different-extension',
  }), undefined);
});

test('revoking an active mirror origin abandons segments and falls back to official direct download', async () => {
  const { call, state, off, granted, operations, chrome } = await harness({
    options: { useMirrors: true, autoProbe: false, extraRoutes: [{ prefix }] }, approved: [prefix + '*'],
  });
  await call({ type: 'enqueue', items: [{ url: asset, size: 3 * mib }] }, tab);
  await until(() => off.some(x => x.type === 'seg-start'));
  const start = off.find(x => x.type === 'seg-start');
  assert.equal(start.digest, digest);
  assert(start.urls.some(lane => lane.url === prefix + asset));
  assert(!Object.hasOwn(start, 'token'));
  granted.delete(prefix + '*');
  chrome.permissions.onRemoved.emit({ origins: [prefix + '*'] });
  await until(() => operations.some(x => x[0] === 'download'));
  assert.equal(operations[0][1].url, asset);
  assert(off.some(x => x.type === 'seg-abort' && x.id === start.id));
  assert.equal((await state()).tasks[0].segmented, false);
});

test('worker restart resumes a browser download without issuing it twice', async () => {
  const id = 'b8b11976-318a-4c4a-8dad-02f50000afeb';
  const { state, operations, call } = await harness({
    session: { tasks: [{ id, url: asset, name: 'build-linux.zip', status: 'downloading', dlId: 8, tries: 0 }] },
    initial: [{ id: 8, state: 'in_progress', bytesReceived: 512, totalBytes: 2048, paused: false }],
  });
  assert.equal((await state()).tasks[0].received, 512);
  assert.equal(operations.length, 0);
  await call({ type: 'cancel-task', id });
  assert.equal((await state()).tasks[0].status, 'canceled');
  assert.deepEqual(operations, [['cancel', 8]]);
});

test('worker restart rejects a live segmented task after mirror permission revocation', async () => {
  const id = 'b8b11976-318a-4c4a-8dad-02f50000afed';
  const h = await harness({
    options: { useMirrors: false, segEnabled: false },
    session: { tasks: [{ id, url: asset, name: 'build-linux.zip', path: 'project/Linux/build-linux.zip', size: 3 * mib, total: 3 * mib,
      received: mib, status: 'downloading', segmented: true, tries: 0, mirrorOrigins: [prefix.replace(/\/$/, '')] }] },
    status: { ids: [id], completed: [] },
  });
  await until(() => h.off.some(x => x.type === 'seg-abort' && x.id === id));
  await until(() => h.operations.some(x => x[0] === 'download'));
  assert.equal(h.operations[0][1].url, asset);
  const restored = (await h.state()).tasks[0];
  assert.equal(restored.segmented, false);
  assert.equal(restored.status, 'downloading');
  assert.equal(h.evaluate('tasks[0].single'), true);
});

test('worker restart resumes an official-only segment without recreating it', async () => {
  const id = 'b8b11976-318a-4c4a-8dad-02f50000afef';
  const h = await harness({
    options: { useMirrors: false, segEnabled: true },
    session: { tasks: [{ id, url: asset, name: 'build-linux.zip', path: 'project/Linux/build-linux.zip', size: 3 * mib, total: 3 * mib,
      received: mib, status: 'downloading', segmented: true, tries: 0, mirrorOrigins: [] }] },
    status: { ids: [id], completed: [] },
  });
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(h.evaluate('segments.size'), 1);
  assert(!h.off.some(x => x.type === 'seg-abort'));
  assert.equal(h.operations.length, 0);
  assert.equal((await h.state()).tasks[0].segmented, true);
});

test('worker restart rechecks an enabled mirror setting against current permissions', async () => {
  const id = 'b8b11976-318a-4c4a-8dad-02f50000aff0';
  const h = await harness({
    options: { useMirrors: true, segEnabled: true },
    session: { tasks: [{ id, url: asset, name: 'build-linux.zip', path: 'project/Linux/build-linux.zip', size: 3 * mib, total: 3 * mib,
      received: mib, status: 'downloading', segmented: true, tries: 0, mirrorOrigins: [prefix.replace(/\/$/, '')] }] },
    status: { ids: [id], completed: [] },
  });
  await until(() => h.off.some(x => x.type === 'seg-abort' && x.id === id));
  await until(() => h.operations.some(x => x[0] === 'download'));
  assert.equal(h.operations[0][1].url, asset);
  assert.equal((await h.state()).tasks[0].segmented, false);
});

test('worker restart preserves a paused revoked segment until the user resumes', async () => {
  const id = 'b8b11976-318a-4c4a-8dad-02f50000afee';
  const h = await harness({
    options: { useMirrors: false, segEnabled: false },
    session: { tasks: [{ id, url: asset, name: 'build-linux.zip', path: 'project/Linux/build-linux.zip', size: 3 * mib, total: 3 * mib,
      received: mib, status: 'paused', segmented: true, tries: 0, mirrorOrigins: [prefix.replace(/\/$/, '')] }] },
    status: { ids: [id], completed: [] },
  });
  await until(() => h.off.some(x => x.type === 'seg-abort' && x.id === id));
  assert.equal(h.operations.length, 0);
  const restored = (await h.state()).tasks[0];
  assert.equal(restored.segmented, false);
  assert.equal(restored.status, 'paused');
});

test('worker restart aborts an offscreen job that is not attached to a saved task', async () => {
  const id = 'b8b11976-318a-4c4a-8dad-02f50000aff1';
  const h = await harness({
    options: { useMirrors: false, segEnabled: false },
    session: { tasks: [{ id, url: asset, name: 'build-linux.zip', path: 'project/Linux/build-linux.zip', size: 3 * mib, total: 3 * mib,
      received: 0, status: 'queued', segmented: false, tries: 0 }] },
    status: { ids: [id], completed: [] },
  });
  await until(() => h.off.some(x => x.type === 'seg-abort' && x.id === id));
  await until(() => h.operations.some(x => x[0] === 'download'));
  assert.equal(h.operations[0][1].url, asset);
});

test('weighted part assignment gives the fastest lane the most parts and skips zero-hint fallbacks', async () => {
  const { evaluate } = await harness();
  const run = (hints, count) => evaluate(`(() => {
    const parts = Array.from({ length: ${count} }, () => ({ wantLane: -1 }));
    assignPartLanes(parts, ${JSON.stringify(hints)}.map((hint, i) => ({ i, hint })));
    return parts.map(p => p.wantLane);
  })()`);
  assert.equal(JSON.stringify(run([0, 1000000, 1000000], 6)), JSON.stringify([1, 2, 1, 2, 1, 2]));
  assert.equal(JSON.stringify(run([0, 4000000, 1000000], 6)), JSON.stringify([1, 1, 1, 1, 2, 1]));
  assert.equal(JSON.stringify(run([0, 0, 0], 6)), JSON.stringify([0, 1, 2, 0, 1, 2]));
});

test('auto route order follows measured speed and cached results when autoProbe is off', async () => {
  const fetcher = async (url) => {
    if (url.startsWith(api)) return publicApi(url);
    if (url === prefix + asset) return range(url, 3 * mib, 262144, 0);
    if (url === asset) return range(url, 3 * mib, 262144, 120);
    return json({}, 404);
  };
  const live = await harness({ options: { useMirrors: true, autoProbe: true, extraRoutes: [{ prefix }] }, approved: [prefix + '*'], fetcher });
  await live.call({ type: 'enqueue', items: [{ url: asset, size: 3 * mib }] }, tab);
  await until(() => live.off.some(x => x.type === 'seg-start'));
  const start = live.off.find(x => x.type === 'seg-start');
  assert.equal(start.preferred, -1);
  assert.equal(start.urls[0].prefix, prefix);
  assert(start.urls[0].bps > start.urls[1].bps);
  assert.equal(start.urls[1].prefix, '');
  assert(live.local.routeCache?.entries && Object.keys(live.local.routeCache.entries).length === 1);

  const cached = await harness({ options: { useMirrors: true, autoProbe: false, extraRoutes: [{ prefix }] }, approved: [prefix + '*'], fetcher });
  const key = cached.evaluate(`probeKeyOf(${JSON.stringify(asset)}, [{ prefix: '' }, { prefix: ${JSON.stringify(prefix)} }], ${3 * mib}, ${JSON.stringify(digest)})`);
  cached.local.routeCache = { entries: { [key]: { ts: Date.now(), list: [
    { name: 'mirror.example.org', prefix, ok: true, bps: 5000000, err: '' },
    { name: 'GitHub 直连', prefix: '', ok: true, bps: 100000, err: '' },
  ] } } };
  await cached.call({ type: 'enqueue', items: [{ url: asset, size: 3 * mib }] }, tab);
  await until(() => cached.off.some(x => x.type === 'seg-start'));
  const cachedStart = cached.off.find(x => x.type === 'seg-start');
  assert.equal(cachedStart.urls[0].prefix, prefix);
  assert.equal(cachedStart.urls[0].bps, 5000000);
  assert.equal(cachedStart.urls[1].prefix, '');
  assert.equal(cachedStart.urls[1].bps, 100000);
  assert.equal(cached.requests.filter(x => x.url.startsWith(prefix)).length, 0);
});

test('probe speed uses the tail window even for a complete read', async () => {
  const { evaluate } = await harness();
  const result = evaluate(`probeSpeed(262144, 262144, [
    { t: 0, b: 240000 }, { t: 600, b: 250000 }, { t: 1000, b: 262144 }
  ], 0, 1000)`);
  assert.equal(result, 22144);
  assert.equal(evaluate(`probeSpeed(250000, 262144, [{ t: 0, b: 240000 }, { t: 400, b: 250000 }], 0, 1000)`), 0);
  assert.equal(evaluate(`probeSpeed(250000, 262144, [{ t: 300, b: 250000 }], 0, 1000)`), 0);
});

test('probe cache keys distinguish same-sized attachments in one release', async () => {
  const { evaluate } = await harness();
  assert.notEqual(evaluate(`probeKeyOf('${asset}', [{ prefix: '' }], 1, '${digest}')`),
    evaluate(`probeKeyOf('${asset.replace('build-linux.zip', 'another-linux.zip')}', [{ prefix: '' }], 1, '${digest}')`));
  assert.notEqual(evaluate(`probeKeyOf('${asset}', [{ prefix: '' }], 1, '${digest}')`),
    evaluate(`probeKeyOf('${asset}', [{ prefix: '' }], 1, '${'b'.repeat(64)}')`));
});

test('stored probe entries expire at their original timestamp instead of renewing the TTL', async () => {
  const h = await harness({ options: { useMirrors: true, autoProbe: false, extraRoutes: [{ prefix }] }, approved: [prefix + '*'] });
  const key = h.evaluate(`probeKeyOf('${asset}', [{ prefix: '' }, { prefix: '${prefix}' }], ${3 * mib}, '${digest}')`);
  const list = [
    { name: 'mirror.example.org', prefix, ok: true, bps: 5000000, err: '' },
    { name: 'GitHub 直连', prefix: '', ok: true, bps: 100000, err: '' },
  ];
  h.local.routeCache = { entries: { [key]: { ts: Date.now() - (5 * 60 * 1000 - 500), list } } };
  await h.call({ type: 'enqueue', items: [{ url: asset, size: 3 * mib }] }, tab);
  await until(() => h.off.some(x => x.type === 'seg-start'));
  assert.equal(h.off.find(x => x.type === 'seg-start').urls[0].bps, 5000000);
  await new Promise(resolve => setTimeout(resolve, 550));
  h.evaluate('probeCache.clear()');
  const remaining = await h.evaluate(`readStoredProbe(${JSON.stringify(key)})`);
  assert.equal(remaining, null);
  assert.equal(h.local.routeCache, undefined);
  assert.equal(h.alarms.cleared.includes('grs-probe-expiry'), true);
  assert.equal(h.requests.filter(x => x.url.startsWith(prefix)).length, 0);
});

test('auto route without a fresh cache starts with only one unmeasured mirror and direct', async () => {
  const h = await harness({ options: { useMirrors: true, autoProbe: false,
    extraRoutes: [{ prefix }, { prefix: 'https://second.example.org/' }] }, approved: [prefix + '*', 'https://second.example.org/*'] });
  await h.call({ type: 'enqueue', items: [{ url: asset, size: 3 * mib }] }, tab);
  await until(() => h.off.some(x => x.type === 'seg-start'));
  const start = h.off.find(x => x.type === 'seg-start');
  assert.equal(JSON.stringify(start.urls.map(x => x.prefix)), JSON.stringify([prefix, '']));
  assert.equal(start.preferred, -1);
  assert.equal(h.requests.filter(x => x.url.startsWith(prefix)).length, 0);
});

test('manual preferred route owns the initial parts while direct remains a fallback', async () => {
  const h = await harness({ options: { useMirrors: true, autoProbe: false, preferRoute: prefix, extraRoutes: [{ prefix }] }, approved: [prefix + '*'] });
  await h.call({ type: 'enqueue', items: [{ url: asset, size: 3 * mib }] }, tab);
  await until(() => h.off.some(x => x.type === 'seg-start'));
  const start = h.off.find(x => x.type === 'seg-start');
  assert.equal(JSON.stringify(start.urls.map(x => x.prefix)), JSON.stringify([prefix, '']));
  assert.equal(start.preferred, 0);
});

test('mirror page enqueue and switch reject repositories not confirmed public', async () => {
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, ''), ghSite: prefix },
    approved: [prefix + '*'], fetcher: async url => url.startsWith(api) ? json({}, 404) : json({}, 404) });
  const sender = { ...ui, url: prefix + 'account/project/releases/tag/v1', tab: { id: 3 }, frameId: 0 };
  assert.match((await h.call({ type: 'mirror-enqueue', url: asset }, sender)).error, /未确认/);
  assert.match((await h.call({ type: 'mirror-switch' }, sender)).error, /未确认/);
  assert.deepEqual((await h.state()).tasks, []);
});

test('mirror download capture ignores synthetic events and falls back only to the official asset', async () => {
  const source = read('src/mirror.js');
  assert.match(source, /!e\.isTrusted/);
  assert.match(source, /location\.href = asset;/);
  assert.doesNotMatch(source, /location\.href = a\.href/);
});

test('path mirrors route login links and credential forms to official GitHub', async () => {
  const source = read('src/mirror.js');
  assert.match(source, /function sensitiveUrl\(abs\)/);
  assert.match(source, /sensitiveGithubPath\(abs\.pathname\)/);
  assert.match(source, /action\.origin !== GITHUB_ORIGIN/);
  assert.match(source, /e\.preventDefault\(\);\s*e\.stopImmediatePropagation\(\)/);
  assert.match(source, /location\.replace\(currentSensitive\)/);
  assert.match(source, /event\.submitter\?\.hasAttribute\?\.\('formaction'\)/);
  assert.match(source, /raw == null \|\| raw === ''\)\s*return new URL\(document\.URL\)/);
  assert.match(source, /new URL\(raw, document\.baseURI\)/);
  assert.match(source, /eventMethod\(e\.submitter, form\)/);
  assert.match(source, /input\[type="password"\]/);
  assert.doesNotMatch(source, /document\.querySelectorAll\('form\[action\]'\)/);
});

test('mirror rewriting keeps attachments and other repositories on official GitHub', async () => {
  const source = read('src/mirror.js');
  assert.match(source, /if \(ASSET_PATH\.test\(new URL\(gh\)\.pathname\)\)\s*return gh;/);
  assert.match(source, /!sameRepo\(currentRepo, repoId\(gh\)\)\)\s*return gh;/);
  assert.match(source, /e\.metaKey \|\| e\.ctrlKey \|\| e\.shiftKey \|\| e\.altKey/);
  assert.match(source, /a\.target && a\.target !== '_self'/);
  assert.match(source, /trusted\(e, function \(\) \{ void switchSite\(\); \}\)/);
  assert.match(source, /mo\.observe\(document, \{ childList: true, subtree: true \}\)/);
});

test('sensitive GitHub paths do not mistake an account repository for an account page', async () => {
  const h = await harness();
  assert.equal(h.evaluate(`sensitiveGithubPath('/account/project')`), false);
  assert.equal(h.evaluate(`sensitiveGithubPath('/account/project/releases/tag/v1')`), false);
  assert.equal(h.evaluate(`sensitiveGithubPath('/account/project/settings')`), true);
  assert.equal(h.evaluate(`sensitiveGithubPath('/login')`), true);
  assert.equal(h.evaluate(`sensitiveGithubPath('/login/oauth/authorize')`), true);
  assert.equal(h.evaluate(`sensitiveGithubPath('/settings/project')`), true);
  assert.equal(h.evaluate(`decodedGithubPath('/account/project/%73ettings')`), '/account/project/settings');
  assert.equal(h.evaluate(`sensitiveGithubPath('/account/project/%73ettings')`), true);
  assert.equal(h.evaluate(`sensitiveGithubPath('/account/project/%2Fsettings')`), true);
  assert.equal(h.evaluate(`decodedGithubPath('/octocat/Hello-World/issues%2F')`), '');
  assert.equal(h.evaluate(`decodedGithubPath('/octocat/Hello-World/%2fissues')`), '');
  assert.equal(h.evaluate(`sensitiveGithubPath('/octocat/Hello-World/issues%2F')`), true);
  assert.equal(h.evaluate(`decodedGithubPath('/account/project/%2573ettings')`), '/account/project/settings');
  assert.equal(h.evaluate(`sensitiveGithubPath('/account/project/%2573ettings')`), true);
  assert.equal(h.evaluate(`decodedGithubPath('/octocat/Hello-World/%252Fissues')`), '');
  assert.equal(h.evaluate(`decodedGithubPath('/octocat/Hello-World/issues%5C')`), '');
  assert.equal(h.evaluate(`sensitiveGithubPath('/account/project/%5Csettings')`), true);
  assert.equal(h.evaluate(`sensitiveGithubPath('/account/project/%E0%A4%A')`), true);
});

test('mirror probe rejects redirecting sites and opens a healthy fallback', async () => {
  const kkgithub = 'https://kkgithub.com';
  const bgithub = 'https://bgithub.xyz';
  const fetcher = async (url) => {
    if (url.startsWith(api)) return publicApi(url);
    if (url.startsWith(kkgithub + '/octocat/Hello-World')) return html(url);
    if (url.startsWith(kkgithub + '/account/project')) return html('https://survey-twist.com/', '<html><title>Survey</title></html>');
    if (url.startsWith(bgithub + '/account/project')) return html(url);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true, ghSite: kkgithub }, approved: [kkgithub + '/*', bgithub + '/*'], fetcher });
  const res = await h.call({ type: 'open-mirror', repo: 'account/project', tabId: 2 });
  assert.equal(res.ok, true, JSON.stringify(res));
  assert.equal(res.reused, true);
  assert.equal(res.fallback, true);
  assert.equal(res.site.base, bgithub);
  assert.equal(h.opened.length, 0, 'manual open must overwrite the current tab instead of creating one');
  assert.equal(h.updated.at(-1)?.[0], 2);
  assert.equal(h.updated.at(-1)?.[1].url, `${bgithub}/account/project`);
  assert.equal(h.local.settings.ghSiteCache, bgithub);
  const mirrorProbes = h.requests.filter(x => x.url.includes('/account/project'));
  assert(mirrorProbes.every(x => x.init.redirect === 'error'));
});

test('open-mirror opens a new tab when the active tab is not the same GitHub repository', async () => {
  const kkgithub = 'https://kkgithub.com';
  const fetcher = async (url) => {
    if (url.startsWith(api)) return publicApi(url);
    if (url.startsWith(kkgithub + '/')) return html(url);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true, poolCustomized: true, enabledMirrors: [kkgithub] }, approved: [kkgithub + '/*'], fetcher });
  h.tabRecords.set(2, { id: 2, url: 'https://example.org/elsewhere' });
  const res = await h.call({ type: 'open-mirror', repo: 'account/project', tabId: 2 });
  assert.equal(res.ok, true, JSON.stringify(res));
  assert.equal(res.reused, false);
  assert.equal(h.updated.length, 0);
  assert.equal(h.opened.at(-1)?.url, `${kkgithub}/account/project`);
});

test('mirror probe reads later chunks so a delayed rate-limit page is rejected', async () => {
  const kkgithub = 'https://kkgithub.com';
  const bgithub = 'https://bgithub.xyz';
  const limited = (url) => {
    const encoder = new TextEncoder();
    const body = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode('<html><title>GitHub</title><main>Repository</main>'));
        controller.enqueue(encoder.encode('<div>Too many requests</div></html>'));
        controller.close();
      },
    });
    return responseWithUrl(url, body, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
  };
  const fetcher = async (url) => {
    if (url.startsWith(api)) return publicApi(url);
    if (url === `${kkgithub}/account/project`) return limited(url);
    if (url === `${bgithub}/account/project`) return html(url);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true, ghSite: kkgithub }, approved: [kkgithub + '/*', bgithub + '/*'], fetcher });
  const result = await h.call({ type: 'open-mirror', repo: 'account/project', tabId: 2 });
  assert.equal(result.ok, true, JSON.stringify(result));
  assert.equal(result.reused, true);
  assert.equal(result.fallback, true);
  assert.equal(result.site.base, bgithub);
  assert.equal(h.opened.length, 0);
  assert.equal(h.updated.at(-1)?.[1].url, `${bgithub}/account/project`);
});

test('site probes validate the default repository page without passing the array index as a path', async () => {
  const kkgithub = 'https://kkgithub.com';
  const bgithub = 'https://bgithub.xyz';
  const fetcher = async url => {
    if (url.startsWith(api)) return publicApi(url);
    if (url === `${kkgithub}/octocat/Hello-World` || url === `${bgithub}/octocat/Hello-World`) return html(url);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true }, approved: [kkgithub + '/*', bgithub + '/*'], fetcher });
  const result = await h.call({ type: 'probe-sites', force: true });
  assert.equal(result.list.length, 2, JSON.stringify(result));
  assert(result.list.every(x => x.ok));
  assert(!h.requests.some(x => /\/(?:0|1)$/.test(x.url)));
});

test('mirror switching rejects attachment pages instead of forwarding a download URL', async () => {
  const bgithub = 'https://bgithub.xyz';
  const fetcher = async url => {
    if (url.startsWith(api)) return publicApi(url);
    if (url.startsWith(bgithub + '/octocat/Hello-World')) return html(url);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, '') }, approved: [prefix + '*', bgithub + '/*'], fetcher });
  const sender = { ...ui, url: prefix + 'account/project/releases/download/v1/build-linux.zip', tab: { id: 3 }, frameId: 0 };
  const result = await h.call({ type: 'mirror-switch' }, sender);
  assert.match(result.error, /附件页面/);
  assert(!h.local.settings.ghSiteCache);
  assert.equal(h.opened.length, 0);
});

test('mirror open rechecks origin authorization immediately before each target probe', async () => {
  const kkgithub = 'https://kkgithub.com';
  const bgithub = 'https://bgithub.xyz';
  let releaseApi, releaseGate;
  const releaseReady = new Promise(resolve => { releaseApi = resolve; });
  const releaseWait = new Promise(resolve => { releaseGate = resolve; });
  const fetcher = async url => {
    if (url === `${api}/repos/account/project`) { releaseApi(); await releaseWait; return publicApi(url); }
    if (url.startsWith(api)) return publicApi(url);
    if (url === `${kkgithub}/account/project` || url === `${bgithub}/account/project`) return html(url);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true, ghSite: kkgithub }, approved: [kkgithub + '/*', bgithub + '/*'], fetcher });
  const opening = h.call({ type: 'open-mirror', repo: 'account/project' });
  await releaseReady;
  h.granted.delete(kkgithub + '/*');
  releaseGate();
  const result = await opening;
  assert.equal(result.ok, true, JSON.stringify(result));
  assert.equal(result.site.base, bgithub);
  assert(!h.requests.some(x => x.url === `${kkgithub}/account/project`));
});

test('mirror page scripts are registered only for authorized sites while mirror is enabled', async () => {
  const h = await harness({ options: { ghBoost: true, ghSite: prefix, ghSiteCustom: prefix }, approved: [prefix + '*'] });
  await until(() => h.scripts.some(s => s.id === 'grs-mirror'));
  const spec = h.scripts.find(s => s.id === 'grs-mirror');
  assert.deepEqual(spec.matches, [prefix + '*']);
  assert.deepEqual(spec.js, ['src/common.js', 'src/mirror.js']);
  assert.equal(spec.runAt, 'document_start');
  assert.equal(spec.persistAcrossSessions, true);
  await h.call({ type: 'save-settings', patch: { ghBoost: false } });
  assert(!h.scripts.some(s => s.id === 'grs-mirror'));
});

test('mirror pages can enqueue only their own release assets and switch to another healthy mirror', async () => {
  const bgithub = 'https://bgithub.xyz';
  const kkgithub = 'https://kkgithub.com';
  const fetcher = async url => {
    if (url.startsWith(api)) return publicApi(url);
    if (url.startsWith(bgithub + '/octocat/Hello-World')) return html(url);
    if (url.startsWith(kkgithub + '/account/project')) return html(url);
    if (url.startsWith(prefix + 'account/project')) return html(url);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, ''), ghSite: prefix }, approved: [prefix + '*', bgithub + '/*', kkgithub + '/*'], fetcher });
  const sender = { ...ui, url: prefix + 'account/project/releases/tag/v1', tab: { id: 3 }, frameId: 0 };
  assert.equal((await h.call({ type: 'mirror-enqueue', url: asset }, sender)).added, 1);
  assert.match((await h.call({ type: 'mirror-enqueue', url: asset.replace('/account/', '/other/') }, sender)).error, /当前仓库/);
  assert.match((await h.call({ type: 'mirror-enqueue', url: asset }, { ...sender, url: 'https://evil.example/account/project' })).error, /镜像页/);
  assert.match((await h.call({ type: 'mirror-enqueue', url: asset }, tab)).error, /无权/);
  const switched = await h.call({ type: 'mirror-switch' }, sender);
  assert.equal(switched.ok, true);
  assert.equal(switched.url, `${kkgithub}/account/project/releases/tag/v1`);
});

test('mirror switching drops source query strings and fragments before probing or navigation', async () => {
  const bgithub = 'https://bgithub.xyz';
  const fetcher = async (url) => {
    if (url.startsWith(api)) return publicApi(url);
    if (url === `${bgithub}/account/project/releases/tag/v1`) return html(url);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, '') }, approved: [prefix + '*', bgithub + '/*'], fetcher });
  const sender = { ...ui, url: `${prefix}account/project/releases/tag/v1?tab=readme-ov-file#fixture-private`, tab: { id: 3 }, frameId: 0 };
  const result = await h.call({ type: 'mirror-switch' }, sender);
  assert.equal(result.ok, true, JSON.stringify(result));
  assert.equal(result.url, `${bgithub}/account/project/releases/tag/v1`);
  const probes = h.requests.filter(x => x.url.startsWith(bgithub));
  assert.equal(probes.length, 1);
  assert.equal(probes[0].url, `${bgithub}/account/project/releases/tag/v1`);
});

test('mirror switching rejects sensitive account paths before contacting another mirror', async () => {
  const bgithub = 'https://bgithub.xyz';
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, '') }, approved: [prefix + '*', bgithub + '/*'], fetcher: publicApi });
  const sender = { ...ui, url: `${prefix}account/project/settings?return_to=%2Ffixture`, tab: { id: 3 }, frameId: 0 };
  const result = await h.call({ type: 'mirror-switch' }, sender);
  assert.match(result.error, /敏感页面/);
  assert(!h.requests.some(x => x.url.startsWith(bgithub)));
  assert(!h.local.settings.ghSiteCache);
  assert.match((await h.call({ type: 'mirror-switch' }, { ...sender, url: `${prefix}login` })).error, /镜像页/);
});

test('mirror switching rejects percent-encoded sensitive paths before contacting another mirror', async () => {
  const bgithub = 'https://bgithub.xyz';
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, '') }, approved: [prefix + '*', bgithub + '/*'], fetcher: publicApi });
  const sender = { ...ui, url: `${prefix}account/project/%73ettings`, tab: { id: 3 }, frameId: 0 };
  const result = await h.call({ type: 'mirror-switch' }, sender);
  assert.match(result.error, /敏感页面/);
  assert(!h.requests.some(x => x.url.startsWith(bgithub)));
  assert(!h.local.settings.ghSiteCache);
});

test('mirror switching rejects trailing encoded path separators before contacting another mirror', async () => {
  const bgithub = 'https://bgithub.xyz';
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, '') }, approved: [prefix + '*', bgithub + '/*'], fetcher: publicApi });
  for (const path of ['octocat/Hello-World/issues%2F', 'octocat/Hello-World/%2fissues', 'octocat/Hello-World/%252Fissues']) {
    const sender = { ...ui, url: `${prefix}${path}`, tab: { id: 3 }, frameId: 0 };
    const result = await h.call({ type: 'mirror-switch' }, sender);
    assert.match(result.error, /路径编码无效/);
  }
  assert(!h.requests.some(x => x.url.startsWith(bgithub)));
  assert(!h.local.settings.ghSiteCache);
});

test('mirror switching rejects double-encoded sensitive paths before contacting another mirror', async () => {
  const bgithub = 'https://bgithub.xyz';
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, '') }, approved: [prefix + '*', bgithub + '/*'], fetcher: publicApi });
  const sender = { ...ui, url: `${prefix}account/project/%2573ettings`, tab: { id: 3 }, frameId: 0 };
  const result = await h.call({ type: 'mirror-switch' }, sender);
  assert.match(result.error, /敏感页面/);
  assert(!h.requests.some(x => x.url.startsWith(bgithub)));
  assert(!h.local.settings.ghSiteCache);
});

test('mirror switching skips a healthy landing page whose target repository page is rate-limited', async () => {
  const bgithub = 'https://bgithub.xyz';
  const kkgithub = 'https://kkgithub.com';
  const fetcher = async url => {
    if (url.startsWith(api)) return publicApi(url);
    if (url.startsWith(bgithub + '/octocat/Hello-World') || url.startsWith(kkgithub + '/account/project')) return html(url);
    if (url.startsWith(bgithub + '/account/project')) return html(url, '<html><title>GitHub</title><h1>Too many requests</h1></html>');
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: true, ghSiteCustom: prefix.replace(/\/$/, '') }, approved: [prefix + '*', bgithub + '/*', kkgithub + '/*'], fetcher });
  const sender = { ...ui, url: prefix + 'account/project/releases/tag/v1', tab: { id: 3 }, frameId: 0 };
  const switched = await h.call({ type: 'mirror-switch' }, sender);
  assert.equal(switched.ok, true);
  assert.equal(switched.url, `${kkgithub}/account/project/releases/tag/v1`);
});

test('pool speed test prechecks unauthorized origins without custom headers or redirect override, then probes web and range bandwidth once granted', async () => {
  const slow = 'https://gh-proxy.org';
  const fast = 'https://gh.llkk.cc';
  const fetcher = async (url, init = {}) => {
    const probeAssetUrl = 'https://github.com/cli/cli/releases/download/v1/pkg-linux.tar.gz';
    if (url.startsWith(api)) return url.endsWith('/releases?per_page=30') ? json([release({ tag_name: 'v1', assets: [{ name: 'pkg-linux.tar.gz', size: 3 * mib, browser_download_url: probeAssetUrl, digest: `sha256:${digest}` }] })]) : publicApi(url);
    if (init?.mode === 'no-cors') {
      assert.equal('redirect' in init, false, 'no-cors precheck must not set redirect (triggers host check)');
      assert(!init.headers, 'no-cors precheck must not set custom headers');
      if (url.startsWith(slow + '/')) return new Response(null, { status: 200 });
      return new Response(null, { status: 200 });
    }
    if (url === `${fast}/octocat/Hello-World` || url === `${fast}/github/docs`) return html(url);
    if (url === `${slow}/octocat/Hello-World` || url === `${slow}/github/docs`) return json({}, 404);
    if (init?.headers?.Range) return range(url, 3 * mib);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: false, useMirrors: false }, approved: [], fetcher });
  const first = await h.call({ type: 'probe-pool', force: true });
  const rows = new Map(first.list.map(x => [x.origin, x]));
  assert.equal(rows.get(slow).authorized, false);
  assert.equal(rows.get(slow).pre.ok, true);
  assert(rows.get(slow).pre.ms >= 1);
  assert.equal(rows.get(slow).web, null);
  assert.equal(first.dlMeasured, false, 'no authorized route means no GitHub download-probe lookup is needed');
  assert(!h.requests.some(x => x.url.startsWith(`${fast}/octocat/Hello-World`) && x.init?.mode !== 'no-cors'));

  // Simulate user granting permission from the UI's "授权并设为备用" action.
  await h.chrome.permissions.request({ origins: [fast + '/*'] });
  const second = await h.call({ type: 'probe-pool', origins: [fast], force: true });
  assert.equal(second.list.length, 1);
  assert(second.dlMeasured, 'expected a default probe asset with digest once at least one origin is authorized');
  assert.equal(second.list[0].web.ok, true, JSON.stringify(second.list[0].web));
  assert(second.list[0].web.kind, 'records probed URL joining kind');
  assert.equal(second.list[0].dl.ok, true, JSON.stringify(second.list[0].dl));
  assert(second.list[0].dl.bps > 0);
  assert.equal(second.list[0].saveError, '', 'stat persistence must succeed');
  assert.equal(second.list[0].web.final, `${fast}/octocat/Hello-World`, 'successful web probe reports the real final URL');
  assert(h.requests.some(x => x.url.startsWith(fast + '/') && x.init?.headers?.Range === 'bytes=0-262143'));
  const stats = (await h.chrome.storage.local.get('mirrorStats')).mirrorStats || {};
  assert.equal(stats[fast]?.web?.ok, true, 'web stat must be persisted');
  assert.equal(stats[fast]?.dl?.ok, true, 'dl stat must be persisted');
});

test('pool probe isolates one failing origin and still returns a durable failure row for it', async () => {
  const broken = 'https://gh.llkk.cc';
  const good = 'https://gh-proxy.org';
  const fetcher = async (url, init = {}) => {
    if (url.startsWith(api)) return url.endsWith('/releases?per_page=30') ? json([release({ tag_name: 'v1', assets: [{ name: 'pkg-linux.tar.gz', size: 3 * mib, browser_download_url: 'https://github.com/cli/cli/releases/download/v1/pkg-linux.tar.gz', digest: `sha256:${digest}` }] })]) : publicApi(url);
    if (url.startsWith(broken + '/')) throw new TypeError('network down');
    if (url === `${good}/octocat/Hello-World` || url === `${good}/github/docs`) return html(url);
    if (init?.headers?.Range) return range(url, 3 * mib);
    return json({}, 404);
  };
  const h = await harness({ options: { ghBoost: false }, approved: [broken + '/*', good + '/*'], fetcher });
  const out = await h.call({ type: 'probe-pool', force: true });
  const rows = new Map(out.list.map(x => [x.origin, x]));
  assert.equal(rows.get(broken).web?.ok, false, 'failing origin keeps an explicit failure record');
  assert.equal(rows.get(broken).web?.reason, 'dead');
  assert.equal(rows.get(good).web?.ok, true, 'healthy origin still succeeds');
  const stats = (await h.chrome.storage.local.get('mirrorStats')).mirrorStats || {};
  assert.equal(stats[broken]?.web?.ok, false, 'failure record is persisted rather than silently dropped');
  assert.equal(stats[good]?.web?.ok, true);
});

test('open-mirror picks strictly the lowest-latency healthy backup in the selected pool and ignores legacy sticky cache', async () => {
  const slow = 'https://gh-proxy.org';
  const fast = 'https://gh.llkk.cc';
  const extraGranted = 'https://ghproxy.net';
  const fetcher = async (url, init = {}) => {
    if (url.startsWith(api)) return publicApi(url);
    if (url === `${slow}/account/project`) { await new Promise(r => setTimeout(r, 40)); return html(url); }
    if (url === `${fast}/account/project`) return html(url);
    if (url === `${extraGranted}/account/project`) return html(url);
    return json({}, 404);
  };
  const h = await harness({
    options: {
      ghBoost: true, useMirrors: true, ghSite: '', ghSiteCache: extraGranted,
      poolCustomized: true, enabledMirrors: [slow, fast],
    },
    approved: [slow + '/*', fast + '/*', extraGranted + '/*'],
    fetcher,
  });
  const res = await h.call({ type: 'open-mirror', repo: 'account/project', tabId: 2 });
  assert.equal(res.ok, true, JSON.stringify(res));
  assert.equal(res.reused, true);
  assert.equal(res.site.base, fast, 'must choose fast over cached extraGranted and slow');
  assert.equal(h.opened.length, 0);
  assert.equal(h.updated.at(-1)?.[1].url, `${fast}/account/project`);
  assert(!h.requests.some(x => x.url.startsWith(extraGranted)), 'non-pool mirror must not be probed');
});

test('pool-set keeps backup list explicit and customizes download routes to selected backups only', async () => {
  const chosen = 'https://gh.llkk.cc';
  const unchosen = 'https://ghproxy.net';
  const h = await harness({ options: { ghBoost: false, segEnabled: true }, approved: [chosen + '/*', unchosen + '/*'] });
  const set = await h.call({ type: 'pool-set', enabledMirrors: [chosen, chosen] });
  assert.deepEqual(set.settings.enabledMirrors, [chosen]);
  assert.equal(set.settings.poolCustomized, true);
  assert.equal(set.settings.ghBoost, false, 'editing checkboxes alone never silently turns on the master switch');
  const unauthorized = 'https://not-approved.example.org';
  const filtered = await h.call({ type: 'pool-set', enabledMirrors: [chosen, unauthorized] });
  assert.deepEqual(filtered.settings.enabledMirrors, [chosen], 'unauthorized origins must never be stored in the backup pool');
  const adopted = await h.call({ type: 'pool-set', enabledMirrors: [chosen], enabled: true });
  assert.equal(adopted.settings.ghBoost, true);
  assert.equal(adopted.settings.useMirrors, true);
  const routes = await h.evaluate(`allowedRoutes({ ...DEFAULT_SETTINGS, ghBoost: true, useMirrors: true, segEnabled: true, poolCustomized: true, enabledMirrors: ['${chosen}'] }, { size: 1048576, digest: '${digest}' })`);
  assert.deepEqual(Array.from(routes.map(r => r.prefix)), ['', chosen + '/']);
});

test('mirrorStats cache is pruned by expiry and shared with route ordering', async () => {
  const chosen = 'https://gh.llkk.cc';
  const h = await harness({ options: { ghBoost: true, useMirrors: true, autoProbe: false, segEnabled: true }, approved: [chosen + '/*'] });
  const now = Date.now();
  await h.chrome.storage.local.set({ mirrorStats: {
    [chosen]: { web: { ok: true, ms: 20, ttfb: 20, kind: 'path', ts: now - 30 * 60000 }, dl: { ok: true, bps: 500000, ts: now } },
    'https://expired.example': { pre: { ok: true, ms: 50, ts: now - 60 * 60000 } },
  } });
  const uiInfo = await h.call({ type: 'routes' });
  const row = uiInfo.candidates.find(x => x.origin === chosen);
  assert.equal(row.web, null, 'stale web cache (>10 min) must not be served');
  assert(row.dl && row.dl.bps === 500000, 'fresh dl cache is served');
  assert.equal(uiInfo.candidates.some(x => x.origin === 'https://expired.example'), false, 'unrelated unknown candidate is not invented');
});

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const dir = new URL('../extension/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dir), 'utf8');
const root = 'chrome-extension://abcdefghijklmnopabcdefghijklmnop/';
const github = 'https://github.com';
const api = 'https://api.github.com';
const mirror = 'https://gh.llkk.cc';
const backup = 'https://gh-proxy.org';
const repoUrl = `${github}/account/project`;
const pageUrl = `${repoUrl}/releases/tag/v1`;
const errorUrl = 'chrome-error://chromewebdata/';
const digest = 'a'.repeat(64);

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
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
const html = (url) => {
  const res = new Response('<!doctype html><html data-color-mode="dark"><title>GitHub</title></html>', {
    status: 200, headers: { 'content-type': 'text/html; charset=utf-8' }
  });
  Object.defineProperty(res, 'url', { value: url });
  return res;
};
const release = () => ({
  draft: false, tag_name: 'v1', name: 'Fixture 1', assets: [{ name: 'build-linux.zip', size: 3 * 1048576,
    browser_download_url: `${repoUrl}/releases/download/v1/build-linux.zip`, download_count: 0, digest: `sha256:${digest}` }],
});
function publicApi(url) {
  if (url === `${api}/repos/account/project`) return json({ private: false, visibility: 'public', full_name: 'account/project' });
  if (url.endsWith('/releases?per_page=30')) return json([release()]);
  return json({}, 404);
}
function healthyFetcher(url) {
  if (url.startsWith(api)) return publicApi(url);
  if (url.startsWith(mirror) || url.startsWith(backup)) return html(url);
  return json({}, 404);
}

async function harness({ options = {}, approved = [], fetcher = healthyFetcher, tabUrl = errorUrl, failUrl = repoUrl } = {}) {
  const requests = [], opened = [], updated = [];
  const ui = { id: 'abcdefghijklmnopabcdefghijklmnop', url: root + 'src/popup.html' };
  const local = { settings: { notify: false, ...options } };
  const granted = new Set(approved);
  const navError = event();
  const scripts = [];
  const failedNavs = new Map();
  let tab = { id: 2, url: tabUrl };
  const chrome = {
    runtime: { id: ui.id, getURL: (p) => root + p, onMessage: event(), onInstalled: event(), onStartup: event() },
    storage: { local: { ...area(local), async setAccessLevel() {} }, session: area({}) },
    permissions: {
      onRemoved: event(), onAdded: event(),
      contains: async ({ origins }) => origins.every(o => granted.has(o)),
      getAll: async () => ({ origins: Array.from(granted), permissions: [] }),
      request: async ({ origins }) => { for (const o of origins) granted.add(o); return true; },
    },
    action: { setBadgeText: async () => {}, setBadgeBackgroundColor: async () => {} },
    contextMenus: { onClicked: event() },
    alarms: { onAlarm: event(), async create() {}, async clear() { return true; } },
    downloads: { onChanged: event(), onDeterminingFilename: event(), async download() { return 1; }, async search() { return []; } },
    offscreen: { createDocument: async () => {} },
    scripting: {
      async registerContentScripts(specs) { for (const s of specs) scripts.push(structuredClone(s)); },
      async unregisterContentScripts() {},
      async getRegisteredContentScripts() { return structuredClone(scripts); },
    },
    webNavigation: {
      onErrorOccurred: navError,
      getFrame: async ({ tabId }) => ({ tabId, frameId: 0, url: failedNavs.get(tabId) || tab.url }),
    },
    tabs: {
      query: async () => [tab],
      get: async (id) => { if (id !== 2) throw new Error('No tab'); return { ...tab }; },
      update: async (id, patch) => { updated.push([id, structuredClone(patch)]); tab = { ...tab, ...patch }; return { ...tab }; },
      create: async (arg) => { opened.push(arg); return { id: 99, ...arg }; },
      sendMessage: async () => {},
    },
  };
  const context = createContext({ chrome, URL, AbortController, crypto, performance, setTimeout, clearTimeout,
    TextDecoder, setInterval: () => 1, clearInterval: () => {},
    fetch: async (url, init) => { requests.push({ url, init }); return fetcher(url, init); } });
  const evaluate = (code) => runInContext(code, context);
  context.importScripts = (...files) => files.forEach(name => evaluate(read(`src/${name}`)));
  evaluate(read('src/worker.js'));
  await evaluate('ready');
  function emit(details) {
    failedNavs.set(details.tabId, details.url || '');
    navError.emit(details);
  }
  async function settled() {
    for (let i = 0; i < 200; i++) {
      if (updated.length || opened.length) return;
      await new Promise(r => setTimeout(r, 10));
    }
  }
  return { chrome, local, granted, requests, opened, updated, navError, emit, settled, setTab: (t) => { tab = t; }, getTab: () => tab };
}

test('top-level GitHub navigation error falls back in the same tab to the fastest authorized backup', async () => {
  const h = await harness({
    options: { ghBoost: true, useMirrors: true, poolCustomized: true, enabledMirrors: [mirror, backup] },
    approved: [mirror + '/*', backup + '/*'],
    fetcher: (url) => url.startsWith(api) ? publicApi(url) :
      url.startsWith(backup) ? html(url) :
      url.startsWith(mirror) ? new Promise(r => setTimeout(() => r(html(url)), 60)) : json({}, 404),
  });
  h.emit({ tabId: 2, frameId: 0, url: pageUrl, error: 'net::ERR_CONNECTION_CLOSED' });
  await h.settled();
  assert.equal(h.opened.length, 0, 'auto fallback must reuse the failing tab');
  assert.equal(h.updated.length, 1, JSON.stringify({ requests: h.requests.map(r => r.url), updated: h.updated, opened: h.opened }));
  assert.equal(h.updated[0][0], 2);
  assert.equal(h.updated[0][1].url, `${backup}/account/project/releases/tag/v1`, 'picks lowest-latency healthy mirror and keeps full path');
  assert.equal(h.local.settings.ghSiteCache, backup);
});

test('auto fallback ignores subframes, ERR_ABORTED, sensitive paths and non-GitHub URLs', async () => {
  const details = [
    { tabId: 2, frameId: 1, url: pageUrl, error: 'net::ERR_CONNECTION_CLOSED' },
    { tabId: 2, frameId: 0, url: pageUrl, error: 'net::ERR_ABORTED' },
    { tabId: 2, frameId: 0, url: `${github}/login`, error: 'net::ERR_CONNECTION_CLOSED' },
    { tabId: 2, frameId: 0, url: `${repoUrl}/releases/download/v1/build-linux.zip`, error: 'net::ERR_CONNECTION_CLOSED' },
    { tabId: 2, frameId: 0, url: 'https://example.org/foo', error: 'net::ERR_CONNECTION_CLOSED' },
  ];
  const h = await harness({
    options: { ghBoost: true, poolCustomized: true, enabledMirrors: [mirror] },
    approved: [mirror + '/*'],
  });
  for (const d of details) h.emit(d);
  await h.settled();
  assert.equal(h.updated.length, 0);
  assert.equal(h.opened.length, 0);
  assert.equal(h.requests.some(r => r.url.startsWith(mirror)), false);

  const off = await harness({
    options: { ghBoost: false, poolCustomized: true, enabledMirrors: [mirror] },
    approved: [mirror + '/*'],
  });
  off.emit({ tabId: 2, frameId: 0, url: pageUrl, error: 'net::ERR_CONNECTION_CLOSED' });
  await off.settled();
  assert.equal(off.updated.length, 0);
  assert.equal(off.requests.some(r => r.url.startsWith(mirror)), false);
});

test('auto fallback never sends a repository to mirrors without anonymous official public proof', async () => {
  const h = await harness({
    options: { ghBoost: true, poolCustomized: true, enabledMirrors: [mirror] },
    approved: [mirror + '/*'],
    fetcher: (url) => url.startsWith(api) ? json({}, 403) : healthyFetcher(url),
  });
  h.emit({ tabId: 2, frameId: 0, url: pageUrl, error: 'net::ERR_CONNECTION_CLOSED' });
  await h.settled();
  assert.equal(h.updated.length, 0);
  assert.equal(h.opened.length, 0);
  assert.equal(h.requests.some(r => r.url.startsWith(mirror)), false, 'no mirror contact before public proof');
});

test('auto fallback does not overwrite a tab whose navigation has already left the error page', async () => {
  let gate;
  const wait = new Promise(resolve => { gate = resolve; });
  const h = await harness({
    options: { ghBoost: true, poolCustomized: true, enabledMirrors: [mirror] },
    approved: [mirror + '/*'],
    fetcher: async (url) => {
      if (url === `${api}/repos/account/project`) { await wait; return publicApi(url); }
      return healthyFetcher(url);
    },
  });
  h.emit({ tabId: 2, frameId: 0, url: pageUrl, error: 'net::ERR_CONNECTION_CLOSED' });
  for (let i = 0; i < 100 && !h.requests.some(r => r.url === `${api}/repos/account/project`); i++) {
    await new Promise(r => setTimeout(r, 10));
  }
  h.setTab({ id: 2, url: 'https://example.org/recovered' });
  gate();
  await h.settled();
  assert.equal(h.updated.length, 0, JSON.stringify({ requests: h.requests.map(r => r.url), updated: h.updated, opened: h.opened }));
  assert.equal(h.opened.length, 0);
});

test('auto fallback respects cooldown and never redirects a mirror error back to GitHub', async () => {
  const h = await harness({
    options: { ghBoost: true, poolCustomized: true, enabledMirrors: [mirror] },
    approved: [mirror + '/*'],
  });
  h.emit({ tabId: 2, frameId: 0, url: pageUrl, error: 'net::ERR_CONNECTION_CLOSED' });
  await h.settled();
  assert.equal(h.updated.length, 1, JSON.stringify({ requests: h.requests.map(r => r.url), updated: h.updated, opened: h.opened }));
  h.emit({ tabId: 2, frameId: 0, url: pageUrl, error: 'net::ERR_CONNECTION_CLOSED' });
  await new Promise(r => setTimeout(r, 120));
  assert.equal(h.updated.length, 1, 'same tab must not retry inside the cooldown');
  h.emit({ tabId: 2, frameId: 0, url: `${mirror}/account/project`, error: 'net::ERR_CONNECTION_CLOSED' });
  await new Promise(r => setTimeout(r, 120));
  assert.equal(h.updated.length, 1, 'mirror failures must not bounce back to GitHub');
});

test('auto fallback recovers the failed URL when the error tab exposes no url', async () => {
  const h = await harness({
    options: { ghBoost: true, poolCustomized: true, enabledMirrors: [mirror] },
    approved: [mirror + '/*'],
    tabUrl: '',
  });
  h.emit({ tabId: 2, frameId: 0, url: repoUrl, error: 'net::ERR_CONNECTION_CLOSED' });
  await h.settled();
  assert.equal(h.updated.length, 1);
  assert.equal(h.updated[0][1].url, `${mirror}/account/project`);
});

test('popup opens the mirror in the active GitHub tab rather than creating a new tab', () => {
  const popup = read('src/popup.js');
  assert.match(popup, /'open-mirror',\s*\{\s*repo:\s*\$\('repo'\)\.value,\s*tabId:\s*activeTab\?\.id\s*\}/);
  assert.match(popup, /已在当前标签页打开镜像/);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));
const [{ text: bundle }] = (await build({
  absWorkingDir: root,
  stdin: { resolveDir: root, contents: [
    "export { translationSettings, requestReleaseCounts } from './integration/translation.ts';",
    "export { activeTimeFormat, formatTime } from './vendor/github-chinese/src/shared/time-format.ts';",
    "export { createBilingualDisplay } from './vendor/github-chinese/src/core/bilingual.ts';",
    "export { installTurboBridge } from './vendor/github-chinese/src/core/turbo-bridge.ts';",
    "export { readmeLocale } from './vendor/github-chinese/src/core/chinese-readme.ts';",
  ].join('\n') },
  bundle: true, format: 'iife', globalName: 'adapter', write: false,
})).outputFiles;

function harness(response) {
  const calls = [];
  const location = { origin: 'https://example.org', href: 'https://github.com/cli/cli/releases/tag/v2.108.0' };
  const chrome = { runtime: { async sendMessage(msg) { calls.push(msg); return response; } } };
  const ctx = createContext({ URL, location, chrome, setTimeout, clearTimeout });
  runInContext(readFileSync(new URL('../extension/src/common.js', import.meta.url), 'utf8'), ctx);
  runInContext(bundle, ctx);
  return { ...ctx.adapter, calls, location };
}

function plain(value) { return JSON.parse(JSON.stringify(value)); }

function bridgeHarness() {
  class FakeEvent {
    constructor(type, options = {}) {
      this.type = type;
      this.cancelable = !!options.cancelable;
      this.defaultPrevented = false;
      this.detail = options.detail;
    }
    preventDefault() { this.defaultPrevented = true; }
  }
  function eventTarget() {
    const listeners = new Map();
    return {
      addEventListener(type, listener) {
        const list = listeners.get(type) ?? [];
        list.push(listener);
        listeners.set(type, list);
      },
      removeEventListener(type, listener) {
        const list = listeners.get(type) ?? [];
        listeners.set(type, list.filter(item => item !== listener));
      },
      dispatchEvent(event) {
        event.target ??= this;
        for (const listener of [...(listeners.get(event.type) ?? [])]) listener(event);
        return !event.defaultPrevented;
      }
    };
  }
  const doc = eventTarget();
  Object.assign(doc, {
    readyState: 'complete',
    body: null,
    head: {},
    title: '发行版 · cli/cli',
    querySelectorAll: () => []
  });
  const win = eventTarget();
  const location = { origin: 'https://example.org', href: 'https://github.com/cli/cli/releases/tag/v2.108.0' };
  const visits = [];
  const turbo = {
    cache: { clear() {}, exemptPageFromCache() {} },
    visit(url, options) {
      visits.push({ url, action: options?.action });
      doc.dispatchEvent(new FakeEvent('turbo:visit', { detail: { url, action: options?.action } }));
    }
  };
  const body = { ownerDocument: doc };
  doc.body = body;
  Object.assign(win, {
    document: doc,
    location,
    Turbo: turbo,
    scrollX: 0,
    scrollY: 0,
    setTimeout,
    clearTimeout,
    queueMicrotask,
    scrollTo() {}
  });
  const ctx = createContext({ Event: FakeEvent, window: win, location, setTimeout, clearTimeout, queueMicrotask });
  runInContext(bundle, ctx);
  return { installTurboBridge: ctx.adapter.installTurboBridge, win, doc, location, visits, FakeEvent, body };
}

const release = { owner: 'cli', repo: 'cli', tag: 'v2.108.0' };
const asset = 'https://github.com/cli/cli/releases/download/v2.108.0/gh_2.108.0_checksums.txt';
const name = 'gh_2.108.0_checksums.txt';

test('Turbo bridge records pages translated after DOMContentLoaded before cache snapshots', () => {
  const { installTurboBridge, win, doc, FakeEvent, visits } = bridgeHarness();
  const translating = event => event.preventDefault();
  win.addEventListener('grs:turbo-translating', translating);
  installTurboBridge(win);
  doc.dispatchEvent(new FakeEvent('turbo:before-cache'));
  win.removeEventListener('grs:turbo-translating', translating);
  doc.dispatchEvent(new FakeEvent('turbo:restored'));
  assert.deepEqual(visits, [{ url: 'https://github.com/cli/cli/releases/tag/v2.108.0', action: 'replace' }]);
});

test('translation settings normalize modes and custom time is rendered in the configured zone', () => {
  const { translationSettings, activeTimeFormat, formatTime } = harness();
  const defaults = translationSettings({ translation: 'true', bilingual: 1, bilingualStyle: 'invalid', timeFormat: 'invalid' });
  assert.equal(defaults.translation, false);
  assert.equal(defaults.bilingual, false);
  assert.equal(defaults.bilingualStyle, 'inline');
  assert.equal(activeTimeFormat(defaults.timeFormat, defaults.customTimeFormat), '');
  const settings = translationSettings({ translation: true, bilingual: true, bilingualStyle: 'brackets', translateTime: true,
    timeFormat: 'custom', customTimeFormat: '  YYYY/MM/DD [QA] HH:mm  ' });
  assert.equal(settings.bilingual, true);
  assert.equal(settings.translateTime, true);
  assert.equal(settings.bilingualStyle, 'brackets');
  const pattern = activeTimeFormat(settings.timeFormat, settings.customTimeFormat);
  assert.equal(formatTime(pattern, Date.UTC(2025, 0, 2, 20, 6), { timeZone: 'Asia/Shanghai' }), '2025/01/03 QA 04:06');
});

test('bilingual display renders inline and bracket forms and keeps translated text in hover mode', () => {
  const { translationSettings, createBilingualDisplay } = harness();
  const host = { closest: () => null, contains: () => true };
  const node = { parentElement: host };
  let settings;
  const display = createBilingualDisplay({ doc: {}, records: {}, enabled: () => settings.bilingual, style: () => settings.bilingualStyle });
  for (const [bilingualStyle, expected] of [['inline', 'Releases 发行版'], ['brackets', '发行版（Releases）'], ['hover', '发行版']]) {
    settings = translationSettings({ bilingual: true, bilingualStyle });
    assert.equal(display.format(node, 'Releases', '发行版'), expected);
  }
});

test('chinese README locale detection recognizes common Chinese README paths', () => {
  const { readmeLocale } = harness();
  assert.equal(readmeLocale(['README.zh-CN.md']), 'zh-CN');
  assert.equal(readmeLocale(['docs', 'zh-CN', 'README.md']), 'zh-CN');
  assert.equal(readmeLocale(['README.md']), undefined);
  assert.equal(readmeLocale(['README.zh-TW.md']), 'zh-TW');
});

test('release-counts adapter consumes the worker contract and rejects mismatched assets', async () => {
  const { requestReleaseCounts, calls, location } = harness({ limitedUntil: 0, assets: [
    { name, url: asset, downloads: 137305 },
    { name: 'zero.txt', url: asset.replace(name, 'zero.txt'), downloads: 0 },
    { name: 'negative.txt', url: asset.replace(name, 'negative.txt'), downloads: -1 },
    { name, url: 'https://api.github.com/repos/cli/cli/releases/assets/1', downloads: 9 },
    { name, url: asset.replace('/cli/cli/', '/other/cli/'), downloads: 9 },
    { name, url: asset.replace('/v2.108.0/', '/v2.107.0/'), downloads: 9 },
    { name: 'wrong.txt', url: asset, downloads: 9 },
  ] });
  const data = await requestReleaseCounts(release);
  assert.equal(data.kind, 'ok');
  assert.deepEqual(plain([...data.counts]), [[name, 137305], ['zero.txt', 0]]);
  assert.deepEqual(plain(calls), [{ type: 'release-counts', repo: 'cli/cli', tag: 'v2.108.0' }]);
  location.href = 'https://github.com/cli/cli/releases/tag/v2.107.0';
  assert.equal((await requestReleaseCounts(release)).kind, 'failed');
  assert.equal(calls.length, 1);
});

test('release-counts adapter distinguishes throttling and malformed responses', async () => {
  const until = Date.now() + 60000;
  assert.deepEqual(plain(await harness({ limitedUntil: until, assets: [] }).requestReleaseCounts(release)), { kind: 'limited', until });
  assert.equal((await harness({ assets: { name, url: asset } }).requestReleaseCounts(release)).kind, 'failed');
});

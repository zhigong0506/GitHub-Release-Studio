import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const read = name => readFileSync(new URL(`../extension/src/${name}`, import.meta.url), 'utf8');
const root = 'chrome-extension://abcdefghijklmnopabcdefghijklmnop/';
const file = 'https://github.com/account/project/releases/download/v1/fixture.bin';
const mirror = 'https://mirror.example.org/';

function fixtureDigest(size, mirrorStart = null) {
  const bytes = Buffer.alloc(size, 68);
  if (mirrorStart != null) bytes.fill(77, mirrorStart, mirrorStart + size / 8);
  return createHash('sha256').update(bytes).digest('hex');
}

function rangeFixture(size, wait, digest = fixtureDigest(size)) {
  const calls = [];
  const active = new Map(), maxActive = new Map();
  let timer, listener;
  const context = createContext({
    URL, Blob, AbortController, crypto, performance,
    setTimeout, clearTimeout, setInterval: () => 1, clearInterval: () => {},
    chrome: {
      runtime: { id: 'abcdefghijklmnopabcdefghijklmnop', getURL: value => root + value,
        onMessage: { addListener(fn) { listener = fn; } }, async sendMessage() {} },
    },
    async fetch(url, options) {
      const match = /^bytes=(\d+)-(\d+)$/.exec(options.headers.Range);
      assert(match);
      const start = Number(match[1]), end = Number(match[2]);
      const bytes = new Uint8Array(end - start + 1);
      bytes.fill(new URL(url).hostname === 'github.com' ? 68 : 77);
      calls.push({ url, start, end });
      const host = new URL(url).hostname;
      active.set(host, (active.get(host) || 0) + 1);
      maxActive.set(host, Math.max(maxActive.get(host) || 0, active.get(host)));
      await new Promise(resolve => { timer = setTimeout(resolve, wait); });
      active.set(host, active.get(host) - 1);
      const response = new Response(bytes, { status: 206, headers: {
        'content-type': 'application/octet-stream', 'content-range': `bytes ${start}-${end}/${size}`,
      } });
      Object.defineProperty(response, 'url', { value: url });
      return response;
    },
  });
  runInContext(read('common.js'), context);
  runInContext(read('off.js'), context);
  const done = [];
  context.chrome.runtime.sendMessage = async message => {
    if (message.type === 'seg-done') done.push(message);
  };
  const worker = { id: context.chrome.runtime.id, url: root + 'src/worker.js' };
  return {
    calls, done,
    start({ preferred = -1, hints = [4000000, 1000000] } = {}) {
      const message = { type: 'seg-start', id: randomUUID(), assetUrl: file, size, threads: 4,
        digest, preferred,
        urls: [{ url: file, prefix: '', name: 'Direct', bps: hints[0] },
          { url: mirror + file, prefix: mirror, name: 'Mirror', bps: hints[1] }] };
      let response;
      listener({ target: 'offscreen', ...message }, worker, value => { response = value; });
      assert.equal(response.ok, true);
      return message.id;
    },
    async finish(id) {
      for (let i = 0; i < 400 && !done.some(item => item.id === id); i++) await new Promise(resolve => setTimeout(resolve, 5));
      assert(done.some(item => item.id === id), 'the segment job did not complete');
      clearTimeout(timer);
      return { calls: calls.slice(), maxActive, done: done.find(item => item.id === id) };
    },
  };
}

test('weighted routing keeps the fastest lane assigned beyond its concurrency limit', async () => {
  const size = 8 * 1024 * 1024;
  const weighted = rangeFixture(size, 8, fixtureDigest(size, 4 * size / 8));
  const weightedId = weighted.start({ hints: [4000000, 1000000] });
  const weightedResult = await weighted.finish(weightedId);
  assert.equal(weightedResult.calls.filter(x => x.url === file).length, 7, JSON.stringify(weightedResult.calls));
  assert.equal(weightedResult.calls.filter(x => x.url === mirror + file).length, 1, JSON.stringify(weightedResult.calls));
  assert(weightedResult.calls.filter(x => x.url === file).every(x => !weightedResult.calls.some(y =>
    y.url === mirror + file && Math.abs(y.start - x.start) < 100)));
  assert(weightedResult.maxActive.get('github.com') <= 4, 'the fastest lane must wait for its own concurrency slot');

  const manual = rangeFixture(size, 8);
  const manualId = manual.start({ preferred: 0, hints: [0, 4000000] });
  const manualResult = await manual.finish(manualId);
  assert.equal(manualResult.calls.length, 8);
  assert(manualResult.calls.every(x => x.url === file));
  assert(manualResult.maxActive.get('github.com') <= 4, 'the preferred lane must wait instead of overflowing to the mirror');
});

test('zero-speed fallback lanes receive no initial weighted parts', async () => {
  const fallback = rangeFixture(2 * 1024 * 1024, 5);
  const id = fallback.start({ hints: [4000000, 0] });
  const result = await fallback.finish(id);
  assert.equal(result.calls.length, 2);
  assert(result.calls.every(x => x.url === file));
});

import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const read = (name) => readFileSync(new URL(`../extension/src/${name}`, import.meta.url), 'utf8');
const gid = 'abcdefghijklmnopabcdefghijklmnop';
const root = `chrome-extension://${gid}/`;
const file = 'https://github.com/account/project/releases/download/v1/fixture.txt';
const mirror = 'https://mirror.example.org/';
const worker = { id: gid, url: root + 'src/worker.js' };
const source = new TextEncoder().encode('Release Studio verification fixture\n');
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const digest = sha(source);

function range(options) {
  return /^bytes=(\d+)-(\d+)$/.exec(options.headers.Range).slice(1).map(Number);
}
function response(url, opts, { data = source, body, rangeText, finalUrl = url } = {}) {
  const [start, end] = range(opts);
  const res = new Response(body ?? data.slice(start, end + 1), {
    status: 206, headers: { 'content-range': rangeText ?? `bytes ${start}-${end}/${data.length}`, 'content-type': 'text/plain' },
  });
  Object.defineProperty(res, 'url', { value: finalUrl });
  return res;
}
function harness(fetcher = response) {
  let listener;
  const posted = [], requests = [], blobs = new Map();
  class ObjectUrls extends URL {
    static createObjectURL(blob) { const url = `blob:${root}${randomUUID()}`; blobs.set(url, blob); return url; }
    static revokeObjectURL(url) { blobs.delete(url); }
  }
  const context = createContext({ URL: ObjectUrls, Blob, AbortController, crypto,
    setTimeout, clearTimeout, setInterval: () => 1, clearInterval: () => {},
    chrome: { runtime: { id: gid, getURL: p => root + p, onMessage: { addListener: fn => { listener = fn; } },
      async sendMessage(msg) { posted.push(structuredClone(msg)); } } },
    async fetch(url, opts) { requests.push({ url, opts }); return fetcher(url, opts); },
  });
  runInContext(read('common.js'), context);
  runInContext(read('off.js'), context);
  const call = (msg, sender = worker) => {
    let result;
    listener({ target: 'offscreen', ...msg }, sender, value => { result = structuredClone(value); });
    return result;
  };
  const start = (overrides, sender) => {
    const msg = { type: 'seg-start', id: randomUUID(), assetUrl: file, size: source.length,
      digest, threads: 3, urls: [{ url: file, prefix: '', name: 'GitHub' }], ...overrides };
    return { msg, result: call(msg, sender) };
  };
  return { call, start, posted, requests, blobs };
}
async function until(condition) {
  for (let i = 0; i < 40; i++) {
    const x = condition();
    if (x) return x;
    await new Promise(setImmediate);
  }
  assert.fail('The offscreen operation did not finish');
}
const direct = [{ url: file, prefix: '' }];

test('offscreen rejects page, popup and wrong extension senders', () => {
  const h = harness();
  for (const sender of [{ ...worker, tab: { id: 1 } }, { ...worker, url: root + 'src/popup.html' }, { ...worker, id: 'other' }]) {
    assert.equal(h.start({}, sender).result, undefined);
  }
  assert.deepEqual(h.call({ type: 'seg-status' }), { ids: [], completed: [] });
  assert.equal(h.requests.length, 0);
});

test('rejects unsupported mirror URLs, no digest, and files over the mirror size limit', () => {
  const h = harness();
  const urls = [{ prefix: mirror, url: mirror + file }];
  assert.deepEqual(h.start({ urls, digest: '' }).result, { ok: false });
  assert.deepEqual(h.start({ urls, size: 129 * 1024 * 1024 }).result, { ok: false });
  assert.deepEqual(h.start({ urls: [{ prefix: mirror, url: mirror + file + '?extra=true' }] }).result, { ok: false });
  assert.deepEqual(h.start({ urls: [{ prefix: '', url: mirror + file }] }).result, { ok: false });
  assert.deepEqual(h.start({ urls: direct, size: 513 * 1024 * 1024 }).result, { ok: false });
  assert.equal(h.requests.length, 0);
});

test('assembles an exact verified range and exposes completed state until revocation', async () => {
  const h = harness();
  const { msg, result } = h.start({ urls: [{ prefix: mirror, url: mirror + file }] });
  assert.deepEqual(result, { ok: true });
  const done = await until(() => h.posted.find(message => message.type === 'seg-done'));
  assert.equal(done.id, msg.id);
  assert.equal(sha(new Uint8Array(await h.blobs.get(done.url).arrayBuffer())), digest);
  assert.equal(h.requests[0].opts.credentials, 'omit');
  assert.equal(h.requests[0].opts.redirect, 'error');
  assert.equal(h.requests[0].opts.referrerPolicy, 'no-referrer');
  assert.deepEqual(Object.keys(h.requests[0].opts.headers), ['Range']);
  assert.deepEqual(h.call({ type: 'seg-status' }).completed, [{ type: 'seg-done', id: msg.id, url: done.url, total: source.length }]);
  h.call({ type: 'seg-revoke', url: done.url });
  assert.equal(h.blobs.size, 0);
  assert.deepEqual(h.call({ type: 'seg-status' }).completed, []);
});

test('bad range or a clean short response retries the entire invalid attempt', async () => {
  let attempt = 0;
  const h = harness((url, opts) => {
    if (++attempt === 1) return response(url, opts, { rangeText: `bytes 1-${source.length}/${source.length}` });
    if (attempt === 2) return response(url, opts, { body: source.slice(0, 5) });
    return response(url, opts);
  });
  assert.deepEqual(h.start({}).result, { ok: true });
  await until(() => h.posted.find(message => message.type === 'seg-done'));
  assert.equal(h.requests.length, 3);
  assert(h.requests.every(x => x.opts.headers.Range === `bytes=0-${source.length - 1}`));
});

test('rejects unexpected final URLs even when Range metadata and bytes match', async () => {
  const mirrorLane = { prefix: mirror, url: mirror + file };
  for (const [lane, finalUrl] of [
    [direct[0], 'https://example.org/file.txt'],
    [direct[0], file.replace('fixture.txt', 'another.txt')],
    [mirrorLane, mirrorLane.url + '?redirected=1'],
  ]) {
    const h = harness((url, opts) => response(url, opts, { finalUrl }));
    const { result } = h.start({ urls: [lane] });
    assert.deepEqual(result, { ok: true });
    await until(() => h.posted.find(message => message.type === 'seg-error'));
    assert.equal(h.blobs.size, 0);
    assert(!h.posted.some(message => message.type === 'seg-done'));
  }
});

test('discards an assembled payload if its official SHA-256 does not match', async () => {
  const h = harness();
  assert.deepEqual(h.start({ digest: '0'.repeat(64) }).result, { ok: true });
  const failed = await until(() => h.posted.find(message => message.type === 'seg-error'));
  assert.match(failed.message, /校验失败/);
  assert.deepEqual(h.call({ type: 'seg-status' }), { ids: [], completed: [] });
  assert.equal(h.blobs.size, 0);
});

test('a paused range continues from the first unread byte', async () => {
  let attempt = 0;
  const h = harness((url, opts) => {
    if (++attempt > 1) return response(url, opts);
    const stream = new ReadableStream({ start(controller) {
      controller.enqueue(source.slice(0, 7));
      opts.signal.addEventListener('abort', () => controller.error(new DOMException('Paused', 'AbortError')), { once: true });
    } });
    return response(url, opts, { body: stream });
  });
  const { msg, result } = h.start({});
  assert.deepEqual(result, { ok: true });
  await until(() => h.posted.some(x => x.type === 'seg-progress' && x.received === 7));
  assert.deepEqual(h.call({ type: 'seg-pause', id: msg.id }), { ok: true });
  await new Promise(setImmediate);
  assert.equal(h.requests.length, 1);
  assert.deepEqual(h.call({ type: 'seg-resume', id: msg.id }), { ok: true });
  await until(() => h.posted.find(message => message.type === 'seg-done'));
  assert.equal(h.requests[1].opts.headers.Range, `bytes=7-${source.length - 1}`);
});

test('a preferred lane receives every initial part', async () => {
  const h = harness();
  const urls = [{ url: file, prefix: '', name: 'Direct' }, { url: mirror + file, prefix: mirror, name: 'Mirror', bps: 1000000 }];
  const { msg, result } = h.start({ urls, preferred: 0, digest });
  assert.deepEqual(result, { ok: true });
  await until(() => h.posted.find(message => message.type === 'seg-done'));
  assert(h.requests.every(request => request.url === file));
  assert.equal(h.posted.find(message => message.type === 'seg-done').id, msg.id);
});

test('canceling a live range aborts the request without a successful result', async () => {
  const h = harness((_url, opts) => new Promise((_, reject) => {
    opts.signal.addEventListener('abort', () => reject(new DOMException('Canceled', 'AbortError')), { once: true });
  }));
  const { msg } = h.start({});
  assert.deepEqual(h.call({ type: 'seg-abort', id: msg.id }), { ok: true });
  assert(h.requests[0].opts.signal.aborted);
  await new Promise(setImmediate);
  assert.deepEqual(h.call({ type: 'seg-status' }), { ids: [], completed: [] });
  assert.equal(h.blobs.size, 0);
});

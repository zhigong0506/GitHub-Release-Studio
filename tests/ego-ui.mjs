/* Browser smoke test with simulated Chrome extension APIs. Does not install the extension. */
const { readFile } = await import('node:fs/promises');
const base = new URL('../dist/GitHub-Release-Studio-1.0.0/', import.meta.url);
const task = await useTaskSpace('github-release-studio-qa');
const popup = await task.newPage();
const options = await task.newPage();
const repo = 'account/project';
const github = 'https://github.com';
const demo = { tag: 'v1', name: 'Release Studio QA', prerelease: false,
  assets: ['fixture-windows.msi', 'fixture-linux.zip', 'fixture-mac.dmg'].map((name, i) => ({
    name, size: (i + 1) * 1048576, downloads: 1234 + i, url: `${github}/${repo}/releases/download/v1/${name}`,
  })),
};
const css = await readFile(new URL('src/studio.css', base), 'utf8');
const emptyVisible = () => Boolean(document.querySelector('#queueRows .queue-empty')?.getClientRects().length);
async function prepare(page, kind) {
  await page.goto('about:blank');
  const names = kind === 'popup' ? ['common', 'ui', 'popup'] : ['common', 'options'];
  const scripts = await Promise.all(names.map(name => readFile(new URL(`src/${name}.js`, base), 'utf8')));
  const size = kind === 'popup' ? 48 : 128;
  const icon = (await readFile(new URL(`icons/icon${size}.png`, base))).toString('base64');
  const html = (await readFile(new URL(`src/${kind}.html`, base), 'utf8'))
    .replace(/<script\s+src="[^"]+"><\/script>/g, '')
    .replace('<link rel="stylesheet" href="studio.css">', `<style>${css}</style>`)
    .replace(`../icons/icon${size}.png`, `data:image/png;base64,${icon}`);
  await page.evaluate(({ html, scripts, demo, repo, github }) => {
    document.open(); document.write(html); document.close();
    const qa = window.qa = { errors: [], tasks: [], saved: null, configured: false };
    window.addEventListener('error', e => qa.errors.push(e.message));
    window.addEventListener('unhandledrejection', e => qa.errors.push(String(e.reason)));
    Object.defineProperty(window, 'chrome', { configurable: true, value: { runtime: {
      sendMessage: async m => {
        if (m.type === 'settings') return { settings: qa.saved || DEFAULT_SETTINGS, configured: qa.configured };
        if (m.type === 'list-releases') return { repo, releases: [demo] };
        if (m.type === 'history') return { hist: {}, ver: 0 };
        if (m.type === 'state') return { tasks: qa.tasks, histVer: 0, historyTotal: 0 };
        if (m.type === 'routes') return { pool: null, routes: [], sites: [] };
        if (m.type === 'save-settings') {
          qa.saved = normalizedSettings({ ...DEFAULT_SETTINGS, ...m.patch }); return { settings: qa.saved };
        }
        if (m.type === 'token-set') { qa.configured = !!m.token; return { ok: true, configured: qa.configured }; }
        if (m.type === 'enqueue') {
          qa.tasks = m.items.map((a, i) => ({ id: String(i), name: parseAssetUrl(a.url).asset, url: a.url,
            size: a.size, received: 12, total: a.size, speed: 8192, status: 'downloading', route: 'GitHub 直连' }));
          return { added: qa.tasks.length, full: 0 };
        }
        return { ok: true };
      },
    }, tabs: { query: async () => [{ url: `${github}/${repo}/releases/tag/v1` }] }, permissions: { contains: async () => false } } });
    for (const text of scripts) { const script = document.createElement('script'); script.textContent = text; document.head.append(script); }
  }, { html, scripts, demo, repo, github });
}
try {
  await Promise.all([prepare(popup, 'popup'), prepare(options, 'options')]);
  await popup.waitForFunction(() => document.querySelector('#assetCount')?.textContent === '3', undefined, { timeout: 5000 });
  await options.waitForFunction(() => !document.querySelector('#save').disabled, undefined, { timeout: 5000 });
  if (!await popup.evaluate(emptyVisible)) throw new Error('Expected visible empty state before enqueue');
  await popup.click('[data-filter="win"]');
  await popup.click('#btnAll');
  await popup.click('#btnGo');
  await popup.waitForFunction(() => document.querySelector('#queueCount').textContent === '1', undefined, { timeout: 5000 });
  const p = await popup.evaluate(() => ({ filter: document.querySelector('#assetCount').textContent,
    files: [...document.querySelectorAll('.file-name')].map(x => x.textContent), queue: document.querySelector('#queueRows').innerText,
    width: Math.round(document.querySelector('main').getBoundingClientRect().width), background: getComputedStyle(document.body).backgroundColor,
    errors: window.qa.errors }));
  if (await popup.evaluate(emptyVisible) || p.queue.includes('暂无下载任务')) throw new Error(`Unexpected visible empty state after enqueue: ${p.queue}`);
  if (p.filter !== '1/3' || p.files[0] !== 'fixture-windows.msi' || !p.queue.includes('fixture-windows.msi') || p.errors.length) throw new Error(JSON.stringify(p));
  console.log('Popup fixture:', p);
  await options.click('#bilingual');
  await options.selectOption('#bilingualStyle', 'brackets');
  await options.selectOption('#timeFormat', 'custom');
  await options.fill('#customTimeFormat', 'YYYY-MM-DD');
  await options.click('#save');
  await options.waitForFunction(() => document.querySelector('#saved').textContent === '设置已保存', undefined, { timeout: 5000 });
  await options.fill('#token', 'fixture_only_not_a_real_token');
  await options.click('#saveToken');
  await options.waitForFunction(() => window.qa.configured, undefined, { timeout: 5000 });
  const s = await options.evaluate(() => ({ bilingual: window.qa.saved.bilingual, mode: window.qa.saved.bilingualStyle,
    time: window.qa.saved.customTimeFormat, mirror: document.querySelector('#useMirrors').checked,
    tokenEmpty: document.querySelector('#token').value === '', background: getComputedStyle(document.body).backgroundColor, errors: window.qa.errors }));
  if (!s.bilingual || s.mode !== 'brackets' || s.time !== 'YYYY-MM-DD' || s.mirror || !s.tokenEmpty || s.errors.length) throw new Error(JSON.stringify(s));
  console.log('Options fixture:', s);
} finally {
  await Promise.allSettled([options.close(), popup.close()]);
}

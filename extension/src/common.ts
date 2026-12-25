/* Adapted from release-downloader (Apache-2.0): Release Studio URL, settings and browser helpers. */
var EXT = chrome;
var APP_INFO = { name: 'GitHub Release Studio', version: '1.0.0' };
var GITHUB_ORIGIN = 'https://github.com';
var API_BASE = 'https://api.github.com';
var PREF_DIRECT = '@direct';
var DEFAULT_SETTINGS: Readonly<Settings> = Object.freeze({
  concurrency: 2, subfolder: true, autoProbe: true, maxRetries: 4, extraRoutes: [],
  useMirrors: false, notify: true, translation: true, chineseReadme: true, bilingual: false, bilingualStyle: 'inline',
  captureLinks: true, translateTime: true, timeFormat: 'default', customTimeFormat: 'YYYY-MM-DD HH:mm',
  downloadCount: true, segEnabled: true, threads: 4, segMaxMB: 512,
  preferRoute: '', ghBoost: false, ghSite: '', ghSiteCustom: '', ghSiteCache: '', enabledMirrors: [], poolCustomized: false
});

function repoId(input: unknown): string {
  if (typeof input !== 'string' || input.length > 4096) return '';
  var raw = input.trim();
  if (/^https:\/\//i.test(raw)) {
    try {
      var u = new URL(raw);
      if (u.origin !== GITHUB_ORIGIN || u.username || u.password) return '';
      raw = u.pathname.split('/').slice(1, 3).join('/');
    } catch (e) { return ''; }
  }
  var pair = raw.replace(/\/+$/, '').split('/');
  if (pair.length !== 2 || !/^[A-Za-z0-9][A-Za-z0-9-]{0,99}$/.test(pair[0]) ||
      !/^[A-Za-z0-9_.-]{1,100}$/.test(pair[1]) || /^\.+$/.test(pair[1])) return '';
  return pair.join('/');
}
function sameRepo(a: unknown, b: unknown): boolean { return typeof a === 'string' && !!a && typeof b === 'string' && a.toLowerCase() === b.toLowerCase(); }
var SENSITIVE_PATH = /^\/(?:login|logout|signup|join|session|sessions|settings|account|upload|new|password_reset|password|auth)(?:\/|$)/i;
function decodedGithubPath(path: unknown): string {
  if (typeof path !== 'string' || path.length > 8192) return '';
  try {
    var current = path;
    for (var i = 0; i < 4; i++) {
      var parts = current.split('/').map(function (part) { return decodeURIComponent(part); });
      if (parts.some(function (part) { return /[\/\\\u0000-\u001f\u007f]/.test(part) || part === '.' || part === '..'; })) return '';
      var next = parts.join('/');
      if (next === current) return next;
      current = next;
    }
    return '';
  } catch (e) { return ''; }
}
function sensitiveGithubPath(path: unknown): boolean {
  var decoded = decodedGithubPath(path);
  if (!decoded) return !!path;
  var parts = decoded.split('/').filter(Boolean);
  if (!parts.length) return false;
  if (parts[0].toLowerCase() !== 'account' && SENSITIVE_PATH.test('/' + parts.join('/'))) return true;
  if (parts.length >= 2 && repoId(parts[0] + '/' + parts[1])) return SENSITIVE_PATH.test('/' + parts.slice(2).join('/'));
  return SENSITIVE_PATH.test('/' + parts.join('/'));
}
function releasePage(input: string): PageInfo | null {
  try {
    var u = new URL(input), m = /^\/([^/]+)\/([^/]+)\/releases(?:\/(.*))?$/.exec(u.pathname);
    if (u.origin !== GITHUB_ORIGIN || u.username || u.password || !m || !repoId(m[1] + '/' + m[2]) ||
        (m[3] && m[3] !== 'latest' && !m[3].startsWith('tag/'))) return null;
    var tagged = m[3]?.startsWith('tag/');
    var tag = tagged ? decodeURIComponent(m[3].slice(4)) : '';
    return tagged && !cleanTag(tag) ? null : { repo: m[1] + '/' + m[2], tag: tag };
  } catch (e) { return null; }
}
function cleanTag(value: unknown): boolean {
  return typeof value === 'string' && value.length > 0 && value.length <= 512 &&
    !/[\\\u0000-\u001f\u007f]/.test(value) && value.split('/').every(function (part) { return part && part !== '.' && part !== '..'; });
}
function parseAssetUrl(raw: unknown): AssetInfo | null {
  if (typeof raw !== 'string' || raw.length > 16384) return null;
  try {
    var u = new URL(raw);
    if (u.origin !== GITHUB_ORIGIN || u.username || u.password) return null;
    var m = /^\/([^/]+)\/([^/]+)\/releases\/download\/(.+)\/([^/]+)$/.exec(u.pathname);
    if (!m || !repoId(m[1] + '/' + m[2])) return null;
    var tag = decodeURIComponent(m[3]), asset = decodeURIComponent(m[4]);
    if (!cleanTag(tag) || !asset || asset.length > 512 || /^\.+$/.test(asset) || /[\/\\\u0000-\u001f\u007f]/.test(asset)) return null;
    return { owner: m[1], repo: m[2], tag: tag, asset: asset };
  } catch (e) { return null; }
}
function cleanAssetUrl(raw: unknown): string {
  var p = parseAssetUrl(raw);
  return p ? GITHUB_ORIGIN + '/' + p.owner + '/' + p.repo + '/releases/download/' + p.tag.split('/').map(encodeURIComponent).join('/') + '/' + encodeURIComponent(p.asset) : '';
}
function assetRepo(url: unknown): string { var p = parseAssetUrl(url); return p ? p.owner + '/' + p.repo : ''; }
function assetKey(url: unknown): string {
  var p = parseAssetUrl(url);
  return p ? (p.owner + '/' + p.repo).toLowerCase() + '\n' + p.tag + '\n' + p.asset : '';
}
function officialAssetResponse(raw: string, asset: unknown): boolean {
  try {
    var u = new URL(raw);
    return (u.origin === GITHUB_ORIGIN && assetKey(raw) !== '' && assetKey(raw) === assetKey(asset)) ||
      (u.protocol === 'https:' && !u.port && !u.username && !u.password &&
      ['release-assets.githubusercontent.com', 'objects.githubusercontent.com', 'github-releases.githubusercontent.com'].includes(u.hostname));
  } catch (e) { return false; }
}
function tokenFormat(value: unknown): boolean { return typeof value === 'string' && /^[A-Za-z0-9_]{12,256}$/.test(value); }
function publicIpv4(host: string): boolean {
  var parts = host.split('.').map(Number), a = parts[0], b = parts[1], c = parts[2], d = parts[3];
  if (parts.length !== 4 || parts.some(function (n) { return !Number.isInteger(n) || n < 0 || n > 255; })) return false;
  if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
  if (a === 100 && b >= 64 && b <= 127) return false;
  if (a === 169 && b === 254) return false;
  if (a === 172 && b >= 16 && b <= 31) return false;
  if (a === 192 && b === 0 && (c === 0 || c === 2)) return false;
  if (a === 192 && b === 88 && c === 99) return false;
  if (a === 192 && b === 168) return false;
  if (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) return false;
  if (a === 203 && b === 0 && c === 113) return false;
  return true;
}
function secureOrigin(raw: unknown, custom?: boolean): string {
  if (typeof raw !== 'string' || raw.length > 270) return '';
  try {
    var u = new URL(raw), host = u.hostname, input = raw.replace(/\/$/, '');
    var ip = /^\d+(?:\.\d+){3}$/.test(host);
    var dns = /^[a-z\d-]+(?:\.[a-z\d-]+)+$/.test(host);
    // Compare the input too: URL normalizes shorthand IPs, dot segments and empty queries.
    if (u.protocol !== 'https:' || u.port === '0' || u.username || u.password || u.search || u.hash || u.pathname !== '/' ||
        (!ip && !dns) || (ip && (!custom || !publicIpv4(host))) ||
        /(?:^|\.)(?:github\.com|githubusercontent\.com|local|internal|localhost|home\.arpa|test|invalid|onion)$/.test(host)) return '';
    if (!custom) return !u.port && input === u.origin ? u.origin : '';
    input = input.toLowerCase();
    return input === u.origin || (!u.port && input === u.origin + ':443') ? u.origin : '';
  } catch (e) { return ''; }
}
function mirrorOrigin(raw: unknown): string { return secureOrigin(raw, false); }
function siteBase(raw: unknown): string { return secureOrigin(raw, true); }
function safeRoutePrefix(raw: unknown): boolean { var origin = mirrorOrigin(raw); return !!origin && raw === origin + '/'; }
function validRoutePrefix(raw: unknown): boolean { var origin = siteBase(raw); return !!origin && raw === origin + '/'; }
function mirrorPermissionPattern(raw: unknown): string {
  var origin = siteBase(raw);
  return origin ? origin + '/*' : '';
}
function routeUrl(route: { prefix: string }, file: string): string { return (route.prefix || '') + file; }
function prefPrefix(pref: string | null | undefined): string | null { return pref === PREF_DIRECT ? '' : (pref || null); }
function siteUrl(site: Site, githubUrl: string): string {
  if (site.kind === 'prefix') return site.base + '/' + githubUrl;
  var u = new URL(githubUrl);
  return site.base + u.pathname + u.search + u.hash;
}
function cleanGithubUrl(raw: unknown): string {
  if (typeof raw !== 'string' || raw.length > 4096) return '';
  try {
    var u = new URL(raw);
    if (u.origin !== GITHUB_ORIGIN || u.username || u.password || !repoId(u.origin + u.pathname)) return '';
    return u.href;
  } catch (e) { return ''; }
}
function githubFromMirror(raw: unknown, sites?: unknown): string {
  if (typeof raw !== 'string' || raw.length > 8192) return '';
  try {
    var u = new URL(raw);
    if (u.protocol !== 'https:' || u.username || u.password) return '';
    for (var site of Array.isArray(sites) ? sites : []) {
      var base = siteBase(site?.base);
      if (!base || u.origin !== base) continue;
      var candidate = '';
      if (site?.kind === 'prefix') {
        var prefix = base + '/';
        if (!u.href.startsWith(prefix)) continue;
        candidate = u.href.slice(prefix.length);
        if (!/^https:\/\/github\.com(?:\/|$)/i.test(candidate)) continue;
      } else candidate = GITHUB_ORIGIN + u.pathname + u.search + u.hash;
      var github = cleanGithubUrl(candidate);
      if (github) return github;
    }
  } catch (e) {}
  return '';
}
function githubSourceUrl(raw: unknown, sites?: unknown): string { return cleanGithubUrl(raw) || githubFromMirror(raw, sites); }
async function hasOrigin(raw: unknown): Promise<boolean> {
  var pattern = mirrorPermissionPattern(raw);
  try { return !!pattern && await EXT.permissions.contains({ origins: [pattern] }); }
  catch (e) { return false; }
}
function probeSpeed(bytes: number, limit: number, samples: Array<{ t: number; b: number }>, startedAt: number, endedAt: number): number {
  if (!bytes) return 0;
  var elapsed = Math.max(0.05, (endedAt - startedAt) / 1000);
  var bps = bytes / elapsed;
  if (samples.length) {
    for (var i = samples.length - 1; i >= 0; i--) {
      var span = (endedAt - samples[i].t) / 1000;
      if (span >= 0.6) {
        var tail = (bytes - samples[i].b) / span;
        bps = Math.min(bps, Math.max(0, tail));
        break;
      }
    }
    if (endedAt - samples[samples.length - 1].t >= 600) bps = 0;
  }
  return Math.round(bps);
}
// Weighted round-robin: lanes with a positive probe hint take parts in proportion to measured speed;
// lanes with zero hint (failed/slow probes) stay as fallbacks and get no initial parts.
function assignPartLanes(parts: Array<{ wantLane: number }>, lanes: Array<{ i: number; hint?: number }>): void {
  var positive = lanes.filter(function (l) { return (l.hint || 0) > 0; });
  if (!positive.length) {
    for (var k = 0; k < parts.length; k++) parts[k].wantLane = lanes[k % lanes.length].i;
    return;
  }
  var used = new Map<number, number>();
  for (var p = 0; p < parts.length; p++) {
    var best = null, bestScore = -1;
    for (var i = 0; i < positive.length; i++) {
      var l = positive[i], score = (l.hint || 0) / ((used.get(l.i) || 0) + 1);
      if (score > bestScore + 1e-6) { best = l; bestScore = score; }
    }
    parts[p].wantLane = best!.i;
    used.set(best!.i, (used.get(best!.i) || 0) + 1);
  }
}

// Candidate data only; origins below are never granted or contacted automatically.
var BUILTIN_ROUTES = ['gh-proxy.com', 'ghproxy.net', 'ghfast.top', 'gh-proxy.org', 'gh.llkk.cc',
  'github.moeyy.xyz', 'ghproxy.cc', 'hub.gitmirror.com', 'cors.isteed.cc', 'gh-proxy.net'].map(function (host) {
  return { name: host, prefix: 'https://' + host + '/' };
});
var BUILTIN_SITES = [
  { name: 'gh-proxy.at9.net', base: 'https://gh-proxy.at9.net', kind: 'path' },
  { name: 'cors.isteed.cc', base: 'https://cors.isteed.cc', kind: 'prefix' },
  { name: 'kkgithub.com', base: 'https://kkgithub.com', kind: 'path' },
  { name: 'bgithub.xyz', base: 'https://bgithub.xyz', kind: 'path' }
];
var ROUTE_POOL_URL = 'https://raw.githubusercontent.com/ziyuanhuishequ/release-downloader/main/routes.json';
var POOL_ROUTES: Route[] = [], POOL_SITES: Site[] = [], POOL_INFO: { ts: number; count: number; sites: number } | null = null;
function normalizeRoutes(list: unknown, limit: number, custom?: boolean): Route[] {
  var out = new Map<string, Route>();
  if (Array.isArray(list)) for (var row of list.slice(0, limit)) {
    var origin = (custom ? siteBase : mirrorOrigin)(row?.prefix);
    if (!origin || (!custom && !safeRoutePrefix(row.prefix))) continue;
    var prefix = origin + '/';
    out.set(prefix, { name: new URL(origin).host, prefix: prefix });
  }
  return Array.from(out.values());
}
// Known hijacked mirror: it redirects away from GitHub and must never be offered as a candidate.
var UNSAFE_SITE_HOSTS = ['hub.fastgit.xyz'];
function normalizeSites(list: unknown, custom?: boolean): Site[] {
  var out = new Map<string, Site>();
  if (Array.isArray(list)) for (var row of list.slice(0, 30)) {
    var raw = typeof row === 'string' ? row : row?.base, base = (custom ? siteBase : mirrorOrigin)(raw);
    if (!base) continue;
    var url = new URL(base);
    if (UNSAFE_SITE_HOSTS.includes(url.hostname)) continue;
    var kind: SiteKind = row?.kind === 'prefix' || (row?.kind !== 'path' && raw.endsWith('/')) ? 'prefix' : 'path';
    if (!out.has(base)) out.set(base, { name: url.host, base: base, kind: kind });
  }
  return Array.from(out.values());
}
function allRoutes(s: Settings): Route[] {
  var pool = normalizeRoutes(BUILTIN_ROUTES.concat(POOL_ROUTES), 60);
  var custom = normalizeRoutes(s.extraRoutes, 20, true);
  return Array.from(new Map(pool.concat(custom).map(function (r) { return [r.prefix, r]; })).values());
}
function allSites(s: Settings): Site[] {
  var custom = normalizeSites([s.ghSiteCustom], true);
  return custom.concat(normalizeSites(BUILTIN_SITES.concat(POOL_SITES)).filter(function (site) { return site.base !== custom[0]?.base; })).slice(0, 30);
}
// Origins the user chose as backups. When poolCustomized is false (legacy settings),
// callers fall back to previously authorized routes/sites so existing setups keep working.
function poolOriginSet(s: Settings | null | undefined): Set<string> | null {
  return s?.poolCustomized ? new Set(cleanEnabledMirrors(s.enabledMirrors)) : null;
}
// An origin only appears once; download uses origin + '/', web uses its known or probed kind.
var OFFICIAL_HOSTS = new Set(['github.com', 'api.github.com', 'raw.githubusercontent.com',
  'release-assets.githubusercontent.com', 'objects.githubusercontent.com', 'github-releases.githubusercontent.com']);
function isOfficialOrigin(raw: unknown): boolean {
  var origin = siteBase(raw);
  return !!origin && OFFICIAL_HOSTS.has(new URL(origin).hostname.toLowerCase());
}
function allMirrorCandidates(s: Settings, grantedOrigins?: string[] | null): MirrorCandidate[] {
  var byOrigin = new Map<string, MirrorCandidate>();
  function add(raw: unknown, kind: string | null, inRoutes: boolean, inSites: boolean): void {
    var origin = siteBase(raw);
    if (!origin || isOfficialOrigin(origin)) return;
    var host = new URL(origin).host, prev = byOrigin.get(origin);
    if (prev) {
      prev.inRoutes = prev.inRoutes || inRoutes;
      prev.inSites = prev.inSites || inSites;
      if (!prev.knownKind && kind) { prev.kind = kind; prev.knownKind = true; }
      return;
    }
    byOrigin.set(origin, { origin: origin, base: origin, prefix: origin + '/', host: host, name: host,
      kind: kind || 'auto', knownKind: !!kind, inRoutes: !!inRoutes, inSites: !!inSites });
  }
  for (var r of allRoutes(s)) add(r.prefix, null, true, false);
  for (var site of allSites(s)) add(site.base, site.kind === 'prefix' ? 'prefix' : 'path', false, true);
  if (Array.isArray(grantedOrigins)) {
    for (var raw of grantedOrigins) {
      var origin = siteBase(String(raw || '').replace(/\/\*$/, ''));
      if (origin && !isOfficialOrigin(origin)) add(origin, null, false, false);
    }
  }
  return Array.from(byOrigin.values());
}
function authorizedMirrorCandidates(list: MirrorRow[] | null | undefined): MirrorRow[] {
  return (Array.isArray(list) ? list : []).filter(function (x) { return x.authorized; });
}
function cleanEnabledMirrors(list: unknown): string[] {
  var out = new Set<string>();
  if (Array.isArray(list)) for (var raw of list.slice(0, 80)) {
    var origin = siteBase(raw);
    if (origin && !isOfficialOrigin(origin)) out.add(origin);
  }
  return Array.from(out);
}
async function grantedMirrorOrigins(): Promise<string[]> {
  try {
    if (typeof EXT.permissions.getAll !== 'function') return [];
    var all = await EXT.permissions.getAll();
    var out: string[] = [];
    for (var raw of Array.isArray(all?.origins) ? all.origins : []) {
      var origin = siteBase(String(raw || '').replace(/\/\*$/, ''));
      if (origin && !isOfficialOrigin(origin)) out.push(origin);
    }
    return Array.from(new Set(out));
  } catch (e) { return []; }
}
function siteOfBase(raw: unknown, s: Settings, kindHint?: string | null): Site | null {
  return siteOfCandidate(s, raw, kindHint);
}
function siteOfCandidate(s: Settings, origin: unknown, kindHint?: string | null): Site | null {
  var base = siteBase(origin);
  if (!base) return null;
  var all = allMirrorCandidates(s);
  var match = all.find(function (x) { return x.origin === base; });
  var kind = kindHint || (match && match.knownKind ? match.kind : 'path');
  return { name: new URL(base).host, base: base, kind: kind === 'prefix' ? 'prefix' : 'path' };
}
function applyPool(pool: any): void {
  POOL_ROUTES = normalizeRoutes(pool?.routes, 40);
  POOL_SITES = normalizeSites(pool?.sites);
  POOL_INFO = pool ? { ts: pool.ts, count: POOL_ROUTES.length, sites: POOL_SITES.length } : null;
}
async function loadRoutePool(): Promise<{ from: string; count: number }> {
  var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 5500);
  try {
    var res = await fetch(ROUTE_POOL_URL, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal: ctrl.signal });
    if (!res.ok) throw new Error('候选列表暂不可用');
    var data: any = await res.json();
    if (!Array.isArray(data?.routes)) throw new Error('候选列表格式不正确');
    var next = { ts: Date.now(), routes: normalizeRoutes(data.routes, 40), sites: normalizeSites(data.sites) };
    await EXT.storage.local.set({ routePool: next });
    applyPool(next);
    return { from: 'remote', count: next.routes.length };
  } catch (e) { return { from: POOL_INFO ? 'stale' : 'fail', count: POOL_INFO?.count || 0 }; }
  finally { clearTimeout(timer); }
}

function normalizedSettings(input: unknown): Settings {
  var s: Record<string, any> = input && typeof input === 'object' ? input as Record<string, any> : {}, next: Settings = { ...DEFAULT_SETTINGS };
  for (var k of Object.keys(DEFAULT_SETTINGS) as Array<keyof Settings>) if (typeof DEFAULT_SETTINGS[k] === 'boolean' && typeof s[k] === 'boolean') (next as Record<string, any>)[k] = s[k];
  function bounded(key: 'concurrency' | 'maxRetries' | 'threads' | 'segMaxMB', min: number, max: number) { if (Number.isSafeInteger(s[key])) next[key] = Math.min(max, Math.max(min, s[key])); }
  bounded('concurrency', 1, 6); bounded('maxRetries', 1, 6); bounded('threads', 2, 6); bounded('segMaxMB', 16, 512);
  next.bilingualStyle = (['inline', 'brackets', 'hover'] as BilingualStyle[]).includes(s.bilingualStyle) ? s.bilingualStyle : (s.bilingualStyle === 'tooltip' ? 'hover' : 'inline');
  next.timeFormat = s.timeFormat === 'custom' ? 'custom' : 'default';
  if (typeof s.customTimeFormat === 'string') next.customTimeFormat = s.customTimeFormat.trim().slice(0, 64) || DEFAULT_SETTINGS.customTimeFormat;
  next.extraRoutes = normalizeRoutes(s.extraRoutes, 20, true);
  if (s.preferRoute === PREF_DIRECT || safeRoutePrefix(s.preferRoute) || next.extraRoutes.some(function (r) { return r.prefix === s.preferRoute; })) next.preferRoute = s.preferRoute;
  var custom = normalizeSites([s.ghSiteCustom], true)[0];
  if (custom) next.ghSiteCustom = custom.base + (custom.kind === 'prefix' ? '/' : '');
  next.ghSite = siteBase(s.ghSite);
  next.ghSiteCache = siteBase(s.ghSiteCache);
  next.enabledMirrors = cleanEnabledMirrors(s.enabledMirrors);
  return next;
}
function pageSettings(s: Settings): PageSettings {
  return { captureLinks: s.captureLinks, translation: s.translation, chineseReadme: s.chineseReadme,
    bilingual: s.bilingual, bilingualStyle: s.bilingualStyle, translateTime: s.translateTime,
    timeFormat: s.timeFormat, customTimeFormat: s.customTimeFormat, downloadCount: s.downloadCount };
}
async function getSettings(): Promise<Settings> { return normalizedSettings((await EXT.storage.local.get('settings')).settings); }
async function saveSettings(patch: Record<string, any>): Promise<Settings> {
  var next = normalizedSettings({ ...await getSettings(), ...patch });
  await EXT.storage.local.set({ settings: next });
  return next;
}

function fmtSize(n: number): string {
  if (!Number.isFinite(n) || n < 0) return '—';
  var units = ['B', 'KB', 'MB', 'GB', 'TB'], i = 0;
  while (n >= 1024 && i < units.length - 1) { i++; n /= 1024; }
  return (i === 0 || n >= 100 ? Math.round(n) : n.toFixed(1)) + ' ' + units[i];
}
function fmtSpeed(n: number): string { return n > 0 ? fmtSize(n) + '/s' : '—'; }
function platformOf(name: unknown): string {
  var n = String(name || '').toLowerCase();
  if (/\.(apk|xapk|apks|aab)$|(?:^|[._-])android(?:[._-]|$)/.test(n)) return 'android';
  if (/\.(exe|msi|msix|appx|msixbundle)$|(?:^|[._-])win(?:dows)?(?:7|8|10|11|32|64|x86|x64|arm64)?(?:[._-]|$)/.test(n)) return 'win';
  if (/\.(dmg|pkg)$|darwin|macos|osx|(?:^|[._-])mac(?:[._-]|$)|apple-darwin/.test(n)) return 'mac';
  if (/\.(deb|rpm|appimage|snap|flatpak)$|linux|ubuntu|debian|fedora|musl/.test(n)) return 'linux';
  return 'other';
}
function sanitizeSeg(input: unknown, limit: number): string {
  var s = String(input || '_').replace(/[\\/:*?"<>|\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '_').trim().replace(/[. ]+$/, '') || '_';
  if (/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(s)) s = '_' + s;
  if (s.length <= limit) return s;
  var ext = s.match(/\.[A-Za-z\d]{1,10}$/)?.[0] || '';
  return s.slice(0, limit - ext.length).replace(/[. \uD800-\uDBFF]+$/, '') + ext;
}
function buildPath(info: { repo: string; asset: string }, settings: Settings): string {
  var asset = sanitizeSeg(info.asset, settings.subfolder ? 128 : 180);
  if (!settings.subfolder) return asset;
  var repo = sanitizeSeg(info.repo, 56), dir = { win: 'Windows', mac: 'macOS', linux: 'Linux', android: 'Android' }[platformOf(info.asset)];
  return [repo, dir, asset].filter(Boolean).join('/');
}

async function bgSend<T = Record<string, any>>(type: string, payload?: Record<string, any> | null, timeoutMs?: number): Promise<T & { error?: string }> {
  for (var attempt = 0; attempt < 3; attempt++) {
    var timer;
    try {
      var request = EXT.runtime.sendMessage({ ...payload, type: type });
      var response = await Promise.race([request, new Promise(function (resolve) {
        timer = setTimeout(function () { resolve({ error: '扩展请求超时，请稍后重试' }); }, timeoutMs || 16000);
      })]);
      return response || { error: '后台未返回结果，请重新打开扩展' };
    } catch (e: any) {
      // Retry only when Chrome explicitly says no receiver exists; a sent mutation is not replayed.
      if (!/Receiving end does not exist|Could not establish connection/i.test(e?.message || '') || attempt === 2) break;
      await new Promise(function (resolve) { setTimeout(resolve, 180 * (attempt + 1)); });
    } finally { clearTimeout(timer); }
  }
  return { error: '未能连接扩展后台，请在扩展管理页重新加载本扩展' } as T & { error?: string };
}

/* Official GitHub API access and short-lived public-provenance cache. Worker only. */
var trustedLocal = EXT.storage.local.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' }).then(function () { return true; }, function () { return false; });
var publicReleases = new Map();
var publicRepos = new Map();
var releaseLists = new Map();
var apiInFlight = new Map();
var tokenRevision = 0;
var publicRetryAt = 0;
var PUBLIC_TTL = 3 * 60 * 1000;

async function storedToken() {
  if (!await trustedLocal) return '';
  var raw = (await EXT.storage.local.get('githubToken')).githubToken || '';
  return tokenFormat(raw) ? raw : '';
}

async function changeToken(value) {
  if (!await trustedLocal) throw new Error('无法启用凭据隔离，未保存 Token');
  var token = String(value || '').trim();
  if (token && !tokenFormat(token)) throw new Error('Token 格式不正确');
  if (token) await EXT.storage.local.set({ githubToken: token });
  else await EXT.storage.local.remove('githubToken');
  tokenRevision++;
  releaseLists.clear();
  return { ok: true, configured: !!token };
}

function cacheGet(store, key) {
  var hit = store.get(key);
  if (hit && hit.until > Date.now()) return hit;
  store.delete(key);
  return null;
}

function cacheSet(store, key, value, ttl) {
  if (store.size >= 120) store.delete(store.keys().next().value);
  store.set(key, { value: value, until: Date.now() + ttl });
}

function onceApi(key, run) {
  if (apiInFlight.has(key)) return apiInFlight.get(key);
  var work = Promise.resolve().then(run).finally(function () { apiInFlight.delete(key); });
  apiInFlight.set(key, work);
  return work;
}

function apiHint(code) {
  if (code === 404) return '没有找到仓库或版本；私有仓库需枚举权限';
  if (code === 403 || code === 429) return 'GitHub API 拒绝请求或已限流，请稍后再试';
  if (code === 401) return 'GitHub Token 无效或已过期';
  if (code >= 500) return 'GitHub API 暂不可用，请稍后再试';
  return '无法连接 GitHub API';
}

async function getApiJson(channel, path, token, timeout) {
  if (channel !== API_BASE || !path.startsWith('/repos/')) throw new Error('只接受 GitHub 官方仓库接口');
  var headers = { Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  var ctrl = new AbortController();
  var timer = setTimeout(function () { ctrl.abort(); }, timeout || 6500);
  try {
    var response = await fetch(channel + path, {
      headers: headers, credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error',
      cache: 'no-store', signal: ctrl.signal
    });
    if (!response.ok) {
      var status = response.status;
      try { await response.body?.cancel(); } catch (e) {}
      throw Object.assign(new Error(apiHint(status)), { status: status });
    }
    return await response.json();
  } catch (e) {
    if (e.status) throw e;
    throw Object.assign(new Error('无法连接 GitHub API，请稍后再试'), { status: 0 });
  } finally { clearTimeout(timer); }
}

function releaseKey(repo, tag) { return repo.toLowerCase() + '\n' + tag; }

function normRelease(raw, repo) {
  if (!raw || raw.draft !== false || !cleanTag(raw.tag_name)) return null;
  var assets = Array.isArray(raw.assets) ? raw.assets : [];
  return {
    tag: raw.tag_name, name: typeof raw.name === 'string' ? raw.name : raw.tag_name,
    prerelease: !!raw.prerelease, published: raw.published_at,
    assets: assets.slice(0, 1000).flatMap(function (a) {
      if (!a || typeof a.name !== 'string') return [];
      var url = cleanAssetUrl(a.browser_download_url);
      var p = parseAssetUrl(url);
      if (!p || !sameRepo(p.owner + '/' + p.repo, repo) || p.tag !== raw.tag_name || p.asset !== a.name) return [];
      return [{ name: p.asset, size: Number.isSafeInteger(a.size) && a.size > 0 ? a.size : 0,
        downloads: Number.isSafeInteger(a.download_count) && a.download_count >= 0 ? a.download_count : null,
        digest: typeof a.digest === 'string' && /^sha256:[a-f0-9]{64}$/i.test(a.digest) ? a.digest.slice(7).toLowerCase() : '',
        url: url }];
    })
  };
}

function notePublic(repo, releases) {
  // Never treat a Token-authenticated response as anonymous provenance.
  releases.forEach(function (r) { cacheSet(publicReleases, releaseKey(repo, r.tag), r, PUBLIC_TTL); });
}

async function isPublicRepo(repo) {
  var key = repo.toLowerCase();
  var hit = cacheGet(publicRepos, key);
  if (hit) return hit.value;
  return onceApi('public-repo:' + key, async function () {
    try {
      var data = await getApiJson(API_BASE, '/repos/' + repo, '', 4000);
      var ok = !!data && data.private === false && data.visibility === 'public' && sameRepo(data.full_name, repo);
      cacheSet(publicRepos, key, ok, ok ? PUBLIC_TTL : 45000);
      return ok;
    } catch (e) {
      cacheSet(publicRepos, key, false, 45000);
      return false;
    }
  });
}

async function publicRelease(repo, tag) {
  if (!cleanTag(tag)) return null;
  var key = releaseKey(repo, tag);
  var hit = cacheGet(publicReleases, key);
  if (hit) return hit.value;
  if (Date.now() < publicRetryAt) return null;
  return onceApi('public-release:' + key, async function () {
    try {
      var raw = await getApiJson(API_BASE, '/repos/' + repo + '/releases/tags/' + encodeURIComponent(tag), '', 5000);
      var r = normRelease(raw, repo);
      if (r && r.tag === tag) { notePublic(repo, [r]); return r; }
    } catch (e) {
      if (e.status === 403 || e.status === 429) publicRetryAt = Date.now() + 60000;
    }
    cacheSet(publicReleases, key, null, 45000);
    return null;
  });
}

async function verifiedPublicAsset(url) {
  var p = parseAssetUrl(url);
  if (!p || !await isPublicRepo(p.owner + '/' + p.repo)) return null;
  var r = await publicRelease(p.owner + '/' + p.repo, p.tag);
  return r ? r.assets.find(function (a) { return assetKey(a.url) === assetKey(url); }) || null : null;
}

async function ghFetch(repo, suffix, allowToken) {
  var token = allowToken ? await storedToken() : '';
  var data = await getApiJson(API_BASE, '/repos/' + repo + '/releases' + suffix, token);
  return { data: data, via: '', anonymousOfficial: !token };
}

async function listReleases(repo, allowToken, force) {
  var clean = repoId(repo);
  if (!clean) throw new Error('请输入 GitHub 仓库地址或 owner/repo');
  var key = clean.toLowerCase() + ':' + (allowToken ? tokenRevision : 'anon');
  var hit = cacheGet(releaseLists, key);
  if (hit && !force) return hit.value;
  return onceApi('list:' + key, async function () {
    var res = await ghFetch(clean, '?per_page=30', allowToken);
    if (!Array.isArray(res.data)) throw new Error('GitHub 未返回 Release 列表');
    var releases = res.data.map(function (r) { return normRelease(r, clean); }).filter(Boolean);
    if (res.anonymousOfficial && releases.length) notePublic(clean, releases);
    var out = { repo: clean, via: res.via, releases: releases };
    cacheSet(releaseLists, key, out, 45000);
    return out;
  });
}

async function listAssets(repo, tag, allowToken) {
  var clean = repoId(repo);
  if (!clean || (tag && !cleanTag(tag))) throw new Error('仓库或版本格式不正确');
  var out = await listReleases(clean, allowToken);
  if (!tag || tag === 'latest') {
    var latest = out.releases.find(function (r) { return !r.prerelease; }) || out.releases[0];
    if (!latest) throw new Error('这个仓库还没有公开发布的 Release');
    return { repo: clean, via: out.via, release: latest };
  }
  var hit = out.releases.find(function (r) { return r.tag === tag; });
  if (hit) return { repo: clean, via: out.via, release: hit };
  var res = await ghFetch(clean, '/tags/' + encodeURIComponent(tag), allowToken);
  var release = normRelease(res.data, clean);
  if (!release || release.tag !== tag) throw new Error('没有找到这个 Release');
  if (res.anonymousOfficial) notePublic(clean, [release]);
  return { repo: clean, via: res.via, release: release };
}

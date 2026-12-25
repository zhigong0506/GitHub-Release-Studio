import { SCANNING_TITLES } from './ignore'
import { normalizeText } from './matcher'
import { accountLogin, pageSite, pathSegments, repositoryName } from './page'
import { fallbackTitle } from './title-fallback'

/** GitHub 标签页标题的分段符：「Issues · vuejs/core」 */
export const TITLE_SEPARATOR = ' · '

/** 标题末尾的站点名段：「Issues · vuejs/core · GitHub」；不少页面没有 */
const SITE_SEGMENT = 'GitHub'
/** 只在首页翻译站点宣传语；部分账号页会复用首页的后备标题 */
const HOMEPAGE_TAGLINES = new Set(['Where software is built', 'Build and ship software on a single, collaborative platform'])
/** 内容标记段：其前各段是用户内容（议题 / 拉取请求 / 讨论标题、提交信息） */
const CONTENT_MARKER_RE = /^(?:(?:Issue|Pull Request|Discussion) #\d+|[\w.-]+\/[\w.-]+@[0-9a-f]{7,40})$/
const WIKI_SEGMENT_SUFFIX = ' Wiki'
/** 仓库 Wiki 页的路径：/owner/repo/wiki 之后的部分 */
const WIKI_PATH_RE = /^\/[^/]+\/[^/]+\/wiki(?:\/(.*))?$/
const WORKFLOW_PATH_RE = /^\/[^/]+\/[^/]+\/actions\/workflows\/[^/]+/
/** 警报详情标题的首段通常来自规则或安全公告，不能按通用界面词翻译 */
const SECURITY_ALERT_PATH_RE = /^\/[^/]+\/[^/]+\/security\/(dependabot|code-scanning)\/[0-9]+\/?$/
const SECURITY_ADVISORY_PATH_RE = /^\/[^/]+\/[^/]+\/security\/advisories\/GHSA-[\w-]+\/?$/i
/** 数字项目详情页的标签页标题是自定义项目名称，可含分段符 */
const PROJECT_PATH_RE = /^\/(?:orgs|users)\/[^/]+\/projects\/[0-9]+(?:\/|$)/
/** 仓库首页标题「GitHub - owner/repo: 描述」的前缀，小写 */
const DESCRIPTION_SITE_PREFIX = 'github - '
/** /owner/ 之后的 gist 编号：十六进制或旧式数字编号 */
const GIST_ID_RE = /^(?:[\da-f]{20,40}|\d+)$/
/** 首段的 gist 编号只认十六进制：纯数字首段是登录名（/1234567 是用户的 gist 列表） */
const GIST_HEX_ID_RE = /^[\da-f]{20,40}$/
/** 单个 gist 页的子页：标题首段是子页名 */
const GIST_SUBPAGES = new Set(['forks', 'revisions', 'stargazers'])

/** 判断规范化后的第 i 段是否是用户内容 */
type UserSegment = (normalized: string, i: number) => boolean

/** 末尾站点名段（「GitHub」）之前的段数 */
function contentLength(segments: readonly string[]): number {
  const last = segments.length - 1
  return normalizeText(segments[last] ?? '') === SITE_SEGMENT ? last : segments.length
}

/** 带描述的仓库首页：路径恰为 /owner/repo，首段以「owner/repo:」或「GitHub - owner/repo:」开头（不区分大小写） */
function isDescriptionTitle(first: string, pathname: string): boolean {
  const parts = pathSegments(pathname)
  if (parts.length !== 2 || repositoryName(pathname) === undefined) return false
  const prefix = `${parts.join('/')}:`
  const lower = normalizeText(first).toLowerCase()
  return lower.startsWith(prefix) || lower.startsWith(DESCRIPTION_SITE_PREFIX + prefix)
}

/** 规则集页：/owner/repo/rules…、/owner/repo/settings/rules… */
function isRulesPage(parts: readonly string[]): boolean {
  return parts[2] === 'rules' || (parts[2] === 'settings' && parts[3] === 'rules')
}

/** Copilot 空间、自动化与自动化组的名称可含分段符；从右侧扣除固定后缀，保留名称原文。 */
function copilotUserSegmentCount(segments: readonly string[], pathname: string, end: number): number | undefined {
  const parts = pathSegments(pathname)
  if (parts.length === 4 && parts[0] === 'copilot' && parts[1] === 'spaces' && /^\d+$/.test(parts[3] ?? '')) {
    const suffix = normalizeText(segments[end - 1] ?? '')
    let count = end > 1 && /^GitHub Copilot(?: Spaces)?$/.test(suffix) ? end - 1 : end
    // 旧版详情标题「名称 · Spaces · GitHub Copilot」仍翻译两个固定产品名段。
    if (suffix === 'GitHub Copilot' && count > 1 && normalizeText(segments[count - 1] ?? '') === 'Spaces') count--
    return count
  }
  const repository = repositoryName(pathname)
  if (repository === undefined || parts[2] !== 'agents' || parts[3] !== 'automations') return undefined
  const group = parts[4] === 'groups' && parts.length === 6 && parts[5] !== 'new'
  const automation = parts.length === 5 && parts[4] !== 'new' && parts[4] !== 'groups'
  if (!group && !automation) return undefined
  const repositoryFullName = parts.slice(0, 2).join('/')
  let count = end
  if (count > 1 && normalizeText(segments[count - 1] ?? '').toLowerCase() === repositoryFullName) count--
  // 详情页的系统后缀为「Automations · owner/repo」；组页仅有「owner/repo」。
  if (automation && count < end && count > 1 && normalizeText(segments[count - 1] ?? '') === 'Automations') count--
  return count
}

/**
 * 标题开头属于用户内容的段数：
 * - 工作流页的工作流名、数字项目页的项目名、带描述的仓库首页的「owner/repo: 描述」：站点名段之前的全部段；
 * - Copilot 空间、自动化与自动化组：固定后缀之前的名称各段；
 * - 内容标记段（Issue #N、Pull Request #N、Discussion #N、owner/repo@sha）之前的段，取最右边的标记；
 * - 安全警报详情的警报编号、公告详情的 Advisory 标记之前的自定义内容段；
 * - Wiki 页面（路径 wiki 之后各段都不以 _ 开头）中「… Wiki」段之前的段，取最右边的「… Wiki」段。
 * @param end 站点名段之前的段数（见 contentLength）
 */
function userSegmentCount(segments: readonly string[], pathname: string, end: number): number {
  const copilot = copilotUserSegmentCount(segments, pathname, end)
  if (copilot !== undefined) return copilot
  if (WORKFLOW_PATH_RE.test(pathname) || PROJECT_PATH_RE.test(pathname) || isDescriptionTitle(segments[0] ?? '', pathname)) return end
  const wiki = WIKI_PATH_RE.exec(pathname)
  const wikiPage = wiki !== null && !(wiki[1] ?? '').split('/').some(part => part.startsWith('_'))
  const alertType = SECURITY_ALERT_PATH_RE.exec(pathname)?.[1]
  const alertMarker = alertType === 'dependabot' ? /^Dependabot alert #[0-9]+$/ : alertType ? /^Code scanning alert #[0-9]+$/ : undefined
  const advisory = SECURITY_ADVISORY_PATH_RE.test(pathname)
  let count = 0
  segments.forEach((segment, i) => {
    const normalized = normalizeText(segment)
    if (
      CONTENT_MARKER_RE.test(normalized) ||
      alertMarker?.test(normalized) ||
      (advisory && normalized === 'Advisory') ||
      (wikiPage && normalized.endsWith(WIKI_SEGMENT_SUFFIX))
    ) {
      count = Math.max(count, i)
    }
  })
  return count
}

/**
 * 单个 gist 页（/owner/id、/id，可带子页或修订）：除子页名（Forks / Revisions / Stargazers，首段）与站点名段外
 * 都是 gist 名（描述或首个文件名）。
 * 搜索页（/search）「Search · <查询词> · GitHub」：首段之后、站点名段之前都是查询词（可能含分段符）。
 * 其余页返回 undefined。
 * @param end 站点名段之前的段数（见 contentLength）
 */
function gistUserSegment(pathname: string, end: number): UserSegment | undefined {
  const parts = pathSegments(pathname)
  if (parts[0] === 'search') return (_, i) => i > 0 && i < end
  const id = GIST_ID_RE.test(parts[1] ?? '') ? 1 : GIST_HEX_ID_RE.test(parts[0] ?? '') ? 0 : -1
  if (id < 0) return undefined
  const subpage = GIST_SUBPAGES.has(parts[id + 1] ?? '')
  return (_, i) => i < end && !(subpage && i === 0)
}

/**
 * 标题中的用户内容段：
 * - userSegmentCount 计出的开头各段；
 * - 与地址中账号同名的段（登录名，如用户 today 的主页「today · GitHub」）；
 * - 企业成员、团队和应用页地址中的名称段；
 * - 与地址中的仓库完整名称同名的段（owner/repo）；
 * - 规则集页站点名段之前的末段，与仓库名同名且不是首段时（「Settings · Rulesets · documentation」
 *   「Rulesets · documentation · GitHub」）；
 * - 主题页与主题名同名的首段（「bot · GitHub Topics · GitHub」）；
 * - 单个 gist 页的 gist 名、gist 搜索页的查询词。
 */
function userSegment(segments: readonly string[], pathname: string, hostname: string): UserSegment {
  const end = contentLength(segments)
  const site = pageSite({ hostname, pathname })
  if (site.kind === 'gist') return gistUserSegment(site.pathname, end) ?? (() => false)
  // 项目名仍全部保留；字段设置和默认视图名前缀是固定界面文字。
  if (PROJECT_PATH_RE.test(pathname)) {
    const fieldSettings =
      /\/settings\/fields\/[^/]+\/?$/.test(pathname) &&
      / field settings$/.test(normalizeText(segments[0] ?? '')) &&
      normalizeText(segments[1] ?? '') === 'Settings'
    const defaultView = /\/views\/\d+\/?$/.test(pathname) && /^View \d+$/.test(normalizeText(segments[0] ?? ''))
    return (_, i) => i < end && !(fieldSettings && i < 2) && !(defaultView && i === 0)
  }
  const skip = userSegmentCount(segments, pathname, end)
  // 只有完整标题恰为已收录的标准扫描诊断才可翻译；多段或同名界面词仍属于用户内容。
  const knownScanningTitle =
    skip === 1 && SECURITY_ALERT_PATH_RE.exec(pathname)?.[1] === 'code-scanning' && SCANNING_TITLES.has(normalizeText(segments[0] ?? ''))
  const parts = pathSegments(pathname)
  const login = accountLogin(pathname)
  const repository = repositoryName(pathname)
  const repositoryFullName = repository === undefined ? undefined : parts.slice(0, 2).join('/')
  const repositoryIndex = end > 1 && isRulesPage(parts) ? end - 1 : -1
  const [first, topic, section, item, app] = parts
  let name: string | undefined
  if (first === 'apps') name = topic
  else if (first === 'enterprises' && (section === 'people' || section === 'teams')) name = item
  else if (section === 'settings' && item === 'apps' && app !== 'new') name = app
  return (normalized, i) => {
    const lower = normalized.toLowerCase()
    return (
      (i < skip && !(knownScanningTitle && i === 0)) ||
      lower === login ||
      lower === name ||
      lower === repositoryFullName ||
      (i === repositoryIndex && lower === repository) ||
      (i === 0 && first === 'topics' && lower === topic)
    )
  }
}

/**
 * 按分段符逐段翻译标题；未命中的段、用户内容段（见 userSegment）保持原样。
 * @param translate 翻译规范化文本，未命中返回 undefined
 * @param pathname 当前地址的路径
 * @param hostname 当前地址的主机名，用于识别代码片段页（见 pageSite）
 */
export function translateTitleText(
  title: string,
  translate: (text: string) => string | undefined,
  pathname = '',
  hostname = 'github.com'
): string {
  const segments = title.split(TITLE_SEPARATOR)
  const github = pageSite({ hostname, pathname }).kind === 'github'
  // 有些管理页只有站点名或宣传语。仅补全已知路径，保留首页和未知页面的标题。
  const first = normalizeText(segments[0] ?? '')
  if (
    first === SITE_SEGMENT &&
    (segments.length === 1 || (contentLength(segments) === 2 && HOMEPAGE_TAGLINES.has(normalizeText(segments[1] ?? ''))))
  ) {
    const key = github && fallbackTitle(pathname)
    const translated = key && translate(key)
    if (translated) return `${translated}${TITLE_SEPARATOR}${SITE_SEGMENT}`
  }
  // 部分存储库子页在导航时只返回 owner/repo，保留仓库名并补上固定页面名。
  if (segments.length === 1 && first.includes('/') && github && repositoryName(pathname)) {
    const parts = pathSegments(pathname)
    if (first.toLowerCase() === parts.slice(0, 2).join('/')) {
      const key = fallbackTitle(pathname)
      const translated = key && translate(key)
      if (translated) return `${translated}${TITLE_SEPARATOR}${first}`
    }
  }
  if (/^\/git-guides\/?$/.test(pathname) && normalizeText(segments[0] ?? '') === 'Git') {
    const translated = translate('Git Guides')
    if (translated) return [translated, ...segments.slice(1)].join(TITLE_SEPARATOR)
  }
  // 系统 Dependabot 工作流的名称固定；同名的普通工作流仍受用户内容标题规则保护。
  if (
    /^\/[^/]+\/[^/]+\/actions\/workflows\/dependabot\/dependabot-updates\/?$/.test(pathname) &&
    contentLength(segments) === 1 &&
    normalizeText(segments[0] ?? '') === 'Dependabot Updates'
  ) {
    const translated = translate('Dependabot updates.')?.replace(/[.。]$/, '')
    if (translated) return [translated, ...segments.slice(1)].join(TITLE_SEPARATOR)
  }
  const isUser = userSegment(segments, pathname, hostname)
  const management = /^\/(?:enterprises|organizations|orgs|apps)\/[^/]+(?:\/|$)|^\/settings(?:\/|$)/.test(pathname) && github
  return segments
    .map((segment, i) => {
      const normalized = normalizeText(segment)
      if (!normalized || isUser(normalized, i) || (pathname !== '' && pathname !== '/' && HOMEPAGE_TAGLINES.has(normalized))) return segment
      const translated = translate(normalized)
      if (translated || !management || !/ [-–—|] /.test(normalized)) return translated || segment
      // 旧版管理页还使用短横线或竖线。已有整段译法优先，不拆用户内容或更改分隔符。
      return segment
        .split(/( [-–—|] )/)
        .map((part, j) => {
          const text = normalizeText(part)
          return j % 2 || !text || isUser(text, i) ? part : translate(text) || part
        })
        .join('')
    })
    .join(TITLE_SEPARATOR)
}

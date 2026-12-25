import type { PageKey } from './types'

/** github.com 顶级路径中不是用户名 / 组织名的保留段 */
const RESERVED_TOP = new Set([
  'about',
  'account',
  'account_verifications',
  'advisories',
  'apps',
  'codespaces',
  'collections',
  'contact',
  'copilot',
  'customer-stories',
  'customer-terms',
  'dashboard',
  'dashboard-feed',
  'developer',
  'discussions',
  // education 账号的仓库页不可访问（404），二级段都是站点页
  'education',
  'enterprise',
  'enterprises',
  'events',
  'explore',
  'features',
  'feed',
  'git-guides',
  'get_started',
  'github-copilot',
  'home',
  'import',
  'installations',
  'issues',
  'join',
  'login',
  'logout',
  'marketplace',
  'platform',
  'mcp',
  'mobile',
  'models',
  'move_work',
  'new',
  'notifications',
  'open-source',
  'organizations',
  'orgs',
  'partners',
  'password_reset',
  'premium-support',
  'pricing',
  'projects',
  'pulls',
  'readme',
  'redeem',
  'repos',
  'resources',
  'search',
  'security',
  'session',
  'sessions',
  'settings',
  'services',
  'showcases',
  'signup',
  'site',
  'sitemap',
  'solutions',
  'spark',
  'sponsoring',
  'sponsors',
  'stars',
  'team',
  'topics',
  'trending',
  'trust-center',
  'users',
  'watching',
  'why-github'
])

/** 仓库二级路径段 → 页面类型 */
const REPO_SECTION: Readonly<Record<string, readonly PageKey[]>> = {
  '': ['code'],
  tree: ['code'],
  blob: ['code'],
  blame: ['code'],
  edit: ['code'],
  new: ['code'],
  upload: ['code'],
  delete: ['code'],
  find: ['code'],
  search: ['search'],
  commits: ['commits'],
  commit: ['commits'],
  branches: ['commits'],
  activity: ['commits'],
  compare: ['commits', 'pulls'],
  issues: ['issues'],
  labels: ['issues'],
  milestones: ['issues'],
  milestone: ['issues'],
  pull: ['pulls'],
  pulls: ['pulls'],
  queue: ['pulls'],
  // 堆栈列表与堆栈详情：/{owner}/{repo}/stacks、/{owner}/{repo}/stack/{编号}（拉取请求仪表板内的页面）
  stacks: ['pulls'],
  stack: ['pulls'],
  actions: ['actions'],
  deployments: ['actions'],
  environments: ['actions'],
  // 检查运行页（仓库导航选中 Actions）、制品证明
  runs: ['actions'],
  attestations: ['actions'],
  projects: ['projects'],
  releases: ['releases'],
  tags: ['releases'],
  pkgs: ['packages'],
  packages: ['packages'],
  wiki: ['wiki'],
  discussions: ['discussions'],
  security: ['security'],
  insights: ['insights'],
  pulse: ['insights'],
  graphs: ['insights'],
  network: ['insights'],
  forks: ['insights'],
  community: ['insights'],
  stargazers: ['insights'],
  watchers: ['insights'],
  settings: ['repo-settings'],
  rules: ['repo-settings'],
  fork: ['new'],
  generate: ['new'],
  import: ['new'],
  invitations: ['new'],
  invite_member: ['repo-settings'],
  transfer: ['new'],
  codespaces: ['codespaces'],
  copilot: ['copilot'],
  agents: ['copilot'],
  // Copilot 智能体会话页：/{owner}/{repo}/tasks/{id}
  tasks: ['copilot']
}

/** 顶级保留路径 → 页面类型 */
const TOP_SECTION: Readonly<Record<string, readonly PageKey[]>> = {
  '': ['dashboard'],
  dashboard: ['dashboard'],
  'dashboard-feed': ['dashboard'],
  feed: ['dashboard'],
  explore: ['explore'],
  trending: ['explore'],
  topics: ['explore'],
  collections: ['explore'],
  events: ['explore'],
  showcases: ['explore'],
  notifications: ['notifications'],
  watching: ['notifications'],
  settings: ['settings'],
  search: ['search'],
  new: ['new'],
  import: ['new'],
  move_work: ['new'],
  login: ['auth'],
  logout: ['auth'],
  signup: ['auth'],
  join: ['auth'],
  session: ['auth'],
  sessions: ['auth'],
  password_reset: ['auth'],
  account_verifications: ['auth'],
  codespaces: ['codespaces'],
  copilot: ['copilot'],
  'github-copilot': ['copilot'],
  'git-guides': ['git-guides'],
  marketplace: ['marketplace'],
  platform: ['marketing-pages'],
  services: ['marketing-pages'],
  mobile: ['marketing-pages'],
  apps: ['marketplace'],
  sponsors: ['sponsors'],
  sponsoring: ['sponsors'],
  projects: ['projects'],
  issues: ['issues'],
  pulls: ['pulls'],
  discussions: ['discussions'],
  advisories: ['security'],
  stars: ['profile'],
  // 个人仓库列表：与组织仓库页同一 React 列表组件
  repos: ['organization'],
  // GitHub Education 介绍页（学生、教师、学校、合作伙伴）
  education: ['education'],
  // GitHub 功能介绍页（/features 及 /features/copilot 等子页）
  features: ['features'],
  // MCP 服务器目录与服务器详情页
  mcp: ['mcp'],
  // 帐户页（创建组织除外）：升级计划、选择计划与个人设置的计划页同一组件，付款历史等计费页同 /settings/billing
  account: ['settings'],
  // 兑换优惠券页：优惠券词条在个人设置的计划词典
  redeem: ['settings']
}

/** 顶级保留路径的前两段 → 页面类型（优先于 TOP_SECTION） */
const TOP_SUBSECTION: Readonly<Record<string, readonly PageKey[]>> = {
  'apps/desktop': ['marketing-pages'],
  'account/organizations': ['new'],
  // /events 跳转到这里
  'resources/events': ['explore'],
  // /sponsors 跳转到这里
  'open-source/sponsors': ['sponsors'],
  // 定价页（不含 /pricing/calculator 等子页）：计划卡片与比较表同新建组织的选择计划页
  'pricing/': ['new']
}

/** orgs / users 下的三级路径段 → 页面类型 */
const OWNER_SECTION: Readonly<Record<string, readonly PageKey[]>> = {
  projects: ['projects'],
  packages: ['packages'],
  discussions: ['discussions'],
  settings: ['org-settings'],
  sponsoring: ['sponsors'],
  domain: ['org-settings'],
  dashboard: ['dashboard'],
  invitation: ['new'],
  succession: ['new'],
  // 更改用户名的完成页：/users/<用户>/rename，与帐户设置（/settings/admin）同词典
  rename: ['settings'],
  // 组织安全概览：/orgs/<org>/security/overview、coverage、alerts/…、campaigns/…
  security: ['security'],
  // 组织主题页：/orgs/<org>/topics，带组织设置侧栏
  topics: ['org-settings'],
  // 审核日志设置：/orgs/<org>/audit-log/event_settings，带组织设置侧栏
  'audit-log': ['org-settings']
}

/** /enterprises/<企业>/ 下的三级路径段 → 页面类型 */
const ENTERPRISE_SECTION: Readonly<Record<string, readonly PageKey[]>> = {
  // 企业安全概览：/enterprises/<企业>/security/coverage 等
  security: ['security'],
  // 计费与用量报表和组织计费共用表单、金额及日期规则。
  billing: ['org-settings'],
  licensing: ['org-settings'],
  actions: ['actions'],
  // 角色说明、权限列表和结账组件与组织设置共用
  enterprise_roles: ['org-settings'],
  enterprise_role_assignments: ['org-settings'],
  org_roles: ['org-settings'],
  settings: ['org-settings']
}

/** 企业设置中复用相应产品组件的子页面。 */
const ENTERPRISE_SETTINGS_SECTION: Readonly<Record<string, readonly PageKey[]>> = {
  actions: ['actions'],
  apps: ['org-apps'],
  codespaces: ['codespaces'],
  projects: ['projects'],
  policies: ['org-policies'],
  'custom-properties': ['org-policies'],
  'org-custom-properties': ['org-policies']
}

/** 个人主页 ?tab= 的取值 → 追加的页面类型 */
const PROFILE_TAB: Readonly<Record<string, readonly PageKey[]>> = {
  // 项目标签页（/users/<用户>/projects 跳转到这里）：与组织项目列表同一列表组件
  projects: ['projects']
}

/** 仓库子页：第三段/第五段 → 页面类型（优先于 REPO_SECTION，顺序即作用域顺序，靠后的优先） */
const REPO_SUBPAGE: Readonly<Record<string, readonly PageKey[]>> = {
  // 拉取请求的检查页：作业日志与运行详情由 actions 翻译；pulls 在后，同一原文以拉取请求页的译法为准
  'pull/checks': ['actions', 'pulls'],
  // 拉取请求下的 Copilot 智能体会话页
  'pull/agent-sessions': ['pulls', 'copilot']
}

/** 组织设置下的应用设置页（/organizations/<组织>/settings/apps/*、applications/*）：在 org-settings 上叠加 org-apps */
const ORG_APP_SECTIONS: ReadonlySet<string> = new Set(['apps', 'applications', 'installations'])

/**
 * 组织设置下带目标存储库筛选框的页：在 org-settings 上叠加 org-policies。
 * 存储库策略（settings/policies/*）、规则集与规则洞察（settings/rules/*）、安全配置（settings/security_products）、代码质量（settings/code-quality）、
 * 操作策略（settings/actions/rules/*）、Copilot 编码智能体（settings/copilot/coding_agent）
 */
const ORG_POLICY_SECTIONS: ReadonlySet<string> = new Set([
  'policies',
  'pull-requests',
  'custom-properties',
  'rules',
  'code-quality',
  'security_products'
])

/** settings/ 之后的路径是否带目标存储库筛选框 */
function hasRepositoryFilter(parts: readonly string[], at: number): boolean {
  return (
    ORG_POLICY_SECTIONS.has(parts[at] ?? '') ||
    (parts[at] === 'security_analysis' && parts[at + 1] === 'pattern_configurations') ||
    (parts[at] === 'actions' && parts[at + 1] === 'rules') ||
    (parts[at] === 'copilot' && parts[at + 1] === 'coding_agent')
  )
}

/** /organizations/<组织>/ 下不在 settings/ 里、但带组织设置侧栏的三级段 */
const ORG_SETTINGS_SECTIONS: ReadonlySet<string> = new Set(['rename', 'billing_managers'])

/** 个人设置（/settings/）下与组织设置同一组件的二级段：计费、议题类型、议题字段 */
const SHARED_SETTINGS_SECTIONS: ReadonlySet<string> = new Set(['billing', 'issue-types', 'issue-fields'])

/** /organizations/ 下不是组织名的二级段 */
const ORGANIZATIONS_PAGES = new Set(['new', 'plan', 'enterprise_plan'])

/** 社区标准页里新建这些文件时是文件编辑器（许可证、行为准则模板） */
const COMMUNITY_FILES = new Set(['license', 'code-of-conduct'])

/** URL 与 Location 都满足；search 可省略（只看路径的调用方） */
type UrlLike = Pick<URL, 'hostname' | 'pathname'> & Partial<Pick<URL, 'search'>>

function unique(keys: readonly PageKey[]): PageKey[] {
  return [...new Set(keys)]
}

/** Projects 的议题详情以查询参数打开；侧栏复用议题页组件，同时保留项目本身的词典。 */
function withProjectPane(keys: PageKey[], parts: readonly string[], search: string | undefined): PageKey[] {
  if (!keys.includes('projects') || parts[2] !== 'projects' || !/^[1-9]\d*$/.test(parts[3] ?? '')) return keys
  // 只处理项目视图与图表上的项详情，不扩大到列表、模板或设置页。
  const page = parts[4]
  if (page !== undefined && page !== 'views' && page !== 'insights') return keys
  const params = new URLSearchParams(search ?? '')
  if (params.get('pane') !== 'issue' || !/^[\w.-]+\|[\w.-]+\|[1-9]\d*$/.test(params.get('issue') ?? '')) return keys
  return unique([...keys, 'issues'])
}

/** 只取表自身的键：路径段可能是 constructor、__proto__ 等原型属性名 */
function own<T>(table: Readonly<Record<string, T>>, key: string): T | undefined {
  return Object.hasOwn(table, key) ? table[key] : undefined
}

function detectOwnerScope(kind: string, parts: readonly string[]): readonly PageKey[] {
  const section = parts[2] ?? ''
  if (kind === 'organizations') {
    if (section === 'security') return ['organization', 'security', 'org-security', 'enterprise-security-filters']
    if (section === 'insights' && parts[3] === 'dependencies') return ['organization', 'dependency-insights']
    if (parts[1] === 'new' || parts[1] === 'plan') return ['new']
    // 企业版试用计划选择页（登录名不含下划线，不是组织）
    if (parts[1] === 'enterprise_plan') return []
    if (section === 'repositories' && parts[3] === 'new') return ['new']
    // 组织计划页与个人设置的计划页同一组件；计划卡片与比较表另叠加新建组织选择计划页的词典（同一组件，排在前面，个人与组织设置的译法优先）
    if (section === 'billing') return parts[3] === 'plans' ? ['new', 'settings', 'org-settings'] : ['settings', 'org-settings']
    // 重命名组织的进度与完成页、添加账单管理员页（带组织设置侧栏）
    if (ORG_SETTINGS_SECTIONS.has(section)) return ['org-settings']
    if (section !== 'settings') return ['organization']
    if (hasRepositoryFilter(parts, 3)) return ['org-settings', 'org-policies']
    return ORG_APP_SECTIONS.has(parts[3] ?? '') ? ['org-settings', 'org-apps'] : ['org-settings']
  }
  if (kind === 'users') return ['profile', ...(own(OWNER_SECTION, section) ?? [])]
  // 组织重命名完成页和入门流程都有组织设置侧栏（OWNER_SECTION 的 rename 是个人帐户的）。
  if (section === 'rename' || section === 'organization_onboarding') return ['organization', 'org-settings']
  const keys: PageKey[] = ['organization', ...(own(OWNER_SECTION, section) ?? [])]
  if (section === 'security') keys.push('org-security', 'enterprise-security-filters')
  if (section === 'insights' && parts[3] === 'dependencies') keys.push('dependency-insights')
  // 团队的项目页（/orgs/<组织>/teams/<团队>/projects）：与组织项目列表同一列表组件
  if (section === 'teams' && parts[4] === 'projects') keys.push('projects')
  return section === 'settings' && hasRepositoryFilter(parts, 3) ? [...keys, 'org-policies'] : keys
}

/** 顶级路径段是否是站点页面（不是用户名 / 组织名） */
function isSitePath(first: string): boolean {
  return first === '' || RESERVED_TOP.has(first)
}

/** 路径各段：去掉空段，解码并转小写 */
export function pathSegments(pathname: string): string[] {
  return pathname.split('/').filter(Boolean).map(decodeSegment)
}

/** 地址所属账号（用户、组织、企业）的登录名，小写；站点页面返回 undefined */
export function accountLogin(pathname: string): string | undefined {
  const [first = '', second] = pathSegments(pathname)
  if (first === 'users' || first === 'orgs' || first === 'enterprises') return second
  if (first === 'organizations') return second && !ORGANIZATIONS_PAGES.has(second) ? second : undefined
  return isSitePath(first) ? undefined : first
}

/** 仓库页地址中的仓库名，小写；不是仓库页返回 undefined */
export function repositoryName(pathname: string): string | undefined {
  const [first = '', second] = pathSegments(pathname)
  return isSitePath(first) ? undefined : second
}

/** 页面所在的站点：github 为 github.com 与企业版主站，gist 为代码片段站点，status 为 GitHub 状态页，support 为 GitHub 支持站点 */
export type SiteKind = 'github' | 'gist' | 'status' | 'support'

export interface PageSite {
  readonly kind: SiteKind
  /** 站内路径：企业版主站 /gist 下的代码片段页去掉开头的 /gist */
  readonly pathname: string
}

const GITHUB_HOST = 'github.com'
const GIST_HOST = 'gist.github.com'
const STATUS_HOST = 'www.githubstatus.com'
/** 支持站点：support.github.com 跳转到 help.github.com */
const SUPPORT_HOSTS: ReadonlySet<string> = new Set(['help.github.com', 'support.github.com'])
/** 企业版主站上代码片段页的路径前缀（未开启子域名隔离时） */
const ENTERPRISE_GIST_PATH_RE = /^\/gist(?=\/|$)/i

/**
 * 页面所在的站点。内容脚本只在 GitHub 与已启用的企业版站点上运行：GitHub 自己的主机以外的都是企业版站点。
 * 企业版（GHES）的代码片段：开启子域名隔离时在 gist.<主机名>，否则在主站的 /gist 下
 */
export function pageSite(url: Pick<URL, 'hostname' | 'pathname'>): PageSite {
  const host = url.hostname.toLowerCase()
  const { pathname } = url
  if (host === STATUS_HOST) return { kind: 'status', pathname }
  if (SUPPORT_HOSTS.has(host)) return { kind: 'support', pathname }
  if (host === GITHUB_HOST) return { kind: 'github', pathname }
  if (host === GIST_HOST || host.startsWith('gist.')) return { kind: 'gist', pathname }
  if (ENTERPRISE_GIST_PATH_RE.test(pathname)) return { kind: 'gist', pathname: pathname.replace(ENTERPRISE_GIST_PATH_RE, '') || '/' }
  return { kind: 'github', pathname }
}

/**
 * 根据 URL 推断页面类型。
 * 返回值总以 'common' 开头，越靠后越具体。
 */
export function detectPages(url: UrlLike): PageKey[] {
  const site = pageSite(url).kind
  if (site === 'gist') return ['common', 'gist']
  if (site === 'status') return ['common', 'status']
  if (site === 'support') return ['common', 'support']

  const parts = pathSegments(url.pathname)
  const [first = '', second, third = ''] = parts

  if (first === 'orgs' || first === 'organizations' || first === 'users') {
    return withProjectPane(unique(['common', ...detectOwnerScope(first, parts)]), parts, url.search)
  }
  if (first === 'enterprises') {
    const sections = own(ENTERPRISE_SECTION, third) ?? []
    // 图表词典也含漏斗查询规则；警报建议菜单由专用词典处理。
    const reports: PageKey[] = third === 'security' && parts[3] !== 'alerts' ? ['org-security'] : []
    const settings = third === 'settings' ? (own(ENTERPRISE_SETTINGS_SECTION, parts[3] ?? '') ?? []) : []
    const pages: PageKey[] = ['common', ...sections, ...reports, ...settings, 'enterprise']
    if (third === 'settings' && parts[3] === 'policies' && parts[4] === 'actions') pages.push('enterprise-actions-policy')
    if (third === 'billing' && parts[3] === 'ai_usage') pages.push('enterprise-ai-usage')
    if (
      third === 'security' &&
      (parts[3] === 'coverage' || parts[3] === 'risk' || (parts[3] === 'alerts' && (parts[4] === 'malware' || parts[4] === 'dependabot')))
    ) {
      pages.push('enterprise-security-filters')
    }
    if (third === 'settings' && parts[3] === 'advanced_security' && parts[4] === 'license_policy') pages.push('license-policy')
    return pages
  }
  if (first === 'dependency-insights') return ['common', 'dependency-insights']
  // 个人设置中与组织设置同一组件的页（计费、议题类型、议题字段）：叠加组织设置的词典（个人设置排在后面，同一原文以个人设置的译法为准）；
  // 计划页另叠加新建组织选择计划页的词典（排在前面）
  if (first === 'settings' && SHARED_SETTINGS_SECTIONS.has(second ?? '')) {
    return ['common', ...(second === 'billing' && third === 'plans' ? (['new'] as const) : []), 'org-settings', 'settings']
  }
  // 市场上架项的 Web 钩子页（/marketplace/<上架项>/hook）：在 marketplace 上叠加 marketplace-hook（最近请求，同 GitHub 应用设置）
  if (first === 'marketplace' && third === 'hook' && second !== 'actions') return ['common', 'marketplace', 'marketplace-hook']
  // 动态安装标题只用于应用安装流程，不能套用于 /marketplace/new 中的自定义 Action 名。
  if (
    first === 'apps' &&
    second &&
    third === 'installations' &&
    (parts.length === 3 ||
      (parts.length === 4 && (parts[3] === 'new' || parts[3] === 'select_target')) ||
      (parts.length === 5 && parts[3] === 'new' && parts[4] === 'permissions'))
  ) {
    return ['common', 'marketplace', 'marketplace-install']
  }
  if (isSitePath(first)) {
    return unique(['common', ...(own(TOP_SUBSECTION, `${first}/${second ?? ''}`) ?? own(TOP_SECTION, first) ?? [])])
  }
  if (second === undefined) {
    const tab = new URLSearchParams(url.search ?? '').get('tab') ?? ''
    return unique(['common', 'profile', 'organization', ...(own(PROFILE_TAB, tab) ?? [])])
  }

  const subpage = own(REPO_SUBPAGE, `${third}/${parts[4] ?? ''}`)
  const keys: PageKey[] = ['common', 'repository', ...(subpage ?? own(REPO_SECTION, third) ?? [])]
  if (third === 'community' && COMMUNITY_FILES.has(parts[3] ?? '')) keys.push('code')
  if (third === 'settings' && parts[3] === 'license_policy') keys.push('license-policy')
  if (third === 'settings' && parts[3] === 'security_analysis' && parts[4] === 'custom_patterns') keys.push('secret-patterns')
  return withProjectPane(unique(keys), parts, url.search)
}

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment).toLowerCase()
  } catch {
    return segment.toLowerCase()
  }
}

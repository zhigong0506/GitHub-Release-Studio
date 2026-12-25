import { DATE_SOURCE, translateDate } from '../helpers'
import type { PageDictionary } from '../../../core/types'

// 同时保留筛选框提示中两种拼写的原始查询值。
const dismissalReasons =
  '无暇修复 (no-bandwidth)、风险可容忍 (tolerable-risk)、不准确 (inaccurate)、未使用 (not-used)、已修复 (fixed)、已自动消除 (auto-dismissed)'

export const epssHints = {
  'CVE exploitation likelihood. n, >n, <n, >=n, <=n, or range n.n, where n is a number from 0.0 to 1.0 (New)':
    'CVE 被利用的可能性。输入 n、>n、<n、>=n、<=n 或范围 n.n，其中 n 为 0.0 至 1.0 之间的数字（新增）',
  'CVE exploitation likelihood. n, >n, <n, >=n, <=n, or range n..n, where n is a number from 0.0 to 1.0 (New)':
    'CVE 被利用的可能性。输入 n、>n、<n、>=n、<=n 或范围 n..n，其中 n 为 0.0 至 1.0 之间的数字（新增）',
  'CVE exploitation likelihood. `n`, `>n`, `<n`, `>=n`, `<=n`, or range `n..n`, where `n` is a number from 0.0 to 1.0 (New)':
    'CVE 被利用的可能性。输入 `n`、`>n`、`<n`、`>=n`、`<=n` 或范围 `n..n`，其中 `n` 为 0.0 至 1.0 之间的数字（新增）'
}

export const alertFilterDescriptions: Readonly<Record<string, string>> = {
  ...epssHints,
  'fix-started, no-bandwidth, tolerable-risk, inaccurate, not-used, fixed, auto-dismissed': '已开始修复 (fix-started)、' + dismissalReasons,
  'fx-started, no-bandwidth, tolerable-risk, inaccurate, not-used, fixed, auto-dismissed': '已开始修复 (fx-started)、' + dismissalReasons,
  'critical, high, moderate, low': '严重 (critical)、高 (high)、中 (moderate)、低 (low)',
  'package-name': '软件包名称',
  'ecosystem-name': '生态系统名称',
  'most-important, newest, oldest, severity, manifest-path, package-name, epss-percentage':
    '最重要 (most-important)、最新 (newest)、最早 (oldest)、严重性 (severity)、清单路径 (manifest-path)、软件包名称 (package-name)、EPSS 百分比 (epss-percentage)',
  'open, closed': '未解决 (open)、已关闭 (closed)',
  'patch, deployment': '补丁 (patch)、部署 (deployment)',
  'runtime, development': '运行时 (runtime)、开发 (development)',
  'direct, transitive': '直接依赖 (direct)、传递依赖 (transitive)',
  'reachable, potentially-reachable, unreachable, unavailable':
    '可达 (reachable)、可能可达 (potentially-reachable)、不可达 (unreachable)、不可用 (unavailable)',
  'team-name': '团队名称',
  'topic-name': '主题名称',
  'filter by assignee': '按受理人筛选',
  'open_source, innersource': '开源 (open_source)、内源 (innersource)',
  'org-name': '组织名称',
  'repo-name': '存储库名称',
  'artifact-registry-url': '构件注册表网址',
  'artifact-registry': '构件注册表',
  'runtime-risk': '运行时风险'
}

/** 企业安全概览、扫描指标、覆盖范围和风险。 */
export default {
  scoped: {
    Total: '总计',
    'Number of alerts': '警报数量',
    'Number of open alerts': '未解决的警报数',
    day: '天',
    days: '天',
    'Net alert activity': '警报净变化',
    'Data unavailable': '数据不可用',
    'No data exists for this metric with the given filters.': '当前筛选条件下没有此指标的数据。',
    'AI Scan findings with an accepted autofix out of all findings with a suggested autofix':
      '所有提供自动修复建议的 AI 扫描问题中已采纳自动修复的问题',
    'Organization repositories are only shown for organizations where you have permissions to fully manage code security.':
      '仅显示你有权全面管理代码安全的组织中的存储库。',
    'Repositories are shown only for organizations where you are an owner or security manager.':
      '仅显示你担任所有者或安全管理员的组织中的存储库。',
    'Secret scanning alerts are shown only for organizations where you are an owner or security manager.':
      '仅显示你担任所有者或安全管理员的组织中的机密扫描警报。',
    'No managed organizations.': '没有可管理的组织。',
    'Only repositories where you have access to manage security products are shown on this page.': '此页仅显示你有权管理安全产品的存储库。',
    'Learn more about viewing the coverage page': '详细了解如何查看覆盖范围页',
    'Only repositories in organizations you can manage are shown on this page.': '此页仅显示你可以管理的组织中的存储库。',
    'Learn more about viewing the risk page': '详细了解如何查看风险页',
    'Trends of security feature enablement across your enterprise.': '企业内安全功能的启用趋势。',

    'Net resolve rate': '净解决率',
    'Alert activity': '警报活动',
    'CodeQL alerts on pull requests': '拉取请求中的 CodeQL 警报',
    'CodeQL alerts fixed in pull requests': '在拉取请求中修复的 CodeQL 警报',
    'CodeQL pull request alerts fixed with autofix suggestions': '通过自动修复建议修复的 CodeQL 拉取请求警报',
    'AI Scan findings on pull requests': 'AI 扫描在拉取请求中发现的问题',
    'AI Scan findings': 'AI 扫描发现的问题',
    'AI Scan findings resolved': '已解决的 AI 扫描问题',
    'AI Scan findings with accepted autofix': '已采纳自动修复的 AI 扫描问题',
    'Security center views navigation': '安全中心视图导航',
    Chart: '图表',
    'Age of alerts': '警报存在时长',
    'Reopened alerts': '重新打开的警报',
    'Secrets bypassed': '已绕过的机密',
    'Impact analysis': '影响分析',
    'No code scanning alerts found': '未找到代码扫描警报',
    'There aren’t any secrets found yet': '尚未发现任何机密',
    'Search all repository coverages': '搜索所有存储库的覆盖情况',
    'Search all repository risks': '搜索所有存储库的风险',
    'Code scanning pull requests': '拉取请求代码扫描',
    Enablement: '启用情况',
    Licenses: '许可证',
    enabled: '已启用',
    'not enabled': '未启用',
    affected: '受影响',
    unaffected: '不受影响',
    alerts: '条警报',
    'Most bypassed secret types': '绕过次数最多的机密类型',
    'Repositories with most secrets bypassed': '绕过机密保护次数最多的存储库',
    'Secret Scanning': '机密扫描',
    Metrics: '指标',
    Coverage: '覆盖范围',
    Risk: '风险',
    'Enablement Trends': '启用趋势',
    'Code Scanning Pull Requests': '拉取请求代码扫描',
    'Alert trends and insights across your enterprise.': '企业内的警报趋势和分析。',
    'CodeQL: rule': 'CodeQL：规则',
    'Dependabot: ecosystem': 'Dependabot：生态系统',
    'Dependabot: package': 'Dependabot：软件包',
    'Dependabot: scope': 'Dependabot：范围',
    'Secret scanning: bypassed': '机密扫描：已绕过',
    'Secret scanning: provider': '机密扫描：提供商',
    'Secret scanning: secret type': '机密扫描：机密类型',
    'Secret scanning: validity': '机密扫描：有效性',
    'Third-party: rule': '第三方：规则',
    'All GitHub tools': '所有 GitHub 工具',
    'All third-party tools': '所有第三方工具',
    Detection: '检测',
    Remediation: '修复',
    Prevention: '预防',
    'Open alerts over time': '未解决警报数量趋势',
    'Add a repository to start scanning with Advanced Security': '添加存储库以开始使用高级安全扫描',
    'Advanced Security finds and prevents security vulnerabilities in your code. To put it to work, create a repository or':
      '高级安全可以发现并预防代码中的安全漏洞。请创建存储库或',
    'fork a demo repository': '复刻演示存储库',
    'to start scanning.': '以开始扫描。',
    'Learn more about Advanced Security': '详细了解高级安全',
    'Closed alerts over time': '已关闭警报数量趋势',
    'Prevented vs. Introduced': '已阻止与已引入的漏洞对比',
    'All data is in UTC (GMT) time.': '所有数据均使用 UTC（GMT）时间。',
    'Date range...': '日期范围...',
    "Dependabot alerts track security vulnerabilities that apply to your repositories' dependencies. As alerts are created, they’ll appear here.":
      'Dependabot 警报会跟踪影响存储库依赖项的安全漏洞。新警报将显示在此处。',
    'Filter by team': '按团队筛选',
    'No matching teams': '没有匹配的团队',
    Reachability: '可达性',
    'Filter by reachability': '按可达性筛选',
    Unreachable: '不可达',
    'Reachability unavailable': '无可用的可达性信息',
    'Add a repository with code to an organization to see code scanning alerts.': '向组织添加包含代码的存储库以查看代码扫描警报。',
    'Start by adding a repository to an organization and pushing code. Code scanning will automatically check for security vulnerabilities and help you find and fix issues early.':
      '先向组织添加存储库并推送代码。代码扫描将自动检查安全漏洞，帮助你及早发现并修复问题。',
    'Add a repository to an organization': '向组织添加存储库',
    'Read more on code scanning': '详细了解代码扫描',
    'Add a repository with code to an organization to see secret scanning alerts.': '向组织添加包含代码的存储库以查看机密扫描警报。',
    'Start by adding a repository to an organization and pushing code. Secret scanning will automatically check for security vulnerabilities and help you find and fix issues early.':
      '先向组织添加存储库并推送代码。机密扫描将自动检查安全漏洞，帮助你及早发现并修复问题。',
    'Read more on secret scanning': '详细了解机密扫描',
    'Code scanning on pull requests': '拉取请求中的代码扫描',
    'A report of vulnerabilities prevented by CodeQL and AI Scan, caught in pull requests that have been merged to all protected branches.':
      '此报告汇总了合并到各受保护分支的拉取请求中，CodeQL 和 AI 扫描发现并阻止的漏洞。',
    'Alert state': '警报状态',
    'CodeQL: Autofix status': 'CodeQL：自动修复状态',
    Accepted: '已接受',
    'Not suggested': '未提供建议',
    'Alerts found': '发现的警报',
    'Total CodeQL alerts created in pull requests merged to all protected branches':
      '合并到所有受保护分支的拉取请求中创建的 CodeQL 警报总数',
    'Copilot Autofix suggestions': 'Copilot 自动修复建议',
    'Alerts fixed': '已修复的警报',
    'Alerts in pull requests': '拉取请求中的警报',
    State: '状态',
    'Try modifying your filters to see the security impact on your organization.': '试着调整筛选条件，查看对组织安全的影响。',
    'Alerts fixed with autofix suggestions': '使用自动修复建议修复的警报',
    'Total alerts fixed with an accepted autofix out of all with a suggested autofix': '收到自动修复建议后通过采纳建议修复的警报总数',
    'Most prevalent rules': '最常触发的规则',
    'Remediation rates': '修复率',
    'Percentage of alerts with an available autofix suggestion that were remediated compared to those without an autofix suggestion.':
      '对比有自动修复建议与无自动修复建议的警报修复率。',
    'With autofix': '有自动修复建议',
    'Without autofix': '无自动修复建议',
    'Alert remediation rate (%)': '警报修复率（%）',
    'Mean time to remediate': '平均修复时间',
    'Average age of closed alerts (excludes alerts closed as false positives)': '已关闭警报的平均存续时间（不含因误报而关闭的警报）',
    'Alert remediation time (hours)': '警报修复时间（小时）',
    'Total findings': '发现的问题总数',
    'AI Scan findings in pull requests': 'AI 扫描在拉取请求中发现的问题',
    'Findings with Autofix suggestions': '有自动修复建议的问题',
    'Findings resolved before merge': '合并前解决的问题',
    'Outcomes of findings with an Autofix suggestion': '有自动修复建议的问题的处理结果',
    'Autofix applied': '已应用自动修复',
    'Merged unresolved': '合并时仍未解决',
    'Share of findings with an Autofix suggestion (%)': '有自动修复建议的问题占比（%）',
    'Outcomes of findings without an Autofix suggestion': '无自动修复建议的问题的处理结果',
    'Fix applied': '已应用修复',
    'Share of findings without an Autofix suggestion (%)': '无自动修复建议的问题占比（%）',
    'Security coverage': '安全防护覆盖范围',
    'Security tool adoption across your organization.': '组织内安全工具的采用情况。',
    'of repositories protected': '的存储库受保护',
    Alerts: '警报',
    'Security updates': '安全更新',
    'Pull request alerts': '拉取请求警报',
    'No repositories found.': '未找到存储库。',
    'Repository name': '存储库名称',
    'clearing current search filters': '清除当前搜索筛选条件',
    'Enablement trends': '启用趋势',
    'Trends of security feature enablement across your organization.': '组织内安全功能的启用趋势。',
    'Security risk': '安全风险',
    'Open alert counts across your enterprise.': '企业内未解决的警报数量。',
    'of repositories affected': '的存储库受影响',
    'Bypassed secrets': '绕过保护的机密',
    'Bypass requests': '绕过请求',
    requests: '个请求',
    'Mean time to response': '平均响应时间',
    minutes: '分钟',
    'Average time to respond to bypass requests': '响应绕过请求的平均时间',
    Blocks: '阻止次数',
    'All secrets pushed, including secrets bypassed and secrets fixed on block. Only secrets bypassed create alerts.':
      '推送涉及的所有机密，包括绕过保护的机密和被阻止后修复的机密。只有绕过保护的机密才会触发警报。',
    'Most blocked secret types': '最常被阻止的机密类型',
    'No data': '暂无数据',
    'Try modifying your filters or clear your search.': '请尝试调整筛选条件或清除搜索内容。',
    'Repositories with most pushes blocked': '推送被阻止次数最多的存储库',
    Bypasses: '绕过次数',
    'Secrets pushed and bypassed. A user allowed this secret to be pushed and the secret was exposed in a repository.':
      '绕过保护后推送的机密。用户允许推送此机密，导致机密在存储库中暴露。',
    'Bypass reason distribution': '绕过原因分布'
  },
  contextual: [
    // 限定在筛选建议的说明行，保留查询值和同名软件包。
    [
      ':is([role="listbox"] [role="option"], [data-target="query-builder.resultsList"] [role="option"], [data-telemetry-action="shared.filter.select_suggestion"]) ' +
        ':is([data-component="ActionList.Description"], [data-component="ActionList.Item.Description"], .QueryBuilder-ListItem-trailing, .ActionListItem-description, [class*="description__"])',
      alertFilterDescriptions
    ],
    [
      'th, [role="columnheader"], [role="grid"], [class*="DayOfWeek"], [class*="Weekday"]',
      {
        Su: '日',
        Mo: '一',
        Tu: '二',
        We: '三',
        Th: '四',
        Fr: '五',
        Sa: '六'
      }
    ]
  ],
  regexp: [
    [
      new RegExp('^(' + DATE_SOURCE + ') - (' + DATE_SOURCE + ')$'),
      (_, from: string, to: string) => translateDate(from) + ' - ' + translateDate(to)
    ],
    [/^< (\d[\d,]*) days$/, '少于 $1 天'],
    [/^(\d[\d,]*)\+ days$/, '$1 天以上'],
    [/^(\d[\d,]*) - (\d[\d,]*) days$/, '$1 - $2 天'],
    [/^(\d+(?:\.\d+)?%) enabled$/, '已启用 $1'],
    [/^(\d+(?:\.\d+)?%) of pull request alerts have an autofix suggestion$/, '拉取请求中有 $1 的警报获得了自动修复建议'],
    [/^(\d+(?:\.\d+)?%) of alerts detected in pull requests were fixed$/, '拉取请求中检测到的警报有 $1 已修复'],
    [/^of (\d[\d,]*)$/, '共 $1 项'],
    [/^(\d+(?:\.\d+)?%) of AI Scan findings have an Autofix suggestion$/, 'AI 扫描发现的问题中有 $1 获得了自动修复建议'],
    [/^(\d+(?:\.\d+)?%) of findings were resolved$/, '已解决 $1 的问题'],
    [/^(\d[\d,]*) total findings? with an Autofix suggestion$/, '共有 $1 个问题有自动修复建议'],
    [/^(\d[\d,]*) total findings? without an Autofix suggestion$/, '共有 $1 个问题没有自动修复建议'],
    [/^(\d[\d,]*) enabled$/, '$1 个已启用'],
    [/^(\d[\d,]*) not enabled$/, '$1 个未启用'],
    [/^(\d[\d,]*) affected$/, '$1 个受影响'],
    [/^(\d[\d,]*) unaffected$/, '$1 个未受影响'],
    [/^(\d[\d,]*) alerts?$/, '$1 条警报'],
    [/^(\d[\d,]*) secrets? blocked successfully$/, '成功阻止推送 $1 个机密']
  ]
} satisfies PageDictionary

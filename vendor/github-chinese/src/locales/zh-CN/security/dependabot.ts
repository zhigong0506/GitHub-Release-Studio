import type { PageDictionary } from '../../../core/types'
import {
  DEPENDABOT_FILTER_SUGGESTION_SELECTOR,
  DEPENDABOT_FIXED_PACKAGE_LABEL_SELECTOR,
  DEPENDABOT_RESOLUTION_LABEL_SELECTOR
} from '../../dependabot-selectors'

const LIST_ACTION: Readonly<Record<string, string>> = {
  opened: '打开于',
  fixed: '修复于',
  dismissed: '消除于',
  'auto-dismissed': '自动消除于',
  closed: '关闭于',
  reopened: '重新打开于'
}

const REACHABILITY: Readonly<Record<string, string>> = {
  Reachable: '可达',
  'Potentially reachable': '可能可达',
  Unreachable: '不可达',
  Unavailable: '不可用'
}

/** 高级筛选限定符与搜索建议的界面名称；真实查询键、限定符值保持英文。 */
const FILTER_LABEL: Readonly<Record<string, string>> = {
  Relationship: '关系',
  Assignee: '受理人',
  'EPSS percentage': 'EPSS 百分比',
  Topic: '主题',
  'Vulnerability scope': '漏洞范围',
  Has: '有',
  Text: '文本',
  Exclude: '排除'
}

/** 高级筛选器对话框中的运算符、值类型与过滤建议；查询语法与值本身不在此表中。 */
const ADVANCED_FILTER_LABEL: Readonly<Record<string, string>> = {
  Text: '文本',
  'Filter values': '筛选值',
  'is one of': '是以下之一',
  'is not one of': '不是以下之一',
  is: '是',
  'is not': '不是',
  'equal to': '等于',
  'greater than': '大于',
  'greater than or equal to': '大于或等于',
  'less than': '小于',
  'less than or equal to': '小于或等于',
  between: '介于',
  Patch: '补丁',
  'No assignee': '无受理人',
  'Has assignee': '有受理人'
}

/** 删除提示包含限定符、内部运算符名和原始值；只改写已知的界面名称。 */
const FILTER_FIELDS: Readonly<Record<string, string>> = {
  ...FILTER_LABEL,
  Is: '是',
  No: '无',
  Package: '软件包',
  Ecosystem: '生态系统',
  Manifest: '清单',
  Severity: '严重性',
  Scope: '范围',
  'Closed as': '关闭原因',
  Location: '位置',
  Provider: '提供程序',
  Resolution: '处理结果',
  'Secret Type': '机密类型',
  Validity: '有效性',
  Bypassed: '已绕过',
  Campaign: '活动',
  Sort: '排序'
}

const FILTER_OPERATORS: Readonly<Record<string, string>> = {
  IsOneOf: '属于其中之一',
  IsNotOneOf: '不是以下之一',
  Is: '是',
  IsNot: '不是',
  EqualTo: '等于',
  GreaterThan: '大于',
  GreaterThanOrEqualTo: '大于或等于',
  LessThan: '小于',
  LessThanOrEqualTo: '小于或等于',
  Between: '介于'
}

function filterName(map: Readonly<Record<string, string>>, name: string): string {
  return Object.hasOwn(map, name) ? map[name]! : name
}

function filterDescription(description: string): string {
  const match = /^([^,]+), ([^,]+),(.*)$/.exec(description)
  if (!match) return description
  const [, field, operator, value] = match
  return `${filterName(FILTER_FIELDS, field!)}，${filterName(FILTER_OPERATORS, operator!)}，${value}`
}

/** 搜索建议的读屏说明；只维护当前语言的译文。 */
const FILTER_SUGGESTION_ARIA = [
  ['Relationship, Filter, Filter by the dependency relationship', '关系，筛选器，按依赖关系筛选'],
  [
    'EPSS percentage, Filter, Filter by the likelihood that a vulnerability will be exploited',
    'EPSS 百分比，筛选器，按漏洞被利用的可能性筛选'
  ],
  ['Assignee, Filter, The assignee of the item', '受理人，筛选器，项的受理人'],
  ['Topic, Filter, Filter by repository topic', '主题，筛选器，按存储库主题筛选'],
  [
    'Vulnerability scope, Filter, Filter by the repository visibility associated with the vulnerability',
    '漏洞范围，筛选器，按与漏洞关联的存储库可见性筛选'
  ],
  ['Exclude', '排除']
] as const

/**
 * Dependabot 警报：列表（筛选、提示、禁用 / 刷新状态）、详情（React 局部组件）、
 * 消除原因、可达性分析、安全更新。
 * 筛选框自动补全里的取值提示（fix-started, no-bandwidth… / package-name 等）是要输入的筛选值，不翻译。
 */
export default {
  ignore: [DEPENDABOT_FIXED_PACKAGE_LABEL_SELECTOR],
  attributeRules: FILTER_SUGGESTION_ARIA.map(
    ([source, cn]) => [DEPENDABOT_FILTER_SUGGESTION_SELECTOR, 'aria-label', new RegExp(`^${source}$`), cn] as const
  ),
  static: {
    // 列表
    'Search all Dependabot alerts': '搜索所有 Dependabot 警报',
    'Search Dependabot alerts': '搜索 Dependabot 警报',
    'Search or filter alerts': '搜索或筛选警报',
    'No open alerts': '没有未解决的警报',
    'No closed alerts': '没有已关闭的警报',
    'There are no closed Dependabot alerts for this repository.': '此存储库没有已关闭的 Dependabot 警报。',
    'There are no open Malware alerts for this repository.': '此存储库没有未解决的恶意软件警报。',
    'There are no closed Malware alerts for this repository.': '此存储库没有已关闭的恶意软件警报。',
    'Dependabot could not run Bun to update your dependencies due to a configuration error':
      'Dependabot 因配置错误而无法运行 Bun 更新依赖项',
    'Please review your Bun setup. Dependabot encountered the following error when running it:':
      '请检查 Bun 设置。Dependabot 运行 Bun 时遇到以下错误：',
    'There are no open Dependabot alerts for this repository.': '此存储库没有未解决的 Dependabot 警报。',
    Manifest: '清单',
    'Manifest path': '清单路径',
    'Most important': '最重要',
    Runtime: '运行时',
    'Patch available': '有补丁',
    'Vulnerable function': '存在漏洞的函数',
    Reachable: '可达',
    'Potentially reachable': '可能可达',
    '• Detected in': '• 检测于',
    'Detected in': '检测于',
    'Alert settings': '警报设置',
    'Manage repository vulnerability settings': '管理存储库漏洞设置',
    'Manage account notification settings': '管理帐户通知设置',
    'Manage account notifications': '管理帐户通知',
    'Manage Advanced Security': '管理高级安全',
    'More Dependabot options': '更多 Dependabot 选项',
    'Manage Dependabot rules': '管理 Dependabot 规则',
    'Dependabot rules': 'Dependabot 规则',
    'Auto-triage rules': '自动分类规则',
    'Refresh Dependabot alerts': '刷新 Dependabot 警报',
    "Reprocess your project's current dependency files.": '重新处理项目当前的依赖文件。',
    'Reprocess your project’s current dependency files.': '重新处理项目当前的依赖文件。',
    'Refresh queued, it may take several minutes to see changes reflected in your alerts.':
      '已加入刷新队列，警报可能需要几分钟才会反映更改。',
    'Refreshed recently, available again in about 1 hour.': '最近已刷新，约1小时后可再次刷新。',
    'Welcome to Dependabot alerts!': '欢迎使用 Dependabot 警报！',
    "Dependabot alerts track security vulnerabilities that apply to your repository's dependencies.":
      'Dependabot 警报跟踪影响存储库依赖项的安全漏洞。',
    'Dependabot alerts track security vulnerabilities that apply to your repository’s dependencies.':
      'Dependabot 警报跟踪影响存储库依赖项的安全漏洞。',
    "Dependabot alerts track security vulnerabilities that apply to your repository's dependencies. As alerts are created, they’ll appear here.":
      'Dependabot 警报跟踪影响存储库依赖项的安全漏洞。创建的警报会显示在这里。',
    "Dependabot alerts track security vulnerabilities that apply to your repository's dependencies. As alerts are created, they'll appear here.":
      'Dependabot 警报跟踪影响存储库依赖项的安全漏洞。创建的警报会显示在这里。',
    'Dependabot alerts track security vulnerabilities that apply to your repository’s dependencies. As alerts are created, they’ll appear here.':
      'Dependabot 警报跟踪影响存储库依赖项的安全漏洞。创建的警报会显示在这里。',

    // 未启用：To receive …, you must first enable Dependabot alerts in <this repository’s settings>.
    'Dependabot alerts are disabled.': 'Dependabot 警报已禁用。',
    'To receive Dependabot alerts, you must first enable Dependabot alerts in': '要接收 Dependabot 警报，须先启用 Dependabot 警报，前往',
    'Malware alerts are disabled.': '恶意软件警报已禁用。',
    'To receive Malware alerts, you must first enable Malware alerts in': '要接收恶意软件警报，须先启用恶意软件警报，前往',
    'this repository’s settings': '此存储库的设置',
    "this repository's settings": '此存储库的设置',

    // 自动消除、自动分类横幅
    'Ignore the false alarms': '忽略误报',
    'To help you focus on the alerts that matter, Dependabot now proactively dismisses low impact alerts. These alerts may only have limited effects (e.g. long-running builds or tests) or are unlikely to be exploitable.':
      '为帮助你专注于重要的警报，Dependabot 现在会主动消除低影响警报。这些警报的影响可能有限（例如长时间运行的构建或测试）或不太可能被利用。',
    'learn more about auto-dismissing alerts.': '了解自动消除警报。',
    'Auto-triage your alerts': '自动分类警报',
    'Control how Dependabot opens pull requests, ignores false positives and snoozes alerts. Rules can be enforced at the organization level. Free for open source and available for private repos through':
      '控制 Dependabot 如何创建拉取请求、忽略误报和暂停警报。规则可在组织级别强制实施。对开源项目免费且私有存储库可通过',
    'Learn more about auto-triage': '了解自动分类',

    // 搜索与筛选
    'CVE exploitation likelihood. `n`, `>n`, `<n`, `>=n`, `<=n`, or range `n..n`, where `n` is a number from 0.0 to 1.0':
      'CVE 被利用的可能性。`n`、`>n`、`<n`、`>=n`、`<=n` 或范围 `n..n`，其中 `n` 为 0.0 到 1.0 之间的数字',
    'Filter by resolution': '按处理结果筛选',
    'Filter by closed as': '按关闭原因筛选',
    'Clear resolution': '清除处理结果筛选器',
    'Filter by packages': '按软件包筛选',
    'Filter by package': '按软件包筛选',
    'Clear package filter': '清除软件包筛选器',
    'Clear ecosystem filter': '清除生态系统筛选器',
    'Filter by manifest': '按清单筛选',
    'Clear manifest filter': '清除清单筛选器',
    'Dismiss Alerts': '消除警报',
    'Select a reason to dismiss': '选择消除原因',
    'Clear current search filters.': '清除当前搜索筛选器。',
    // 提示：Add <code>-has:patch</code> to see alerts without an available fix.
    'to see alerts without an available fix.': '可查看没有可用修复的警报。',
    'to see alerts with calls to vulnerable functions.': '可查看调用了存在漏洞函数的警报。',
    'See auto-dismissed alerts with': '使用以下条件查看自动消除的警报',
    'Find alerts on your dev dependencies using': '使用以下条件查找开发依赖项的警报',

    // 消除原因
    'A fix has already been started': '已开始修复',
    'No bandwidth to fix this': '无暇修复',
    'Risk is tolerable to this project': '此项目可容忍该风险',
    'This alert is inaccurate or incorrect': '此警报不准确或有误',
    'Vulnerable code is not actually used': '实际未使用存在漏洞的代码',

    // 详情页头部：dismissed by <用户> <时间>
    'dismissed by': '消除者',
    'auto-dismissed by': '自动消除者',
    'to assign Dependabot alerts in this repository.': '以在此存储库中分配 Dependabot 警报。',

    // 修复建议与错误
    // The latest possible version that can be installed is <版本> because of the following conflicting dependency:
    'The latest possible version that can be installed is': '可安装的最新版本为',
    'because of the following conflicting dependency:': '，原因是存在以下冲突的依赖项：',
    'because of the following conflicting dependencies:': '，原因是存在以下冲突的依赖项：',
    'The earliest fixed version is': '最早的修复版本为',
    'about troubleshooting Dependabot errors': '关于排查 Dependabot 错误',
    'Learn more about troubleshooting Dependabot errors': '了解如何排查 Dependabot 错误',
    // Transitive dependency <软件包> is introduced via <软件包>
    'is introduced via': '引入自',
    'or later. For example:': '或更高版本。例如：',
    'Update logs': '更新日志',

    // 安全更新
    'Create Dependabot security update': '创建 Dependabot 安全更新',
    'Review security update': '审查安全更新',
    'Dependabot is creating a security update to fix': 'Dependabot 正在创建安全更新以修复',
    'Merging this pull request would fix': '合并此拉取请求将修复',
    'Learn more about Dependabot security updates': '了解 Dependabot 安全更新',
    'Transitive dependency': '传递依赖',
    'Direct dependency': '直接依赖',
    'Related alerts': '相关警报',
    'Copy Package': '复制软件包',
    'Copy Affected versions': '复制受影响的版本',
    'Copy Patched version': '复制已修补的版本',

    // 可达性分析：Prioritize this alert with signals like <severity>, <EPSS score>, or <…>.
    'Vulnerability metadata': '漏洞元数据',
    'Prioritize this alert with signals like': '可借助以下信号确定此警报的优先级',
    'whether the code is deployed to production': '代码是否已部署到生产环境',
    'Your code reaches the vulnerable function.': '你的代码会调用存在漏洞的函数。',
    "Analysis couldn't confirm whether your code reaches the vulnerable function.": '分析无法确认你的代码是否会调用存在漏洞的函数。',
    "We couldn't determine reachability because of an error on our side. We're continually improving reachability analysis, so you should see fewer of these errors over time.":
      '因我们这边出错而无法确定可达性。可达性分析在持续改进，此类错误会逐渐减少。',
    "We'll try again tomorrow as long as reachability analysis is enabled for this repository.":
      '我们会在此存储库启用可达性分析的前提下于明天重试。',
    'Reachability analysis needs a lockfile to know which version of this package is installed. Commit a lockfile to receive reachability results.':
      '可达性分析需要锁定文件来确定已安装的软件包版本。提交锁定文件即可获得可达性结果。',
    "Reachability can't be checked because GitHub hasn't identified which functions contain this vulnerability. When that information is added, this alert will be analyzed automatically.":
      '因 GitHub 尚未确定哪些函数包含此漏洞而无法检查可达性。补充该信息后，将自动分析此警报。',
    "We didn't find a call to the vulnerable function in this manifest's directory, but we found a call in another directory in your repository.":
      '此清单所在目录中未发现对存在漏洞函数的调用，但在存储库的其他目录中发现了调用。',
    "Right now, reachability analysis supports only JavaScript and TypeScript languages, so this alert wasn't analyzed.":
      '可达性分析目前仅支持 JavaScript 和 TypeScript，因此未分析此警报。',
    "Reachability analysis didn't complete, so call paths aren't available.": '可达性分析未完成，调用路径不可用。',
    'About reachability': '关于可达性',
    // … from the public npm registry and from <private registries configured for Dependabot>.
    'Reachability analysis supports dependencies from the public npm registry and from': '可达性分析支持的依赖项来自公共 npm 注册表以及',
    'private registries configured for Dependabot': '为 Dependabot 配置的私有注册表',
    // The <reachability analysis run> for this repository reached its time limit …
    'reachability analysis run': '可达性分析运行',
    'for this repository reached its time limit before it finished checking this alert. Each run reuses the work earlier runs completed, so a later run might finish checking it.':
      '在此存储库中完成此警报的检查前已达到时间上限。每次运行都会复用之前已完成的工作，后续运行可能会完成检查。',
    "The reachability analysis run for this repository reached its time limit before it finished checking this alert. Each run reuses the work earlier runs completed, so a later run might finish checking it. We'll try again tomorrow as long as reachability analysis is enabled for this repository.":
      '此存储库的可达性分析运行在完成此警报检查前已达到时间上限。每次运行都会复用之前已完成的工作，后续运行可能会完成检查。我们会在此存储库启用可达性分析的前提下于明天重试。',
    // A call that chooses its function at runtime, such as <code>obj[name]()</code>, could reach …
    'A call that chooses its function at runtime, such as': '在运行时才确定调用目标的调用，例如',
    ", could reach the vulnerable function. The call is in your code or in one of your dependencies. Analysis reads code without running it, so it can't tell which function the call chooses.":
      '，可能会调用存在漏洞的函数。该调用位于你的代码或某个依赖项中。分析只读取代码而不运行，因此无法判断该调用会选择哪个函数。',
    ', could reach the vulnerable function. The call is in your code or in one of your dependencies. Analysis reads code without running it, so it can’t tell which function the call chooses.':
      '，可能会调用存在漏洞的函数。该调用位于你的代码或某个依赖项中。分析只读取代码而不运行，因此无法判断该调用会选择哪个函数。',

    // 导出 CSV 报告
    'Export CSV': '导出 CSV',
    'Generating your report. Stay on this page to automatically download the report.': '正在生成报告。停留在此页面将自动下载报告。',
    "Your report is being generated. You will receive an email when it's ready. Stay on this page to automatically download the report.":
      '正在生成报告。完成后将通过电子邮件通知你。停留在此页面将自动下载报告。',
    'Your report is being generated. You will receive an email when it’s ready. Stay on this page to automatically download the report.':
      '正在生成报告。完成后将通过电子邮件通知你。停留在此页面将自动下载报告。',
    "We couldn't generate your report. Please try again later. If the problem persists, please contact support.":
      '无法生成报告。请稍后重试。如果问题仍然存在，请联系支持。',
    'We couldn’t generate your report. Please try again later. If the problem persists, please contact support.':
      '无法生成报告。请稍后重试。如果问题仍然存在，请联系支持。',
    'Your report is ready and the download has started.': '报告已就绪且已开始下载。',
    'Your report is ready and the download has started. An email with the report has also been sent to you.':
      '报告已就绪且已开始下载。报告也已通过电子邮件发送给你。',
    'Something went wrong while exporting your data. Please try again later. If the problem persists, please contact support.':
      '导出数据时出错。请稍后重试。如果问题仍然存在，请联系支持。'
  },
  scoped: {
    'Prioritize alerts with reachability analysis': '使用可达性分析确定警报优先级',
    'Turn on reachability analysis in your Code Security settings to see which vulnerable dependencies your code actually calls.':
      '在代码安全设置中启用可达性分析，查看代码实际调用了哪些存在漏洞的依赖项。',
    'Enable reachability': '启用可达性分析',
    // 其他区域也出现的同形文字，本区域内单独生效
    'Vulnerability found in your code': '在你的代码中发现漏洞',
    'Dependabot security updates': 'Dependabot 安全更新',
    'Dependabot version updates': 'Dependabot 版本更新',
    'No options available': '没有可用选项',
    'No options found': '未找到选项',
    'More options are available.': '还有更多选项。',
    'Runtime dependency': '运行时依赖项',
    'Development dependency': '开发依赖项',
    EPSS: 'EPSS 评分',
    On: '位于',
    bot: '机器人',
    severity: '严重性',
    'Opt out': '退出',
    // … available for private repos through <GitHub Advanced Security.>
    'GitHub Advanced Security.': 'GitHub 高级安全使用。',
    'Closed as': '关闭原因',
    fixed: '已修复',
    Opened: '打开于',
    // dependabot opened this <时间>
    'opened this': '打开于',
    'View logs': '查看日志',
    'Filter values': '筛选值',
    'Signed-in user': '已登录用户'
  },
  contextual: [
    ['[role="dialog"]', ADVANCED_FILTER_LABEL],
    ['.advanced-filter-dialog-content', FILTER_FIELDS],
    ['[data-telemetry-action="shared.filter.select_operator"] [data-component="ActionList.Item.Label"]', ADVANCED_FILTER_LABEL],
    // 关闭原因菜单的可见名称与真实查询值分离；query / data-id 以及查询建议回显均不改写。
    [
      DEPENDABOT_RESOLUTION_LABEL_SELECTOR,
      {
        'Fix started': '已开始修复',
        'No bandwidth': '无暇修复',
        'Tolerable risk': '风险可容忍',
        Inaccurate: '不准确',
        'Not used': '未使用',
        Fixed: '已修复',
        'Auto-dismissed': '已自动消除'
      }
    ],
    [
      ':is([data-telemetry-action="shared.filter.select_qualifier"], [data-telemetry-action="shared.filter.add_filter"])[data-component="ActionList.Item"] [data-component="ActionList.Item.Label"]',
      FILTER_LABEL
    ],
    [`${DEPENDABOT_FILTER_SUGGESTION_SELECTOR} [data-component="ActionList.Item.Label"]`, FILTER_LABEL]
  ],
  regexp: [
    [/^Delete filter (\d+): (.+)$/, (_, number, description) => `删除筛选器 ${number}：${filterDescription(description)}`],
    [
      /^(.+), (Qualifier|Operator) (\d+)$/,
      (_, name, type, number) =>
        `${filterName(type === 'Qualifier' ? FILTER_FIELDS : ADVANCED_FILTER_LABEL, name)}，${type === 'Qualifier' ? '限定符' : '运算符'} ${number}`
    ],
    [/^Enter a (text|number)$/, (_, type) => (type === 'text' ? '输入文本' : '输入数字')],
    [/^Dependabot alert #([0-9]+)$/, 'Dependabot 警报 #$1'],
    // 列表条目：#38 opened 3 days ago • Detected in …
    [/^#(\d+) (opened|fixed|dismissed|auto-dismissed|closed|reopened)$/, (_, number, action) => `#${number} ${LIST_ACTION[action]}`],
    // 详情页修复建议
    [/^Upgrade (\S+) to fix (\d+) Dependabot alerts? in (\S+)$/, '升级 $1 以修复 $3 中的 $2 个 Dependabot 警报'],
    // 警报数量、清单路径是链接时，软件包名仍在前缀文本内。
    [/^Upgrade (\S+) to fix$/, '升级 $1 以修复'],
    [/^Upgrade (\S+) to version (\S+) or later\. For example:$/, '将 $1 升级到 $2 或更高版本。例如：'],
    // 目标版本单独包在 text-mono span 内。
    [/^Upgrade (\S+) to version$/, '将 $1 升级到'],
    [/^Dependabot cannot update (\S+) to a non-vulnerable version$/, 'Dependabot 无法将 $1 更新到无漏洞的版本'],
    // 安全更新进度：Dependabot is creating a security update to fix <3 Dependabot alerts> on …
    [/^([\d,]+) Dependabot alerts?$/, '$1 个 Dependabot 警报'],
    // 侧栏可达性标记的 aria-label（原文无引号）
    [
      /^Filter alerts by (Reachable|Potentially reachable|Unreachable|Unavailable) reachability$/,
      (_, title) => `筛选可达性为${REACHABILITY[title]}的警报`
    ],
    // 列表中软件包名和生态名与前缀位于同一个文本节点。
    [/^Detected in ([^\s()]+) \(([^()]+)\)$/, '检测于 $1 ($2)'],
    [/^Started generating a security update for (\S+)\.$/, '已开始为 $1 生成安全更新。'],
    [/^Creating a security update for (\S+)$/, '正在为 $1 创建安全更新'],
    [
      /^Dependabot is creating a security update to fix ([\d,]+) Dependabot alerts? on (\S+) in (\S+)\.$/,
      'Dependabot 正在创建安全更新以修复 $3 中 $2 的 $1 个 Dependabot 警报。'
    ]
  ],
  // 被元素拆开的整句；整句未命中时由 static 的片段兜底
  inline: [
    // 创建按钮把品牌名包在 hide-sm 元素里。
    ['Create {} security update', '创建 {} 安全更新'],
    ['Started generating a security update for {}.', '已开始为 {} 生成安全更新。'],
    ['Creating a security update for {}', '正在为以下软件包创建安全更新 {}'],
    // 警报数、软件包名和清单路径可分别是链接 / 行内元素，槽位顺序保持不变。
    ['Dependabot is creating a security update to fix {} on {} in {}.', 'Dependabot 正在创建安全更新以修复 {}，涉及软件包 {}，位于 {}。'],
    // 普通包名 / 路径捕获排除引擎的两个私用槽位字符，避免吞入其他元素。
    [
      /^Dependabot is creating a security update to fix\{\}on ([^\s\uE000\uE001]+) in ([^\s\uE000\uE001]+)\.$/,
      'Dependabot 正在创建安全更新以修复 {}，涉及软件包 $1，位于 $2。'
    ],
    [
      /^Dependabot is creating a security update to fix ([\d,]+) Dependabot alerts? on\{\}in ([^\s\uE000\uE001]+)\.$/,
      'Dependabot 正在创建安全更新以修复 $1 个 Dependabot 警报，涉及软件包 {}，位于 $2。'
    ],
    [
      /^Dependabot is creating a security update to fix ([\d,]+) Dependabot alerts? on ([^\s\uE000\uE001]+) in\{\}\.$/,
      'Dependabot 正在创建安全更新以修复 $1 个 Dependabot 警报，涉及软件包 $2，位于 {}。'
    ],
    [
      /^Dependabot is creating a security update to fix\{\}on\{\}in ([^\s\uE000\uE001]+)\.$/,
      'Dependabot 正在创建安全更新以修复 {}，涉及软件包 {}，位于 $1。'
    ],
    [
      /^Dependabot is creating a security update to fix\{\}on ([^\s\uE000\uE001]+) in\{\}\.$/,
      'Dependabot 正在创建安全更新以修复 {}，涉及软件包 $1，位于 {}。'
    ],
    [
      /^Dependabot is creating a security update to fix ([\d,]+) Dependabot alerts? on\{\}in\{\}\.$/,
      'Dependabot 正在创建安全更新以修复 $1 个 Dependabot 警报，涉及软件包 {}，位于 {}。'
    ],
    // 停用提示的设置链接：把“在设置中”放到“启用”之前，同时保留原链接
    ['To receive Malware alerts, you must first enable Malware alerts in {}.', '要接收恶意软件警报，请先在{}中启用恶意软件警报。'],
    // 可达性分析：Prioritize this alert with signals like <a>severity</a>, <a>EPSS score</a>, or <a>…</a>.
    ['Prioritize this alert with signals like {}, {}, or {}.', '可借助{}、{}或{}等信号确定此警报的优先级。']
  ]
} satisfies PageDictionary

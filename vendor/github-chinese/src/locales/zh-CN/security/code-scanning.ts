import type { PageDictionary } from '../../../core/types'

/** AI 扫描类型（提示文案里的 {scanName}） */
const SCAN_NAME: Readonly<Record<string, string>> = {
  'standard scan': '标准扫描',
  'deep scan': '深度扫描'
}

/** Trivy 标准结果六行中的严重性；规则技术标签不查此表。 */
const TRIVY_SEVERITY: Readonly<Record<string, string>> = {
  UNKNOWN: '未知',
  LOW: '低',
  MEDIUM: '中',
  HIGH: '高',
  CRITICAL: '严重'
}

/**
 * 代码扫描：列表（筛选、空状态、提示、工具按钮、AI 扫描）、工具状态页、
 * 警报详情（React 局部组件）、受影响分支、开发区、自动修复。
 */
export default {
  static: {
    // 列表与工具状态
    "There aren't any code scanning alerts yet": '暂无代码扫描警报',
    'There aren’t any code scanning alerts yet': '暂无代码扫描警报',
    "As alerts are created, they'll appear here.": '创建的警报会显示在这里。',
    'As alerts are created, they’ll appear here.': '创建的警报会显示在这里。',
    'This snippet is too large to be displayed. This may be because it is minified.': '此代码片段过大，无法显示。可能是因为它经过了压缩。',
    'Automatically detect vulnerabilities in your code.': '自动检测代码中的漏洞。',
    // Configure tools … Learn more about <Code Scanning>
    'Configure tools that integrate with Code Scanning to keep the quality of your code under control. Learn more about':
      '配置与代码扫描集成的工具以控制代码质量。了解',
    'Add tool': '添加工具',
    'Configure scanning tool': '配置扫描工具',
    'Tool status': '工具状态',
    'Code scanning tool status': '代码扫描工具状态',
    Tools: '工具',
    'All tools are working as expected': '所有工具运行正常',
    'Sorry, something went wrong loading this data': '加载此数据时出错',
    'All tools working correctly': '所有工具运行正常',
    'Loading tools': '正在加载工具',
    'Manage tools': '管理工具',
    'Tools, failed to load tool status': '工具，加载工具状态失败',
    'Tools, one or more tools failed': '工具，一个或多个工具失败',
    'Tools, one or more tools have warnings': '工具，一个或多个工具有警告',
    'Run completed with warnings': '运行完成但有警告',
    'Last run failed': '上次运行失败',
    'Last run succeeded': '上次运行成功',
    'Last run cancelled': '上次运行已取消',
    'Run in progress': '正在运行',
    'No code scanning alerts here!': '这里没有代码扫描警报！',
    'Looking good!': '一切正常！',
    'No new code scanning alerts.': '没有新的代码扫描警报。',
    'Keep up the good work!': '继续保持！',
    'No code scanning alerts found.': '未找到代码扫描警报。',
    'All alerts are resolved.': '所有警报均已解决。',
    "We'll keep watching out for new ones.": '我们会继续关注新的警报。',
    'We’ll keep watching out for new ones.': '我们会继续关注新的警报。',
    'Detected by': '检测工具',
    'CodeQL is reporting errors.': 'CodeQL 报告了错误。',
    Rule: '规则',
    'Rule ID': '规则 ID',
    Precision: '精确度',
    'Security severity': '安全严重性',
    Recommendation: '建议',
    Example: '示例',
    'Show paths': '显示路径',
    'Generate fix': '生成修复',
    'Generating fix': '正在生成修复',
    'Commit to new branch': '提交到新分支',
    Warning: '警告',

    // 搜索框自动补全的限定词说明
    'filter by open/closed state': '按未解决/已关闭状态筛选',
    'filter by tool': '按工具筛选',
    'filter by branch name': '按分支名称筛选',
    'filter by pr number': '按 PR 编号筛选',
    'filter by ref (e.g. branches/tags)': '按引用筛选（例如分支/标签）',
    'filter by rule': '按规则筛选',
    'filter by rule tag': '按规则标签筛选',
    'filter by severity': '按严重性筛选',
    'only show alerts in application code': '仅显示应用程序代码中的警报',
    'Only show alerts in application code': '仅显示应用程序代码中的警报',
    'filter by closure reason': '按关闭原因筛选',
    'filter by file path (e.g. lib/crypto or *_test.js)': '按文件路径筛选（例如 lib/crypto 或 *_test.js）',
    'filter by language': '按语言筛选',
    'filter by assignee': '按受理人筛选',
    'filter by presence of a property': '按属性存在筛选',
    'filter by absence of a property': '按属性缺失筛选',
    'Filter by tool': '按工具筛选',
    'Filter by branch': '按分支筛选',
    'Filter by rule': '按规则筛选',
    'Filter rules': '筛选规则',
    'Open alerts': '未解决的警报',
    'Closed alerts': '已关闭的警报',
    'All dismissed': '所有已消除',
    'has no assignee': '没有受理人',
    'has no tracking links': '没有跟踪链接',
    'has an assignee': '有受理人',
    'no tracking links': '没有跟踪链接',
    'has tracking links': '有跟踪链接',
    'has a deployment': '有部署',
    'No issues found': '未找到议题',
    'Try changing your search term or selecting a different repository.': '请尝试更换搜索词或选择其他存储库。',

    // 列表底部提示
    'You can run CodeQL locally from the command line.': '可以从命令行在本地运行 CodeQL。',
    'You can run CodeQL locally using Visual Studio Code.': '可以使用 Visual Studio Code 在本地运行 CodeQL。',
    // CodeQL queries are developed by an open-source coalition called the <GitHub Security Lab>.
    'CodeQL queries are developed by an open-source coalition called the': 'CodeQL 查询由以下开源联盟开发',
    // 团队名由英文普通词构成，按产品名规则译出
    'GitHub Security Lab': 'GitHub 安全实验室',
    'The libraries and queries that power CodeQL are open-source.': '支持 CodeQL 的库和查询是开源的。',
    'You can upload code scanning analyses from other third-party tools using GitHub Actions.':
      '可以使用 GitHub 操作上传其他第三方工具的代码扫描分析。',
    'You can configure CodeQL to run with additional queries.': '可以配置 CodeQL 运行其他查询。',

    // 工具状态页
    'Scanned files': '已扫描的文件',
    'Loading scanned files information .': '正在加载已扫描文件的信息。',
    'Loading scanned files information.': '正在加载已扫描文件的信息。',
    'Loading scanned files information': '正在加载已扫描文件的信息',
    'loading...': '正在加载...',
    'View configuration': '查看配置',
    'Toggle more details': '展开或收起详细信息',
    'Query suite': '查询套件',
    'Download language CSV report': '下载语言 CSV 报告',
    'Setup types': '设置类型',
    'Setup type': '设置类型',
    '· Last scan': '· 上次扫描',
    'View setup type': '查看设置类型',
    'This setup is working as expected.': '此设置运行正常。',
    'This configuration is working as expected.': '此配置运行正常。',
    'First scan': '首次扫描',
    'Push to': '推送到',
    'Pull request to': '拉取请求到',
    'Download list of rules used': '下载所用规则列表',
    'Tool version': '工具版本',

    // AI 扫描
    'AI scan': 'AI 扫描',
    'Deep AI Scan': '深度 AI 扫描',
    'AI scan options': 'AI 扫描选项',
    'AI scan type': 'AI 扫描类型',
    'Manage AI scan settings': '管理 AI 扫描设置',
    'AI scan, one or more scans failed': 'AI 扫描，一项或多项扫描失败',
    'AI scan, one or more scans cancelled': 'AI 扫描，一项或多项扫描已取消',
    'AI scan in progress': 'AI 扫描正在进行',
    'Deep scan': '深度扫描',
    'Cancelling Deep scan': '正在取消深度扫描',
    'Cancelling deep scan': '正在取消深度扫描',
    'Deep scan in progress · Click to stop': '深度扫描正在进行 · 单击停止',
    'Stopping deep scan': '正在停止深度扫描',
    'Deep scan in progress': '深度扫描正在进行',
    'Deep scan is running': '深度扫描正在运行',
    'Start deep scan': '开始深度扫描',
    'Starting deep scan': '正在启动深度扫描',
    'Cancel deep scan': '取消深度扫描',
    'How deep scans work': '深度扫描的工作原理',
    'about deep scans': '关于深度扫描',
    'Deep scans can consume significant time, compute resources, and AI credits. Results appear only after completing a deep scan.':
      '深度扫描可能消耗大量时间、计算资源和 AI 额度，结果仅在扫描完成后显示。',
    'Canceling will lose any progress made so far.': '取消将丢失目前的全部进度。',
    'Continue scan': '继续扫描',
    'Cancel scan': '取消扫描',
    // Advanced AI security scan on <分支>. Powered by MDASH. Scans may take over an hour …
    'Advanced AI security scan on': '对以下分支进行高级 AI 安全扫描',
    '. Scans can consume a large number of AI credits. Powered by MDASH.': '。扫描可能消耗大量 AI 额度。由 MDASH 提供支持。',
    '. Scans may take over an hour and consume a large number of AI credits. Powered by MDASH.':
      '。扫描可能耗时超过一小时并消耗大量 AI 额度。由 MDASH 提供支持。',
    '. Powered by MDASH. Scans may take over an hour and consume a large number of AI credits.':
      '。由 MDASH 提供支持。扫描可能耗时超过一小时并消耗大量 AI 额度。',
    // Full-repo AI-powered security scan on <分支>. Available for any programming language.
    'Full-repo AI-powered security scan on': '对以下分支进行基于 AI 的全存储库安全扫描',
    'Standard scan': '标准扫描',
    'Standard scan in progress': '标准扫描正在进行',
    'Start standard scan': '开始标准扫描',
    'Standard scan completed': '标准扫描已完成',
    'Standard scan failed': '标准扫描失败',
    'Standard scan cancelled': '标准扫描已取消',
    '. Available for any programming language.': '。适用于任何编程语言。',
    'Enable Actions for this repository to run standard scans.': '为此存储库启用操作以运行标准扫描。',
    'Enable Actions for this repository to run deep scans.': '为此存储库启用操作以运行深度扫描。',
    // There are no AI credits … See <GitHub Advanced Security license billing> for more information …
    'There are no AI credits available to start an AI scan. This may be because the budget has been exceeded or because metered billing has not been set up by the repository owner. See':
      '没有可用于启动 AI 扫描的 AI 额度。可能是预算已超出或存储库所有者尚未设置按流量计费。请参阅',
    'for more information about how AI-powered scans are billed.': '了解 AI 扫描的计费方式。',
    'Before you can start an AI scan, you need to pick a "Usage billed to" option in your':
      '启动 AI 扫描前，需要在以下设置中选择“使用量计费对象”',
    'Scan progress': '扫描进度',
    'Scan in progress': '扫描正在进行',
    'Scan is running': '扫描正在运行',
    'Starting scan': '正在启动扫描',
    'Start scan': '开始扫描',
    Scanning: '扫描中',
    'Failed to stop scan': '停止扫描失败',
    'You don’t have permission to run this scan': '你无权运行此扫描',
    "You don't have permission to run this scan": '你无权运行此扫描',
    'Analyzing code': '正在分析代码',
    'Scanning functions': '正在扫描函数',
    'Validating findings': '正在验证发现',
    'Preparing results': '正在准备结果',
    'Preparing scan': '正在准备扫描',
    'Preparing source code': '正在准备源代码',
    'Scanning code': '正在扫描代码',
    'Processing results': '正在处理结果',
    'Pending cancellation': '等待取消',
    Interrupted: '已中断',
    'Not started': '未开始',
    'Scan failed to start': '扫描启动失败',
    'Last scan completed': '上次扫描已完成',
    'Last scan failed to complete': '上次扫描未能完成',
    'Last scan was cancelled': '上次扫描已取消',
    'See job': '查看作业',
    'View job': '查看作业',
    'View results': '查看结果',
    'Started:': '开始时间：',
    'Last run:': '上次运行：',
    ', completed:': '，完成时间：',
    ', cancelled:': '，取消时间：',
    'Actions disabled': '操作已禁用',
    'Budget exceeded': '超出预算',
    'Customer selection required': '需要选择计费对象',
    'Scan failed to start, budget exceeded': '扫描启动失败，超出预算',
    'Scan failed to start, enable Actions': '扫描启动失败，请启用操作',
    'Scan failed to start, customer selection required': '扫描启动失败，需要选择计费对象',

    // 警报详情头部与侧栏
    '← Code scanning alerts': '← 代码扫描警报',
    'In pull request': '位于拉取请求',
    'On branch': '位于分支',
    'First detected in commit': '首次检测于提交',
    'Appeared in branch': '出现于分支',
    'Affected branches': '受影响的分支',
    'branches (not shown)': '个分支（未显示）',
    'First detected': '首次检测于',
    'No configurations analyzing': '没有正在分析的配置',
    // … If this was done by mistake, learn how to fix it by <rerunning a code scan analysis …>.
    'All configurations for the default branch have been deleted. If this was done by mistake, learn how to fix it by':
      '默认分支的所有配置均已删除。如果是误操作，可通过',
    'rerunning a code scan analysis to restore all alerts': '重新运行代码扫描分析以恢复所有警报',
    'Failed to load branches': '加载分支失败',
    'Only in Pull Request': '仅在拉取请求中',
    'Configurations analyzing': '正在分析的配置',
    'Deleting a configuration': '删除配置',
    'may have an impact on the status of other alerts on the same branch.': '可能会影响同一分支上其他警报的状态。',
    'All configurations deleted': '已删除所有配置',
    'Deleting all configurations will close this alert as fixed.': '删除所有配置会将此警报作为已修复关闭。',
    'The following configurations have reported this alert.': '以下配置报告了此警报。',
    'API upload': 'API 上传',
    'Delete configuration': '删除配置',
    'Changes to code scanning configurations saved. This might take a while to propagate.':
      '代码扫描配置更改已保存，可能需要一段时间才会生效。',

    // 自动修复
    // Speed up the remediation of this alert with <agentic autofix | Copilot Autofix for CodeQL>
    'Speed up the remediation of this alert with': '使用以下功能加快此警报的修复',
    'Speed up the remediation of this alert with agentic autofix': '使用智能体自动修复加快此警报的修复',
    'Copilot Autofix for CodeQL': 'CodeQL 的 Copilot 自动修复',
    'Agentic fixes use AI credits.': '智能体修复会消耗 AI 额度。',
    'Learn more about AI credit usage': '了解 AI 额度使用情况',
    'Agentic autofix': '智能体自动修复',
    // <Copilot> is creating a pull request…
    'is creating a pull request…': '正在创建拉取请求…',
    'is creating a pull request...': '正在创建拉取请求...',
    'created a pull request': '创建了拉取请求',
    'Failed to create pull request.': '创建拉取请求失败。',
    'Successfully assigned to Copilot to generate fixes for the selected alerts. Copilot will open a pull request.':
      '已分配给 Copilot 为所选警报生成修复。Copilot 将创建拉取请求。',
    'Copilot is already assigned': '已分配 Copilot',
    'You have reached your monthly limit for AI credits. Enable additional credits to get more usage.':
      '已达到本月 AI 额度上限。启用额外额度后可继续使用。',
    'GitHub Advanced Security license billing': 'GitHub 高级安全许可证计费',
    'AI usage, like scanning and fixing, is blocked by your organization.': '你的组织已禁止扫描、修复等 AI 用途。',
    'There are no AI credits available to start an agentic autofix. This may be because the budget has been exceeded or because metered billing has not been set up by the repository owner. See':
      '没有可用于启动智能体自动修复的 AI 额度。可能是预算已超出或存储库所有者尚未设置按流量计费。请参阅',
    'for more information about how agentic autofix is billed.': '了解智能体自动修复的计费方式。',
    'Before you can use agentic autofix, you need to pick a "Usage billed to" option in your Copilot settings.':
      '使用智能体自动修复前，需要在 Copilot 设置中选择“使用量计费对象”。',
    'Agentic autofix encountered an error and was unable to start working on the alert. This may be caused by a repository ruleset violation. See':
      '智能体自动修复出错且无法开始处理此警报。可能是违反了存储库规则集。请参阅',
    'granting bypass permissions for the agent': '为智能体授予绕过权限',
    'Manage rulesets': '管理规则集',
    'Agentic autofix encountered an error and was unable to start working on the alert. You have exceeded the maximum number of queued jobs. Please try again later.':
      '智能体自动修复出错且无法开始处理此警报。排队作业已超过上限。请稍后重试。',
    'Agentic autofix could not be started because you do not have access to Copilot.': '因你无权使用 Copilot 而无法启动智能体自动修复。',
    'Agentic autofix could not be started because Copilot cloud agent is not enabled for you or this repository. See':
      '因你或此存储库未启用 Copilot 云端智能体而无法启动智能体自动修复。请参阅',
    'Copilot cloud agent access management': 'Copilot 云端智能体访问管理',

    // 分支：在 GitHub Desktop 中打开 / 本地检出
    'Opening branch in GitHub Desktop...': '正在 GitHub 桌面版中打开分支...',
    // If nothing happens, make sure <GitHub Desktop> is installed and set up properly, then <try again>.
    // 整句见 inline，这里是整句未命中时的片段
    'If nothing happens, make sure': '如果没有反应，请确认',
    'is installed and set up properly, then': '已正确安装并设置，然后',
    'Run the following commands in your local clone.': '在本地克隆中运行以下命令。',
    'Checkout in your local repository': '在本地存储库中检出',
    'Closed and fixed alerts will not be included in this branch': '已关闭和已修复的警报不会包含在此分支中',
    'This commit will be co-authored by Copilot Autofix': '此提交将由 Copilot 自动修复共同署名',
    'Checkout locally': '本地检出',
    'Open branch with GitHub Desktop': '用 GitHub 桌面版打开分支',
    'Commit Copilot Autofix to a new branch': '将 Copilot 自动修复提交到新分支',
    'create a new branch': '创建新分支',

    // 开发区：Link a branch, pull request, or <create a new branch> to start working on this alert.
    'Link a branch, pull request, or': '链接分支、拉取请求，或',
    'to start working on this alert.': '以开始处理此警报。',
    'to start working this alert.': '以开始处理此警报。',
    'or link a branch or pull request to address this alert.': '或链接分支或拉取请求来处理此警报。',
    'No linked branches or pull requests.': '没有关联的分支或拉取请求。',
    'Link a branch or pull request': '链接分支或拉取请求',
    'Group selected': '已选择分组',
    'Pull request and branch search results': '拉取请求与分支搜索结果',
    'Unable to complete the search for pull requests and branches. Try a moment later.': '无法完成拉取请求与分支搜索。请稍后重试。',
    'Invalid item type': '无效的项类型'
  },
  scoped: {
    'on the default branch.': '后自动执行首次扫描。',
    'in configuration': '位于配置',
    'configuration was deleted in branch': '配置已删除于分支',
    mitigated: '已缓解',
    'on branch': '位于分支',
    'false positive': '误报',
    false_positive: '误报',
    security: '安全',
    vulnerability: '漏洞',
    correctness: '正确性',
    actions: '操作',
    // 前置短语后接分支链接；translateRaw 会保留原文结尾空格。
    // 其他区域也出现的同形文字，本区域内单独生效
    'Code Scanning': '代码扫描',
    Note: '注意',
    // CodeQL 内置规则名称和短说明；自定义扫描规则与任意结果内容不作通用翻译。
    'Unpinned tag for a non-immutable Action or reusable workflow': '非不可变操作或可复用工作流的标签未固定',
    'Using a mutable tag or branch for an Action or reusable workflow can lead to executing untrusted code through a supply chain attack.':
      '操作或可复用工作流使用可变标签或分支可能导致通过供应链攻击执行不受信任的代码。',
    'Application backup allowed': '允许应用程序备份',
    'Backups are allowed in this Android application.': '此 Android 应用程序允许备份。',
    'Remote property injection': '远程属性注入',
    'Missing origin verification in handler': '处理程序缺少来源验证',
    'Missing origin verification in `postMessage` handler': '`postMessage` 处理程序缺少来源验证',
    'Postmessage handler has no origin check.': 'postMessage 处理程序未检查消息来源。',
    'Improper Restriction of Operations within the Bounds of a Memory Buffe ...': '内存缓冲区边界内操作限制不当',
    'action functionality is already included by the runner: use gh release in a script step':
      '运行器已包含此操作的功能：请在脚本步骤中使用 gh release',
    'glob: glob: Denial of Service (DoS) via incomplete traversal cancellation': 'glob: glob: 遍历取消不完整导致拒绝服务 (DoS)',
    'minimatch: minimatch: Denial of Service via crafted glob pattern expansion': 'minimatch: minimatch: 特制 glob 模式展开导致拒绝服务',
    'Workflow does not contain permissions': '工作流未声明权限',
    'Bad HTML filtering regexp': 'HTML 过滤正则表达式不当',
    'Incomplete multi-character sanitization': '多字符净化不完整',
    'Incomplete URL substring sanitization': 'URL 子字符串净化不完整',
    'Replacement of a substring with itself': '将子字符串替换为其自身',
    'Incomplete regular expression for hostnames': '主机名正则表达式不完整',
    'Incomplete string escaping or encoding': '字符串转义或编码不完整',
    'DOM text reinterpreted as HTML': 'DOM 文本被重新解释为 HTML',
    'CWE-23 - Relative Path Traversal': 'CWE-23 - 相对路径遍历',
    'CWE-770 - Allocation of Resources Without Limits or Throttling': 'CWE-770 - 资源分配未设限或未限流',
    'This string may still contain <script, which may cause an HTML element injection vulnerability.':
      '此字符串可能仍包含 <script，这可能导致 HTML 元素注入漏洞。',
    'This does not escape backslash characters in the input.': '这不会转义输入中的反斜杠字符。',
    'A property name to write to depends on a user-provided value.': '要写入的属性名称取决于用户提供的值。',
    'A property name to write to depends on a': '要写入的属性名称取决于',
    'user-provided value': '用户提供的值',
    'is not supported by Copilot Autofix for CodeQL': '不受 CodeQL 的 Copilot 自动修复支持',
    'Uses Step': '使用步骤',
    Test: '测试',
    default: '默认',
    'at least': '至少',
    'View less': '收起',
    'Create a new branch': '创建新分支',
    'Something went wrong, please try again.': '出错了，请重试。',
    'Check the': '查看',
    'sort by': '排序依据',
    Tool: '工具',
    'Vue.js component': 'Vue.js 组件',
    'View source': '查看源代码',
    // 数据流路径：Source → Sink
    Source: '源',
    'Label: Source': '标签：源',
    Sink: '汇点',
    'Default setup': '默认设置',
    Configuration: '配置',
    Configurations: '配置',
    'Workflow runs failing': '工作流运行失败',
    'The most recent run for this workflow failed.': '此工作流最近一次运行失败。',
    'Actions workflow': '操作工作流',
    'View workflow': '查看工作流',
    'Workflow path': '工作流路径',
    Schedule: '计划',
    Extensions: '扩展',
    'last scan': '上次扫描',
    // #12 opened <时间> merges into <分支>；整句见 inline，这里是整句未命中时的片段
    'merges into': '合并到',
    See: '请参阅',
    Complete: '已完成',
    Failed: '失败',
    'In progress': '正在进行',
    Cancelling: '取消中',
    'Manage settings': '管理设置',
    'Branch name': '分支名称',
    'Commit message': '提交消息',
    'Extended description': '扩展描述',
    "What's next?": '下一步做什么？',
    'What’s next?': '下一步做什么？',
    'Sorry, something went wrong': '抱歉，出错了',
    "Sorry, we couldn't find this file in the repository.": '抱歉，在此存储库中找不到此文件。',
    'try again': '重试',
    Issue: '议题',
    // 「在 GitHub Desktop 中打开」对话框里的链接文字；产品名按用户规定译出
    'GitHub Desktop': 'GitHub 桌面版'
  },
  contextual: [
    [
      '.cs-message',
      {
        'is reinterpreted as HTML without escaping meta-characters.': '在未转义元字符的情况下被重新解释为 HTML。',
        'Folder downloads copy repository-controlled file paths directly into ZIP entry names. Git permits backslashes in filenames, so a repository can contain a name such as ....\\target that becomes a parent-directory path when interpreted by Windows ZIP extractors. Extracting the generated archive with an affected extractor can overwrite files outside the chosen destination.':
          '文件夹下载会将存储库控制的文件路径直接用作 ZIP 条目名称。Git 允许文件名包含反斜杠，因此存储库中可能存在 ....\\target 这样的名称，Windows ZIP 解压工具可能将其解释为指向父目录的路径。使用受影响的解压工具解压生成的压缩包时，可能覆盖所选目标目录之外的文件。',
        "The folder downloader reads each entire response into memory before checking the 500 MB total limit. A repository containing a very large Git LFS file can therefore exhaust the browser's memory when a user downloads its folder, and multiple files are fetched concurrently.":
          '文件夹下载器在检查 500 MB 总量限制之前，会先将每个响应完整读入内存。因此，如果存储库包含很大的 Git LFS 文件，用户下载其文件夹时可能耗尽浏览器内存，而且下载器还会并发获取多个文件。',
        'can be anywhere in the URL, and arbitrary hosts may come before or after it.':
          '可能出现在 URL 中的任意位置，其前后可能包含任意主机名。',
        "' can be anywhere in the URL, and arbitrary hosts may come before or after it.":
          "' 可能出现在 URL 中的任意位置，其前后可能包含任意主机名。"
      }
    ],
    // 同一卡片可重复出现带 details 位置弹窗的消息，不能把弹窗内容合并进诊断句。
    ['.cs-message', { 'This string, which is used as a regular expression': '此字符串在' }],
    ['.cs-message summary.code-scanning-related-location-summary', { here: '此处', 'DOM text': 'DOM 文本' }],
    // CodeQL 生成的诊断卡片；不对自定义扫描输出、构建日志或配置标识作通用翻译。
    [
      'toggle-message h4, toggle-message .cs-status-message',
      {
        'Low Java analysis quality': 'Java 分析质量较低',
        'Could not process some files due to syntax errors': '语法错误导致部分文件无法处理',
        'Failed to extract dependency information from build tool tool Gradle': '从构建工具 Gradle 提取依赖项信息失败',
        'Failed to extract dependency information from build tool Gradle': '从构建工具 Gradle 提取依赖项信息失败',
        'Java analysis failed to extract a dependency graph from Gradle': 'Java 分析未能从 Gradle 提取依赖关系图',
        "Java was extracted with build-mode set to 'none'": "Java 提取时 build-mode 设为 'none'",
        "Build tool(s) should have been able to provide a recommended classpath but the attempt failed. Extraction will continue, but external dependencies will be inferred from the Java package names used. Consider troubleshooting the build tool error or using a build mode other than 'none'.":
          "构建工具本应能够提供建议的类路径，但尝试失败。提取将继续，但会根据使用的 Java 包名推断外部依赖项。建议排查构建工具错误，或使用 'none' 以外的构建模式。",
        'Running the Gradle plugin': '运行 Gradle 插件',
        'failed. This means precise dependency information will be unavailable, and so dependencies will be guessed based on Java package names. Consider investigating why this plugin fails to run.':
          '失败。这意味着无法获取精确的依赖项信息，因此将根据 Java 包名推断依赖项。建议排查此插件运行失败的原因。',
        "Java was extracted with build-mode set to 'none'. This means that all Java source in the working directory will be scanned, with build tools such as Maven and Gradle only contributing information about external dependencies.":
          "Java 提取时 build-mode 设为 'none'。这意味着将扫描工作目录中的所有 Java 源代码，Maven 和 Gradle 等构建工具仅提供外部依赖项信息。",
        'build modes': '构建模式',
        '.': '。'
      }
    ],
    // 两个槽位由 GitHub 用 hidden 切换；分别译出，避免“显示 less”混合语言。
    ['message-list [data-target="message-list.less"]', { less: '更少' }]
  ],
  regexp: [
    [
      /^, has an unescaped '([^']+)' before '([^']+)', so it might match more hosts than expected\.$/,
      '用作正则表达式，其中“$2”前的“$1”未经转义，因此可能匹配比预期更多的主机。'
    ],
    [/^This replaces '([^']*)' with itself\.$/, '这会将“$1”替换为其自身。'],
    [/^This replaces only the first occurrence of "([^"]*)"\.$/, '这仅替换“$1”的首次出现。'],
    [
      /^This string, which is used as a regular expression here, has an unescaped '([^']+)' before '([^']+)', so it might match more hosts than expected\.$/,
      '此字符串在这里用作正则表达式，其中“$2”前的“$1”未经转义，因此可能匹配比预期更多的主机。'
    ],
    [/^Fixed in branch$/, '已修复于分支'],
    // 代码扫描时间线把文件位置与固定连接词放在同一个文本节点；保留文件位置，只翻译连接词。
    [/^(.+\.[^ ]+:\d+) on branch$/, '$1 位于分支'],
    [/^Code scanning alert #([0-9]+)$/, '代码扫描警报 #$1'],
    [/^Warnings detected in ([\d,]+) configurations?\.$/, '$1 个配置中检测到警告。'],
    [/^Errors detected in ([\d,]+) configurations?\.$/, '检测到 $1 个配置存在错误。'],
    [
      /^At (\d{1,2}:\d{2}), only on (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)$/,
      (_, time: string, day: string) =>
        `仅在${{ Monday: '周一', Tuesday: '周二', Wednesday: '周三', Thursday: '周四', Friday: '周五', Saturday: '周六', Sunday: '周日' }[day]} ${time}`
    ],
    [/^([\d,]+) warnings?$/, '$1 条警告'],
    [/^([\d,]+) errors?$/, '$1 个错误'],
    [/^([\d,]+) warnings? and ([\d,]+) suggestions?$/, '$1 条警告和 $2 条建议'],
    [
      /^A parse error occurred while processing (.+), and as a result this file could not be analyzed\. Check the syntax of the file using the python -m py_compile command and correct any invalid syntax\.$/,
      '处理 $1 时发生解析错误，因此无法分析此文件。请使用 python -m py_compile 命令检查文件语法并更正无效语法。'
    ],
    [/^([\d,]+) more$/, '另外 $1 项'],
    // 只匹配 CodeQL 标准诊断的完整说明或行内代码前的原始片段；百分比随扫描结果变化。
    [
      /^Scanning Java code completed successfully, but the scan encountered issues\. This may be caused by problems identifying dependencies or use of generated source code\. Some metrics of the database quality are: Percentage of calls with call target: (\d+(?:\.\d+)?) % \(threshold (\d+(?:\.\d+)?) %\)\. Percentage of expressions with known type: (\d+(?:\.\d+)?) % \(threshold (\d+(?:\.\d+)?) %\)\. Ideally these metrics should be above their thresholds\. Addressing these issues is advisable to avoid false-positives or missing results\. If they cannot be addressed, consider scanning Java using either the( autobuild or manual build modes\.)?$/,
      (_, calls: string, callThreshold: string, expressions: string, expressionThreshold: string, tail: string | undefined) =>
        `Java 代码扫描已成功完成，但扫描过程中遇到问题。这可能是依赖项识别问题或使用生成的源代码所致。数据库质量指标如下：已解析调用目标的调用占比：${calls} %（阈值 ${callThreshold} %）；已知类型的表达式占比：${expressions} %（阈值 ${expressionThreshold} %）。理想情况下，这些指标应高于阈值。建议解决这些问题，以避免误报或漏报。若无法解决，请考虑使用${tail ? ' autobuild 或 manual 构建模式。' : ''}`
    ],
    // 受影响分支的修复位置：Fixed <时间> via pull request #12
    [/^via pull request #(\d+)$/, '通过拉取请求 #$1'],
    [/^via commit ([0-9a-f]{7,40})$/, '通过提交 $1'],
    [/^Merging pull request #(\d+) may fix the alert in this branch\.$/, '合并拉取请求 #$1 可能会修复此分支中的警报。'],
    // 未显示的分支数：+ at least 12 branches (not shown) / + more branches (not shown)
    [
      /^\+ (at least )?([\d,]+|more) branches \(not shown\)$/,
      (_, atLeast: string | undefined, count: string) =>
        count === 'more' ? '+ 更多分支（未显示）' : `+ ${atLeast ? '至少 ' : ''}${count} 个分支（未显示）`
    ],
    // 开发区的拉取请求条目
    [/^#(\d+) was closed$/, '#$1 已关闭'],
    [/^#(\d+) was merged into$/, '#$1 已合并到'],
    // 自动修复
    [/^Rule ([\w./-]+) is not supported by Copilot Autofix for CodeQL$/, 'CodeQL 的 Copilot 自动修复不支持规则 $1'],
    [/^Rule ([\w./-]+)$/, '规则 $1'],
    [/^Commit autofix(?:es)? to (new )?branch$/, (_, isNew: string | undefined) => `将自动修复提交到${isNew ? '新' : ''}分支`],
    [/^Copilot failed to create a pull request\. (.+)\.$/, 'Copilot 创建拉取请求失败。$1。'],
    // 智能体自动修复横幅：Failed to create pull request: <错误信息>.
    [/^Failed to create pull request: (.+)\.$/, '创建拉取请求失败：$1。'],
    // AI 扫描不可用的说明（{scanName} = standard scan / deep scan）
    [
      /^There are no AI credits available to start an? (standard scan|deep scan)\. This may be because the budget has been exceeded or because metered billing has not been set up by the repository owner\.$/,
      (_, scan: string) => `没有可用于启动${SCAN_NAME[scan]}的 AI 额度。可能是预算已超出或存储库所有者尚未设置按流量计费。`
    ],
    [
      /^Before you can start an? (standard scan|deep scan), you need to pick a "Usage billed to" option in your$/,
      (_, scan: string) => `启动${SCAN_NAME[scan]}前，需要在以下设置中选择“使用量计费对象”`
    ],
    // AI 深度扫描进度
    [/^([\d,]+) of ([\d,]+) functions scanned$/, '已扫描 $1/$2 个函数'],
    [/^([\d,]+) of ([\d,]+) findings validated$/, '已验证 $1/$2 个发现'],
    [/^Scan started by ([\w-]+(?:\[bot\])?)$/, '由 $1 启动扫描'],
    // 工具状态页：工具名称与数量保持原样；数量可能缩写为 1.01k。
    [/^No summary of scanned files reported by (.+)$/, '$1 未报告已扫描文件的摘要'],
    [/^(\d+(?:\.\d+)?k|\d{1,3}(?:,\d{3})+|\d+)\/(\d+(?:\.\d+)?k|\d{1,3}(?:,\d{3})+|\d+) files? scanned$/, '已扫描 $1/$2 个文件'],
    // CodeQL 的受控结果句型：步骤名、操作引用与 ref 均保留原文。
    [/^Unpinned 3rd party Action '(.+)' step$/, '步骤“$1”使用了未固定的第三方操作'],
    [/^uses '([^']+)' with ref '([^']+)', not a pinned commit hash$/, '使用的“$1”引用为“$2”，而非固定的提交哈希'],
    // 代码路径：3 steps in src/index.js、Step 2
    [/^([\d,]+) paths? available$/, '有 $1 条可用路径'],
    [/^([\d,]+) steps? in$/, '$1 个步骤位于'],
    [/^([\d,]+) steps? in (\S+)$/, '$2 中的 $1 个步骤'],
    [/^Step (\d+)$/, '步骤 $1']
  ],
  // 被元素拆开的整句（结构见 code-scanning-shared、code-scanning-development-section 组件源码）
  inline: [
    [
      'CodeQL will automatically perform the first scan when it detects {} on the default branch.',
      'CodeQL 在默认分支检测到{}后，将自动执行首次扫描。'
    ],
    // CodeQL 的文件路径与检查命令可能分别位于代码或链接节点中，保留这些节点。
    [
      'A parse error occurred while processing {}, and as a result this file could not be analyzed. Check the syntax of the file using the {} command and correct any invalid syntax.',
      '处理 {} 时发生解析错误，因此无法分析此文件。请使用 {} 命令检查文件语法并更正无效语法。'
    ],
    [
      'A parse error occurred while processing {}, and as a result this file could not be analyzed. Check the syntax of the file using the python -m py_compile command and correct any invalid syntax.',
      '处理 {} 时发生解析错误，因此无法分析此文件。请使用 python -m py_compile 命令检查文件语法并更正无效语法。'
    ],
    [
      /^A parse error occurred while processing (.+), and as a result this file could not be analyzed\. Check the syntax of the file using the \{\} command and correct any invalid syntax\.$/,
      '处理 $1 时发生解析错误，因此无法分析此文件。请使用 {} 命令检查文件语法并更正无效语法。'
    ],
    [
      "'{}' can be anywhere in the URL, and arbitrary hosts may come before or after it.",
      '“{}”可能出现在 URL 中的任意位置，其前后可能包含任意主机名。'
    ],
    [
      'This string may still contain {}, which may cause an HTML element injection vulnerability.',
      '此字符串可能仍包含 {}，这可能导致 HTML 元素注入漏洞。'
    ],
    ['This replaces {} with itself.', '这会将 {} 替换为其自身。'],
    ['This replaces only the first occurrence of {}.', '这仅替换 {} 的首次出现。'],
    [
      'This string, which is used as a regular expression here, has an unescaped {} before {}, so it might match more hosts than expected.',
      '此字符串在这里用作正则表达式，其中 {} 在 {} 之前且未经转义，因此可能匹配比预期更多的主机。'
    ],
    // Trivy 的完整六行标准消息；br 与公告链接均保留，不逐行泛化扫描器输出。
    [
      /^Package: ([^ ]+)\{\}Installed Version: ([^ ]+)\{\}Vulnerability (CVE-[0-9]{4}-[0-9]+)\{\}Severity: (UNKNOWN|LOW|MEDIUM|HIGH|CRITICAL)\{\}Fixed Version: ?(.*?)\{\}Link: \{\}$/,
      (_, pkg: string, installed: string, cve: string, severity: string, fixed: string) =>
        '软件包：' +
        pkg +
        '{}已安装版本：' +
        installed +
        '{}漏洞 ' +
        cve +
        '{}严重性：' +
        TRIVY_SEVERITY[severity] +
        '{}已修复版本：' +
        fixed +
        '{}链接：{}'
    ],
    // 规则 ID 和路径文件名是代码/链接槽位，保留原始节点与内容。
    ['Rule {} is not supported by Copilot Autofix for CodeQL', 'CodeQL 的 Copilot 自动修复不支持规则 {}'],
    [/^([\d,]+) steps? in \{\}$/, '$1 个步骤位于 {}'],
    ['A property name to write to depends on a {}.', '要写入的属性名称取决于{}。'],
    [
      /^Unpinned 3rd party Action '(.+)' step \{\} uses '([^']+)' with ref '([^']+)', not a pinned commit hash$/,
      '步骤“$1”使用的第三方操作“$2”引用为“$3”，而非固定的提交哈希 {}'
    ],
    // 开发区的拉取请求条目：#12 opened <relative-time> merges into <span>main</span>；拉取请求的 open 作“创建”，时间后接中文不加空格
    [/^#(\d+) opened \{\} merges into \{\}$/, '#$1 于 {}创建，合并到 {}'],
    // #12 was closed <relative-time>：时间后面没有文本节点，文字只能放在槽位前；没有时间时由 regexp 译成“#12 已关闭”
    [/^#(\d+) was closed \{\}$/, '#$1 于 {}关闭'],
    // 受影响分支的修复位置：Fixed <relative-time> via pull request #12 / via commit <sha>；单独的 Fixed 是状态徽章，不改
    [/^Fixed \{\} via pull request #(\d+)$/, '于 {}通过拉取请求 #$1 修复'],
    [/^Fixed \{\} via commit ([0-9a-f]{7,40})$/, '于 {}通过提交 $1 修复'],
    ['Fixed {}', '于 {}修复'],
    // 在 GitHub Desktop 中打开分支：… make sure <a>GitHub Desktop</a> is installed …, then <a>try again</a>.
    ['If nothing happens, make sure {} is installed and set up properly, then {}.', '如果没有反应，请确认 {}已正确安装并设置，然后{}。']
  ]
} satisfies PageDictionary

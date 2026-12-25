import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, joinCjk, translateTime } from '../helpers'

/** 智能体会话的状态 */
const SESSION_STATES: Readonly<Record<string, string>> = {
  Working: '工作中',
  'Ready for review': '可供审查',
  Done: '已完成',
  Failed: '失败',
  Idle: '空闲',
  'Needs attention': '需要处理',
  'Timed out': '已超时',
  Cancelled: '已取消',
  Queued: '已排队',
  Unknown: '未知',
  Merged: '已合并',
  Closed: '已关闭',
  'Queued to merge': '已排队等待合并'
}

/** 新版首页的分区名（自定义分区对话框的“更多选项”“显示”按钮） */
const SECTIONS: Readonly<Record<string, string>> = {
  'Agent sessions': '智能体会话',
  'Pull requests': '拉取请求',
  Issues: '议题',
  Repositories: '存储库',
  Feed: '动态'
}

/**
 * 登录后首页 /、/dashboard 的框架与新版首页分区：
 * 仪表板上下文切换、左侧常用存储库与团队、右侧最新变更与探索存储库、
 * 智能体会话 / 拉取请求 / 议题列表、反馈对话框，
 * 旧版首页的仪表板菜单与满意度反馈，组织仪表板的新成员提示。
 * Copilot 输入框见 composer.ts。
 */
export default {
  static: {
    'Public monitoring adds alerts for generic patterns': '公共监控新增通用模式警报',
    'Secret scanning adds a detector for Confluent': '机密扫描新增 Confluent 检测器',
    'GitHub Apps now trust Actions workflows as credentials': 'GitHub 应用现在信任 Actions 工作流作为凭据',
    'Gemini Helium in GitHub Copilot': 'GitHub Copilot 中的 Gemini Helium',
    'AI Scan adds alerts for weak and classical cryptography': 'AI 扫描新增针对弱加密和传统密码学的警报',
    'Corrected VS Code agent counts in Copilot usage metrics': '已更正 Copilot 使用情况指标中的 VS Code 智能体计数',
    'GitHub Copilot app versions now available in the usage metrics API': '使用情况指标 API 现已提供 GitHub Copilot 应用版本',
    'List GitHub Code Quality findings with the GitHub MCP server': '使用 GitHub MCP 服务器列出 GitHub 代码质量发现的问题',
    'Rerun checks and manage reviews from pull request Overview': '在拉取请求概述页重新运行检查并管理审查',
    'Start using Copilot': '开始使用 Copilot',
    'Set up Copilot in the app, your editor, or the terminal. Then customize how agents work.':
      '在应用、编辑器或终端中设置 Copilot，然后自定义智能体的工作方式。',
    'Try the GitHub Copilot app': '试用 GitHub Copilot 应用',
    'Connect your IDE and CLI': '连接你的 IDE 和 CLI',
    'Assign agents a task': '向智能体分配任务',
    'Customize agents': '自定义智能体',
    'From issue to merge, in one app': '从议题到合并，尽在一个应用中',
    'Start from an issue, prompt, or PR. Then review, fix, and merge work across repos from one app.':
      '从议题、提示词或拉取请求开始，然后在一个应用中审查、修复和合并跨存储库的工作。',
    'Download for macOS (Silicon)': '下载 macOS（Apple 芯片）版',
    'Copilot works where you work': 'Copilot 随处助你工作',
    'Work in your CLI, build in your IDE, and ship on GitHub. Copilot runs across your entire toolchain.':
      '在 CLI 中工作，在 IDE 中构建，在 GitHub 上交付。Copilot 覆盖你的整个工具链。',
    'Set up where you work': '在你的工作环境中设置',
    'Setup in CLI': '在 CLI 中设置',
    'Set up in IDE': '在 IDE 中设置',
    'Copy the Copilot CLI install command': '复制 Copilot CLI 安装命令',
    'Delegate work to an agent': '将工作委派给智能体',
    'Plan a well-scoped change, delegate the work to an agent, and review the results.':
      '规划范围明确的更改，将工作委派给智能体，然后审查结果。',
    'Start with agents': '开始使用智能体',
    'Configure agents for your workflow': '为你的工作流配置智能体',
    'Create custom agents with project-specific skills and context,': '使用项目专属技能和上下文创建自定义智能体，',
    'connect MCPs': '连接 MCP 服务器',
    'third-party agents': '第三方智能体',
    'Dependabot self-hosted runners will require Docker 23+': 'Dependabot 自托管运行器将要求使用 Docker 23 及以上版本',
    'Dependabot alerts now pause on inactive repositories': 'Dependabot 警报现在会在不活跃的存储库中暂停',
    'Manage custom pattern dry runs via REST API': '通过 REST API 管理自定义模式的试运行',
    'Secret scanning for GitHub Actions workflow logs is generally available': 'GitHub Actions 工作流日志的机密扫描现已全面可用',
    'Work with Word, Excel and PowerPoint files in the GitHub Copilot app': '在 GitHub Copilot 应用中处理 Word、Excel 和 PowerPoint 文件',
    'CodeQL 2.27.5/6 improves precision and updates bundled JDK': 'CodeQL 2.27.5/6 提高精确度并更新捆绑的 JDK',
    'GitHub Copilot server-to-server authentication is now generally available': 'GitHub Copilot 服务器到服务器身份验证现已全面可用',
    'Pull request Overview updates for comments and reviews': '拉取请求概述页的评论和审查更新',
    'Copilot code review: Dependency vulnerability and license compliance scans': 'Copilot 代码审查：依赖项漏洞和许可证合规扫描',
    'Focused issue timeline in public preview': '聚焦议题时间线现已开放公开预览',
    'Deprecating redirect URI fragments for OAuth and GitHub Apps': '弃用 OAuth 与 GitHub 应用的重定向 URI 片段',
    'Automation and more in GitHub Copilot for JetBrains': '适用于 JetBrains 的 GitHub Copilot 新增自动化等功能',
    'GitHub Code Quality enablement and disablement fixes': 'GitHub 代码质量启用与禁用问题修复',
    'Per-model token breakdown in the AI usage REST API': 'AI 使用情况 REST API 中新增按模型分类的额度明细',
    'Billing usage report API limited to the past 24 months': '账单用量报告 API 现在仅支持查询过去 24 个月',
    'Usage reports now include a user ID column': '用量报告现已包含用户 ID 列',
    'pull_request_target enforcement begins December 2': 'pull_request_target 强制执行将于 12 月 2 日开始',
    'Copilot usage metrics API adds user pull request activity': 'Copilot 使用情况指标 API 新增用户拉取请求活动数据',
    'GitHub Copilot in VS Code, November 2026 releases': 'GitHub Copilot 在 VS Code 中的 2026 年 11 月版本更新',
    'Repository code coverage view is now in public preview': '存储库代码覆盖率视图现已开放公开预览',
    'Billing contact email verification is now available': '账单联系邮箱验证现已可用',
    'New GitHub Apps and OAuth apps require expiring user tokens': '新建的 GitHub 应用和 OAuth 应用必须使用会过期的用户令牌',
    'Severity filters for GitHub Copilot code review': 'GitHub Copilot 代码审查的严重性筛选器',
    'Improvements to GitHub Copilot usage reporting': 'GitHub Copilot 使用情况报告改进',
    'GPT-6.3 Astra in GitHub Copilot': 'GitHub Copilot 中的 GPT-6.3 Astra',
    'Image generation in GitHub Copilot is generally available': 'GitHub Copilot 中的图像生成功能现已全面开放',
    'Issue statuses and repository boards preview improvements': '议题状态和存储库看板预览改进',
    'Programmatic tool calling in GitHub Copilot': 'GitHub Copilot 中的程序化工具调用',
    'Decision models in GitHub Copilot': 'GitHub Copilot 中的决策模型',
    'Issue artifacts are now generally available': '议题附件现已全面开放',
    'GitHub Desktop 4.0: Copilot-assisted and per-account commits': 'GitHub Desktop 4.0：Copilot 辅助提交和按帐户区分的提交',
    'View and remove organization access to your npm packages': '查看并移除组织对你的 npm 软件包的访问权限',
    // 仪表板上下文切换
    'Switch dashboard context': '切换仪表板上下文',
    // 新版首页侧栏：上下文区域的读屏名称（切换菜单、常用存储库图标的读屏名称见 scoped）
    'Account context': '帐户上下文',
    'Manage organizations': '管理组织',
    'Create organization': '创建组织',
    'Try the new dashboard experience': '试用新版仪表板',
    'Switch to classic dashboard': '切换到经典仪表板',

    // 新版仪表板侧边栏：主页切换
    'Make Home your homepage': '将首页设为主页',
    'Make Feed your homepage': '将动态设为主页',
    'Pin your homepage': '置顶主页',
    'Choose whether github.com opens to Home or Feed. Select the pin next to either one.':
      '选择 github.com 打开时显示首页还是动态。选择其中一项旁边的置顶图标。',

    // 左侧栏：常用存储库、团队、最近活动
    'Top Repositories': '常用存储库',
    'Your teams': '你的团队',
    'You don’t belong to any teams yet!': '你还不属于任何团队！',
    "You don't belong to any teams yet!": '你还不属于任何团队！',
    'When you take actions across GitHub, we’ll provide links to that activity here.': '你在 GitHub 上的操作会在这里显示链接。',
    'Create your first project': '创建你的第一个项目',
    'Ready to start building? Create a repository for a new idea or bring over an existing repository to keep contributing to it.':
      '准备好开始构建了吗？为新想法创建存储库，或导入现有存储库继续贡献。',

    // 右侧栏：最新变更、探索存储库
    'Latest changes': '最新变更',
    'View changelog →': '查看更新日志 →',
    'Email notification fixes on github.com': 'github.com 的电子邮件通知修复',
    'Claude Opus 5.6 and Claude Sonnet 5.6 in GitHub Copilot': 'GitHub Copilot 中的 Claude Opus 5.6 和 Claude Sonnet 5.6',
    'Issue timeline preview on by default and draft issue status': '议题时间线预览默认开启并新增草稿议题状态',
    'GPT-Ada is now in private preview for GitHub Copilot': 'GPT-Ada 现已在 GitHub Copilot 中开放私密预览',
    'Secret scanning reduces false positives for Slack': '机密扫描减少 Slack 误报',
    'Issue statuses and repository boards are in public preview': '议题状态和存储库看板现已开放公开预览',
    'More predictable notifications on GitHub.com': 'GitHub.com 的通知更加可预测',
    'Copilot code review billing will default to the organization': 'Copilot 代码审查将默认向组织计费',
    // 右上角用户菜单：功能预览
    'Colorblind themes': '色盲主题',
    'Varying by gender and geography, color blindness can affect on average 8% of men and up to 0.5% of women. Our previous colorblind theme has been split into two new themes:':
      '受性别和地理位置影响，色盲平均会影响 8% 的男性和最多 0.5% 的女性。我们之前的色盲主题现已拆分为两个新主题：',
    'Light/dark Protanopia & Deuteranopia for red/green color blindness.': '用于红绿色盲的浅色/深色红色盲与绿色盲主题。',
    'Light/dark Tritanopia for blue/yellow color blindness.': '用于蓝黄色盲的浅色/深色蓝黄色盲主题。',
    'Quickly navigate and jump between your organizations or repositories and search recent issues, pull requests, projects and more with the new command palette. You can also execute time saving commands all without lifting your fingers off the keyboard!':
      '使用新的命令面板，在组织或存储库之间快速导航和跳转，并搜索最近的议题、拉取请求、项目等。你还可以执行节省时间的命令，全程无需将手指移开键盘！',
    'To open the command palette:': '打开命令面板：',
    'macOS: ⌘ k or ⌘ opt k': 'macOS：⌘ K 或 ⌘ Option K',
    'other: Ctrl k or Ctrl alt k': '其他系统：Ctrl K 或 Ctrl Alt K',
    'Organization administrators can apply custom instructions across all Copilot chats in github.com.':
      '组织管理员可以在 github.com 的所有 Copilot 聊天中应用自定义说明。',
    'Jupyter Notebook': 'Jupyter Notebook',
    'Enables rich diffs of Jupyter Notebooks in pull requests': '启用拉取请求中 Jupyter Notebook 的丰富差异视图',
    'Note: commenting on rich diff views of notebooks is not yet supported': '注意：目前还不支持在 Notebook 丰富差异视图中发表评论',
    'New Pull Requests Overview': '新的拉取请求概述',
    'Try the new focused issue timeline that keeps comments and key events together. Find issues and pull requests that mention the issue in Mentioned in, and open Activity to search and filter the full issue history.':
      '试用新的精简议题时间线，将评论与关键事件集中展示。在“提及此议题”中查找提及该议题的议题和拉取请求，打开“活动”即可搜索和筛选完整的议题历史。',
    'Try the new pull request landing page, which replaces Conversation, and is designed to help you gain context faster and understand what actions you need to take next.':
      '试用新的拉取请求落地页。它取代了“对话”，旨在帮助你更快了解上下文并明确下一步需要执行的操作。',
    'Feature enabling the new Files Changed Page': '启用新的已更改文件页面',
    'Performance improvement for reviewing large pull requests in the New Files Changed experience. When enabled, the new experience uses virtualization to reduces the number of DOM elements and event listeners the browser has to manage. This can significantly improve memory utilization and the responsiveness of the page.':
      '改进在新的“已更改文件”体验中审查大型拉取请求时的性能。启用后，新体验会使用虚拟化，减少浏览器需要管理的 DOM 元素和事件监听器数量，从而显著改善内存利用率和页面响应速度。',
    'Note: this features only works when the New Files Changed Experience feature preview is enabled.':
      '注意：此功能仅在启用“新的已更改文件体验”功能预览后生效。',
    'New Repository Pull Requests Dashboard': '新的存储库拉取请求仪表板',
    'The updated repository pull requests page unifies the experience with the new sidebar view and enhanced search, making it easier to organize and find pull requests.':
      '更新后的存储库拉取请求页面结合了新的侧栏视图和增强搜索，统一了使用体验，让整理和查找拉取请求更加容易。',
    'Slash commands make it easier to type more complex Markdown, such as tables, tasklists, and code blocks.':
      '斜杠命令让输入表格、任务列表和代码块等复杂 Markdown 变得更加容易。',
    'Simply type / on Issues, PRs and Discussions to check out a list of available commands!':
      '只需在议题、PR 和讨论中输入 /，即可查看可用命令列表！',
    'Explore repositories': '探索存储库',
    'Explore more →': '探索更多 →',

    // 智能体会话列表
    'Start an agent session to create new work or iterate on an existing project.': '启动智能体会话以开始新工作或迭代现有项目。',
    'No sessions found. Create one by sending a prompt above.': '未找到会话。在上方发送提示即可创建。',
    // 名词 filter → 筛选器（分区菜单里的筛选选项）
    'No sessions found. Try a different filter, or': '未找到会话。请尝试其他筛选器，或',
    'start a session': '开始会话',
    'Unable to load agent tasks, try again later.': '无法加载智能体任务，请稍后重试。',
    'Agent sessions options': '智能体会话选项',
    'Agent sessions to include': '包含的智能体会话',
    'Agent sessions status filter': '智能体会话状态筛选器',
    'Open session in VS Code': '在 VS Code 中打开会话',

    // 拉取请求与议题列表
    'Pull request options': '拉取请求选项',
    'Pull requests to include': '包含的拉取请求',
    'Unable to load pull requests, try again later.': '无法加载拉取请求，请稍后重试。',
    'No pull requests found, try a different filter.': '未找到拉取请求，请尝试其他筛选器。',
    'Open pull request in VS Code': '在 VS Code 中打开拉取请求',
    'Unable to load issues, try again later.': '无法加载议题，请稍后重试。',
    'No issues found, try a different filter.': '未找到议题，请尝试其他筛选器。',
    'Assigned to Copilot': '已分配给 Copilot',
    // 产品名按用户要求译成中文：Copilot Chat → Copilot 聊天（.harvest/scratch/followups/product-names.md）
    'Open in Copilot Chat': '在 Copilot 聊天中打开',
    'Number of results': '结果数量',
    'Maximum age of results': '结果时间范围',
    'No maximum': '不限',

    // 反馈对话框（句末的隐私政策链接与句号单独成节点）
    'Tell us your feedback on the new dashboard experience': '告诉我们你对新版仪表板的反馈',
    'Please don’t include sensitive, confidential, or personal data. Your feedback helps us improve our services in line with our':
      '请勿包含敏感、机密或个人数据。你的反馈将用于改进我们的服务，并遵循我们的',

    // 新版首页：分区列表与自定义分区对话框（与议题仪表板的“Customize sections”同译“分区”）
    'Error loading repositories': '存储库加载失败',
    'Issue actions': '议题操作',
    'Hide section': '隐藏分区',
    'At least one section must remain visible': '至少保留一个可见分区',

    // 旧版首页：仪表板菜单、新版预览、满意度反馈对话框
    'Dashboard menu': '仪表板菜单',
    'Dashboard preview options': '仪表板预览选项',
    'Try the new dashboard': '试用新版仪表板',
    'Give dashboard feedback': '提供仪表板反馈',
    'How satisfied are you with this dashboard?': '你对此仪表板的满意度如何？',
    'What can we improve?': '我们可以改进哪些方面？',
    'Thanks for sharing your dashboard feedback.': '感谢你提供仪表板反馈。',
    // 标签页标题段
    'GitHub Dashboard': 'GitHub 仪表板',

    // 组织仪表板：新成员提示（句子被组织名、用户名链接拆开；括号内是用户名，用半角括号）
    'You’ve been added to the': '你已被添加到',
    "You've been added to the": '你已被添加到',
    'Here are some quick tips for a first-time organization member.': '以下是给组织新成员的几条小提示。',
    'Use the switch context button in the upper left corner of this page to switch between your personal context (':
      '使用页面左上角的上下文切换按钮，在你的个人上下文 (',
    ') and organizations you are a member of.': ') 和你所属的组织之间切换。',
    'After you switch contexts you’ll see an organization-focused dashboard that lists out organization repositories and activities.':
      '切换上下文后，你会看到以组织为中心的仪表板，其中列出组织的存储库和活动。',
    "After you switch contexts you'll see an organization-focused dashboard that lists out organization repositories and activities.":
      '切换上下文后，你会看到以组织为中心的仪表板，其中列出组织的存储库和活动。',
    'Go to organization dashboard': '转到组织仪表板',
    'Return to your personal dashboard': '返回个人仪表板',
    'View organization': '查看组织',
    "Browse organization's repositories": '浏览组织的存储库',
    'Browse organization’s repositories': '浏览组织的存储库',
    'See all owners': '查看全部所有者',
    'View your teams': '查看你的团队',
    'View and create teams': '查看和创建团队',
    'Member statuses': '成员状态'
  },
  scoped: {
    'Download GitHub Enterprise Server licenses with the REST API': '通过 REST API 下载 GitHub 企业服务器许可证',
    'New IP ranges for GitHub Enterprise Importer': 'GitHub 企业导入工具的新 IP 地址范围',
    'MCP Apps in the GitHub Copilot app': 'GitHub Copilot 应用中的 MCP 应用',
    'On-demand secret scanning expands to VS Code Chat': '按需机密扫描扩展至 VS Code 聊天',
    'Secret scanning adds detectors for Datadog and Siemens': '机密扫描新增 Datadog 和 Siemens 检测器',
    'Weekly scheduled AI scans for repositories': '为存储库安排每周定期 AI 扫描',
    'Package firewall now supports Python packages': '软件包防火墙现已支持 Python 软件包',
    'npm to end direct publishing with bypass-2FA tokens': 'npm 将停止支持使用 bypass-2FA 令牌直接发布',
    // 组织仪表板的所有者提示
    'You’re an owner of the': '你是以下组织的所有者',
    'Here are some quick tips for an organization owner:': '以下是给组织所有者的一些快速提示：',
    'Use the dropdown in the upper left corner of this page to switch between your personal context (':
      '使用页面左上角的下拉菜单，在你的个人空间（',
    ') and this organization.': '）与此组织之间切换。',
    'Create teams and add users to control access to your organization’s repositories. There’s no limit, so create as many as you need!':
      '创建团队并添加用户，以控制对组织存储库的访问。团队数量不限，可以按需创建！',
    'Control your organization’s': '你可以管理组织的',
    'billing information': '账单信息',
    ', public profile, and other settings using the “Organization settings” section under your personal Settings, which you will find at the top right of your screen.':
      '、公开资料等设置。请从屏幕右上角进入个人设置，找到“组织设置”。',
    'Add repositories to this organization by using the “New repository” button to the right. Using the “fork” button on a repository, you’ll be given the option to fork the repository into this organization.':
      '使用右侧的“新建存储库”按钮向组织添加存储库。使用存储库上的“复刻”按钮时，可以选择将存储库复刻到此组织。',
    'This box will disappear when you add people or repositories to your organization.': '向组织添加人员或存储库后，此提示框将消失。',
    ', or use': '，或使用',
    On: '开',
    Off: '关',
    // 左侧栏
    'Recent activity': '最近活动',
    'Switch back': '切回旧版',
    // 上下文切换菜单、常用存储库图标的读屏名称
    dashboards: '仪表板',
    Repository: '存储库',

    // 分区列表：“查看全部”后的读屏文字、筛选菜单（分区标题“Agent sessions”、时间范围由全局词条翻译）
    sessions: '会话',
    issues: '议题',
    'pull requests': '拉取请求',
    Active: '进行中',
    Authored: '我创建的',
    Mentioned: '提及我的',
    'Review requested': '请求我审查的',
    Reviewed: '我审查过的',
    'Assigned to me': '分配给我的',
    'Involves me': '与我有关',
    'Issues to include': '包含的议题',
    // 会话时间前缀：Started + <relative-time>
    Started: '开始于',
    // 评论数后的读屏文字
    comment: '条评论',
    comments: '条评论',

    // 旧版首页：满意度评分
    'Very dissatisfied': '非常不满意',
    Dissatisfied: '不满意',
    Satisfied: '满意',
    'Very satisfied': '非常满意',

    // 新版首页：自定义分区对话框（“Assign to Copilot”“Hidden”由全局词条翻译）
    Visible: '已显示',
    'Move up': '上移',
    'Move down': '下移',

    // 组织仪表板：Welcome to the / You’ve been added to the + <组织> + organization!
    'Welcome to the': '欢迎加入',
    'organization!': '组织！'
  },
  inline: [
    ['You’re an owner of the {} organization!', '你是 {} 组织的所有者！'],
    ["You're an owner of the {} organization!", '你是 {} 组织的所有者！']
  ],
  regexp: [
    // 更新日志标题里的日期可变，模型名保持原文。
    [new RegExp(`^(.+) deprecated on (${DATE_SOURCE})$`), (_, model, date) => `${model} ${joinCjk('已于', translateTime(date))}弃用`],
    // 上下文切换按钮
    [/^Switch dashboard: (.+)$/, '切换仪表板：$1'],
    // 新版首页侧栏的上下文切换按钮（读屏名称）：Go to octocat dashboard
    [/^Go to (?!(?:the|your|my) )([A-Za-z\d][\w-]*) dashboard$/, '前往 $1 的仪表板'],
    // 拉取请求 / 议题条目说明：owner/repo#12 · Opened by octocat · Updated + <relative-time>
    // 拉取请求与议题条目共用同一模板（IssueListItem / PullRequestListItem），无法区分；
    // 拉取请求的动词 open → 创建（GLOSSARY pull request 行），议题条目随同句一致也作“创建”
    [
      /^(\S+#\d+) · Opened by (\S+) · (Updated|Created)$/,
      (_, ref, author, label) => `${ref} · 由 ${author} 创建 · ${label === 'Updated' ? '更新于' : '创建于'}`
    ],
    // 智能体会话条目说明：<relative-time> · 2 revisions · Ready for review
    [
      /^· (?:([\d,]+) revisions · )?(Working|Ready for review|Done|Failed|Idle|Needs attention|Timed out|Cancelled|Queued|Unknown|Merged|Closed|Queued to merge)$/,
      (_, revisions, state) => `· ${revisions ? `${revisions} 次修订 · ` : ''}${SESSION_STATES[state] ?? state}`
    ],
    [/^(\S+) · Initializing session\.\.\.$/, '$1 · 正在初始化会话...'],
    // 反馈字数
    [/^Please keep your feedback within ([\d,]+) characters or less\.$/, '反馈请控制在 $1 个字符以内。'],
    // 自定义分区对话框：More options for Agent sessions / Show Agent sessions
    [/^More options for (.+)$/, (_, section) => (SECTIONS[section] ? `${SECTIONS[section]}的更多选项` : `${section} 的更多选项`)],
    [new RegExp(`^Show (${Object.keys(SECTIONS).join('|')})$`), (_, section) => `显示${SECTIONS[section] ?? section}`],
    // 组织仪表板
    [/^You[’']re an owner of the (\S+) organization!$/, '你是 $1 组织的所有者！'],
    [/^Create a repository for (\S+)$/, '为 $1 创建存储库'],
    [/^Edit (\S+)[’']s settings$/, '编辑 $1 的设置'],
    [/^Check out (\S+)[’']s public profile$/, '查看 $1 的公开个人资料'],
    // 顶部提示：接受 / 拒绝继任者邀请后跳转到首页（删除存储库后的提示由 common-ui 全站覆盖）
    [/^You are now the designated successor for @?([\w-]+)[’']s account\.$/, '你已成为 $1 帐户的指定继任者。'],
    [/^You have declined to become the designated successor for @?([\w-]+)[’']s account\.$/, '已拒绝成为 $1 帐户的指定继任者。']
  ],
  ignore: [
    // 分区列表中的议题、拉取请求、会话标题，以及标题截断时显示完整标题的提示框
    'a[class*="ItemTitle__"] [class*="ItemTitleInner__"]',
    'a[class*="ItemTitle__"] + [class*="prc-TooltipV2-Tooltip-"]'
  ]
} satisfies PageDictionary

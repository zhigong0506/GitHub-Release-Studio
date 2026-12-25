import type { PageDictionary } from '../../core/types'
import expertServices from './common/expert-services'
import { mergeDictionaries } from './helpers'

/** GitHub 自有营销落地页：平台、GitHub Desktop、GitHub Mobile 与专家服务。 */
const platformPages = {
  scoped: {
    'GitHub Platform · Repositories, Collaboration, and AI · GitHub': 'GitHub 平台 · 存储库、协作与 AI · GitHub',
    'GitHub Platform': 'GitHub 平台',
    'Repositories, Collaboration, and AI': '存储库、协作与 AI',
    'Repository hosting, code review, and collaboration.': '存储库托管、代码审查与协作。',
    'Previous tab': '上一个标签页',
    'Next tab': '下一个标签页',
    Plan: '规划',
    'Code Review': '代码审查',
    Secure: '保护',
    Ship: '交付',
    'Turn ideas into Issues and track them with Projects.': '将想法转化为议题，并通过项目跟踪进度。',
    'Write code yourself or direct an agent to make changes in your repository.': '自行编写代码，或指挥智能体修改存储库。',
    'Discuss changes in pull requests and request a review from GitHub Copilot.': '在拉取请求中讨论更改，并请求 GitHub Copilot 审查。',
    'Update vulnerable dependencies with Dependabot and address code scanning alerts with Copilot Autofix.':
      '使用 Dependabot 更新存在漏洞的依赖项，并通过 Copilot Autofix 处理代码扫描警报。',
    'Run tests and deployments with GitHub Actions.': '使用 GitHub Actions 运行测试和部署。',
    'Keep the work around your code connected': '让代码相关工作保持互联',
    Repositories: '存储库',
    'Keep code and history alongside the instructions, skills, and integrations agents use. Repository permissions define what they can access and change.':
      '将代码和历史记录与智能体使用的指令、技能和集成放在一起。存储库权限决定智能体可以访问和修改的内容。',
    'Learn to manage repos': '了解如何管理存储库',
    'Issues and Projects': '议题与项目',
    'Define work in Issues and track it in Projects. Assign an issue to Copilot when you want to delegate the work.':
      '在议题中定义工作，并在项目中跟踪进度。需要委派工作时，可将议题分配给 Copilot。',
    'Watch the walkthrough': '观看演示',
    'Pull requests and code review': '拉取请求与代码审查',
    'Review changes with team feedback, checks, and approvals. Add agent reviews for broader coverage, then ask Copilot to address comments or failing checks.':
      '结合团队反馈、检查和批准来审查更改。添加智能体审查以扩大覆盖范围，再让 Copilot 处理评论或失败的检查。',
    'Learn to manage PRs': '了解如何管理拉取请求',
    'Run automation from repository events and use workflow results as required checks before merge.':
      '根据存储库事件运行自动化，并在合并前将工作流结果作为必需检查。',
    'Create an Actions workflow': '创建 Actions 工作流',
    'Set up agents for the way you work': '根据你的工作方式配置智能体',
    'Bring the agents you use': '接入你使用的智能体',
    'Use GitHub Copilot and third-party agents with repositories.': '在存储库中使用 GitHub Copilot 和第三方智能体。',
    'Explore GitHub Copilot': '探索 GitHub Copilot',
    'Connect agents to GitHub': '将智能体连接到 GitHub',
    'Give agents repository context through the GitHub MCP server, APIs, or CLI.':
      '通过 GitHub MCP 服务器、API 或 CLI 为智能体提供存储库上下文。',
    'Connect an agent': '连接智能体',
    'Find tools built for agents': '查找为智能体构建的工具',
    'Discover MCP servers, skills, and plugins hosted on GitHub, or publish your own in a repository.':
      '发现托管在 GitHub 上的 MCP 服务器、技能和插件，或在存储库中发布自己的工具。',
    'Explore agent tools': '探索智能体工具',
    'Build with the open source community': '与开源社区共同构建',
    'Find projects to build on': '寻找可参与构建的项目',
    'Explore public repositories and packages. Review their code, history, dependencies, and licenses.':
      '探索公共存储库和软件包，查看其代码、历史记录、依赖项和许可证。',
    'Browse open source projects': '浏览开源项目',
    'Learn and collaborate in public': '在公开环境中学习与协作',
    'Follow issues and pull requests to see how projects evolve. Use Discussions to ask questions, share ideas, and connect with maintainers and contributors.':
      '关注议题和拉取请求，了解项目的发展过程。使用讨论区提问、分享想法，并与维护者和贡献者交流。',
    'Explore GitHub Discussions': '探索 GitHub 讨论区',
    'Contribute to software you use': '为你使用的软件作出贡献',
    'Report issues, propose changes, and support the maintainers behind your dependencies.':
      '报告问题、提出更改，并支持你所依赖项目的维护者。',
    'Contribute to open source': '参与开源贡献',
    '220M+ developers on GitHub': 'GitHub 上有超过 2 亿 2 千万名开发者',
    '800M+ public repositories': '超过 8 亿个公共存储库',
    '1.9M open source contributions in the last year': '过去一年有 190 万次开源贡献',
    'Join the largest developer community in the world': '加入全球最大的开发者社区',
    'Explore more from GitHub': '探索更多 GitHub 内容',
    'AI coding agent with repository context': '具备存储库上下文的 AI 编码智能体',
    'CI/CD and automation': 'CI/CD 与自动化',
    'Cloud development environments': '云端开发环境',
    'Vulnerability detection and remediation': '漏洞检测与修复',

    'GitHub Desktop | Simple collaboration from your desktop · GitHub': 'GitHub Desktop | 在桌面端轻松协作 · GitHub',
    'GitHub Desktop | Simple collaboration from your desktop': 'GitHub Desktop | 在桌面端轻松协作',
    'GitHub Desktop': 'GitHub Desktop',
    'Release Notes': '发行说明',
    Help: '帮助',
    'More GitHub Desktop': '了解更多 GitHub Desktop',
    'Experience Git without the struggle': '轻松使用 Git',
    "Whether you're new to Git or a seasoned user, GitHub Desktop simplifies your development workflow.":
      '无论你是 Git 新手还是经验丰富的用户，GitHub Desktop 都能简化开发工作流。',
    'Download for Windows': '下载 Windows 版',
    'GitHub Desktop download options menu': 'GitHub Desktop 下载选项菜单',
    'The ultimate GUI Git client for streamlining and enhancing your local code management process':
      '强大的图形化 Git 客户端让本地代码管理更高效也更轻松',
    'The ultimate GUI Git client': '强大的图形化 Git 客户端',
    'Download for macOS (Apple Silicon)': '下载 macOS 版（Apple 芯片）',
    'for streamlining and enhancing your local code management process': '让本地代码管理更高效也更轻松',
    'GitHub Desktop is really one of the best 80/20 programs I have seen. It hides the details of git (which are irrelevant) and just lets you get on with your work.':
      'GitHub Desktop 确实是我见过最出色的 80/20 工具之一。它隐藏了 Git 中无关紧要的细节，让你专注于手头的工作。',
    'Review code changes with precision': '精准审查代码更改',
    'Easily compare versions to catch every detail and ensure your code update is flawless.':
      '轻松比较不同版本，发现每个细节，确保代码更新准确无误。',
    'Read more about diff options': '详细了解差异比较选项',
    'Drag and drop to cherry-pick, squash, or reorder commits': '拖放即可挑选、压缩或重新排列提交',
    'Copy commits from one branch to another, combine multiple commits in your branch history, or alter your commit history with an intuitive drag and drop functionality unique to GitHub Desktop.':
      '使用 GitHub Desktop 独有的直观拖放功能，将提交复制到其他分支、合并分支历史中的多个提交，或调整提交历史。',
    'Options for managing commits in GitHub Desktop': 'GitHub Desktop 中的提交管理选项',
    'Stash your changes without committing them to a branch': '暂存更改而不将其提交到分支',
    'Save changes you’re not ready to commit yet, so you can stay efficient, flexible, and creative.':
      '保存尚未准备好提交的更改，让工作保持高效、灵活并充满创造力。',
    'Maintain flexibility and seamless management of your codebase': '灵活顺畅地管理代码库',
    'Make adjustments to update messages, incorporate new changes, or revert to earlier states when needed.':
      '按需调整提交说明、纳入新更改，或还原到先前状态。',
    'Easily make changes to your project’s history with simple adjustments and reversals.': '通过简单的调整和还原，轻松修改项目历史记录。',
    '“ G itHub Desktop is really one of the best 80/20 programs I have seen. It hides the details of git (which are irrelevant) and just lets you get on with your work.':
      '“GitHub Desktop 确实是我见过最出色的 80/20 工具之一。它隐藏了 Git 中无关紧要的细节，让你专注于手头的工作。',
    'Download now': '立即下载',
    'Focus on what matters instead of fighting with Git.': '专注于重要工作，不必再与 Git 纠缠。',
    "Whether you're new to Git or a seasoned user, GitHub Desktop enables collaboration from your desktop and can simplify your development workflow.":
      '无论你是 Git 新手还是经验丰富的用户，GitHub Desktop 都能让你在桌面端协作，并简化开发工作流。',
    'Get involved': '参与其中',
    'Community-supported for collaboration': '由社区支持的协作工具',
    'Check out our roadmap, contribute to projects, and help us make collaboration even easier.':
      '查看路线图、参与项目，并帮助我们让协作更加轻松。',
    'Contribute to the App': '为应用作出贡献',
    'Try beta features and help improve future releases': '试用 Beta 功能并帮助改进未来版本',
    'Experience the latest features and bug fixes before they’re released.': '抢先体验正式发布前的最新功能和错误修复。',
    'Check out Beta': '了解 Beta 版',

    'GitHub Mobile · GitHub': 'GitHub 移动版 · GitHub',
    'GitHub Mobile': 'GitHub 移动版',
    'Build from anywhere with GitHub Mobile': '使用 GitHub 移动版随时随地构建',
    'Collaborate, monitor, and create on mobile with GitHub Copilot for a smarter workflow.':
      '在移动设备上借助 GitHub Copilot 开展协作、跟踪进度并创建内容，让工作流更智能。',
    'Download for iOS': '下载 iOS 版',
    'GitHub Mobile download options menu': 'GitHub 移动版下载选项菜单',
    'Download for Android': '下载 Android 版',
    'GitHub Mobile effortlessly integrates into your day, simplifying collaboration anytime, anywhere.':
      'GitHub 移动版轻松融入日常生活，让你随时随地简化协作。',
    'Review pull requests with ease': '轻松审查拉取请求',
    'Whether you’re reviewing a bug fix or merging code, we’ve got you covered.': '无论是审查错误修复还是合并代码，我们都能助你一臂之力。',
    "Whether you're reviewing a bug fix or merging code, we've got you covered.": '无论是审查错误修复还是合并代码，我们都能助你一臂之力。',
    'From your daily commute to grabbing a coffee, unblock your team on the go.':
      '无论是在通勤途中还是喝咖啡时，都能随时帮助团队解除阻碍。',
    'Take your favorite agent on the go': '随身使用你喜爱的智能体',
    'Start and assign tasks, review code, control agent sessions remotely, and collaborate with Copilot. All from your mobile device.':
      '直接通过移动设备启动和分配任务、审查代码、远程控制智能体会话，并与 Copilot 协作。',
    'Stay up to date with notifications': '通过通知及时了解动态',
    'Stay informed on actions that require your attention from anywhere.': '无论身在何处，都能及时了解需要你处理的操作。',
    'Stay productive on the go': '随时随地保持高效',
    'Manage agent tasks in GitHub Mobile': '在 GitHub 移动版中管理智能体任务',
    'Manage your GitHub Copilot tasks in one place. Start new tasks, unblock work, and track progress on the go.':
      '在一处管理 GitHub Copilot 任务。随时启动新任务、解除工作阻碍并跟踪进度。',
    'Put Copilot to work on your code review': '让 Copilot 协助审查代码',
    'Let Copilot code review analyze your pull requests and suggest improvements right from your phone. Catch bugs, ensure best practices, and boost code quality on the go.':
      '直接在手机上让 Copilot 代码审查分析拉取请求并提出改进建议。随时发现错误、遵循最佳实践并提升代码质量。',
    'Turn issues into pull requests with Copilot': '使用 Copilot 将议题转化为拉取请求',
    'Assign issues to Copilot and get a ready-to-review pull request. Use comments to refine, iterate, approve and merge—all directly within GitHub Mobile.':
      '将议题分配给 Copilot，即可获得可供审查的拉取请求。直接在 GitHub 移动版中通过评论完善更改、反复迭代、批准并合并。',
    'Converse with your copilot': '与 Copilot 对话',
    'Ask Copilot to break down complex coding concepts, guide you through unfamiliar codebases, provide insights into both public and your private repositories, and open a new pull request – all in natural language.':
      '用自然语言请 Copilot 讲解复杂的编码概念、引导你熟悉陌生代码库、分析公共和私有存储库，并创建新的拉取请求。',
    'Let’s build together on the go': '随时随地共同构建',
    'Join the global community of developers using GitHub Mobile to build and collaborate from anywhere.':
      '加入全球开发者社区，使用 GitHub 移动版随时随地构建和协作。',
    'Additional resources': '其他资源',
    'Keep up with the latest on GitHub Mobile': '了解 GitHub 移动版最新动态',
    'Stay up to date with GitHub Mobile blog posts.': '通过 GitHub 移动版博客文章了解最新动态。',
    'Read the blog': '阅读博客',
    'Learn how to get the most out of GitHub Mobile': '了解如何充分使用 GitHub 移动版',
    'Triage, collaborate, and manage your work on GitHub from your mobile device.':
      '通过移动设备处理 GitHub 上的工作、开展协作并管理任务。',
    'Read the docs': '阅读文档',
    'How to start a Copilot cloud agent session on mobile': '如何在移动设备上启动 Copilot 云端智能体会话',
    'Start a cloud agent session from GitHub Mobile to delegate coding tasks and work on your projects wherever you are.':
      '通过 GitHub 移动版启动云端智能体会话，委派编码任务并随时随地处理项目。',
    'Start a session': '启动会话'
  }
} satisfies PageDictionary

export default mergeDictionaries(expertServices, platformPages) satisfies PageDictionary

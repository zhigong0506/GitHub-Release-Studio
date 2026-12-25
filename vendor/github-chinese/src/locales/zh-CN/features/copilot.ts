import type { PageDictionary } from '../../../core/types'

/** /features/copilot：产品介绍、使用方式、定价、常见问题与无障碍提示。 */
export default {
  scoped: {
    'Plans & pricing for every developer & team': '面向每位开发者和团队的计划与定价',
    'GitHub Copilot · Plans & pricing for every developer & team · GitHub': 'GitHub Copilot · 面向每位开发者和团队的计划与定价 · GitHub',
    // 比较表中的 React 文本节点及脚注会分别插入，不能只匹配整段。
    'GitHub Copilot is available on your favorite platforms:': '你可以在喜欢的平台上使用 GitHub Copilot：',
    'GitHub AI Credits': 'GitHub AI 额度',
    'Credits used when interacting with Copilot features.': '与 Copilot 功能交互时使用的额度。',
    'Agent mode, code review, Copilot in the cloud, Copilot CLI, and Copilot app consume GitHub AI Credits.':
      '智能体模式、代码审查、云端 Copilot、Copilot CLI 和 Copilot 应用会消耗 GitHub AI 额度。',
    'Free plan supports CLI and agent mode.': '免费版支持 CLI 和智能体模式。',
    plan: '计划',
    'Limited chat and agent usage': '有限的聊天和智能体用量',
    'Variable additional usage on top of your base.': '在基础额度之上的可变额外用量。',
    'Flex allotments may change over time.': '弹性额度可能随时间变化。',
    'Agent mode, code review, coding agent, Copilot CLI, and Copilot Chat use AI Credits, with usage varying by model. Model options may vary by feature.':
      '智能体模式、代码审查、编码智能体、Copilot CLI 和 Copilot 聊天会使用 AI 额度，具体用量因模型而异。模型选项可能因功能而异。',
    'Learn more about AI Credits': '了解 AI 额度',
    'Users who purchase Copilot Pro, Pro+, or Max through GitHub Mobile in-app purchase (IAP) can’t buy additional AI credits through GitHub Mobile.':
      '通过 GitHub 移动版应用内购买 (IAP) 订阅 Copilot 专业版、专业增强版或 Max 的用户，无法通过 GitHub 移动版购买额外的 AI 额度。',
    'Runs on GitHub Actions and consumes Actions minutes.': '在 GitHub 操作上运行并消耗操作分钟数。',
    'Authentication with SAML single sign-on (SSO)': '使用 SAML 单一登录 (SSO) 进行身份验证',
    'available for organizations using GitHub Enterprise Cloud.': '适用于使用 GitHub 企业云的组织。',
    Footnotes: '脚注',
    'Ai coding agent': 'AI 编码智能体',
    'Move from a single task to a project spanning repositories without losing context. Bring in the tools you use, automate recurring work, and decide what ships.':
      '从单项任务扩展到跨存储库项目，同时保留完整上下文。接入常用工具、自动处理重复工作，并决定交付哪些更改。',
    'Download for Windows (x64)': '下载 Windows 版（x64）',
    'GitHub Copilot App download options': 'GitHub Copilot 应用下载选项',
    'GitHub Copilot Desktop App': 'GitHub Copilot 桌面应用',
    'Install in CLI': '在 CLI 中安装',
    'Copilot CLI install options': 'Copilot CLI 安装选项',
    'GitHub Copilot in Visual Studio Code': 'Visual Studio Code 中的 GitHub Copilot',
    'Open in IDE': '在 IDE 中打开',
    'More ways to get started with GitHub Copilot': '开始使用 GitHub Copilot 的更多方式',
    'Work with Copilot from task to merge': '与 Copilot 协作完成从任务到合并的全流程',
    'Start from an issue or pull request': '从议题或拉取请求开始',
    'Open a Copilot session with the task, discussion, and repository context already connected.':
      '开启 Copilot 会话，任务、讨论和存储库上下文已关联就绪。',
    'Run tasks in parallel': '并行运行任务',
    'Give each task its own session and track progress from one view.': '为每项任务创建独立会话，在同一个视图中跟踪进度。',
    'Explore agent delegation': '了解智能体委派',
    'Continue work across surfaces': '跨界面继续工作',
    'Let long-running tasks continue, then check progress or resume them from the Copilot app, CLI, editor, github.com, or GitHub Mobile.':
      '让耗时任务持续运行，随后通过 Copilot 应用、CLI、编辑器、github.com 或 GitHub 移动版查看进度或继续任务。',
    'Explore Copilot surfaces': '了解 Copilot 的使用界面',
    'Automate recurring work': '自动处理重复工作',
    'Run reusable agent tasks on demand, on a schedule, or from supported triggers.':
      '按需、按计划或通过支持的触发器运行可复用的智能体任务。',
    'Create an automation': '创建自动化任务',
    'Review local changes': '审查本地更改',
    'Find code quality and security issues before opening a pull request, then ask Copilot to address the findings you choose.':
      '在创建拉取请求前发现代码质量和安全问题，然后让 Copilot 处理你选定的问题。',
    'Review a change': '审查更改',
    'Review pull requests': '审查拉取请求',
    'Combine Copilot code review with team feedback and checks. Delegate follow-up changes to the Copilot cloud agent when needed.':
      '结合 Copilot 代码审查、团队反馈和检查，必要时将后续更改委派给 Copilot 云端智能体。',
    'Explore Copilot code review': '了解 Copilot 代码审查',
    'Use the right model for each task': '为每项任务选用合适的模型',
    'Let Copilot choose': '让 Copilot 选择',
    'Match each task with one or more models, balancing quality, speed, and cost.': '为每项任务匹配一个或多个模型，兼顾质量、速度与成本。',
    'See how it works': '了解工作原理',
    'Choose your model': '选择你的模型',
    'Select a specific model when you want direct control.': '需要直接控制时，可选择特定模型。',
    'Explore available models': '了解可用模型',
    'Add cloud or local models': '添加云端或本地模型',
    'Connect supported cloud model providers with your own API key, or run models locally with Ollama and Foundry Local.':
      '使用自己的 API 密钥连接受支持的云端模型提供商，或通过 Ollama 和 Foundry Local 在本地运行模型。',
    'Connect your models': '连接你的模型',
    'Extend Copilot': '扩展 Copilot',
    'Start with your repository': '从你的存储库开始',
    'Use code, pull requests, issues, and search results to give Copilot context for the task.':
      '利用代码、拉取请求、议题和搜索结果，为 Copilot 提供任务上下文。',
    'Use repository context': '使用存储库上下文',
    'Add your instructions': '添加你的指令',
    'Define coding standards and repeatable workflows with repository instructions and skills.':
      '通过存储库指令和技能定义编码标准及可重复使用的工作流。',
    'Add instructions or skills': '添加指令或技能',
    'Connect your services': '连接你的服务',
    'Use Copilot Connectors to bring in data and tools from the services you already use.':
      '使用 Copilot 连接器接入常用服务中的数据和工具。',
    'Explore Copilot connectors': '了解 Copilot 连接器',
    'Find more tools': '查找更多工具',
    'Discover MCP servers, skills, and plugins on GitHub, then add the ones you choose.':
      '在 GitHub 上发现 MCP 服务器、技能和插件，再添加所需工具。',
    'Discover tools': '发现工具',
    'Get the most out of GitHub Copilot': '充分利用 GitHub Copilot',
    'Get hands-on training with the Copilot App': '通过 Copilot 应用开展实践培训',
    'Use cases': '使用场景',
    'See Copilot in action': '观看 Copilot 实际演示',
    'Copilot use cases': 'Copilot 使用场景',
    'Explore the latest releases': '了解最新版本',
    'See the Changelog': '查看更新日志',
    Plans: '计划',
    'Take flight with GitHub Copilot': '使用 GitHub Copilot 开启新篇章',
    'Pricing plans': '定价计划',
    'For individuals': '面向个人',
    'For businesses': '面向企业',
    'For getting started with GitHub Copilot.': '适合初次使用 GitHub Copilot。',
    USD: '美元',
    "What's included:": '包含内容：',
    '2,000 completions per month': '每月 2,000 次代码补全',
    'Access to Haiku 4.5, GPT-5 mini, and more': '可使用 Haiku 4.5、GPT-5 mini 等模型',
    'Community Support': '社区支持',
    'Access to Copilot Fusion Standard': '可使用 Copilot Fusion Standard',
    'No credit card required. Verified students have access to the GitHub Copilot Student plan.':
      '无需信用卡。经验证的学生可使用 GitHub Copilot 学生版计划。',
    'For everyday coding with agents in GitHub Copilot.': '适合使用 GitHub Copilot 智能体进行日常编码。',
    'per user / month': '每位用户/月',
    'per user per month': '每位用户每月',
    'Everything in Free and:': '包含免费版的所有功能，另加：',
    'Access to Copilot in the cloud and code review': '可使用云端 Copilot 和代码审查',
    Unlimited: '无限次',
    'code completion and next edit suggestions': '代码补全和下一处编辑建议',
    'Access to 3rd party agents (Claude Code and Codex)': '可使用第三方智能体（Claude Code 和 Codex）',
    'Model selection': '模型选择',
    '$15 monthly total credits for Pro': '专业版每月总计 15 美元额度',
    'For more complex development with premium models.': '适合使用高级模型开展更复杂的开发。',
    'Everything in Pro and:': '包含专业版的所有功能，另加：',
    'Access to premium models, including Opus': '可使用 Opus 等高级模型',
    'Audit logs': '审核日志',
    '4x+ included usage than Pro': '包含的用量超过专业版的 4 倍',
    '$70 monthly total credits for Pro+': '专业增强版每月总计 70 美元额度',
    'Access to Copilot Fusion Standard, High, and Max': '可使用 Copilot Fusion Standard、High 和 Max',
    'For sustained, high-volume agent workflows with GitHub Copilot.': '适合通过 GitHub Copilot 持续开展高用量智能体工作流。',
    'Everything in Pro+ and:': '包含专业增强版的所有功能，另加：',
    'Priority access to new models and features': '优先使用新模型和新功能',
    '2.9x+ included usage than Pro+': '包含的用量超过专业增强版的 2.9 倍',
    '$200 monthly total credits for Max': 'Max 每月总计 200 美元额度',
    'Best value': '超值之选',
    'Compare all plan features': '比较所有计划的功能',
    'Build what’s next': '构建未来',
    "Whether you're charged with scaling enterprise operations or boosting developer productivity, GitHub Copilot equips you to build what’s next.":
      '无论你负责扩大企业运营规模，还是提高开发者生产力，GitHub Copilot 都能助你构建未来。',
    'Explore Copilot for Business': '了解 Copilot 商业版',
    General: '常规',
    'GitHub Copilot is an AI coding agent that helps you write, understand, and ship software. It helps you across every step of the software development lifecycle including exploring your codebase, planning your project, automating your workflows, reviewing your changes, and resolving merge conflicts.':
      'GitHub Copilot 是一款 AI 编码智能体，可帮助你编写、理解和交付软件。它贯穿软件开发生命周期的每个环节，包括探索代码库、规划项目、自动化工作流、审查更改和解决合并冲突。',
    'Because Copilot is built into GitHub, it works within the development workflow you already use:':
      'Copilot 内置于 GitHub，可在你熟悉的开发工作流中发挥作用：',
    'Your code and its history.': '你的代码及其历史记录。',
    'The issues and pull requests you already use to track work.': '你已用于跟踪工作的议题和拉取请求。',
    'The automations you run in your repository.': '你在存储库中运行的自动化任务。',
    'A change can start as an issue, be picked up by an agent, return as a pull request, get reviewed for quality and security, and be merged. You and Copilot work on it in the same place, with the same context, instead of moving code into separate tools and back again.':
      '一项更改可以始于议题，由智能体接手并提交为拉取请求，经过质量和安全审查后合并。你与 Copilot 在同一处、基于相同上下文协作，无需在不同工具间来回转移代码。',
    'What languages, IDEs, and surfaces does GitHub Copilot support?': 'GitHub Copilot 支持哪些语言、IDE 和使用界面？',
    'GitHub Copilot is trained on all languages that appear in public repositories.':
      'GitHub Copilot 的训练数据涵盖公共存储库中出现的所有语言。',
    'GitHub Copilot is available in multiple IDEs including Visual Studio Code, Visual Studio, JetBrains IDEs, XCode, Vim, Neovim, Zed, and Eclipse. GitHub Copilot is also available in the terminal/CLI, through the GitHub Copilot desktop app, on the web, on mobile, in Slack, and in Teams. You can easily start working on one surface and continue the same session on another. Learn more':
      'GitHub Copilot 可在多种 IDE 中使用，包括 Visual Studio Code、Visual Studio、JetBrains IDE、XCode、Vim、Neovim、Zed 和 Eclipse。也可在终端/CLI、GitHub Copilot 桌面应用、网页、移动设备、Slack 和 Teams 中使用。你可以轻松地在一个界面中开始工作，再在另一个界面中继续同一会话。了解更多请点击',
    here: '此处',
    'How can I get started using GitHub Copilot?': '如何开始使用 GitHub Copilot？',
    'You can find a plethora of resources on': '你可以在',
    'including quickstart guides for multiple surfaces and best practices. Our community has built':
      '中找到丰富的资源，包括多个使用界面的快速入门指南和最佳实践。我们的社区打造了',
    'to share reusable agents, skills, instructions, hooks, and tools built by developers to help you ship faster with Copilot. You can also find':
      '，用于分享开发者创建的可复用智能体、技能、指令、钩子和工具，助你通过 Copilot 更快交付。你还可以查阅',
    tutorials: '教程',
    'YouTube videos': 'YouTube 视频',
    'to help you get started today!': '，立即开始使用！',
    'What are GitHub AI Credits?': '什么是 GitHub AI 额度？',
    'GitHub AI Credits are how you pay for AI usage in GitHub Copilot. Every plan includes a monthly allowance: 1 AI credit = $0.01 USD.':
      'GitHub AI 额度是你支付 GitHub Copilot AI 用量的方式。每个计划都包含每月额度：1 AI 额度 = 0.01 美元。',
    "You use credits when you chat with Copilot and work with agents. Code completions and next edit suggestions don't use credits. They remain unlimited with every paid plan.":
      '与 Copilot 聊天或使用智能体时会消耗额度。代码补全和下一处编辑建议不会消耗额度，所有付费计划均可无限次使用。',
    'How many credits an interaction uses depends on the model you choose and the complexity of the task. A quick question to a lightweight model costs a fraction of a credit. A longer agent session on a frontier model across many files costs more.':
      '每次交互消耗的额度取决于所选模型和任务复杂程度。向轻量模型提出简短问题只需少量额度；使用前沿模型跨多个文件开展较长的智能体会话则会消耗更多。',
    'What are the differences between the Free, Pro, Pro+, Max, Business, and Enterprise plans?':
      '免费版、专业版、专业增强版、Max、商业版和企业版计划之间有何区别？',
    'GitHub Copilot has multiple offerings for organizations and individual developers. Key differences between the plans include total GitHub AI Credits and available models. To see more information and a comparison chart between plans, please see our':
      'GitHub Copilot 为组织和个人开发者提供多种计划。主要区别在于 GitHub AI 总额度和可用模型。有关详细信息和计划比较表，请参阅',
    'plans & pricing page': '计划与定价页面',
    'What happens when I hit my usage limit?': '达到用量上限后会怎样？',
    "When you've used your monthly allowance, you have a few options:": '用完每月额度后，你有以下几种选择：',
    'Wait for your next cycle. Your included allowance resets every month.': '等待下一个周期。计划包含的额度会每月重置。',
    'Keep working with paid usage. Set a dollar budget for additional usage and Copilot continues without interruption. Credits draw down at $0.01 each, so a $10 budget covers 1,000 credits.':
      '付费继续使用。为额外用量设置美元预算，Copilot 即可不间断地继续工作。每个额度按 0.01 美元扣费，因此 10 美元预算可支付 1,000 个额度。',
    'Switch to a less expensive model. Lightweight models use fewer credits per interaction and stretch your remaining allowance further.':
      '切换到价格较低的模型。轻量模型每次交互消耗的额度较少，可让剩余额度使用更久。',
    "On GitHub Copilot Business and GitHub Copilot Enterprise, admins set usage limits and decide whether additional paid usage is allowed. If it isn't, Copilot pauses until the next cycle.":
      '在 GitHub Copilot 商业版和企业版中，管理员会设置用量上限，并决定是否允许额外付费用量。若不允许，Copilot 将暂停，直到下一个周期开始。',
    'You can track your usage and reset date in your Copilot settings, with alerts at 75%, 90%, and 100% of any configured budget.':
      '你可以在 Copilot 设置中跟踪用量和重置日期，并在达到任何已配置预算的 75%、90% 和 100% 时收到提醒。',
    'What is included in GitHub Copilot Free?': 'GitHub Copilot 免费版包含哪些内容？',
    "GitHub Copilot Free users are limited to 2,000 completions and access to entry level models per month. If you're on the Free plan, you can upgrade to Pro through your":
      'GitHub Copilot 免费版用户每月最多可使用 2,000 次代码补全和入门级模型。若你正在使用免费版，可通过',
    'Copilot settings page': 'Copilot 设置页面',
    'or directly on the': '或直接在',
    'Copilot marketing page': 'Copilot 产品介绍页',
    'What personal data does GitHub Copilot process?': 'GitHub Copilot 会处理哪些个人数据？',
    'GitHub Copilot processes personal data based on how Copilot is accessed and used: whether via GitHub.com, mobile app, extensions, or one of various IDE extensions, or through features like suggestions for the command line interface (CLI), IDE code completions, or personalized chat on GitHub.com. The types of personal data processed may include:':
      'GitHub Copilot 会根据访问和使用方式处理个人数据：无论通过 GitHub.com、移动应用、扩展或各类 IDE 扩展，还是通过命令行界面（CLI）建议、IDE 代码补全、GitHub.com 个性化聊天等功能。处理的个人数据类型可能包括：',
    'User Engagement Data:': '用户互动数据：',
    'This includes pseudonymous identifiers captured on user interactions with Copilot, such as accepted or dismissed completions, error messages, system logs, and product usage metrics.':
      '包括用户与 Copilot 交互时收集的化名标识符，例如接受或忽略的补全、错误消息、系统日志和产品使用指标。',
    'Prompts:': '提示：',
    "These are inputs for chat or code, along with context, sent to Copilot's AI to generate suggestions.":
      '这是发送给 Copilot AI 以生成建议的聊天或代码输入及其上下文。',
    'Suggestions:': '建议：',
    'These are the AI-generated code lines or chat responses provided to users based on their prompts.':
      '这是 AI 根据用户提示生成的代码行或聊天回复。',
    'Feedback Data:': '反馈数据：',
    'This comprises real-time user feedback, including reactions (e.g., thumbs up/down) and optional comments, along with feedback from support tickets.':
      '包括用户的即时反馈，例如表态（如赞/踩）、可选评论，以及支持工单中的反馈。',
    'How does GitHub use the Copilot data from Business and Enterprise Subscribers?':
      'GitHub 如何使用商业版和企业版订阅者的 Copilot 数据？',
    'How GitHub uses Copilot data depends on how the user accesses Copilot and for what purpose. GitHub generally uses personal data to:':
      'GitHub 如何使用 Copilot 数据取决于用户的访问方式和使用目的。GitHub 通常将个人数据用于：',
    "Deliver, maintain, and update the services as per the customer's configuration and usage, to ensure personalized experiences and recommendations":
      '根据客户的配置和使用情况交付、维护和更新服务，确保提供个性化体验和推荐',
    "Troubleshoot, which involves preventing, detecting, resolving, and mitigating issues, including security incidents and product-related problems, by fixing software bugs and maintaining the online services' functionality and up-to-dateness":
      '通过修复软件缺陷并保持在线服务的功能正常和及时更新，预防、检测、解决和缓解安全事件及产品问题等故障',
    'Enhance user productivity, reliability, effectiveness, quality, privacy, accessibility, and security by keeping the service current and operational':
      '保持服务正常运行并及时更新，提高用户的生产力、可靠性、有效性、质量、隐私、无障碍性和安全性',
    'These practices are outlined in GitHub’s Data Protection Agreement (': '这些做法列于 GitHub 的数据保护协议（',
    'DPA)': 'DPA）',
    ', which details our data handling commitments to our data controller customers. GitHub also uses certain personal data with customer authorization under the DPA, for the following purposes:':
      '，其中详述了我们对作为数据控制者的客户作出的数据处理承诺。在 DPA 授权下，GitHub 还会将某些个人数据用于以下用途：',
    'Billing and account management': '计费和帐户管理',
    'To comply with and resolve legal obligations': '履行和处理法律义务',
    'For abuse detection, prevention, and protection, virus scanning, and scanning to detect violations of terms of service':
      '检测、预防和防范滥用行为，扫描病毒，以及检测违反服务条款的行为',
    'To generate summary reports for calculating employee commissions and partner incentives':
      '生成用于计算员工佣金和合作伙伴激励的摘要报告',
    'To produce aggregated reports for internal use and strategic planning, covering areas like forecasting, revenue analysis, capacity planning, and product strategy.':
      '生成用于内部使用和战略规划的汇总报告，涵盖预测、收入分析、容量规划和产品策略等领域。',
    'To learn more, read more at our': '如需了解更多，请访问我们的',
    'Copilot Trust Center': 'Copilot 信任中心',
    'How does GitHub use the Copilot data from Individual (Free/Pro/Pro+) Subscribers?':
      'GitHub 如何使用个人订阅者（免费版/专业版/专业增强版）的 Copilot 数据？',
    'GitHub uses the Copilot data from Individual subscribers for all the operational purposes described above for Business/Enterprise subscribers.':
      'GitHub 会将个人订阅者的 Copilot 数据用于上述适用于商业版/企业版订阅者的所有运营用途。',
    'In addition, for Individual subscribers only:': '此外，仅针对个人订阅者：',
    'GitHub may use Copilot interaction data — including prompts (inputs),': 'GitHub 可能使用 Copilot 交互数据，包括提示（输入）、',
    'uggestions (outputs), and code snippets generated during Copilot sessions — to train and improve AI models. This training helps improve code suggestions for all Copilot users.':
      '（输出）以及 Copilot 会话中生成的代码片段，来训练和改进 AI 模型。这种训练有助于改善所有 Copilot 用户的代码建议。',
    'Individual subscribers can opt out of having their data used for AI model training at any time through':
      '个人订阅者可随时通过以下地址选择不将自己的数据用于 AI 模型训练',
    '. Opting out does not affect your access to Copilot features.': '。退出不会影响你使用 Copilot 功能。',
    "For details on GitHub's data processing activities as a controller, particularly for Copilot Free, Copilot Pro, and Copilot Pro customers, refer to the":
      '有关 GitHub 作为数据控制者的数据处理活动，特别是面向 Copilot 免费版、专业版和专业版客户的活动，详情请参阅',
    'GitHub Privacy Statement.': 'GitHub 隐私声明。',
    'Does GitHub Copilot support compliance with the GDPR and other data protection laws?':
      'GitHub Copilot 是否支持遵守 GDPR 和其他数据保护法律？',
    'Yes. GitHub and customers can enter a': '是的。GitHub 和客户可以签订',
    'Data Protection Agreement': '数据保护协议',
    'that supports compliance with the GDPR and similar legislation.': '，以支持遵守 GDPR 和类似法律。',
    'Does GitHub Copilot ever output personal data?': 'GitHub Copilot 是否可能输出个人数据？',
    "While we've designed GitHub Copilot with privacy in mind, the expansive definition of personal data under legislation like the EU’s General Data Protection Regulation (GDPR) means we can't guarantee it will never output such data. The Large Language Model (LLM) powering GitHub Copilot was trained on public code and there were instances in our tests where the tool made suggestions resembling personal data. These suggestions were typically synthesized and not tied to real individuals.":
      '虽然我们在设计 GitHub Copilot 时已考虑隐私，但欧盟《通用数据保护条例》（GDPR）等法律对个人数据的定义十分广泛，因此无法保证它绝不会输出此类数据。GitHub Copilot 所使用的大语言模型（LLM）在公开代码上进行训练，测试中曾出现类似个人数据的建议。这些建议通常是合成的，并未关联真实个人。',
    'How does Copilot allow users to access, alter or delete personal data?': 'Copilot 如何让用户访问、更改或删除个人数据？',
    'These actions are available to Copilot users as described in the': 'Copilot 用户可以按照以下声明所述执行这些操作',
    'Responsible AI': '负责任的 AI',
    'What are the intellectual property considerations when using GitHub Copilot?': '使用 GitHub Copilot 时需要考虑哪些知识产权问题？',
    'The primary IP considerations for GitHub Copilot relate to copyright. The model that powers Copilot is trained on a broad collection of publicly accessible code, which may include copyrighted code, and Copilot’s suggestions (in rare instances) may resemble the code its model was trained on. Here’s some basic information you should know about these considerations:':
      'GitHub Copilot 的主要知识产权考量与版权有关。Copilot 所使用的模型在广泛收集的公开代码上进行训练，其中可能包含受版权保护的代码；Copilot 的建议在极少数情况下可能类似于训练模型所用的代码。以下是你应了解的基本信息：',
    'Copyright law permits the use of copyrighted works to train AI models: Countries around the world have provisions in their copyright laws that enable machines to learn, understand, extract patterns, and facts from copyrighted materials, including software code. For example, the European Union, Japan, and Singapore, have express provisions permitting machine learning to develop AI models. Other countries including Canada, India, and the United States also permit such training under their fair use/fair dealing provisions. GitHub Copilot’s AI model was trained with the use of code from GitHub’s public repositories—which are publicly accessible and within the scope of permissible copyright use.':
      '版权法允许使用受版权保护的作品训练 AI 模型：世界各国的版权法均有相关规定，允许机器从受版权保护的材料（包括软件代码）中学习、理解并提取模式和事实。例如，欧盟、日本和新加坡明确规定允许通过机器学习开发 AI 模型。加拿大、印度和美国等国家也允许根据合理使用/公平处理条款开展此类训练。GitHub Copilot 的 AI 模型使用 GitHub 公共存储库中的代码进行训练，这些代码可公开访问，且属于允许的版权使用范围。',
    'What about copyright risk in suggestions? In rare instances (less than 1% based on GitHub’s research), suggestions from GitHub may match examples of code used to train GitHub’s AI model. Again, Copilot does not “look up” or “copy and paste” code, but is instead using context from a user’s workspace to synthesize and generate a suggestion.':
      '建议是否存在版权风险？在极少数情况下（根据 GitHub 的研究，不到 1%），GitHub 的建议可能与用于训练其 AI 模型的代码示例匹配。再次强调，Copilot 不会“查找”或“复制粘贴”代码，而是利用用户工作区的上下文合成并生成建议。',
    'Our experience shows that matching suggestions are most likely to occur in two situations: (i) when there is little or no context in the code editor for Copilot’s model to synthesize, or (ii) when a matching suggestion represents a common approach or method. If a code suggestion matches existing code, there is risk that using that suggestion could trigger claims of copyright infringement, which would depend on the amount and nature of code used, and the context of how the code is used. In many ways, this is the same risk that arises when using any code that a developer does not originate, such as copying code from an online source, or reusing code from a library. That is why responsible organizations and developers recommend that users employ code scanning policies to identify and evaluate potential matching code.':
      '我们的经验表明，建议与现有代码匹配最可能出现在两种情况中：（i）代码编辑器中几乎没有或完全没有供 Copilot 模型合成的上下文；（ii）匹配的建议属于常见做法或方法。如果代码建议与现有代码匹配，使用该建议可能引发版权侵权主张，具体取决于所用代码的数量、性质及使用情境。这在许多方面与使用任何非开发者原创代码的风险相同，例如从网上复制代码或复用代码库中的代码。因此，负责任的组织和开发者建议用户采用代码扫描策略，识别并评估潜在的匹配代码。',
    'In Copilot, you can opt whether to allow Copilot to suggest code completions that match publicly available code on GitHub.com. For more information, see "':
      '在 Copilot 中，你可以选择是否允许建议与 GitHub.com 上公开代码匹配的代码补全。有关详细信息，请参阅“',
    'Configuring GitHub Copilot settings on GitHub.com': '在 GitHub.com 上配置 GitHub Copilot 设置',
    '". If you have allowed suggestions that match public code, GitHub Copilot can provide you with details about the matching code when you accept such suggestions. Matching code does not necessarily mean copyright infringement, so it is ultimately up to the user to determine whether to use the suggestion, and what and who to attribute (along with other license compliance) in appropriate circumstances.':
      '”。如果你允许与公开代码匹配的建议，GitHub Copilot 可在你接受此类建议时提供匹配代码的详细信息。代码匹配并不一定意味着侵犯版权，因此，最终应由用户决定是否使用建议，以及在适当情况下应注明哪些内容和作者（同时遵守其他许可证要求）。',
    'Does GitHub Copilot include a filtering mechanism to mitigate risk?': 'GitHub Copilot 是否包含降低风险的过滤机制？',
    'Yes, GitHub Copilot does include an optional code referencing filter to detect and suppress certain suggestions that match public code on GitHub.':
      '是的，GitHub Copilot 提供可选的代码引用过滤器，用于检测并阻止与 GitHub 公开代码匹配的某些建议。',
    'GitHub has created a duplication detection filter to detect and suppress suggestions that contain code segments over a certain length that match public code on GitHub. This filter can be enabled by the administrator for your enterprise and it can apply for all organizations within your enterprise, or the administrator can defer control to individual organizations.':
      'GitHub 创建了重复检测过滤器，用于检测并阻止包含超过一定长度、且与 GitHub 公开代码匹配的代码片段的建议。企业管理员可启用此过滤器，并应用于企业内所有组织，也可将控制权交给各个组织。',
    'With the filter enabled, Copilot checks code suggestions for matches or near-matches against public code on GitHub of 65 lexemes or more (on average,150 characters). If there is a match, the suggestion will not be shown to the user.':
      '启用过滤器后，Copilot 会检查代码建议是否与 GitHub 上 65 个或更多词素（平均约 150 个字符）的公开代码匹配或近似匹配。若匹配，该建议将不会显示给用户。',
    'GitHub Copilot also includes filters to block offensive language in the prompts and to avoid synthesizing suggestions in sensitive contexts. We continue to work on improving the filter system to more intelligently detect and remove offensive outputs. If you see offensive outputs, please report them directly to':
      'GitHub Copilot 还提供过滤器，以阻止提示中的冒犯性语言，并避免在敏感情境下合成建议。我们会持续改进过滤系统，更智能地检测并移除冒犯性输出。如果你发现此类输出，请直接报告至',
    'so that we can improve our safeguards. GitHub takes this challenge very seriously and we are committed to addressing it.':
      '，以便我们改进防护措施。GitHub 非常重视这一挑战，并致力于解决。',
    'In addition to off-topic, harmful, and offensive output filters, GitHub Copilot also scans the outputs for vulnerable code.':
      '除过滤偏题、有害和冒犯性输出外，GitHub Copilot 还会扫描输出中的易受攻击代码。',
    'Can GitHub Copilot introduce insecure code in its suggestions?': 'GitHub Copilot 是否可能在建议中引入不安全的代码？',
    'Public code may contain insecure coding patterns, bugs, or references to outdated APIs or idioms. When GitHub Copilot synthesizes code suggestions based on this data, it can also synthesize code that contains these undesirable patterns. Copilot has filters in place that either block or notify users of insecure code patterns that are detected in Copilot suggestions. These filters target the most common vulnerable coding patterns, including':
      '公开代码可能包含不安全的编码模式、缺陷，或对过时 API 和惯用写法的引用。GitHub Copilot 根据这些数据合成代码建议时，也可能生成含有这些不良模式的代码。Copilot 的过滤器会阻止建议中检测到的不安全代码模式，或通知用户。这些过滤器针对最常见的易受攻击编码模式，包括',
    'hardcoded credentials': '硬编码凭据',
    'SQL injections': 'SQL 注入',
    'path injections': '路径注入',
    '. Additionally, in recent years we’ve provided tools such as GitHub Advanced Security, GitHub Actions, Dependabot, and CodeQL to open source projects to help improve code quality. Of course, you should always use GitHub Copilot together with good testing and code review practices and security tools, as well as your own judgment.':
      '。此外，近年来我们为开源项目提供了 GitHub 高级安全、GitHub 操作、Dependabot 和 CodeQL 等工具，以帮助提高代码质量。当然，你应始终结合良好的测试和代码审查实践、安全工具以及自身判断来使用 GitHub Copilot。',
    'Is GitHub Copilot intended to fully automate code generation and replace developers?':
      'GitHub Copilot 是否旨在完全自动化代码生成并取代开发者？',
    'No. GitHub Copilot is a tool intended to make developers more efficient. It’s not intended to replace developers.':
      '不是。GitHub Copilot 是一款旨在提高开发者效率的工具，并非用于取代开发者。',
    'Developers should use exactly the same sorts of safeguards and diligence with Copilot’s suggestions as they would use with any third-party code.':
      '开发者对待 Copilot 建议时，应采取与使用任何第三方代码时相同的防护措施并保持同样的谨慎。',
    'Practices such as rigorous functionality testing, code scanning, security testing, etc. should continue policies with Copilot’s suggestions. Moreover, you should make sure your code editor or editor does not automatically compile or run generated code before you review it.':
      '应对 Copilot 的建议继续执行严格的功能测试、代码扫描和安全测试等实践。此外，应确保代码编辑器或编辑器不会在你审查之前自动编译或运行生成的代码。',
    'Does GitHub Copilot support accessibility features?': 'GitHub Copilot 是否支持无障碍功能？',
    'We are conducting internal testing of GitHub Copilot’s ease of use by developers with disabilities and working to ensure that GitHub Copilot is accessible to all developers. Learn more about accessibility at GitHub and view our detailed documentation on various accessibility topics and features, including instructions for using our products with screen readers and other assistive technologies at our':
      '我们正在对残障开发者使用 GitHub Copilot 的便利性进行内部测试，并努力确保所有开发者都能无障碍地使用 GitHub Copilot。若要了解 GitHub 的无障碍功能，并查看有关各类无障碍主题和功能的详细文档（包括通过屏幕阅读器和其他辅助技术使用产品的说明），请访问我们的',
    'GitHub Accessibility website': 'GitHub 无障碍网站',
    'Will GitHub Copilot work as well using languages other than English?': '使用英语以外的语言时，GitHub Copilot 能同样有效地工作吗？',
    'Given public sources are predominantly in English, GitHub Copilot will likely work less well in scenarios where natural language prompts provided by the developer are not in English and/or are grammatically incorrect. Therefore, non-English speakers might experience a lower quality of service.':
      '由于公开来源主要为英语，当开发者提供的自然语言提示不是英语或语法不正确时，GitHub Copilot 的效果可能较差。因此，非英语使用者可能体验到较低的服务质量。',
    'Your AI coding agent': '你的 AI 编码智能体',
    'Download for Windows (ARM)': '下载 Windows 版（ARM）',
    'Download for macOS (Intel)': '下载 macOS 版（Intel）',
    'Download for macOS (Silicon)': '下载 macOS 版（Apple 芯片）',
    'Download for Linux': '下载 Linux 版',
    'Install with npm': '使用 npm 安装',
    'Install with script': '使用脚本安装',
    'Install with WinGet': '使用 WinGet 安装',
    'Install with Homebrew': '使用 Homebrew 安装',
    'For teams that want pooled credits and control.': '适合需要共享额度和管控的团队。',
    'For org-wide rollout and larger pooled credits.': '适合在整个组织中部署，并共享更大额度。',
    'Everything in Business and:': '包含商业版的所有功能，另加：',
    'Access to cloud agent and code review': '可使用云端智能体和代码审查',
    'Access to 3rd party agents': '可使用第三方智能体',
    '1,900 credits per user': '每位用户 1,900 个额度',
    '2,000 more credits per user': '每位用户额外获得 2,000 个额度',
    'Unlimited code completion and next edit': '无限次代码补全和下一处编辑建议',
    'Web-based support': '在线支持',
    'IP indemnity and data privacy': '知识产权赔偿保障和数据隐私',
    'Access control, budget control, and governance': '访问控制、预算管控和治理',
    'Access to broad model catalog': '可使用丰富的模型',
    'Code review will incur Actions usage.': '代码审查将产生操作用量。',
    'Response times may vary during periods of high usage. Requests may be subject to rate limiting.':
      '高用量时段的响应时间可能不同。请求可能受到速率限制。',
    'Flex allotments will vary over time.': '弹性额度分配会随时间变化。',
    // /features/copilot/plans#compare 比较表
    'Compare features': '比较功能',
    'Total GitHub AI Credits': 'GitHub AI 总额度',
    'Credits used when interacting with Copilot features. Agent mode, code review, Copilot in the cloud, Copilot CLI, and Copilot app consume GitHub AI Credits. Free plan supports CLI and agent mode. Learn more':
      '与 Copilot 功能交互时使用的额度。智能体模式、代码审查、云端 Copilot、Copilot CLI 和 Copilot 应用会消耗 GitHub AI 额度。免费版支持 CLI 和智能体模式。了解更多',
    'Free plan': '免费版计划',
    'Pro plan': '专业版计划',
    'Pro+ plan': '专业增强版计划',
    'Max plan': 'Max 计划',
    'Base credits': '基础额度',
    'Flex allotment': '弹性额度',
    'Variable additional usage on top of your base. Flex allotments may change over time.':
      '在基础额度之上的可变额外用量。弹性额度可能随时间变化。',
    'Not included': '不包含',
    Included: '包含',
    'Pooled usage': '共享用量',
    'Included AI credits are shared org-wide with admin controls for spending.': '包含的 AI 额度在整个组织内共享，并由管理员控制支出。',
    'Purchase additional GitHub AI Credits': '购买额外的 GitHub AI 额度',
    'Supported environments': '支持的环境',
    'Editors and IDEs': '编辑器和 IDE',
    'See all the supported editors': '查看所有支持的编辑器',
    'GitHub (including github.com and GitHub Mobile)': 'GitHub（包括 github.com 和 GitHub 移动版）',
    'Agent mode': '智能体模式',
    'Agent mode use in VS Code, Visual Studio, JetBrains, Eclipse, and Xcode':
      '在 VS Code、Visual Studio、JetBrains、Eclipse 和 Xcode 中使用智能体模式',
    'Integrates with MCP servers': '集成 MCP 服务器',
    'Custom instructions and agents': '自定义指令和智能体',
    'App modernization for Java and .NET': 'Java 和 .NET 应用现代化',
    'Assign work to Copilot and it creates a pull request': '将工作分配给 Copilot 由它创建拉取请求',
    'Code review': '代码审查',
    'Pull request reviews in GitHub': '在 GitHub 中审查拉取请求',
    'File diff reviews in code editors': '在代码编辑器中审查文件差异',
    'Custom instructions with instructions.md': '使用 instructions.md 自定义指令',
    'Copilot in the cloud': '云端 Copilot',
    'Assign work to Copilot to research, plan, and write code — with or without a pull request':
      '将研究、规划和编写代码的工作分配给 Copilot，无论是否创建拉取请求',
    'Delegate tasks to third-party coding agents like Claude by Anthropic and OpenAI Codex (Preview)':
      '将任务委派给 Anthropic Claude 和 OpenAI Codex 等第三方编码智能体（预览版）',
    'Start and track issues from agents page or panel': '从智能体页面或面板创建并跟踪议题',
    'Start and track issues from code editors': '从代码编辑器创建并跟踪议题',
    'Start and track issues from third-party project management tools': '从第三方项目管理工具创建并跟踪议题',
    'Use Copilot from your terminal': '在终端中使用 Copilot',
    'Delegate tasks to coding agents': '将任务委派给编码智能体',
    'Make and commit code changes locally or on GitHub': '在本地或 GitHub 上进行并提交代码更改',
    'Programmatic mode': '编程模式',
    'Everyday work. Copilot Fusion selects one model for each task.': '日常工作。Copilot Fusion 会为每项任务选择一个模型。',
    'Substantial, well-scoped coding tasks, such as fixing a complex bug or making a change across several files, when additional model calls may be worth the extra time and AI credits.':
      '适合修复复杂缺陷或跨多个文件进行更改等范围明确的大型编码任务，此时额外调用模型可能值得投入更多时间和 AI 额度。',
    'Tasks requiring the deepest possible reasoning and most thorough analysis.': '需要最深层推理和最全面分析的任务。',
    'Not selectable by users. Only available in Visual Studio Code inline chat.': '用户无法选择。仅在 Visual Studio Code 行内聊天中可用。',
    'Models in Copilot': 'Copilot 中的模型',
    'Available models': '可用模型',
    'Agent mode, code review, coding agent, Copilot CLI, and Copilot Chat use AI Credits, with usage varying by model. Model options may vary by feature. Learn more':
      '智能体模式、代码审查、编码智能体、Copilot CLI 和 Copilot Chat 会使用 AI 额度，具体用量因模型而异。模型选项可能因功能而异。了解更多',
    'Additional features': '其他功能',
    'Inline suggestions': '行内建议',
    'Copilot Spaces': 'Copilot 空间',
    'Built-in Office plugins for the GitHub Copilot app': 'GitHub Copilot 应用的内置 Office 插件',
    'You can use the built-in Word, Excel, and PowerPoint plugins in the':
      '你可以在 GitHub Copilot 应用中使用内置的 Word、Excel 和 PowerPoint 插件，',
    'to read and edit Microsoft 365 documents.': '读取和编辑 Microsoft 365 文档。',
    'Policies and management': '策略和管理',
    'Public code filter with code referencing': '带代码引用的公共代码筛选器',
    'Enterprise-grade security': '企业级安全性',
    'IP indemnity': '知识产权赔偿保障',
    'User management in github.com': 'github.com 中的用户管理',
    'Usage metrics': '用量指标',
    'SAML SSO authentication': 'SAML 单点登录身份验证',
    'Getting started': '开始使用',
    'Start using Copilot in your favorite platforms': '在你喜欢的平台中开始使用 Copilot',
    'Need human help? Let’s define how to propel your team into a new era.': '需要人工帮助？让我们一起定义如何推动你的团队迈向新时代。',
    'Contact sales': '联系销售',
    'Frequently asked questions': '常见问题',
    Includes: '包含',
    'Play video': '播放视频',
    'Pause video': '暂停视频',
    'GitHub Copilot App download option: Windows x64': 'GitHub Copilot 应用下载选项：Windows x64',
    'GitHub Copilot App download option: Windows ARM': 'GitHub Copilot 应用下载选项：Windows ARM',
    'GitHub Copilot App download option: macOS Intel': 'GitHub Copilot 应用下载选项：macOS Intel',
    'GitHub Copilot App download option: macOS Silicon': 'GitHub Copilot 应用下载选项：macOS Apple 芯片',
    'GitHub Copilot App download option: Linux': 'GitHub Copilot 应用下载选项：Linux'
  },
  regexp: [
    [/^\$([\d,]+(?:\.\d+)?) per month$/, '每月 $1 美元'],
    [/^([\d,]+) per month$/, '每月 $1']
  ],
  // 原页误将 suggestions 的首字母单独加粗；仅在 FAQ 的相同结构中处理，不能全页翻译单字母。
  contextual: [['#faq p > b + b', { s: '建议' }]],
  inline: [
    [
      'Individual subscribers can opt out of having their data used for AI model training at any time through {}. Opting out does not affect your access to Copilot features.',
      '个人订阅者可随时通过 {} 选择不将自己的数据用于 AI 模型训练。退出不会影响你使用 Copilot 功能。'
    ],
    ['These actions are available to Copilot users as described in the {}.', 'Copilot 用户可以按照 {}所述执行这些操作。'],
    [
      '{}GitHub may use Copilot interaction data — including prompts (inputs),{}uggestions (outputs), and code snippets generated during Copilot sessions — to train and improve AI models. This training helps improve code suggestions for all Copilot users.',
      '{}GitHub 可能使用 Copilot 交互数据，包括提示（输入）、{}（输出）以及 Copilot 会话中生成的代码片段，来训练和改进 AI 模型。这种训练有助于改善所有 Copilot 用户的代码建议。'
    ]
  ]
} satisfies PageDictionary

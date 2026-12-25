import type { PageDictionary } from '../../../core/types'

/** 安全产品、开源赞助与定价公开页：实际页面新增内容及完整 FAQ。 */
export default {
  static: {
    'Navigation menu. Current page: Code Security': '导航菜单。当前页面：代码安全',
    'Navigation menu. Current page: Secret Protection': '导航菜单。当前页面：机密保护',
    'Find vulnerabilities in any language with CodeQL and AI Scan, then hand the alerts to Copilot, one at a time or straight from your backlog.':
      '使用 CodeQL 和 AI 扫描查找任何语言中的漏洞，再逐个将警报交给 Copilot，或直接从待办事项中分配。',
    'Reduction in mean time to remediate': '平均修复时间的降幅',
    'Vulnerabilities fixed in six months': '六个月内修复的漏洞数量',
    'Developer hours saved': '节省的开发工时',
    'Find vulnerabilities in any language': '查找任何语言中的漏洞',
    "CodeQL catches known patterns fast and at low cost, with the same answer every run. AI Scan goes where rules can't reach, including languages CodeQL doesn't cover and risks unique to AI applications.":
      'CodeQL 以较低成本快速识别已知模式，每次运行都会得出一致结果。AI 扫描可覆盖规则无法触及的领域，包括 CodeQL 尚未覆盖的语言和 AI 应用特有的风险。',
    'Hand the alert to Copilot': '将警报交给 Copilot',
    'Assign one alert or up to 25 to Copilot. It explores the codebase, makes the change, and opens a draft pull request for a developer to review.':
      '可将单个警报或最多 25 个警报分配给 Copilot。它会探索代码库、进行修改，并创建草稿拉取请求供开发人员审查。',
    'Learn about agentic autofix': '了解智能体自动修复',
    'Scan the code that merged before anyone checked it, then work down the backlog with security campaigns and agentic autofix.':
      '扫描未经检查就已合并的代码，再通过安全活动和智能体自动修复逐步处理积压问题。',
    'Make security the default': '让安全成为默认选择',
    'Apply security settings to every repository with one configuration, and use rulesets to stop merges that add high-severity alerts. Track coverage in security overview.':
      '通过一份配置将安全设置应用于所有存储库，并使用规则集阻止引入高严重性警报的合并。在安全概述中跟踪覆盖情况。',
    'Learn how to enable security at scale': '了解如何大规模启用安全功能',
    'Evaluate exposure to application vulnerabilities and leaked secrets': '要评估代码库面临的应用漏洞和机密泄露风险',
    'in your codebase with our free risk assessment tool.': '，可使用我们的免费风险评估工具。',
    'GitHub Code Security helps developers secure their code without slowing down. CodeQL and AI Scan find vulnerabilities, Copilot fixes them, and dependency review and security campaigns keep risk from piling up, all inside the GitHub workflow.':
      'GitHub 代码安全帮助开发人员保护代码，同时保持开发速度。CodeQL 和 AI 扫描查找漏洞，Copilot 负责修复，依赖项审查和安全活动防止风险积累，所有操作都在 GitHub 工作流中完成。',
    'What is AI Scan?': '什么是 AI 扫描？',
    "AI Scan uses AI to find vulnerabilities, including in languages CodeQL doesn't support. It reviews every pull request (generally available) and scans whole repositories on demand (public preview). Repository findings become code scanning alerts that you track, assign, and fix like any other. AI Scan is off by default: an admin turns it on in code scanning settings, and anyone with code scanning write access can then start a repository scan.":
      'AI 扫描利用 AI 查找漏洞，也支持 CodeQL 尚不支持的语言。它会审查每个拉取请求（已正式发布），并可按需扫描整个存储库（公开预览版）。存储库中的发现会转为代码扫描警报，你可以像处理其他警报一样跟踪、分配和修复。AI 扫描默认关闭：管理员在代码扫描设置中启用后，任何具有代码扫描写入权限的人都可以发起存储库扫描。',
    'Can Code Security find vulnerabilities in AI applications?': '代码安全能否查找 AI 应用中的漏洞？',
    'Yes. Code scanning for AI applications (public preview) reviews pull requests for risks unique to AI apps and agents: indirect prompt injection, sensitive information disclosure, and excessive agency. It flags code paths where untrusted content can reach a model with access to tools or data, and explains how to fix them. Turn it on in code scanning settings.':
      '可以。面向 AI 应用的代码扫描（公开预览版）会审查拉取请求，查找 AI 应用和智能体特有的风险：间接提示注入、敏感信息泄露和过度自主权限。它会标记允许不可信内容传入可访问工具或数据的模型的代码路径，并说明修复方法。可在代码扫描设置中启用。',
    'Developer pushes scanned with push protection in 2025': '2025 年通过推送保护扫描的开发人员推送次数',
    'Repositories protected with secret scanning in 2025': '2025 年受机密扫描保护的存储库数量',
    'Detect secrets in pull requests, issues, and more, even in public repos outside your enterprise. Enriched metadata like validity checks help prioritize active threats.':
      '检测拉取请求、议题等位置中的机密，甚至包括企业外部的公共存储库。有效性检查等丰富的元数据可帮助优先处理仍然有效的威胁。',
    'Broaden coverage with AI-detection': '通过 AI 检测扩大覆盖范围',
    "GitHub’s purpose-built AI model finds elusive secrets like passwords with surrounding code context. It's precise, fast, and trustworthy enough to run in push protection—adding another layer of protection for your enterprise.":
      'GitHub 专门构建的 AI 模型结合周围代码上下文，找出密码等难以察觉的机密。它准确、快速且足够可靠，可用于推送保护，为企业再添一层保障。',
    'How does secret scanning detect secrets?': '机密扫描如何检测机密？',
    'GitHub secret scanning detects provider, generic, and custom organization-defined secret types. Provider secrets are tied to a specific secret issuer from GitHub’s secret scanning partnership program. Generic secrets aren’t tied to a specific provider and use both traditional regex and AI-based methods. AI-detected secrets use a purpose-built, fine-tuned model to detect secrets without a recognizable format, optimized for recall and precision.':
      'GitHub 机密扫描可检测提供商机密、通用机密，以及组织自定义的机密类型。提供商机密与 GitHub 机密扫描合作伙伴计划中的特定机密颁发者关联。通用机密不关联特定提供商，使用传统正则表达式和基于 AI 的方法进行检测。AI 检测使用经过专门构建和微调的模型，查找没有可识别格式的机密，并针对召回率和准确率进行优化。',
    'What is public monitoring?': '什么是公共监控？',
    'Public monitoring extends visibility beyond the repositories you control by identifying secrets leaked anywhere across public GitHub and attributing them back to your enterprise using GitHub-specific signals such as enterprise membership and verified domains.':
      '公共监控可识别 GitHub 公共区域中任何位置泄露的机密，并利用企业成员身份和已验证域等 GitHub 特有信号，将机密关联回你的企业，让可见范围超越你所控制的存储库。',
    'Comprehensive website security and health monitoring with performance analysis': '全面的网站安全与运行状况监控及性能分析',
    'Web-Check provides real-time monitoring for uptime, speed, and user experience, trusted by businesses like Amazon, Shopify, and Airbnb.':
      'Web-Check 实时监控可用性、速度和用户体验，深受 Amazon、Shopify 和 Airbnb 等企业信赖。',
    'Intuitive, open-source interface for native GenAI applications': '面向原生生成式 AI 应用的直观开源界面',
    'OpenWebUI simplifies the development of interactive GenAI apps using LLMs, used by developers at companies like Microsoft, IBM, and GitHub.':
      'OpenWebUI 简化了使用大语言模型开发交互式生成式 AI 应用的过程，Microsoft、IBM 和 GitHub 等公司的开发人员都在使用。',
    'A command line tool and library for transferring data with URL syntax': '使用 URL 语法传输数据的命令行工具和库',
    'cURL is included in almost every modern device–smartphones, cars, TVs, laptops, servers, consoles, printers, and beyond.':
      '几乎所有现代设备都包含 cURL，包括智能手机、汽车、电视、笔记本电脑、服务器、游戏机、打印机等。',
    'GitHub plans and pricing': 'GitHub 方案与定价',
    'Plans & Pricing': '方案与定价',
    'Try the Copilot-powered platform': '试用 Copilot 驱动的平台',
    "We get it, there's a lot you can do with GitHub. That's why we've packed all of it into a single risk-free trial that includes GitHub Enterprise, Copilot, and Advanced Security.":
      '我们知道，GitHub 可以帮助你完成许多工作。因此，我们将所有功能整合为一次无风险试用，涵盖 GitHub 企业版、Copilot 和高级安全。',
    'Compare plans': '比较方案',
    'Includes:': '包含：',
    'Everything from Free, plus:': '包含免费版的全部功能，另有：',
    'AI-powered development, governed at enterprise scale': 'AI 驱动的开发，支持企业规模的治理',
    'Everything from Team, plus:': '包含团队版的全部功能，另有：',
    'GitHub Copilot access': 'GitHub Copilot 使用权限',
    'Agent governance': '智能体治理',
    'Additional add-ons': '更多附加产品',
    'Get started for free with up to 2,000 completions per month.': '免费开始使用，每月最多提供 2,000 次代码补全。',
    'Get expert help for Enterprise Cloud and Enterprise—any hour your team needs it.': '随时为你的团队提供企业云和企业版的专家帮助。',
    'Code Security and Secret Protection together, to find and fix vulnerabilities and leaked secrets.':
      '结合代码安全和机密保护，发现并修复漏洞及机密泄露。',
    'Starting at $0.18 per hour of compute and $0.07 per GB of storage.': '计算费用每小时 0.18 美元起，存储费用每 GB 0.07 美元起。',
    'GitHub sandbox': 'GitHub 沙盒',
    'Run Copilot agent workflows in isolated, resumable cloud environments.': '在隔离且可恢复的云环境中运行 Copilot 智能体工作流。',
    'See pricing details': '查看定价详情',
    'Git Large File Storage': 'Git 大文件存储',
    '$5 per month for 50 GB bandwidth and 50 GB of storage.': '每月 5 美元，包含 50 GB 带宽和 50 GB 存储空间。',
    'Fix maintainability and reliability issues in pull requests, and enforce standards with rulesets.':
      '修复拉取请求中的可维护性和可靠性问题，并通过规则集强制执行标准。',
    'Find vulnerabilities with CodeQL and AI Scan, then assign alerts to Copilot to fix.':
      '使用 CodeQL 和 AI 扫描查找漏洞，再将警报分配给 Copilot 修复。',
    "Detect exposed credentials with AI, and block secrets before they're pushed.": '使用 AI 检测泄露的凭据，并在推送前阻止机密泄露。',
    'Used by more than 90% of the Fortune 100': '超过 90% 的财富百强企业都在使用',
    'Grupo Boticário increases developer productivity by 94% with Copilot': 'Grupo Boticário 借助 Copilot 将开发人员生产力提高 94%',
    'AI-detected secrets for alerts': '使用 AI 检测机密并生成警报',
    'Use AI to detect unstructured secrets, like passwords, across your repositories.': '使用 AI 在各个存储库中检测密码等非结构化机密。',
    'AI-detected secrets in push protection': '推送保护中的 AI 机密检测',
    'Use AI to block unstructured secrets at push before they reach your repository.': '使用 AI 在推送时阻止非结构化机密进入存储库。',
    'We love people who are changing the world': '我们支持改变世界的人',
    'Open source teams': '开源团队',
    'If you manage multiple contributors, there’s a free option. We also run GitHub Sponsors, where we help fund your work.':
      '如果你管理多位贡献者，可以选择免费方案。我们还运营 GitHub 赞助，帮助你的工作获得资助。',
    'Students and teachers': '学生和教师',
    'We’ve partnered with industry leaders to give students and teachers free access to the best developer tools—for the school year and beyond.':
      '我们与行业领先企业合作，让学生和教师在学年内及之后都能免费使用优秀的开发工具。',
    'Work for a government-recognized nonprofit, association, or 501(c)(3)? Get a discounted Organization on us.':
      '在政府认可的非营利组织、协会或 501(c)(3) 组织工作？可享受组织方案优惠。'
  },
  contextual: [
    [
      'react-app[app-name="landing-pages"][initial-path="/security/advanced-security/code-security"]',
      { '100K+': '10 万+', '1.5M': '150 万' }
    ],
    [
      'react-app[app-name="landing-pages"][initial-path="/security/advanced-security/secret-protection"]',
      { '1B+': '10 亿+', '91M': '9100 万' }
    ],
    ['react-app[app-name="landing-pages"][initial-path="/open-source/sponsors"]', { '$40M+': '4000 万美元+', '4.2K+': '4200+' }],
    ['react-app[app-name="landing-pages"][initial-path="/pricing"]', { '2GB': '2 GB', '50GB': '50 GB' }],
    // 比较表由客户端追加完整 displayPrice，不属于顶部 PricingOptions__price 卡片。
    [
      'react-app[app-name="landing-pages"][initial-path="/pricing"] [data-testid="FeatureComparisonTable"]',
      {
        '$0 USD': '0 美元',
        '$4 USD': '4 美元',
        '$21 USD': '21 美元',
        '$4 USD per user/month': '每位用户每月 4 美元',
        '$21 USD per user/month': '每位用户每月 21 美元',
        'per user/month': '每位用户每月'
      }
    ]
  ]
} satisfies PageDictionary

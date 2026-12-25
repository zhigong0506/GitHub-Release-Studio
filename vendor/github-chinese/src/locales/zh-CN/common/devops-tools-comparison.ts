import type { PageDictionary } from '../../../core/types'

const PAGE = 'main:has(react-app[app-name="resources"][initial-path="/resources/articles/devops-tools-comparison"]) *'

/** /resources/articles/devops-tools-comparison：文章正文、对比表和 FAQ。 */
export default {
  scoped: {
    'How does GitHub compare to other DevOps tools?': 'GitHub 与其他开发运维工具相比如何？'
  },
  contextual: [
    [
      PAGE,
      {
        Articles: '文章',
        'Table of contents': '目录',
        'Open table of contents': '打开目录',
        'GitHub vs. GitLab and other DevOps tools': 'GitHub 与 GitLab 及其他开发运维工具的比较',
        "There are dozens of alternative DevOps tools from point solutions to full platforms. So how does GitHub compare? There are plenty of analyst reports that answer that question--but here's an overview to help you get started.":
          '从单点解决方案到完整平台，开发运维工具有数十种可供选择。那么 GitHub 与它们相比如何？虽然有许多分析报告回答了这个问题，这里仍为你提供一份概览，帮助你快速了解。',
        'Home to 180M+ developers worldwide': '全球一亿八千多万开发者的家园',
        'From open source projects to enterprise software built by the Fortune 100, GitHub is the home for software development. Join 180M+ developers building the future, together.':
          '从开源项目到财富 100 强企业构建的企业软件，GitHub 都是软件开发者的家园。加入超过 1.8 亿名开发者，一起构建未来。',
        'Why teams choose GitHub': '团队选择 GitHub 的原因',
        'The gold standard for building software:': '构建软件的行业标杆：',
        'Choosing GitHub means choosing the industry standard—ensuring developers spend their first day shipping code, not learning a new interface. Issues, pull requests, code review—all in the place your team already wants to work.':
          '选择 GitHub 就是选择行业标准，让开发者入职第一天就能交付代码，而不是学习新的界面。议题、拉取请求和代码审查都集中在团队熟悉的平台上。',
        'Explore GitHub Enterprise': '探索 GitHub 企业版',
        'Automation without the overhead:': '自动化而无需额外负担：',
        'If you can dream it, Actions can ship it. Access thousands of pre-built CI/CD workflows to build, test, and deploy in minutes. Spend less time managing your pipeline and more time writing what matters.':
          '只要你能想到，Actions 就能帮你交付。使用数千个预构建的 CI/CD 工作流，在几分钟内完成构建、测试和部署。减少管理流水线的时间，把更多精力放在重要的代码上。',
        'Explore GitHub Actions': '探索 GitHub Actions',
        'Security at every step:': '每一步都安全：',
        'Secrets blocked at commit. Vulnerabilities flagged in pull requests. AI-powered fixes in real time. Security lives inside your workflow—so protection never becomes the reason your team slows down.':
          '在提交时拦截机密信息，在拉取请求中标记漏洞，并实时提供 AI 驱动的修复建议。安全融入工作流，不会成为团队放慢脚步的理由。',
        'Explore GitHub Advanced Security': '探索 GitHub Advanced Security',
        'Agents integrated across the SDLC:': '智能体贯穿软件开发生命周期：',
        "Whether you're planning your next project or delegating complex refactors to custom agents, GitHub Copilot handles the execution so your team can focus on the architecture of what’s next.":
          '无论你是在规划下一个项目，还是将复杂的重构任务交给自定义智能体，GitHub Copilot 都会负责执行，让团队专注于下一步的架构设计。',
        'Explore GitHub Copilot': '探索 GitHub Copilot',
        'What our customers are saying': '客户评价',
        "GitHub keeps us up to speed with the industry's best tools. We want new hires to know GitHub is in our toolchain—it makes them excited to join us.":
          'GitHub 让我们始终使用业界最优秀的工具。我们希望新员工知道 GitHub 是我们工具链的一部分，这会让他们更期待加入团队。',
        'Head of Emerging Tech -': '新兴技术负责人 -',
        "It's like night and day. It's the collaboration, it's the sharing, it's the community. It's all because of GitHub.":
          '这简直有天壤之别。协作、分享和社区，一切都得益于 GitHub。',
        'Director of Build Platform -': '构建平台总监 -',
        "One of the big benefits of using GitHub for CI/CD and security automation is that we don't have to build, deploy, or maintain additional tools.":
          '使用 GitHub 进行 CI/CD 和安全自动化的一大优势是，我们无需构建、部署或维护额外的工具。',
        'Software Engineer -': '软件工程师 -',
        "We're a developer-first organization and we live and breathe GitHub. It's not just a developer platform for us.":
          '我们是以开发者为先的组织，GitHub 已融入我们的日常工作。对我们而言，它不只是一款开发者平台。',
        'Chief Security Officer -': '首席安全官 -',
        'GitHub vs GitLab': 'GitHub 与 GitLab 对比',
        'GitHub vs Bitbucket (Atlassian)': 'GitHub 与 Bitbucket（Atlassian）对比',
        'GitHub vs Jenkins': 'GitHub 与 Jenkins 对比',
        'Use case': '使用场景',
        'Desktop, mobile, CLI': '桌面端、移动端、命令行',
        'Native desktop app': '原生桌面应用',
        'for macOS and Windows': '适用于 macOS 和 Windows',
        'Native mobile apps': '原生移动应用',
        '(iOS, Android)': '（iOS、Android）',
        'Full-featured GitHub CLI': '功能齐全的 GitHub CLI',
        'Web-focused experience': '以 Web 为主的使用体验',
        'No-native mobile app (third-party only)': '没有原生移动应用（仅有第三方应用）',
        'GitLab CLI available': '提供 GitLab CLI',
        'Planning, tracking, and project management': '规划、跟踪和项目管理',
        'GitHub Projects and Issues': 'GitHub Projects 和 Issues',
        'enable seamless planning and management': '让规划和管理无缝衔接',
        'Comparable native capabilities': '具备相近的原生功能',
        Collaboration: '协作',
        'Pull requests, Discussions, Code review': '拉取请求、讨论和代码审查',
        'for easy collaboration': '便于协作',
        'Application security': '应用程序安全',
        "Native core capabilities based on GitHub's own IP with": '基于 GitHub 自有知识产权构建的原生核心功能，包括',
        'Integrations via SARIF format': '通过 SARIF 格式集成',
        'Native capabilities with GitLab Secure and GitLab Duo.': '通过 GitLab Secure 和 GitLab Duo 提供原生功能。',
        'Integrated DevSecOps platform with native scanners (SAST, DAST, Container Scanning) and AI vulnerability explanation':
          '集成式 DevSecOps 平台，提供原生扫描器（SAST、DAST、容器扫描）和 AI 漏洞说明',
        'Automation and CI/CD': '自动化和 CI/CD',
        'GitHub Actions': 'GitHub Actions',
        'for CI/CD': '用于 CI/CD',
        'Tens of thousands of pre-built Actions (automations) available in': '提供数以万计的预构建 Actions（自动化工作流），可在',
        'Integrated CI/CD with Auto DevOps': '通过 Auto DevOps 集成 CI/CD',
        'AI-powered development': 'AI 驱动的开发',
        'AI powered development': 'AI 驱动的开发',
        'Agent-native development with': '借助以下产品开展智能体原生开发',
        'AI agents integrated across the SDLC': 'AI 智能体贯穿软件开发生命周期',
        'Accessible through': '可通过以下方式使用',
        IDE: 'IDE',
        ', and': '和',
        'AI programming assistance with GitLab Duo': '借助 GitLab Duo 获得 AI 编程辅助',
        'AI assistance with Atlassian Intelligence/Rovo Dev for code review, PR summaries, and chat':
          '借助 Atlassian Intelligence/Rovo Dev 进行代码审查、PR 摘要和聊天',
        'Less mature and comprehensive AI capabilities': 'AI 功能的成熟度和全面性稍逊',
        'Cloud development environments': '云开发环境',
        'Cloud-hosted developer environments with': '通过以下产品提供云托管开发环境',
        'Isolated environments via GitLab Workspaces': '通过 GitLab Workspaces 提供隔离环境',
        'No native cloud dev environment': '没有原生云开发环境',
        'Third-party integrations': '第三方集成',
        'Platform security and compliance': '平台安全与合规',
        'Native capabilities': '原生功能',
        'Data residency': '数据驻留',
        available: '可用',
        'See full certification inventory at': '请参阅完整认证清单',
        'GitLab Trust Center': 'GitLab 信任中心',
        'Atlassian certifications': 'Atlassian 认证',
        'Scalability and reliability': '可扩展性与可靠性',
        'Ntive capabilities': '原生功能',
        "Hosts the world's largest code graph with 180+ million developers": '托管全球最大的代码图谱，拥有超过 1.8 亿名开发者',
        '99.90% uptime guarantee SLA': '保证 99.90% 正常运行时间的 SLA',
        '50+ million registered users': '超过五千万名注册用户',
        '15 million developers': '一千五百万名开发者',
        'SLA available for Premium/Ultimate tiers (typically 99.5% - 99.9%)': 'Premium/Ultimate 方案提供 SLA（通常为 99.5%–99.9%）',
        '99.90% uptime SLA available for Premium, 99.95% for Enterprise': 'Premium 提供 99.90% 正常运行时间 SLA，Enterprise 提供 99.95%',
        Bitbucket: 'Bitbucket',
        'Sourcetree (desktop app) for macOS and Windows.': '适用于 macOS 和 Windows 的 Sourcetree（桌面应用）。',
        'No official native mobile app': '没有官方原生移动应用',
        'No official native CLI': '没有官方原生命令行工具',
        'Designed to integrate deeply with Jira Software for advanced planning and tracking':
          '旨在与 Jira Software 深度集成以支持高级规划和跟踪',
        'Separate licensing for Jira': 'Jira 需单独授权',
        'Native capabilities via Bitbucket Security (Secret scanning, etc.)': '通过 Bitbucket Security 提供原生功能（机密扫描等）',
        'Third-party integrations for SAST/DAST': '通过第三方集成提供 SAST/DAST',
        'Comparable native capabilities via Bitbucket Pipelines': '通过 Bitbucket Pipelines 提供相近的原生功能',
        'Extensible via Bitbucket Pipes and Atlassian Marketplace apps': '可通过 Bitbucket Pipes 和 Atlassian Marketplace 应用扩展',
        'Supports full CI and CD workflows': '支持完整的 CI 和 CD 工作流',
        '2000+ community-contributed plugins in the Jenkins Plugin Marketplace to extend functionality':
          'Jenkins 插件市场提供两千多个社区贡献的插件以扩展功能',
        'Setup and maintenance': '设置和维护',
        'Instant setup: Define workflows in YAML directly in the repo': '即时设置：直接在存储库中使用 YAML 定义工作流',
        'No build server maintenance required': '无需维护构建服务器',
        'Requires setting up a master node, configuring agents, and maintaining plugins/updates manually':
          '需要设置主节点、配置代理，并手动维护插件和更新',
        'Deployment models': '部署模式',
        'Cloud-hosted runners: Fully managed GitHub-hosted runners (Linux, Windows, macOS, ARM)':
          '云托管运行器：由 GitHub 全面管理的托管运行器（Linux、Windows、macOS、ARM）',
        'Self-hosted: Connect your own runners for control': '自托管：连接自己的运行器，以便自行控制',
        'Self-hosted only for the open-source version (requires installing on your own servers/k8s).':
          '开源版本仅支持自托管（需要安装在自己的服务器或 Kubernetes 上）。',
        'CloudBees CI is the enterprise/managed alternative': 'CloudBees CI 是企业级/托管式替代方案',
        'Pipeline configuration': '流水线配置',
        'YAML-based': '基于 YAML',
        'Visual graph view and integrated editor with autocomplete': '可视化图表视图和支持自动补全的集成式编辑器',
        'Groovy-based (Jenkinsfile) or UI-based': '基于 Groovy（Jenkinsfile）或通过界面配置',
        'Offers "Declarative" and "Scripted" pipelines': '提供“声明式”和“脚本式”流水线',
        Security: '安全性',
        'Integrated Secret Management (OIDC, encrypted secrets).': '集成机密管理（OIDC、加密机密）。',
        'Native supply chain security (Dependabot, CodeQL)': '原生供应链安全（Dependabot、CodeQL）',
        'RBAC included': '内置 RBAC',
        'User responsible for patching': '由用户负责安装补丁',
        'Secrets via plugins or external vaults': '通过插件或外部保管库管理机密',
        'RBAC via plugins': '通过插件实现 RBAC',
        Scalability: '可扩展性',
        'GitHub handles orchestration': '由 GitHub 负责编排',
        'Self-hosted runners can autoscale via Kubernetes actions': '自托管运行器可通过 Kubernetes 操作自动扩缩',
        'Requires configuring auto-scaling agents (e.g., via Kubernetes plugin) and managing controller load':
          '需要配置自动扩缩代理（例如通过 Kubernetes 插件），并管理控制器负载',
        Share: '分享',
        'Copy link to share': '复制分享链接',
        'Share on Facebook': '分享到 Facebook',
        'Share on X': '分享到 X',
        'Share on LinkedIn': '分享到 LinkedIn',
        Featured: '精选',
        'Migrations made easy': '轻松迁移',
        'Moving to GitHub Enterprise Cloud is simpler than you think with self-serve migrations from leading developer tools.':
          '借助来自主流开发工具的自助迁移功能，迁移到 GitHub Enterprise Cloud 比你想象的更简单。',
        'Plan your migration': '规划迁移',
        'Frequently asked questions': '常见问题',
        'What are some quick facts about GitHub Enterprise Cloud?': 'GitHub Enterprise Cloud 有哪些基本信息？',
        'How rich is GitHub’s documentation and where can I find it?': 'GitHub 的文档内容丰富吗？我可以在哪里查阅？',
        'How do I migrate to GitHub Enterprise Cloud?': '如何迁移到 GitHub Enterprise Cloud？',
        'Does GitHub offer project planning and source code management in one place?': 'GitHub 是否在一个平台中提供项目规划和源代码管理？',
        'Does GitHub offer pre-built automation and CI/CD workflow templates?': 'GitHub 是否提供预构建的自动化和 CI/CD 工作流模板？',
        'Can I use GitHub tools to manage, build, and deploy software to Amazon Web Services (AWS), Microsoft Azure, Google Cloud, or my on-site servers?':
          '我可以使用 GitHub 工具管理、构建和部署软件到 Amazon Web Services (AWS)、Microsoft Azure、Google Cloud 或本地服务器吗？',
        'What is the difference between Git and GitHub?': 'Git 和 GitHub 有什么区别？',
        "GitHub Enterprise Cloud offers a cloud-hosted enterprise product plan (SaaS) for large businesses and teams who need a complete DevOps solution. It provides tools for greater management of an organization's resources using sophisticated security and administrative features, such as SAML single sign-on and Enterprise Managed Users (EMU). GitHub Enterprise Cloud includes support for 50,000 minutes of GitHub Actions runtime for CI/CD workflows and 50GB of storage for shared components and containers. You can learn more about GitHub Enterprise Cloud in our":
          'GitHub Enterprise Cloud 为需要完整开发运维解决方案的大型企业和团队提供云托管的企业产品方案 (SaaS)。它提供强大的安全和管理功能（例如 SAML 单点登录和企业托管用户 (EMU)），帮助组织更好地管理资源。GitHub Enterprise Cloud 包含 50,000 分钟的 GitHub Actions CI/CD 工作流运行时间，以及 50 GB 的共享组件和容器存储空间。你可以通过我们的',
        documentation: '文档',
        or: '或',
        'product page': '产品页面',
        'GitHub offers thorough documentation around all of its products with detailed how-to guides that walk teams, developers, and administrators through maximizing their investment. You can find GitHub’s documentation at':
          'GitHub 为所有产品提供全面的文档和详细操作指南，帮助团队、开发者和管理员充分发挥产品价值。更多内容请见',
        ', a centralized place to find the latest information about GitHub’s products, API references, and security guides. This documentation is kept up to date by our documentation teams who also partner closely with engineering, our product teams, and our outside community via open source contributions.':
          '，这里集中提供 GitHub 产品的最新信息、API 参考和安全指南。我们的文档团队会持续更新文档，并与工程团队、产品团队及外部社区紧密合作，通过开源贡献共同完善内容。',
        'If you’re making the move to GitHub, we provide tools to help you bring your data with you so your team can hit the ground running.':
          '如果你准备迁移到 GitHub，我们提供工具帮助你迁移数据，让团队迅速开始工作。',
        'GitHub Enterprise Importer (GEI)': 'GitHub Enterprise Importer (GEI)',
        'is our API-first migration tool used by customers to migrate millions of repositories to GitHub Enterprise Cloud. You can migrate on your own terms with free, self-service migrations from GitHub Enterprise Server, Bitbucket Server, Bitbucket Data Center, and Azure DevOps.':
          '是我们以 API 为先的迁移工具，客户已使用它将数百万个存储库迁移到 GitHub Enterprise Cloud。你可以灵活安排迁移时间，并免费自助迁移 GitHub Enterprise Server、Bitbucket Server、Bitbucket Data Center 和 Azure DevOps 中的数据。',
        'If you are moving from another tool, or if you are looking to adopt GitHub Enterprise Server, we offer expert services and partner solutions. For more details on planning your migration and moving large numbers of repositories, check out:':
          '如果你要从其他工具迁移，或计划采用 GitHub Enterprise Server，我们提供专家服务和合作伙伴解决方案。有关规划迁移和批量迁移存储库的更多详情，请参阅：',
        'Yes. GitHub offers a complete cloud-hosted developer platform that centralizes project planning, source code management, CI/CD, automation, and application security. GitHub Projects allows you to plan work next to your code with spreadsheets, boards, and roadmaps. It integrates deeply with GitHub Issues to track decision-making, conversations, and project statuses in real-time. This tight integration increases the speed at which you can build, deploy, and scale solutions without context switching between tools.':
          '可以。GitHub 提供完整的云托管开发者平台，将项目规划、源代码管理、CI/CD、自动化和应用安全集中在一处。GitHub Projects 让你可以通过电子表格、看板和路线图，在代码旁规划工作。它与 GitHub Issues 深度集成，可实时跟踪决策、讨论和项目状态。这种紧密集成让你无需在不同工具之间切换，就能更快地构建、部署和扩展解决方案。',
        'GitHub offers a vast library of pre-built automation workflow templates that enable organizations to build powerful CI/CD pipelines, enforce environmental policies, and more. You can find thousands of pre-built actions in the':
          'GitHub 提供丰富的预构建自动化工作流模板，帮助组织构建强大的 CI/CD 流水线、执行环境策略等。数千个预构建 Actions 可在',
        ', which contains community-driven and partner-verified automations for security, CI/CD, and cloud integrations. You can also learn more about how automation works in our':
          '，其中包含社区贡献并经合作伙伴验证的安全、CI/CD 和云集成自动化工具。你还可以在以下文档中了解自动化的工作方式',
        'GitHub Actions documentation': 'GitHub Actions 文档',
        'Yes. GitHub offers extensive integrations with AWS, Microsoft Azure, Google Cloud, and other leading providers through the GitHub Marketplace. GitHub Actions supports OpenID Connect (OIDC), allowing you to deploy to these clouds securely without storing long-lived credentials. GitHub also provides self-hosted runners, allowing you to use GitHub Actions to orchestrate builds and deployments on your own on-premise servers or private clouds.':
          '可以。GitHub Marketplace 提供与 AWS、Microsoft Azure、Google Cloud 等主流服务商的广泛集成。GitHub Actions 支持 OpenID Connect (OIDC)，让你无需存储长期凭据即可安全部署到这些云平台。GitHub 还提供自托管运行器，让你可以使用 GitHub Actions 在自己的本地服务器或私有云上编排构建和部署。',
        'Trying to understand the difference between Git vs. GitHub? Git is the open-source version control system created by Linus Torvalds in 2005; it runs locally on your machine to track file changes. GitHub is the cloud-based platform built on top of Git. It provides the "hub" where developers upload their Git repositories to collaborate, track issues, automate builds (CI/CD), and secure their code. You use Git to work on your computer, and you use GitHub to share that work with your team and the world.':
          '想了解 Git 和 GitHub 的区别吗？Git 是 Linus Torvalds 于 2005 年创建的开源版本控制系统，在你的计算机本地运行，用于跟踪文件更改。GitHub 是构建在 Git 之上的云平台，提供一个“中心”，让开发者上传 Git 存储库，以便协作、跟踪议题、自动构建 (CI/CD) 并保护代码。你可以在计算机上使用 Git 开展工作，再通过 GitHub 与团队和世界分享成果。'
      }
    ]
  ]
} satisfies PageDictionary

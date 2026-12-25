import type { PageDictionary } from '../../../core/types'

/** 企业版、初创公司计划、非营利组织与行业解决方案的公开营销页面。
 * 依据实际 HTML 收录标题、权益、资源卡片与 FAQ；人名、品牌、客户引言及整篇客户故事保留原文。
 * React 注释和行内链接造成的拆分分别使用 mergeText / inline；短词与指标仅在实际营销容器内处理。
 */
export default {
  static: {
    // enterprise
    'GitHub for Enterprise': 'GitHub 企业版',
    'Build, secure, and scale on one platform.': '在一个平台上构建、保护并扩展软件。',
    'Start a trial': '开始试用',
    'GitHub Enterprise now includes access to GitHub Copilot.': 'GitHub 企业版现已包含 GitHub Copilot 使用权限。',
    'Build together. Ship at any scale.': '携手构建。随需交付。',
    'Bring your engineers and agents together to build and deliver software—with the security, reliability, and governance your business needs.':
      '让工程师与智能体携手构建和交付软件，同时满足企业对安全性、可靠性和治理的需求。',
    'Everything it takes to ship software at any scale': '满足各个规模的软件交付需求',
    'Your teams, your processes, and your agents on one platform—with shared context and controls from plan to production.':
      '将团队、流程和智能体汇聚到同一平台，从规划到生产共享上下文和管控能力。',
    'Explore the GitHub platform': '探索 GitHub 平台',
    'Move faster. Stay in control.': '更快行动。始终掌控。',
    'Give your teams room to innovate, with the controls and visibility your business needs.':
      '为团队提供创新空间，同时满足企业对管控能力和可见性的需求。',
    'Govern engineers and agents': '管理工程师与智能体',
    'Manage identities, repository rules, and access to agents and models across your organization.':
      '在整个组织中管理身份、存储库规则以及对智能体和模型的访问权限。',
    'Learn about governance': '了解治理',
    'Secure every change': '保护每次更改',
    'Apply required reviews and security checks, with audit records that make activity traceable.':
      '执行必要的审查和安全检查，并通过审核记录追溯活动。',
    'Learn about security': '了解安全性',
    'Manage usage and spend': '管理用量和支出',
    'Track usage across metered GitHub services, attribute costs, and set budgets and alerts.':
      '跟踪 GitHub 各项按量计费服务的用量、分摊成本，并设置预算和警报。',
    'Learn about billing': '了解计费',
    'Deployment options': '部署选项',
    'Deploy GitHub your way': '按你的方式部署 GitHub',
    'Choose managed cloud, cloud with data residency, or a self-managed environment to fit your organization’s needs.':
      '选择托管云、支持数据驻留的云或自我管理的环境，满足组织需求。',
    'Read the migration guide': '阅读迁移指南',
    "Use GitHub's managed cloud platform.": '使用 GitHub 的托管云平台。',
    'Explore Enterprise Cloud': '探索企业云',
    'Cloud with data residency': '支持数据驻留的云',
    'Keep covered cloud data in a supported region.': '将涵盖的云数据保留在受支持的区域中。',
    'Explore data residency': '探索数据驻留',
    'Run GitHub in your own self-managed environment.': '在你自己的自我管理环境中运行 GitHub。',
    'Explore Enterprise Server': '探索企业服务器',
    'Mercado Libre developers code 50% faster with GitHub Copilot': 'Mercado Libre 开发人员使用 GitHub Copilot 编码速度提升 50%',
    'Wayfair migrates 15,000 repositories to GitHub, saving $150,000 a year':
      'Wayfair 将 15,000 个存储库迁移至 GitHub，每年节省 150,000 美元',
    'TELUS saves $16.9 million by unifying DevOps on GitHub': 'TELUS 通过在 GitHub 上统一 DevOps，节省 1,690 万美元',
    'Start your journey with GitHub': '开启你的 GitHub 之旅',
    'Whether you’re a startup or Fortune 500, GitHub Enterprise gives you everything you need to innovate securely on the platform developers love.':
      '无论是初创公司还是《财富》500 强企业，GitHub 企业版都能在开发人员喜爱的平台上，为你提供安全创新所需的一切。',
    'Get the most out of GitHub Enterprise': '充分利用 GitHub 企业版',
    'Get executive insights built for leaders and admins': '获取专为领导者和管理员打造的高管洞察',
    'See insights': '查看洞察',
    'Stay ahead with our quarterly product roadmap webinar': '通过季度产品路线图网络研讨会掌握先机',
    "See what's new": '查看新增功能',
    'Accelerate adoption with proven guidance': '借助经过验证的指导加速采用',
    'See GitHub’s framework': '查看 GitHub 的框架',
    'See the cost savings and ROI of GitHub Enterprise Cloud': '了解 GitHub 企业云节省的成本和投资回报率',
    'Get the study': '获取研究报告',
    'GitHub recognized as a Leader by 2026 Gartner® Magic Quadrant™ for Enterprise AI Coding Agents':
      'GitHub 获评 2026 年 Gartner® 企业 AI 编码智能体魔力象限™领导者',
    'Explore the full documentation for GitHub Enterprise Cloud': '探索 GitHub 企业云的完整文档',
    'About GitHub Enterprise': '关于 GitHub 企业版',
    'What is GitHub Enterprise?': '什么是 GitHub 企业版？',
    'GitHub Enterprise is an enterprise-grade software development platform designed for the complex workflows of modern development.':
      'GitHub 企业版是企业级软件开发平台，专为现代开发中的复杂工作流而设计。',
    'As an extensible platform solution, GitHub Enterprise enables organizations to': '作为可扩展的平台解决方案，GitHub 企业版让组织能够',
    'seamlessly integrate additional tools and functionalities': '无缝集成其他工具和功能',
    ', tailoring their development environment to meet specific needs and enhancing overall productivity.':
      '，按特定需求定制开发环境，并提高整体生产力。',
    'Why should organizations use GitHub Enterprise?': '组织为什么应该使用 GitHub 企业版？',
    'There are several reasons why organizations should consider using GitHub Enterprise:': '组织应考虑使用 GitHub 企业版，原因包括：',
    'Accelerate development at scale with AI-powered development:': '借助 AI 驱动的开发加速规模化开发：',
    "GitHub is the world's most widely adopted Copilot-powered developer platform helping organizations build, secure, and deliver innovative software at scale.":
      'GitHub 是全球使用最广泛的 Copilot 驱动开发人员平台，帮助组织大规模构建、保护和交付创新软件。',
    'Application security made simpler:': '简化应用安全：',
    'Native security tools embedded into the developer workflow, such as GitHub Advanced Security, help developers easily fix security issues, while providing more visibility and controls.':
      '嵌入开发人员工作流的原生安全工具（如 GitHub 高级安全）帮助开发人员轻松修复安全问题，并提供更高的可见性和更强的管控能力。',
    'Centralize governance and compliance:': '集中管理治理与合规：',
    'Customers can access a range of administration features to help manage governance at scale and enforce business rules and policies to meet their specific needs.':
      '客户可以使用一系列管理功能，在大规模环境中管理治理，并执行业务规则和策略以满足特定需求。',
    'Boost productivity and collaboration:': '提高生产力和协作效率：',
    'Increase productivity with automated CI/CD workflows using GitHub Actions, collaborate effectively with GitHub Projects and GitHub Issues, manage hosted packages with GitHub Packages, and utilize prebuilt and configured development environments with GitHub Codespaces.':
      '使用 GitHub 操作的自动化 CI/CD 工作流提高生产力，使用 GitHub 项目和 GitHub 议题高效协作，使用 GitHub 软件包管理托管软件包，并使用 GitHub 代码空间提供的预构建、预配置开发环境。',
    'Greater flexibility and control over data:': '更灵活地管理和控制数据：',
    'Whether self-hosting with GitHub Enterprise Server or using GitHub Enterprise Cloud, GitHub provides customers with flexibility and control over their data. And now with':
      '无论是使用 GitHub 企业服务器自行托管，还是使用 GitHub 企业云，GitHub 都能让客户灵活管理和控制数据。如今，通过',
    'GitHub Enterprise Cloud with data residency': '支持数据驻留的 GitHub 企业云',
    ', customers have enhanced control where certain data, like their code, resides.': '，客户可以更好地控制代码等特定数据的存储位置。',
    'contact our sales team': '联系我们的销售团队',
    'Who uses GitHub Enterprise?': '谁在使用 GitHub 企业版？',
    'GitHub Enterprise is used by organizations of all sizes that require greater productivity, collaboration, and security capabilities for their software development process. GitHub Enterprise can scale with teams, all the way from a small startup to a large corporation.':
      '各种规模的组织都在使用 GitHub 企业版，为软件开发流程提供更高的生产力、协作效率和安全性。GitHub 企业版可随团队扩展，适用于从小型初创公司到大型企业的各种组织。',
    'What is GitHub Enterprise Cloud?': '什么是 GitHub 企业云？',
    'GitHub Enterprise Cloud is the cloud-based solution of GitHub Enterprise, hosted on GitHub’s servers. This eliminates the need for organizations to maintain their own servers, infrastructure, and updates, allowing them to focus on development.':
      'GitHub 企业云是 GitHub 企业版的云解决方案，托管在 GitHub 服务器上。组织无需维护自己的服务器、基础结构和更新，可以专注于开发。',
    'In addition to the core productivity and collaboration features it provides, GitHub Enterprise Cloud provides access to additional features and add-ons for security, support, managed users, and many more.':
      '除核心的生产力和协作功能外，GitHub 企业云还提供安全、支持、托管用户等更多功能和附加组件。',
    'Customers can easily add or remove users as needed, and they can also increase storage capacity or processing power as their needs change.':
      '客户可按需轻松添加或移除用户，还可随需求变化增加存储容量或处理能力。',
    'And for customers desiring more control over their data,': '对于希望进一步掌控数据的客户，',
    'provides improved enterprise-grade features and more control over where code is stored.':
      '提供更完善的企业级功能，并让客户更好地控制代码的存储位置。',
    'What is GitHub Enterprise Server?': '什么是 GitHub 企业服务器？',
    'GitHub Enterprise Server': 'GitHub 企业服务器',
    'is the self-hosted version of GitHub Enterprise. It is installed on-premises or on a private cloud and provides organizations with a secure and customizable source code management and collaboration platform.':
      '是 GitHub 企业版的自行托管版本。它安装在本地或私有云中，为组织提供安全、可定制的源代码管理和协作平台。',
    'One of the key advantages of GitHub Enterprise Server is that it provides organizations with complete control over their source code and data. Organizations can choose where to store their repositories and can control who has access to them. Administrators can also customize the platform to meet specific needs, such as integrating other tools or implementing custom workflows.':
      'GitHub 企业服务器的一大优势是让组织完全控制源代码和数据。组织可选择存储库存储位置，并控制谁能访问。管理员还可根据特定需求定制平台，例如集成其他工具或实施自定义工作流。',
    'GitHub Enterprise Server also offers enhanced security and compliance features. Organizations can configure their instance to meet their specific security requirements, such as using LDAP or SAML for authentication, setting up two-factor authentication, or implementing network security measures. Compliance features are also included, such as audit logs, access controls, and vulnerability scanning.':
      'GitHub 企业服务器还提供增强的安全与合规功能。组织可以按特定安全要求配置实例，例如使用 LDAP 或 SAML 进行身份验证、设置双因素身份验证，或实施网络安全措施。此外，还提供审核日志、访问控制和漏洞扫描等合规功能。',
    'How secure is GitHub Enterprise?': 'GitHub 企业版有多安全？',
    'GitHub Enterprise is designed with security in mind and includes a range of features to help organizations protect their code and data. Here are some of the key security features that GitHub Enterprise offers:':
      'GitHub 企业版以安全为设计基础，提供一系列功能帮助组织保护代码和数据。主要安全功能包括：',
    'Authentication and access controls: GitHub Enterprise includes two-factor authentication, LDAP and Active Directory integration, and OAuth authentication. This helps organizations ensure that only authorized users can access their repositories and data.':
      '身份验证和访问控制：GitHub 企业版支持双因素身份验证、LDAP 和 Active Directory 集成以及 OAuth 身份验证，帮助组织确保只有授权用户才能访问存储库和数据。',
    "Encryption: All data in transit between the user's computer and GitHub Enterprise server is encrypted using HTTPS. All data at rest uses AES-256 encryption.":
      '加密：用户计算机与 GitHub 企业版服务器之间传输的所有数据均使用 HTTPS 加密。所有静态数据均使用 AES-256 加密。',
    'Vulnerability scanning: GitHub Enterprise includes built-in security scanning features that can detect known vulnerabilities and alert users.':
      '漏洞扫描：GitHub 企业版内置安全扫描功能，可以检测已知漏洞并向用户发出警报。',
    'Audit logs: The platform provides detailed audit logs that record all user actions, including repository access, changes, and deletions. This helps organizations track and monitor user activity and identify potential security issues.':
      '审核日志：平台提供详细的审核日志，记录存储库访问、更改、删除等所有用户操作，帮助组织跟踪和监视用户活动，并发现潜在安全问题。',
    'Customizable policies: GitHub Enterprise allows organizations to create custom policies for repository access. This can help enforce compliance requirements and prevent unauthorized access to sensitive data.':
      '可定制的策略：GitHub 企业版允许组织为存储库访问创建自定义策略，帮助落实合规要求并防止未经授权访问敏感数据。',
    'Regular security updates: There is also a dedicated security team that provides regular updates, monitors for potential security threats, and responds quickly to any issues that arise.':
      '定期安全更新：专门的安全团队会定期提供更新、监视潜在安全威胁，并快速响应出现的问题。',
    'Is GitHub Enterprise free?': 'GitHub 企业版免费吗？',
    'No, GitHub Enterprise is not free. It is a paid product that can be paid for either as a metered service on a monthly basis or as a subscription, with the cost determined by the number of users and the level of support required. For organizations interested in trying out the platform before making a commitment, GitHub Enterprise offers a':
      '不免费，GitHub 企业版是付费产品，可以按月计量付费或订阅，费用取决于用户数量和所需支持级别。组织若希望先试用平台再作决定，GitHub 企业版提供',
    '. Furthermore, organizations can contact the': '。此外，组织可以联系',
    'GitHub Sales team': 'GitHub 销售团队',
    'for the option to request a custom quote to meet their specific needs.': '，获取满足特定需求的定制报价。',
    'Using GitHub Enterprise': '使用 GitHub 企业版',
    'How can developers collaborate with GitHub Enterprise?': '开发人员如何使用 GitHub 企业版协作？',
    'Developers can collaborate with GitHub Enterprise using a variety of tools that are built into the platform, including:':
      '开发人员可以使用平台内置的多种工具，在 GitHub 企业版上协作，包括：',
    'Pull requests: Allows developers to propose changes to a repository and submit them for review. Other team members can review the changes, leave comments, and suggest further improvements.':
      '拉取请求：开发人员可向存储库提出更改并提交审查。其他团队成员可以审查更改、发表评论并提出进一步改进建议。',
    'GitHub Projects: Enables developers to track issues, assign tasks, and prioritize work. This helps teams stay on track, identify and resolve issues quickly, and ensure that everyone is working towards the same goals.':
      'GitHub 项目：开发人员可以跟踪议题、分配任务并确定工作优先级，帮助团队保持进度、快速发现和解决问题，确保所有人朝着共同目标努力。',
    'GitHub Discussions: Empowers developers to have conversations about specific topics. This can be particularly useful for triaging complex issues or making decisions about the direction of a project.':
      'GitHub 讨论：开发人员可以就特定主题展开交流，尤其适合对复杂议题进行分类或决定项目方向。',
    'Can I migrate a repo from Azure DevOps to GitHub Enterprise without disrupting Azure Boards or Pipelines?':
      '可以将存储库从 Azure DevOps 迁移到 GitHub 企业版，同时不影响 Azure Boards 或 Pipelines 吗？',
    'Yes. You can migrate a repo from': '可以。你可以将存储库从',
    'Azure DevOps to GitHub Enterprise': 'Azure DevOps 迁移到 GitHub 企业版',
    'without disruption. Start by migrating a single "pilot" repository to validate the benefits of agentic DevOps. You can run GitHub alongside your existing Azure DevOps projects and migrate at your own pace.':
      '，不会中断现有工作。首先迁移一个“试点”存储库，验证智能体式 DevOps 的优势。你可以同时使用 GitHub 和现有 Azure DevOps 项目，按自己的节奏迁移。',
    'How can organizations get started with GitHub Enterprise?': '组织如何开始使用 GitHub 企业版？',
    'To get started with GitHub Enterprise,': '要开始使用 GitHub 企业版，',
    'try a free trial today': '立即免费试用',
    'What GitHub Enterprise plans are available?': 'GitHub 企业版有哪些方案？',
    'that vary in price and features. They are designed to accommodate different types of organizations and teams, from small startups to large enterprises. These plans include:':
      '，价格与功能各异，旨在满足从小型初创公司到大型企业等不同类型组织和团队的需求。这些方案包括：',
    'GitHub Enterprise Server:': 'GitHub 企业服务器：',
    'This is the self-hosted version of GitHub Enterprise. It is installed on-premises or on a private cloud, and offers all the features of the cloud-based version of GitHub, including pull requests, code reviews, and project management tools. Pricing depends on the number of users and support requirements.':
      '这是 GitHub 企业版的自行托管版本，安装在本地或私有云中，提供 GitHub 云版本的所有功能，包括拉取请求、代码审查和项目管理工具。价格取决于用户数量和支持需求。',
    'GitHub Enterprise Cloud:': 'GitHub 企业云：',
    "This is the cloud-based version of GitHub Enterprise. It is hosted on GitHub's servers, and it offers all the features of GitHub Enterprise Server. The price depends on the number of users and storage requirements.":
      '这是 GitHub 企业版的云版本，托管在 GitHub 服务器上，提供 GitHub 企业服务器的所有功能。价格取决于用户数量和存储需求。',
    'How much does GitHub Enterprise cost?': 'GitHub 企业版的费用是多少？',
    'For more information on cost, please see our': '有关费用的更多信息，请查看我们的',
    'Software development basics': '软件开发基础',
    'What is a DevOps platform?': '什么是 DevOps 平台？',
    'A DevOps platform is a set of tools, technologies, and practices that enable software development and IT operations teams to collaborate and automate the software delivery process. It typically includes version control, continuous integration and continuous delivery (CI/CD), automated testing, deployment automation, and monitoring.':
      'DevOps 平台是一组工具、技术和实践，让软件开发与 IT 运营团队能够协作并自动化软件交付流程。通常包括版本控制、持续集成与持续交付 (CI/CD)、自动化测试、部署自动化和监视。',
    'The main goal of a DevOps platform is to provide a single environment for software development and IT operations teams. By automating the software delivery process, a DevOps platform helps organizations reduce the time and cost of delivering software, while also improving the reliability, security, and scalability of their applications.':
      'DevOps 平台的主要目标是为软件开发和 IT 运营团队提供统一环境。通过自动化软件交付流程，DevOps 平台帮助组织减少交付软件的时间和成本，同时提高应用的可靠性、安全性和可伸缩性。',
    'What is developer experience?': '什么是开发人员体验？',
    "Developer experience (DevEx) refers to the overall experience that software developers have when using development tools, frameworks, and platforms to create software applications. It encompasses all aspects of a developer's interaction with the tools, including onboarding, maintaining, ease of use, and productivity.":
      '开发人员体验 (DevEx) 指软件开发人员使用开发工具、框架和平台创建软件应用时的整体体验，涵盖开发人员与工具交互的各个方面，包括入门、维护、易用性和生产力。',
    'The goal of optimizing DevEx is to make it as easy as possible for developers to create high-quality software quickly. This can involve designing tools with intuitive interfaces, providing clear and concise documentation, seamlessly integrating tools into workflows, and offering comprehensive support to help developers overcome challenges and obstacles.':
      '优化开发人员体验的目标，是让开发人员尽可能轻松、快速地创建高质量软件。可以通过设计直观的工具界面、提供清晰简明的文档、将工具无缝集成到工作流，以及提供全面支持来帮助开发人员克服挑战和障碍。',
    'By prioritizing DevEx, organizations can improve the speed and quality of their software development processes, increase developer satisfaction and retention, and ultimately deliver better products.':
      '优先改善开发人员体验，能够帮助组织提高软件开发流程的速度和质量，提高开发人员满意度和留任率，并最终交付更出色的产品。',
    'What is a software development platform?': '什么是软件开发平台？',
    'A software development platform is a set of tools, technologies, and resources that enable software developers to create, test, deploy, and maintain software applications. This typically includes a programming language or framework, an integrated development environment (IDE), libraries, code repositories, debugging and testing tools, and deployment and hosting options.':
      '软件开发平台是一组工具、技术和资源，让软件开发人员能够创建、测试、部署和维护软件应用。通常包括编程语言或框架、集成开发环境 (IDE)、库、代码存储库、调试与测试工具，以及部署和托管选项。',
    'The goal of a software development platform is to provide developers with a comprehensive set of tools and resources that make it easier to develop high-quality software. By providing an integrated environment for software development, a software development platform can help developers streamline their workflows, reduce errors, and improve the speed and quality of their work. Additionally, many software development platforms also provide access to a community of developers who can offer support, advice, and resources for improving software development practices.':
      '软件开发平台旨在为开发人员提供全面的工具与资源，让高质量软件开发更轻松。通过提供集成开发环境，软件开发平台可以帮助开发人员简化工作流、减少错误，提高工作速度和质量。此外，许多平台还提供开发人员社区，成员可给予支持、建议和资源，帮助改进软件开发实践。',
    'What is an application development platform?': '什么是应用开发平台？',
    'An application development platform is a set of tools that enables developers to build, deploy, and manage custom software applications.':
      '应用开发平台是一组工具，让开发人员能够构建、部署和管理自定义软件应用。',
    'This kind of platform typically includes a programming language, software development kits (SDKs), application programming interfaces (APIs), libraries, and testing and debugging tools.':
      '这类平台通常包括编程语言、软件开发工具包 (SDK)、应用程序编程接口 (API)、库，以及测试和调试工具。',
    'These tools are designed to make it easier for developers to create and deploy custom applications for a specific platform, such as a mobile device or web browser.':
      '这些工具旨在让开发人员更轻松地为移动设备或 Web 浏览器等特定平台创建和部署自定义应用。',
    'The goal of an application development platform is to provide developers with a comprehensive set of tools that makes it easier to create high-quality applications that meet the specific requirements of a particular platform or device.':
      '应用开发平台旨在为开发人员提供全面的工具，让他们更轻松地创建满足特定平台或设备需求的高质量应用。',
    'What is software development collaboration?': '什么是软件开发协作？',
    'Software development collaboration is the process of working together as a team to create, test, and deploy software applications. It can involve a range of activities, such as brainstorming, planning, code reviews, testing, and deployment. Collaboration is an essential component of the software development process, as it allows multiple developers and stakeholders to work together.':
      '软件开发协作是团队共同创建、测试和部署软件应用的过程，可涵盖头脑风暴、规划、代码审查、测试和部署等活动。协作是软件开发流程的重要组成部分，让多位开发人员和利益相关者能够共同工作。',
    'Effective collaboration requires open communication, clear goals and objectives, shared resources, and a commitment to working together as a team. Collaboration tools such as version control systems, collaborative coding environments, and project management software, can also provide a centralized location for team members to share information, coordinate tasks, and track progress.':
      '有效协作需要开放沟通、明确目标、共享资源，以及团队合作的承诺。版本控制系统、协同编码环境和项目管理软件等协作工具，还能为团队成员提供集中共享信息、协调任务和跟踪进度的场所。',
    'Ultimately, software development collaboration is essential to creating high-quality software that’s reliable, scalable, and meets the needs of end-users and stakeholders.':
      '归根结底，软件开发协作是创建高质量软件的关键，确保软件可靠、可伸缩，并满足最终用户和利益相关者的需求。',
    // startups
    'GitHub for Startups': 'GitHub 初创公司计划',
    'Founders build the future on GitHub': '创始人在 GitHub 上构建未来',
    'You bring the ambition. We’ll bring GitHub’s full agentic platform, product credits, and community support — giving partner-affiliated startups exclusive access to the tools and network they need to deliver the next big thing.':
      '你带来雄心，我们提供 GitHub 完整的智能体平台、产品抵用额度和社区支持——让合作伙伴旗下初创公司专享所需的工具与人脉，打造下一个突破性产品。',
    'See our partners': '查看合作伙伴',
    'Start a free trial': '开始免费试用',
    '/enterprise/startups logos': '初创公司合作伙伴徽标',
    'Build, ship, and scale on GitHub': '在 GitHub 上构建、交付并扩展业务',
    'Access GitHub’s full agentic developer platform—from GitHub Copilot and agentic workflows to GitHub Enterprise and GitHub Actions.':
      '使用 GitHub 完整的智能体开发人员平台——从 GitHub Copilot 和智能体工作流，到 GitHub 企业版和 GitHub 操作。',
    '$10,000 in flexible platform credits': '10,000 美元灵活平台抵用额度',
    'Use your credits across GitHub Enterprise, GitHub Copilot, GitHub Advanced Security, GitHub Actions, and more as your startup grows.':
      '随着初创公司发展，可将抵用额度用于 GitHub 企业版、GitHub Copilot、GitHub 高级安全、GitHub 操作等服务。',
    'Secure your code at every stage': '在每个阶段保护代码',
    'Protect your code throughout the development lifecycle with security built directly into your workflows.':
      '利用直接内置于工作流的安全功能，在整个开发生命周期中保护代码。',
    'Everything you need from day one': '从第一天起满足你的一切所需',
    'GitHub for Startups supports you every step of the way': 'GitHub 初创公司计划全程为你提供支持',
    '$10k in credits': '1 万美元抵用额度',
    'Explore GitHub’s full agentic developer platform without upfront tooling costs.':
      '无需预付工具费用，即可探索 GitHub 完整的智能体开发人员平台。',
    'Explore GitHub features': '探索 GitHub 功能',
    "Don't wait to get started": '即刻开始',
    'Apply through a GitHub for Startups partner and be up and running in minutes.':
      '通过 GitHub 初创公司计划合作伙伴申请，几分钟内即可开始使用。',
    'Get guidance to scale': '获得发展指导',
    'Get the most out of your credits with tailored onboarding, office hours, and technical best practices.':
      '通过定制入门指导、答疑时间和技术最佳做法，充分利用抵用额度。',
    'Start GitHub learning journey': '开启 GitHub 学习之旅',
    'Build at scale with Enterprise': '借助企业版大规模构建',
    'Run production-grade CI/CD with 50k included Action minutes and manage artifacts with GitHub Packages - the same infrastructure used by the world’s leading engineering teams.':
      '使用包含的 5 万分钟操作用量运行生产级 CI/CD，并通过 GitHub 软件包管理项目产物 - 与全球领先工程团队使用相同的基础结构。',
    'See GitHub Enterprise': '查看 GitHub 企业版',
    'Ship faster with Copilot': '借助 Copilot 更快交付',
    'Extend your team with GitHub Copilot’s coding agent and code review - so you can unblock pull requests, fix bugs, and ship faster without adding headcount.':
      '通过 GitHub Copilot 的编码智能体和代码审查扩展团队能力 - 无需增加人手，即可疏通拉取请求、修复 Bug 并更快交付。',
    'Secure with Advanced Security': '借助高级安全保护软件',
    'Protect your software, dependencies, and pipelines with GitHub Code Security, GitHub Secret Protection, and Dependabot, while maintaining developer velocity.':
      '使用 GitHub 代码安全、GitHub 机密保护和 Dependabot 保护软件、依赖项和流水线，同时保持开发速度。',
    'See GitHub Advanced Security': '查看 GitHub 高级安全',
    'Helping startups grow, together': '携手助力初创公司成长',
    'Backed by the startup ecosystem': '由初创生态系统提供支持',
    'GitHub for Startups partners with leading VCs, accelerators, and startup support organizations to help early-stage startups go from seed funding to unicorn status.':
      'GitHub 初创公司计划携手领先的风险投资机构、加速器和初创公司支持组织，帮助早期初创公司从种子融资迈向独角兽。',
    'Apply to become a GitHub for Startups Partner': '申请成为 GitHub 初创公司计划合作伙伴',
    'Startups in our global community': '全球社区中的初创公司',
    'Venture and ecosystem partners': '风险投资与生态合作伙伴',
    'Get started today': '立即开始',
    'GitHub for Startups partners with leading investors, accelerators, and startup support organizations to help early-stage startups go from seed funding to unicorn status.':
      'GitHub 初创公司计划携手领先投资机构、加速器和初创公司支持组织，帮助早期初创公司从种子融资迈向独角兽。',
    'Related resources': '相关资源',
    'GitHub events': 'GitHub 活动',
    'Connect with fellow founders, developers, and builders through GitHub-hosted events, livestreams, and meetups.':
      '通过 GitHub 举办的活动、直播和聚会，与其他创始人、开发人员和构建者交流。',
    'Explore events': '探索活动',
    'Attract funding': '吸引资金',
    'Explore funding avenues from open source funding and venture capital from GitHub Fund and M12.':
      '探索开源资助，以及 GitHub Fund 和 M12 的风险投资等融资渠道。',
    'Check out GitHub Fund': '了解 GitHub Fund',
    'Learning Pathways': '学习路径',
    'Dive into tutorials, hands-on projects, and expert-led lessons built for builders. Browse our full content library to level up your GitHub skills and start shipping faster—at your own pace.':
      '深入学习专为构建者打造的教程、实战项目和专家课程。浏览完整内容库，按自己的节奏提升 GitHub 技能，更快交付产品。',
    'Browse resources': '浏览资源',
    'What’s included in the GitHub for Startups offer?': 'GitHub 初创公司计划提供哪些权益？',
    'Eligible startups receive $10,000 in GitHub credits': '符合条件的初创公司可获得 10,000 美元 GitHub 抵用额度',
    'Credits are applied to the startup’s Enterprise account and are used toward their GitHub Enterprise license costs and eligible add-ons, including GitHub Copilot (licenses, premium models, and agentic capabilities), GitHub Advanced Security, and other metered offerings—giving teams the flexibility to adopt the tools they need as they grow.':
      '抵用额度将发放至初创公司的企业帐户，用于支付 GitHub 企业版许可费用和符合条件的附加组件，包括 GitHub Copilot（许可、高级模型和智能体功能）、GitHub 高级安全，以及其他按量计费服务——让团队随着业务发展，灵活采用所需工具。',
    'Who is eligible to apply to GitHub for Startups?': '谁有资格申请 GitHub 初创公司计划？',
    'Eligible startups must be affiliated with a GitHub for Startups partner, have received outside funding (up to Series B or earlier), and be new to GitHub Enterprise - meaning they have not been on a GitHub Enterprise plan within the past six months. Startups must also not have previously received GitHub credits or GitHub Enterprise licenses.':
      '符合条件的初创公司必须隶属于 GitHub 初创公司计划合作伙伴、已获得外部融资（B 轮或更早阶段），并且是 GitHub 企业版的新用户，即过去六个月内未使用 GitHub 企业版方案。此外，初创公司此前不得已获赠 GitHub 抵用额度或 GitHub 企业版许可。',
    "Am I eligible for credits if I'm new to GitHub Enterprise?": '我是 GitHub 企业版新用户，是否有资格获得抵用额度？',
    'If you are new to GitHub Enterprise and have not previously received credits or licenses, you are eligible for GitHub for Startups benefits.':
      '如果你是 GitHub 企业版新用户，且此前未获赠抵用额度或许可，即可享有 GitHub 初创公司计划权益。',
    'What does it mean to be "new or returning" to GitHub Enterprise?': 'GitHub 企业版的“新用户或回归用户”是什么意思？',
    'This refers to startups that are either using GitHub Enterprise for the first time, or that previously used GitHub Enterprise but have not been on an Enterprise plan within the past six months, and have not previously received credits.':
      '这指首次使用 GitHub 企业版，或以前使用过 GitHub 企业版，但过去六个月内未使用企业版方案，且此前未获赠抵用额度的初创公司。',
    'What if my startup is not eligible for GitHub for Startups? Are there other resources for me?':
      '如果我的初创公司不符合 GitHub 初创公司计划资格，还有其他资源可用吗？',
    'If you’re not currently eligible for GitHub for Startups but would like to try GitHub’s premium features (Enterprise, Advanced Security, Copilot), you can sign up for a trial':
      '如果你目前不符合 GitHub 初创公司计划资格，但希望尝试 GitHub 的高级功能（企业版、高级安全、Copilot），可以在此注册试用',
    'Can I refer my startup to GitHub for Startups through an approved partner?':
      '可以通过获批的合作伙伴推荐我的初创公司加入 GitHub 初创公司计划吗？',
    'Yes, any investor, incubator, or accelerator is eligible. Share': '可以，任何投资者、孵化器或加速器均符合资格。分享',
    'to refer your partner.': '以推荐你的合作伙伴。',
    'How can I get help if I have issues or questions?': '遇到问题或疑问时，如何获得帮助？',
    'If you have any questions or need assistance, please': '如有任何疑问或需要协助，请',
    'open a support ticket': '提交支持工单',
    'under the "Credit Offers - GitHub for Startups" category.': '，并选择“抵用优惠 - GitHub 初创公司计划”类别。',
    'How long does it take to get approved?': '审批需要多长时间？',
    'The primary email of the user that applied will receive an email from us within 2-3 business days.':
      '我们将在 2-3 个工作日内向申请用户的主要电子邮件地址发送邮件。',
    'How can I apply to become a venture partner of GitHub for Startups?': '如何申请成为 GitHub 初创公司计划的风险投资合作伙伴？',
    'You can apply to be an investor partner by applying on our': '你可以通过我们的',
    '. We partner with leading VCs, incubators, and accelerators dedicated to helping early-stage startups succeed.':
      '申请成为投资合作伙伴。我们与致力于帮助早期初创公司成功的领先风投机构、孵化器和加速器合作。',
    'What are the key terms and conditions of the GitHub for Startups offer?': 'GitHub 初创公司计划的主要条款和条件是什么？',
    'Credits Application:': '抵用额度适用范围：',
    'Credits will be applied only to the Enterprise account submitted in this application and cannot be transferred to another account.':
      '抵用额度仅适用于本次申请中提交的企业帐户，不可转移至其他帐户。',
    'One-Time Redemption:': '仅限兑换一次：',
    'Startups may redeem the GitHub for Startups offer only once. If you have previously received GitHub Enterprise credits through Microsoft or GitHub for Startups you are not eligible to receive additional credits. Accounts found to be in violation of these terms may have credits revoked at GitHub’s discretion.':
      '初创公司只能兑换一次 GitHub 初创公司计划权益。如果你此前已通过 Microsoft 或 GitHub 初创公司计划获得 GitHub 企业版抵用额度，则无资格再获赠抵用额度。如发现帐户违反这些条款，GitHub 可自行决定撤销抵用额度。',
    'Payment Method:': '付款方式：',
    'Please expect an authorization charge on your payment method within a few weeks of onboarding. Failure to have a valid payment method on file or a failed authorization will result in your account being locked.':
      '加入后的几周内，我们将向你的付款方式发起一笔授权扣款。如果未登记有效付款方式或授权失败，你的帐户将被锁定。',
    'Program Duration:': '计划期限：',
    'Credits are valid for up to 12 months from approval. Credits expire upon full consumption or at the end of the 12-month period, whichever occurs first.':
      '抵用额度自获批起最长有效 12 个月。抵用额度全部用完或 12 个月期满时即失效，以较早发生者为准。',
    'Automatic Billing Transition': '自动转为付费计费',
    ': Upon credit exhaustion or program expiration, any active products will automatically transition to standard paid billing and will be charged to the payment method on file. Customers are responsible for tracking their own credit usage.':
      '：抵用额度用完或计划期满后，任何仍在使用的产品将自动转为标准付费计费，并从已登记的付款方式扣费。客户应自行跟踪抵用额度使用情况。',
    'Primary Contact Responsibility:': '主要联系人责任：',
    'All important program and billing communications are sent to the primary email address of the Enterprise account owner(s). Participants are responsible for monitoring this inbox.':
      '所有重要的计划和计费通知均发送至企业帐户所有者的主要电子邮件地址。参与者应负责查收该收件箱。',
    'Downgrades:': '降级：',
    'Participants may downgrade from GitHub Enterprise at any time. However, if the account is downgraded before credits are fully consumed or the program period ends, the startup forfeits any remaining credits and will not be eligible to reapply.':
      '参与者可随时从 GitHub 企业版降级。但如果帐户在抵用额度用完或计划期满前降级，初创公司将丧失所有剩余抵用额度，且无法再次申请。',
    'Deprecation of Prior Offer:': '旧优惠终止：',
    'Please note that our previous startup offer has been discontinued and is no longer available.':
      '请注意，我们之前的初创公司优惠已终止，不再提供。',
    'Eligible Enterprises': '符合条件的企业',
    ": GitHub for Startups currently supports Enterprise Cloud accounts on GitHub.com only. We're not able to accommodate GitHub Enterprise Server instances or Enterprises with Data Residency.":
      '：GitHub 初创公司计划目前仅支持 GitHub.com 上的企业云帐户，不支持 GitHub 企业服务器实例或使用数据驻留的企业。',
    'Outside Funding Requirement': '外部融资要求',
    ': Eligible startups must have both affiliation with one of our approved partners and have received outside funding. Non-equity credits do not qualify as outside funding.':
      '：符合条件的初创公司必须同时满足两个条件：隶属于我们批准的合作伙伴之一，并且已获得外部融资。非股权抵用额度不视为外部融资。',
    'Azure Subscription': 'Azure 订阅',
    ': If you have added an Azure subscription, your GitHub for Startups credits will be applied first. Once those credits are exhausted, all usage will be charged to your Azure subscription.':
      '：如果你已添加 Azure 订阅，将优先使用 GitHub 初创公司计划抵用额度。抵用额度用完后，所有用量将计入你的 Azure 订阅。',
    // nonprofits
    'GitHub for Nonprofits': 'GitHub 非营利组织计划',
    'Drive social impact one commit at a time': '以每次提交推动社会影响',
    'GitHub for Nonprofits enables organizations to leverage technology to drive forward their missions and accelerate human progress. Verified nonprofits get exclusive access to a free GitHub Team plan or 25% off the GitHub Enterprise cloud plan.':
      'GitHub 非营利组织计划帮助组织利用技术推进使命，加速人类进步。通过验证的非营利组织可专享免费的 GitHub 团队版方案，或 GitHub 企业云方案七五折优惠。',
    'Join GitHub for Nonprofits': '加入 GitHub 非营利组织计划',
    'Exclusive discounts for verified nonprofits': '通过验证的非营利组织专享折扣',
    'Free access to a GitHub Team plan': '免费使用 GitHub 团队版方案',
    'Receive access to advanced collaboration tools for individuals and organizations.': '获得面向个人和组织的高级协作工具。',
    '25% off GitHub Enterprise Cloud': 'GitHub 企业云七五折优惠',
    'Get access to additional security, administrative, and customization options.': '获得更多安全、管理和自定义选项。',
    'Unlock the Nonprofit Developer Pack': '解锁非营利组织开发人员包',
    "Advanced technology shouldn't be gated behind high-margin corporate budgets. We’ve partnered with leading tech companies for exclusive discounts to help you solve the world's most pressing challenges.":
      '先进技术不应只向预算充足的高利润企业开放。我们携手领先科技公司提供专享折扣，帮助你应对全球最紧迫的挑战。',
    'Build a better future together': '携手构建更美好的未来',
    'Let GitHub power your mission': '让 GitHub 为你的使命提供动力',
    "Investing in GitHub is not just about adopting a tool—it's about empowering nonprofits to drive positive change and advance the Sustainable Development Goals. Join us at GitHub, where technology meets purpose, and together, let's create a more sustainable and equitable future for all.":
      '投资 GitHub 不仅是采用一款工具——更是帮助非营利组织推动积极变革，推进可持续发展目标。加入 GitHub，让技术与使命相遇，携手为所有人创造更加可持续、公平的未来。',
    'Increase visibility and widen impact': '提高知名度并扩大影响力',
    "By hosting projects on GitHub, nonprofits can increase their visibility and reach a broader audience. Whether it's sharing code libraries, publishing research, or showcasing success stories, GitHub provides nonprofits with a platform to amplify their impact and attract support from donors, funders, volunteers, and partners.":
      '非营利组织可通过在 GitHub 上托管项目，提高知名度并触达更广泛的受众。无论是分享代码库、发布研究成果，还是展示成功案例，GitHub 都能提供平台，帮助组织扩大影响力，吸引捐赠者、资助方、志愿者和合作伙伴的支持。',
    'Tap into the open source community': '融入开源社区',
    'GitHub is home to the largest open source community on the planet - over 225 million developers. Whether you’re scaling your organization or just learning how to code, GitHub is your home. Join the world’s largest developer platform to build the innovations that empower humanity.':
      'GitHub 拥有全球最大的开源社区，汇聚超过 2.25 亿开发人员。无论你是在扩展组织，还是刚开始学习编码，GitHub 都是你的家园。加入全球最大的开发人员平台，构建造福人类的创新成果。',
    "Build your nonprofit on the world's most advanced developer platform. Verified nonprofits get exclusive access to a free GitHub Team plan or 25% off the GitHub Enterprise cloud plan.":
      '在全球最先进的开发人员平台上发展你的非营利组织。通过验证的非营利组织可专享免费的 GitHub 团队版方案，或 GitHub 企业云方案七五折优惠。',
    'Contact us': '联系我们',
    'Who qualifies for GitHub for Nonprofits?': '哪些组织符合 GitHub 非营利组织计划的资格？',
    'Nonprofit organizations that are 501(c)(3) or equivalent and are non-governmental, non-academic, non-commercial, and non-political in nature are eligible for a free GitHub Team Plan with unlimited private repositories and unlimited users or 25% off of GitHub Enterprise Cloud.':
      '符合 501(c)(3) 或同等资格，且具有非政府、非学术、非商业和非政治性质的非营利组织，可免费使用包含无限私有存储库和无限用户的 GitHub 团队版方案，或享受 GitHub 企业云七五折优惠。',
    'What if our organization does not qualify for nonprofit status but works in the social sector?':
      '我们的组织从事社会公益事业，但不符合非营利组织资格，怎么办？',
    'At this time, we only support registered 501(c)(3) or equivalent organizations. In the future, we hope to provide additional programmatic support to social sector organizations.':
      '目前，我们仅支持已注册的 501(c)(3) 或同等资格组织。未来，我们希望为社会公益组织提供更多计划支持。',
    'What are the different GitHub pricing plans?': 'GitHub 有哪些定价方案？',
    'GitHub offers free and paid plans for storing and collaborating on code. Some plans are available only to personal accounts, while other plans are available only to organization and enterprise accounts. For more information about accounts, see':
      'GitHub 提供免费和付费方案，用于存储代码并进行协作。部分方案仅适用于个人帐户，其他方案则仅适用于组织和企业帐户。有关帐户的更多信息，请参阅',
    '"Types of GitHub accounts."': '“GitHub 帐户的类型。”',
    "I'd like more information on how GitHub for Nonprofits works, where can I go?":
      '我想进一步了解 GitHub 非营利组织计划的运作方式，应该去哪里？',
    'Check out the GitHub for Nonprofits': '查看 GitHub 非营利组织计划',
    'to learn more about the platform and services.': '，了解平台和服务的更多信息。',
    'I have another question, how do I reach the team?': '我还有其他问题，如何联系团队？',
    'If you would like to learn more about our programming, partner with us, or get in touch,':
      '如果你希望了解我们的计划、与我们合作或取得联系，请',
    'What is the Nonprofit Developer Pack?': '什么是非营利组织开发人员包？',
    'The Nonprofit Developer Pack is a curated collection of free and discounted services from GitHub and our partners. It provides nonprofits with access to premium developer tools, cloud credits, and security suites to help them scale their missions without being limited by their tech budgets.':
      '非营利组织开发人员包汇集了 GitHub 及合作伙伴精选的免费和折扣服务，让非营利组织能够使用高级开发工具、云抵用额度和安全套件，在不受技术预算限制的情况下推进使命。',
    'How is this different from the existing GitHub for Nonprofits program?': '这与现有的 GitHub 非营利组织计划有何不同？',
    'The Developer Pack expands these benefits by including external tools and services from partner companies.':
      '开发人员包通过加入合作伙伴公司的外部工具和服务，进一步扩展这些权益。',
    'How do I apply for the Pack?': '如何申请开发人员包？',
    'The process is handled through the': '申请流程通过',
    'GitHub for Nonprofits portal': 'GitHub 非营利组织门户',
    'Authentication:': '身份验证：',
    'Sign in to your GitHub organization account.': '登录你的 GitHub 组织帐户。',
    'Automatic Check:': '自动检查：',
    'Our system first checks if your organization is already in our validated database.':
      '我们的系统会先检查你的组织是否已在验证数据库中。',
    'Manual Application:': '手动申请：',
    "If you aren't automatically validated, you can submit a form with your country of registration, registration ID, and proof of status (e.g., your 501(c)(3) letter).":
      '如果未能自动通过验证，你可以提交表单，提供注册国家/地区、注册编号和资格证明（例如 501(c)(3) 证明信）。',
    'How can my company become a partner?': '我的公司如何成为合作伙伴？',
    'We are actively onboarding partners who want to support the social sector. Partners benefit from early exposure to thousands of nonprofits and the opportunity to help shape the program’s future. If you’re interested,':
      '我们正积极招募希望支持社会公益领域的合作伙伴。合作伙伴可尽早向数千家非营利组织展示产品，并有机会参与塑造计划的未来。如果你有兴趣，请',
    // healthcare
    'Healthcare solutions': '医疗保健解决方案',
    'Empower healthcare development with a secure, AI-powered platform': '以安全的 AI 驱动平台助力医疗保健开发',
    'By incorporating AI into developer workflows, you can build secure patient care solutions at scale.':
      '将 AI 融入开发人员工作流，即可大规模构建安全的患者护理解决方案。',
    'logos for 3M, Amplifon, Doctolib, Philips and Procter and Gamble': '3M、Amplifon、Doctolib、Philips 和 Procter and Gamble 的徽标',
    'Enhance patient care': '改善患者护理',
    'Facilitate rapid innovation so you can implement the latest technologies more reliably.': '促进快速创新，更可靠地应用最新技术。',
    'Unlock engineering potential': '释放工程潜力',
    'Empower developer collaboration, productivity, and creativity at scale.': '大规模提升开发人员的协作能力、生产力和创造力。',
    'Streamline healthcare development': '简化医疗保健开发',
    'Focus on delivering impactful patient outcomes by priming your engineering staff for growth.':
      '帮助工程人员成长，专注于改善患者诊疗效果。',
    'A single, integrated, enterprise-ready platform': '单一、集成、企业就绪的平台',
    'Drive healthcare innovation with AI': '以 AI 推动医疗保健创新',
    ', you can stay ahead of advancements and innovate services while remaining secure and compliant.':
      '，即可在保持安全合规的同时，紧跟技术发展、创新服务。',
    'Protect patient data': '保护患者数据',
    'Create more secure healthcare applications by detecting vulnerabilities in your codebase and preventing credentials from being exposed.':
      '通过检测代码库中的漏洞并防止凭据泄露，创建更安全的医疗保健应用。',
    'Automate manual tasks': '自动化手动任务',
    'Make life easier for developers. Reduce time-to-market and improve responsiveness to patients and stakeholders by using enterprise-ready, scalable CI/CD.':
      '让开发人员工作更轻松。通过企业就绪、可伸缩的 CI/CD，缩短上市时间，提高对患者和利益相关者需求的响应速度。',
    '3M transforms its software toolchain to bring cutting-edge science to customers, faster.':
      '3M 改造软件工具链，更快地为客户带来前沿科学成果。',
    'Read story': '阅读案例',
    'Philips builds and deploys digital health technology faster with innersource on GitHub.':
      'Philips 借助 GitHub 上的内部开源，更快构建和部署数字健康技术。',
    'GitHub brings DevOps to life and enables streamlined developer experiences at Procter & Gamble.':
      'GitHub 让 DevOps 在 Procter & Gamble 落地，并简化开发人员体验。',
    'DevOps strategies for healthcare innovation, amplified by GitHub': '借助 GitHub 放大医疗保健创新的 DevOps 优势',
    'Trusted by 90% of the Fortune 100, GitHub helps millions of developers and companies collaborate, build, and deliver secure software faster. And with thousands of DevOps integrations, developers can build smarter from day one with the tools they know and love—or discover new ones.':
      'GitHub 深受财富 100 强中 90% 企业的信赖，帮助数百万开发人员和企业协作、构建并更快交付安全软件。通过数千种 DevOps 集成，开发人员从第一天起就能使用熟悉和喜爱的工具，或探索新工具，更智能地构建软件。',
    'Additional Resources': '更多资源',
    'See why GitHub is a leader': '了解 GitHub 为何位居领导者之列',
    'GitHub recognized as a Leader by 2026 Gartner® Magic Quadrant™ for Enterprise AI Coding Agents.':
      'GitHub 获评 2026 年 Gartner® 企业 AI 编码智能体魔力象限™领导者。',
    'Get the Gartner report': '获取 Gartner 报告',
    'What is DevOps?': '什么是 DevOps？',
    'By bringing people, processes, and products together, DevOps enables development teams to continuously deliver value.':
      'DevOps 将人员、流程和产品汇聚在一起，让开发团队能够持续交付价值。',
    'Learn more about DevOps': '了解 DevOps',
    'Discover innersource': '探索内部开源',
    'This practice empowers developers to save time and energy by bringing methodologies from open source into their internal development.':
      '这一实践将开源方法引入内部开发，帮助开发人员节省时间和精力。',
    'Read more on Innersouce': '阅读更多内部开源内容',
    // financial-services
    'Transform financial services with a secure, AI-powered solution': '以安全的 AI 驱动解决方案变革金融服务',
    'By embedding AI into developer workflows, you can accelerate secure financial innovation at scale.':
      '将 AI 融入开发人员工作流，即可大规模加速安全的金融创新。',
    'Logos for Dow Jones, Plaid, Societe Generale, and Stripe': 'Dow Jones、Plaid、Societe Generale 和 Stripe 的徽标',
    'Reduce risk': '降低风险',
    'Avoid data breaches and fraud by incorporating security practices throughout the development process.':
      '将安全实践融入整个开发流程，避免数据泄露和欺诈。',
    'Increase speed and efficiency': '提升速度与效率',
    'Enable faster development and deployment of new features and services by leaving the manual, repetitive tasks to AI.':
      '将手动、重复性任务交给 AI，更快开发和部署新功能与服务。',
    'Streamline operations': '简化运营',
    'Improve efficiency and enhance developer creativity by working on a single, secure, AI-powered platform.':
      '在统一、安全的 AI 驱动平台上工作，提高效率并增强开发人员的创造力。',
    'Build secure financial services on one platform—keeping developers in the flow': '在一个平台上构建安全的金融服务——让开发人员保持专注',
    'Get ahead with AI-powered innovation': '借助 AI 驱动的创新抢占先机',
    'Stay at the forefront of technological advancements by using AI-powered tools to innovate services while remaining secure and compliant.':
      '使用 AI 驱动的工具创新服务，在保持安全合规的同时，走在技术发展的前沿。',
    'Enhance regulatory compliance and security': '增强监管合规与安全性',
    'Meet regulatory standards and secure your supply chain by leveraging AI-powered compliance features and natively-embedded application security testing.':
      '利用 AI 驱动的合规功能和原生内置的应用安全测试，满足监管标准并保护供应链。',
    'Accelerate software development': '加速软件开发',
    'Automation is everything. Reduce time-to-market and improve responsiveness to customers by using enterprise-ready, scalable CI/CD.':
      '自动化至关重要。使用企业就绪、可伸缩的 CI/CD，缩短上市时间并更快响应客户需求。',
    'DevOps strategies for financial innovation, amplified by GitHub': '借助 GitHub 放大金融创新的 DevOps 优势',
    // manufacturing
    'Manufacturing solutions': '制造业解决方案',
    'Advance manufacturing with a complete, AI-powered platform': '以完整的 AI 驱动平台推动制造业发展',
    'By integrating AI into developer workflows, you can securely transform manufacturing operations at scale.':
      '将 AI 集成到开发人员工作流，即可大规模安全地推动制造业务转型。',
    'Logos for 3M P&G Decathlon Ford and Bolt': '3M P&G Decathlon Ford 和 Bolt 的徽标',
    'Enhance industrial efficiency': '提高工业效率',
    'Ensure the reliable implementation of cutting-edge technologies by incorporating security practices throughout the development process.':
      '将安全实践融入整个开发流程，确保可靠地实施前沿技术。',
    'Move fast, safely': '安全地快速前进',
    'Build at the speed of innovation and enable faster deployment by embedding AI into developer workflows.':
      '将 AI 融入开发人员工作流，以创新速度构建，更快完成部署。',
    'Reduce context switching': '减少上下文切换',
    'Boost efficiency and increase creativity by enabling developers to plan, track, and build in a single, integrated, AI-powered platform.':
      '让开发人员在统一、集成的 AI 驱动平台上规划、跟踪和构建，提高效率并增强创造力。',
    'Support manufacturing’s complex needs on one platform—keeping developers in the flow':
      '在一个平台上满足制造业的复杂需求——让开发人员保持专注',
    'Drive industrial innovation': '推动工业创新',
    'Boost developer productivity and innovation with AI-powered tools, while remaining secure and compliant.':
      '借助 AI 驱动的工具，提高开发人员的生产力与创新能力，同时保持安全合规。',
    'Secure your supply chain': '保护供应链',
    'Minimize the risk of disruptions and data breaches by using robust security features and best practices, embedded directly into the developer workflow.':
      '使用直接嵌入开发人员工作流的强大安全功能和最佳做法，最大限度降低业务中断和数据泄露的风险。',
    'Support developers with automation': '以自动化支持开发人员',
    'Transform continuous integration processes by using enterprise-ready, scalable CI/CD—now with Arm-hosted runners.':
      '使用企业就绪、可伸缩的 CI/CD 改造持续集成流程——现已支持 Arm 托管运行器。',
    'Explore Arm64 on GitHub Actions': '探索 GitHub 操作上的 Arm64',
    'DevOps strategies for manufacturing innovation, amplified by GitHub': '借助 GitHub 放大制造业创新的 DevOps 优势',
    // government
    'Government solutions': '政府解决方案',
    'Empowering government agencies with secure, collaborative software development': '以安全、协作的软件开发助力政府机构',
    'With seamless collaboration and robust compliance, GitHub helps government agencies build and innovate securely on a single, AI-powered platform.':
      '借助无缝协作和强大的合规能力，GitHub 帮助政府机构在统一的 AI 驱动平台上安全构建和创新。',
    'Secure and compliant development': '安全合规的开发',
    'With FedRAMP authorization and industry-leading security features, GitHub meets the highest standards of compliance and protection.':
      '凭借 FedRAMP 授权和行业领先的安全功能，GitHub 满足最高标准的合规与保护要求。',
    'Efficient collaboration across teams': '跨团队高效协作',
    'GitHub’s collaborative platform enables seamless code sharing, review, and feedback within your agency or with external partners.':
      'GitHub 协作平台让你的机构内部或与外部合作伙伴之间能够无缝共享代码、审查和反馈。',
    'Flexible deployment options': '灵活的部署选项',
    'No matter where you need to host, GitHub Enterprise offers flexible deployment options to meet your agency’s unique operational requirements.':
      '无论需要在何处托管，GitHub 企业版都提供灵活的部署选项，满足机构独特的运营要求。',
    'Transforming government software development with security, collaboration, and flexibility': '以安全性、协作和灵活性变革政府软件开发',
    'Protect sensitive data': '保护敏感数据',
    'Help keep your agency’s code secure with built-in vulnerability scanning, secret detection, and compliance monitoring, all seamlessly integrated into your development workflow.':
      '将内置的漏洞扫描、机密检测和合规监视无缝集成到开发工作流中，帮助保护机构代码的安全。',
    'Accelerate development with AI-powered assistance': '借助 AI 辅助加速开发',
    'Whether drafting complex algorithms or automating tasks, GitHub Copilot empowers your agency to deliver mission-critical software with speed and precision.':
      '无论是编写复杂算法还是自动化任务，GitHub Copilot 都能让你的机构快速、精准地交付关键任务软件。',
    'Automated, secure CI/CD': '自动化、安全的 CI/CD',
    'With customizable workflows and integrations, your agency can streamline operations and ensure consistent, high-quality code delivery.':
      '通过可定制的工作流和集成，你的机构可以简化运营，确保始终如一地交付高质量代码。',
    'DevOps strategies for government agencies, amplified by GitHub': '借助 GitHub 放大政府机构的 DevOps 优势',
    'Trusted by 90% of the Fortune 100, GitHub helps millions of developers and companies collaborate, build, and deliver secure software faster. And with thousands of DevOps integrations, developers can build smarter with the tools they know from day one—or discover new ones.':
      'GitHub 深受财富 100 强中 90% 企业的信赖，帮助数百万开发人员和企业协作、构建并更快交付安全软件。通过数千种 DevOps 集成，开发人员从第一天起就能使用熟悉的工具，或探索新工具，更智能地构建软件。',
    'Start a free enterprise trial': '开始免费试用企业版',
    // executive-insights
    'Business Content': '商业内容',
    'Business insights, curated just for you': '为你精选的商业洞察',
    'Industry insights': '行业洞察',
    'View all insights': '查看所有洞察',
    "GitHub's Agentic Engineering System": 'GitHub 的智能体工程体系',
    'Code generation is getting easier, but delivering customer value requires more than just volume. It requires a system.':
      '生成代码变得越来越容易，但为客户创造价值不只需要数量，还需要一套体系。',
    'Read insights article': '阅读洞察文章',
    'The fix arrives with the finding': '发现问题时修复方案也已就绪',
    'GitHub Code Quality is generally available, turning quality issues into developer-ready fixes in the pull request and enforcing your standard at merge.':
      'GitHub 代码质量现已正式发布，可在拉取请求中将质量问题转化为开发人员可直接采用的修复，并在合并时落实你的标准。',
    'Pricing changes for GitHub Actions': 'GitHub 操作定价调整',
    'GitHub Actions pricing update: Discover lower runner rates (up to 39% off) following a major re-architecture for faster, more reliable CI/CD.':
      'GitHub 操作定价更新：重大架构改造带来更快速、可靠的 CI/CD，以及最高降幅达 39% 的运行器价格。',
    'How to Capture AI-Driven Productivity Gains Across the SDLC': '如何在整个软件开发生命周期中实现 AI 驱动的生产力提升',
    'Discover the Gartner® roadmap for achieving 25% to 30% productivity gains by applying AI across the entire software development lifecycle.':
      '探索 Gartner® 路线图，了解如何在整个软件开发生命周期中应用 AI，将生产力提升 25% 至 30%。',
    'GitHub recognized as a Leader in the Gartner® Magic Quadrant™ for AI Code Assistants':
      'GitHub 获评 Gartner® AI 代码助手魔力象限™领导者',
    'Learn why Gartner positioned GitHub as a Leader for the second year in a row—highest and furthest in both Ability to Execute and Completeness of Vision.':
      '了解 Gartner 为何连续第二年将 GitHub 评为领导者——在执行能力和愿景完整性两个维度均排名最前。',
    'Playbook series: Activating your internal AI champions': '行动指南系列：激发内部 AI 先锋的潜能',
    'Strategic insights on AI, DevSecOps, productivity, and modernization.': '关于 AI、DevSecOps、生产力和现代化的战略洞察。',
    'Procter & Gamble logo': 'Procter & Gamble 徽标',
    'Fortune 100': '财富 100 强',
    'ROI with GitHub Enterprise': '使用 GitHub 企业版的投资回报率',
    'Reduced time spent managing tools.': '减少工具管理耗时。',
    'Maximize your investment in AI': '最大化 AI 投资价值',
    'Our recent study with Accenture shows that AI-driven tools like GitHub Copilot, when integrated into daily workflows, can significantly boost productivity, job satisfaction, and overall code quality without adding complexity.':
      '我们与 Accenture 的最新研究表明，将 GitHub Copilot 等 AI 驱动工具融入日常工作流，无需增加复杂性，即可显著提高生产力、工作满意度和整体代码质量。',
    // industry
    'GitHub solutions': 'GitHub 解决方案',
    'Industry solutions': '行业解决方案',
    'Discover how GitHub’s industry solutions can help you improve efficiency, reduce costs, and capture new market opportunities.':
      '探索 GitHub 行业解决方案如何帮助你提高效率、降低成本，并把握新的市场机遇。',
    'Explore GitHub solutions': '探索 GitHub 解决方案',
    'By incorporating security checks into developer workflows, you can build secure communication channels between patients and providers.':
      '将安全检查融入开发人员工作流，即可在患者与医疗服务提供者之间构建安全的沟通渠道。',
    'With an AI-powered developer platform, you can build innovative financial solutions that drive economic growth.':
      '借助 AI 驱动的开发人员平台，构建推动经济增长的创新金融解决方案。',
    'With robust CI/CD that can handle the complex needs of manufacturing, you can securely transform operations at scale.':
      '利用满足制造业复杂需求的强大 CI/CD，安全地推动大规模运营转型。',
    'Related solutions': '相关解决方案',
    'With comprehensive security tools built into the developer workflow, you can build, secure, and ship all in one place.':
      '将全面的安全工具内置于开发人员工作流，在同一处完成构建、保护与交付。',
    "Scale and deliver more secure software with GitHub's unified AI-powered developer platform.":
      '借助 GitHub 统一的 AI 驱动开发人员平台，扩展业务并交付更安全的软件。',
    'Test and deploy software with simple and secure enterprise CI/CD.': '通过简单、安全的企业级 CI/CD 测试和部署软件。',
    'more precise leaked secrets found with fewer false positives': '更精准地发现泄露的机密并减少误报',
    'increase in developer speed with GitHub Copilot': '使用 GitHub Copilot 后开发人员速度的提升幅度',
    'set-up time for largest repo with GitHub Codespaces': '使用 GitHub 代码空间设置最大存储库所需的时间',
    // 页面标题
    'GitHub Enterprise - Secure AI development at scale - GitHub': 'GitHub 企业版 - 大规模安全 AI 开发 - GitHub',
    'Build your startup on GitHub': '在 GitHub 上发展你的初创公司',
    'Solutions | Executive Insights': '解决方案 | 高管洞察',
    'GitHub Industry Solutions | GitHub': 'GitHub 行业解决方案 | GitHub',
    'AI-Powered Financial Solutions for Secure Innovation | GitHub': '助力安全创新的 AI 金融解决方案 | GitHub',
    'Government Agency Software Development Solutions | GitHub': '政府机构软件开发解决方案 | GitHub',
    'AI-Powered Platform for Secure Healthcare Solutions | GitHub': '构建安全医疗保健解决方案的 AI 平台 | GitHub',
    'AI-Powered Manufacturing Solutions | GitHub': 'AI 驱动的制造业解决方案 | GitHub',
    // React 注释拆分的完整段落
    'If you’re not currently eligible for GitHub for Startups but would like to try GitHub’s premium features (Enterprise, Advanced Security, Copilot), you can sign up for a trial here.':
      '如果你目前不符合 GitHub 初创公司计划资格，但希望尝试 GitHub 的高级功能（企业版、高级安全、Copilot），可以在此注册试用。'
  },
  contextual: [
    [
      'react-app[app-name="landing-pages"][initial-path="/enterprise"]',
      {
        Governance: '治理',
        'today or': '或立即',
        'free trial': '免费试用',
        'or contact our': '或联系',
        'sales team': '我们的销售团队',
        'offers several plans': '提供多种方案',
        'pricing page': '定价页面'
      }
    ],
    [
      'react-app[app-name="landing-pages"][initial-path="/enterprise/startups"]',
      {
        '40k': '4 万',
        '300k': '30 万',
        'to use across the full': '可用于整个',
        'platform for up to 12 months.': '平台，使用期限最长为 12 个月。',
        here: '此处',
        'this link': '此链接',
        'application page': '申请页面'
      }
    ],
    [
      'main:has(a[href="https://nonprofits.github.com/getting-started"])',
      {
        contact: '联系',
        'our team today.': '我们的团队。'
      }
    ],
    [
      'main:has([data-testid^="hero-"])',
      {
        'By enabling your developers to code up to': '让开发人员的编码速度最多',
        '55% faster': '提升 55%'
      }
    ],
    [
      'main:has([data-testid^="hero-"])',
      {
        'organizations use GitHub Copilot': '家组织使用 GitHub Copilot'
      }
    ],
    [
      'main:has([data-testid^="hero-"])',
      {
        '2.4x': '2.4 倍',
        '1min': '1 分钟'
      }
    ]
  ],
  inline: [
    [
      'As an extensible platform solution, GitHub Enterprise enables organizations to {}, tailoring their development environment to meet specific needs and enhancing overall productivity.',
      '作为可扩展的平台解决方案，GitHub 企业版让组织能够{}，按特定需求定制开发环境，并提高整体生产力。'
    ],
    [
      '{} to use across the full GitHub Enterprise platform for up to 12 months.',
      '{}，可用于整个 GitHub 企业版平台，使用期限最长为 12 个月。'
    ],
    [
      'Yes, any investor, incubator, or accelerator is eligible. Share {} to refer your partner.',
      '可以，任何投资者、孵化器或加速器均符合资格。分享{}以推荐你的合作伙伴。'
    ],
    [
      'If you have any questions or need assistance, please {} under the "Credit Offers - GitHub for Startups" category.',
      '如有任何疑问或需要协助，请在“抵用优惠 - GitHub 初创公司计划”类别下{}。'
    ],
    [
      'You can apply to be an investor partner by applying on our {}. We partner with leading VCs, incubators, and accelerators dedicated to helping early-stage startups succeed.',
      '你可以通过我们的{}申请成为投资合作伙伴。我们与致力于帮助早期初创公司成功的领先风投机构、孵化器和加速器合作。'
    ],
    ['The process is handled through the {}:', '申请流程通过 {}办理：'],
    ['For more information on cost, please see our {}.', '有关费用的更多信息，请查看我们的{}。'],
    ['To get started with GitHub Enterprise, {} or contact our {}.', '要开始使用 GitHub 企业版，请{}或联系{}。']
  ],
  mergeText: ['react-app[app-name="landing-pages"][initial-path="/enterprise/startups"] p']
} satisfies PageDictionary

import type { PageDictionary } from '../../../core/types'

/** /services 专家服务介绍页。由独立页面类型加载，避免通用营销短语影响其他页面。 */
export default {
  scoped: {
    'Expert Services | GitHub · GitHub': '专家服务 | GitHub · GitHub',
    'Expert Services | GitHub': '专家服务 | GitHub',
    'Expert Services': '专家服务',
    Introduction: '简介',
    'Our Process': '服务流程',
    'Services Catalog': '服务目录',
    'The GitHub Expert Services Team': 'GitHub 专家服务团队',
    'The GitHub': 'GitHub',
    'Expert Services Team': '专家服务团队',
    'Hands-on consulting, guided workshops, and training for your teams.': '为你的团队提供实践咨询、引导式研讨会和培训。',
    'We’ll work alongside your developers to bring insights, best practices, and knowledge from across hundreds of organizations to help you adopt GitHub quickly and efficiently.':
      '我们将与开发者并肩合作，分享数百家组织的见解、最佳实践和经验，帮助你快速高效地采用 GitHub。',
    'We’ll work alongside your developers': '我们将与开发者并肩合作',
    'to bring insights, best practices, and knowledge from across hundreds of organizations to help you adopt GitHub quickly and efficiently.':
      '分享数百家组织的见解、最佳实践和经验，帮助你快速高效地采用 GitHub。',
    'Companies we’ve trained': '接受过我们培训的公司',
    'Why Expert Services?': '为什么选择专家服务？',
    'We tailor our services to suit your organization’s needs.': '我们会根据组织的需求量身定制服务。',
    'There’s no such thing as a one-size-fits-all solution, which is why we work across your org, whether you’re looking to pick up DevSecOps best practices, dive into Innersource, or try out GitHub Administration.':
      '没有一种方案适合所有组织。因此，无论你想了解 DevSecOps 最佳实践、深入实践 InnerSource，还是尝试 GitHub 管理，我们都会面向整个组织开展合作。',
    'How we help customers': '我们如何帮助客户',
    'We take a multifaceted approach to improving your GitHub adoption journey. Here’s what we do best.':
      '我们通过多方面的服务，帮助你更好地采用 GitHub。以下是我们的专长。',
    'Transform culture': '转变文化',
    'We improve your visibility and attractiveness to developer communities by leveraging the best practices of InnerSource and open source.':
      '借鉴 InnerSource 和开源领域的最佳实践，提升你在开发者社区中的知名度和吸引力。',
    'Streamline processes': '简化流程',
    'Our automations, workflow implementations, and API integrations make your day-to-day workflow seamless.':
      '通过自动化、工作流实施和 API 集成，让日常工作流程更加顺畅。',
    'Implement strategy': '落实策略',
    'Our Delivery Engineers work hand-in-hand with you to design a high-level strategy to achieve your goals.':
      '我们的交付工程师将与你紧密合作，制定实现目标的总体策略。',
    'Empower people': '赋能团队',
    'We provide developers and team leaders with trainings, workshops, and hackathons.':
      '我们为开发者和团队负责人提供培训、研讨会和黑客松活动。',
    'Improve technology': '改进技术',
    'We build and develop tools to export code repositories and metadata.': '我们构建和开发用于导出代码仓库及元数据的工具。',
    'Provide support': '提供支持',
    'We’re available through a shared communication and collaboration channel to assist on day-to-day tasks.':
      '我们通过共享的沟通与协作渠道，协助处理日常任务。',
    'Our catalog of services': '我们的服务目录',
    'Whether you use GitHub every day or you’re just getting started, we’ll provide you with the skills your organization needs to work smarter.':
      '无论你每天都在使用 GitHub，还是刚刚开始接触，我们都会帮助组织掌握更高效工作所需的技能。',
    'GitHub Actions Intermediate Training': 'GitHub Actions 中级培训',
    'GitHub’s experts enable teams to enhance their use of GitHub Actions at an enterprise level across a multitude of use cases as CI/CD, administrative tasks, project management, and more.':
      'GitHub 专家帮助团队在企业级场景中更好地使用 GitHub Actions，涵盖 CI/CD、管理任务、项目管理等多种用途。',
    'GitHub Actions Migration Pipeline': 'GitHub Actions 迁移流程',
    'The GitHub Actions Migration offering is a 4 week engagement that provides customers with an orchestrated approach to migrate their existing CI/CD systems as GitHub Actions, into their target GitHub Enterprise platform accounts.':
      'GitHub Actions 迁移服务为期 4 周，通过统筹规划帮助客户将现有 CI/CD 系统迁移到目标 GitHub Enterprise 平台帐户，并采用 GitHub Actions。',
    'GitHub Actions Training': 'GitHub Actions 培训',
    'This training will enable your teams to start leveraging GitHub Actions in their own projects across a multitude of use cases.':
      '通过此培训，团队可以开始在自己的项目中使用 GitHub Actions，满足多种场景需求。',
    'GitHub Admin Training (GitHub Enterprise Cloud)': 'GitHub 管理培训（GitHub Enterprise Cloud）',
    'Prepare your GitHub Enterprise Cloud Administrators to maintain a healthy GitHub environment that supports the needs of your development team.':
      '帮助 GitHub Enterprise Cloud 管理员维护健康的 GitHub 环境，满足开发团队的需求。',
    'GitHub Admin Training (GitHub Enterprise Server)': 'GitHub 管理培训（GitHub Enterprise Server）',
    'Prepare your GitHub Enterprise Server Administrators to maintain a healthy, scalable GitHub environment that supports the needs of your development team.':
      '帮助 GitHub Enterprise Server 管理员维护健康且可扩展的 GitHub 环境，满足开发团队的需求。',
    'GitHub API Training': 'GitHub API 培训',
    'GitHub’s extensive API allows you to extend the platform to accommodate most modern workflows and easily get the data you need.':
      'GitHub 提供丰富的 API，可扩展平台以适应大多数现代工作流，并帮助你轻松获取所需数据。',
    'GitHub Advanced Security - Getting Started': 'GitHub Advanced Security 入门',
    'Supports you in "Getting Started" with GitHub Advanced Security (GHAS) and helps accelerate adoption in the critical first few weeks of deployment.':
      '协助你开始使用 GitHub Advanced Security (GHAS)，并加快部署初期关键几周内的采用进程。',
    'CodeQL Query Customizations': 'CodeQL 查询定制',
    'Commision GitHub to customize the existing CodeQL queries to provide better results for your organization.':
      '委托 GitHub 定制现有 CodeQL 查询，为组织提供更符合需求的结果。',
    'CodeQL Query Development': 'CodeQL 查询开发',
    'Commision GitHub to develop CodeQL queries based on your unique business needs.': '委托 GitHub 根据你的独特业务需求开发 CodeQL 查询。',
    'CodeQL Query Writing Tailored Workshop': 'CodeQL 查询编写定制研讨会',
    'This engagement creates a tailored 2 hour training course for using CodeQL to find a security vulnerbility or pattern of your choice.':
      '此项服务会定制一门 2 小时培训课程，指导你使用 CodeQL 查找指定的安全漏洞或代码模式。',
    'CodeQL Query Writing Training': 'CodeQL 查询编写培训',
    'Learn how to write CodeQL to find new security vulnerabilities or customize the existing rules through our extensive catalog of 2 hour training courses.':
      '通过丰富的 2 小时培训课程，学习编写 CodeQL 查询以发现新的安全漏洞，或定制现有规则。',
    'GitHub Copilot fundamentals': 'GitHub Copilot 基础知识',
    'GitHub’s experts will equip participants with the knowledge of GitHub Copilot’s core features, business benefits, and practical usage.':
      'GitHub 专家将帮助参与者了解 GitHub Copilot 的核心功能、业务优势和实际用法。',
    'GitHub Custom Learning': 'GitHub 定制学习',
    'A tailored 100-hour engagement that enables customers to design and deliver targeted GitHub learning experiences aligned to their business and engineering goals.':
      '这项 100 小时的定制服务帮助客户设计并提供有针对性的 GitHub 学习体验，使其符合业务和工程目标。',
    'GitHub Capability Adoption Assessment': 'GitHub 能力采用评估',
    'This tailored assessment pairs you with a team of GitHub experts to help you assess and evaluate your current (or future) GitHub Platform usage. Through a series of interviews, we will help you understand the capabilities across the entire GitHub Platform and quickly identify opportunities for improvement based on recommended GitHub practices and offerings.':
      '这项定制评估将由 GitHub 专家团队协助你评估当前或未来对 GitHub 平台的使用情况。通过一系列访谈，我们将帮助你了解整个 GitHub 平台的各项能力，并依据 GitHub 推荐的实践和服务快速发现改进机会。',
    'GitHub Advanced Security - Code Security Training': 'GitHub Advanced Security 代码安全培训',
    'GitHub’s experts will guide participants through practical labs and exercises, enabling engineers to immediately apply GitHub Code Security features within their repositories.':
      'GitHub 专家将带领参与者完成实践实验和练习，让工程师能够立即在仓库中应用 GitHub 代码安全功能。',
    'GitHub Advanced Security - Pilot Team Implementation': 'GitHub Advanced Security 试点团队实施',
    'In this engagement we will work with a pilot or lighthouse team to help them enable GitHub Advanced Security for one or more key repositories.':
      '在此项服务中，我们将与试点团队或示范团队合作，帮助其为一个或多个关键仓库启用 GitHub Advanced Security。',
    'GitHub Advanced Security - Secret Protection Training': 'GitHub Advanced Security 机密保护培训',
    'GitHub’s experts guide participants through practical labs and exercises, enabling engineers to immediately apply GitHub Secret Protection within their repositories.':
      'GitHub 专家将带领参与者完成实践实验和练习，让工程师能够立即在仓库中应用 GitHub 机密保护功能。',
    'GitHub Advanced Security - Security Advisory Services': 'GitHub Advanced Security 安全咨询服务',
    'Identify your organization’s top priorities for improving your Secure Software Development Lifecycle with GitHub Advanced Security.':
      '借助 GitHub Advanced Security，确定组织改进安全软件开发生命周期的首要事项。',
    'GitHub Advanced Security - Results Review': 'GitHub Advanced Security 结果评审',
    'Allows you to have a “developer-first” approach to Application Security, recognizing that developers have a critical role to play in securing your applications.':
      '帮助你采用“开发者优先”的应用安全方法，认识到开发者在保护应用方面发挥着关键作用。',
    'GitHub Advanced Security - Supply Chain Security Training': 'GitHub Advanced Security 供应链安全培训',
    'GitHub’s experts guide participants through practical labs and exercises, enabling engineers to immediately apply GitHub supply chain security products and features within their repositories.':
      'GitHub 专家将带领参与者完成实践实验和练习，让工程师能够立即在仓库中应用 GitHub 供应链安全产品和功能。',
    'GitHub Advanced Security Expert Hub': 'GitHub Advanced Security 专家中心',
    'Through this advisory service, GitHub’s experts will facilitate the creation of a dynamic and centralized hub.':
      '通过此咨询服务，GitHub 专家将协助创建动态且集中的中心。',
    'GitHub Code Quality': 'GitHub 代码质量',
    'This interactive session gives participants an introduction to GitHub Code Quality, GitHub’s dedicated product for identifying and remediating reliability and maintainability issues within code repositories.':
      '本次互动课程将介绍 GitHub 代码质量。这是 GitHub 专为发现并修复代码仓库中的可靠性和可维护性问题而推出的产品。',
    'GitHub Copilot administration and security': 'GitHub Copilot 管理与安全',
    "GitHub's experts will equip your team with the knowledge of GitHub Copilot's policies and settings, telemetry, data privacy, troubleshooting, Integrations, and frequently asked questions.":
      'GitHub 专家将帮助团队了解 GitHub Copilot 的策略与设置、遥测、数据隐私、故障排除、集成和常见问题。',
    'Measuring and accelerating GitHub Copilot impact': '衡量并提升 GitHub Copilot 的影响力',
    'GitHub’s experts will provide a comprehensive guide to leveraging qualitative and quantitative data, best practices, and frameworks to measure, monitor, and drive GitHub Copilot impact.':
      'GitHub 专家将全面介绍如何利用定性与定量数据、最佳实践和框架，衡量、监控并提升 GitHub Copilot 的影响力。',
    'GitHub Copilot Agents and MCP': 'GitHub Copilot 智能体与 MCP',
    'The **GitHub Copilot Agents and MCP** offering is a **4-hours training session** that provides customers with a more in-depth understanding of [GitHub Copilot](https://github.com/features/copilot), especially the coding agent, agent mode in your IDE and MCP servers to automate and streamline their software delivery and operations processes effectively.':
      '**GitHub Copilot 智能体与 MCP** 服务提供 **4 小时培训**，帮助客户深入了解 [GitHub Copilot](https://github.com/features/copilot)，尤其是编码智能体、IDE 中的智能体模式和 MCP 服务器，从而有效地自动化并简化软件交付和运维流程。',
    'GitHub Copilot Expert Hub': 'GitHub Copilot 专家中心',
    'GitHub experts guide participants through the core concepts, benefits, and practical implementation of an Expert Hub.':
      'GitHub 专家将指导参与者了解专家中心的核心概念、优势和实际实施方法。',
    'GitHub Copilot for Business Adoption at Scale': '大规模采用 GitHub Copilot 以推动业务发展',
    'GitHub Copilot is the world’s first at-scale AI developer tool. Sitting within the editor as a simple extension, GitHub Copilot draws context from a developer’s code to suggest new lines, entire functions, tests, and even complex algorithms.':
      'GitHub Copilot 是全球首个大规模应用的 AI 开发者工具。作为简单的编辑器扩展，GitHub Copilot 会结合开发者代码的上下文，建议新的代码行、完整函数、测试，甚至复杂算法。',
    'GitHub Copilot for Project Planning': '使用 GitHub Copilot 进行项目规划',
    'Learn how to use GitHub Copilot, GitHub Projects, and agents to plan, track, and automate project work for better visibility and outcomes.':
      '学习如何使用 GitHub Copilot、GitHub Projects 和智能体来规划、跟踪并自动化项目工作，从而提升可见性并改善成果。',
    'GitHub Copilot hackathon': 'GitHub Copilot 黑客松',
    'provides customers with intermediate-level, hands-on experience with GitHub Copilot': '为客户提供使用 GitHub Copilot 的中级实践体验',
    'GitHub Copilot intermediate': 'GitHub Copilot 中级培训',
    "GitHub's experts will guide your team to leverage GitHub Copilot capabilities by enabling them on good coding techniques, best practices and prompt engineering, and secure coding. Attendees will also have the opportunity to try all of this themselves during a 1-hour guided exercise component during the training.":
      'GitHub 专家将指导团队掌握良好的编码技巧、最佳实践、提示工程和安全编码，以充分发挥 GitHub Copilot 的能力。培训还包括 1 小时的引导式练习，让参与者亲自尝试这些内容。',
    'GitHub Copilot prompt engineering': 'GitHub Copilot 提示工程',
    'GitHub’s experts will provide the participants with the knowledge and techniques necessary to design and refine prompts to elicit the most accurate, relevant and valuable responses from large language model-based systems such as GitHub Copilot.':
      'GitHub 专家将向参与者介绍设计和优化提示所需的知识与技巧，从而让 GitHub Copilot 等大型语言模型系统提供准确、相关且有价值的回答。',
    'GitHub Copilot strategic planning': 'GitHub Copilot 战略规划',
    'provides customers with a comprehensive understanding of the value and impact of adopting GitHub Copilot':
      '帮助客户全面了解采用 GitHub Copilot 的价值和影响',
    'GitHub Copilot webinar': 'GitHub Copilot 网络研讨会',
    "GitHub's experts will deliver a webinar presentation to an audience of 300-500 participants over a 2-hour timeframe for a large-scale adoption of GitHub Copilot features.":
      'GitHub 专家将进行 2 小时的网络研讨会，面向 300 至 500 名参与者，介绍如何大规模采用 GitHub Copilot 功能。',
    'GitHub for Developers Training': '面向开发者的 GitHub 培训',
    'Give your developers confidence with Git and GitHub with hands-on, practical training from GitHub Expert Services.':
      '通过 GitHub 专家服务提供的实践培训，帮助开发者自信地使用 Git 和 GitHub。',
    'GitHub for Non-Developers': '面向非开发者的 GitHub 培训',
    'Opening GitHub to a broad audience in your organization, gives your developers access to the expertise and diverse ways of thinking that represent your entire user population.':
      '在组织中向更广泛的群体开放 GitHub，让开发者能够接触来自不同用户群体的专业知识和多元思维。',
    'GitHub Advanced Security - Webinars': 'GitHub Advanced Security 网络研讨会',
    'The GitHub Advanced Security webinar is a one-hour training session that introduces customers to the core features and benefits of GitHub Advanced Security products.':
      'GitHub Advanced Security 网络研讨会为期一小时，向客户介绍 GitHub Advanced Security 产品的核心功能和优势。',
    'Implementation (GitHub Enterprise Cloud)': '实施服务（GitHub Enterprise Cloud）',
    'Equip your team with the knowledge they need to configure and manage your GitHub Enterprise Cloud account.':
      '帮助团队掌握配置和管理 GitHub Enterprise Cloud 帐户所需的知识。',
    'Implementation (GitHub Enterprise Server)': '实施服务（GitHub Enterprise Server）',
    "GitHub Enterprise Server is the center of software development for your organization. In this highly tailored session, GitHub's implementation experts will equip your team with the knowledge they need to deploy and configure your GitHub Enterprise Server instance, providing long-term security and reliability.":
      'GitHub Enterprise Server 是组织软件开发的核心。在这项高度定制的课程中，GitHub 实施专家将帮助团队掌握部署和配置 GitHub Enterprise Server 实例所需的知识，确保长期安全与可靠性。',
    'Migrations to GitHub Enterprise (Standard)': '迁移到 GitHub Enterprise（标准版）',
    'Ensure your Version Control System (VCS) data is migrated to your GitHub Enterprise platform account accurately and efficiently.':
      '确保将版本控制系统 (VCS) 数据准确、高效地迁移到 GitHub Enterprise 平台帐户。',
    'Migrations to GitHub Enterprise (GitHub Enterprise Cloud to GitHub Enterprise Cloud EMU)':
      '迁移到 GitHub Enterprise（GitHub Enterprise Cloud 至 GitHub Enterprise Cloud EMU）',
    'Ensure your GitHub Enterprise Cloud data is migrated to your GitHub Enterprise Cloud plus Enterprise Managed Users (EMU) platform account accurately and efficiently.':
      '确保将 GitHub Enterprise Cloud 数据准确、高效地迁移到 GitHub Enterprise Cloud 加 Enterprise Managed Users (EMU) 平台帐户。',
    'Modernizing Legacy Apps with GitHub Copilot': '使用 GitHub Copilot 现代化旧版应用',
    'The Modernizing legacy apps with GitHub Copilot offering is a 3-hour interactive training designed to equip technical teams with the strategies and techniques needed to accelerate modernization efforts using AI-driven techniques through GitHub Copilot.':
      '“使用 GitHub Copilot 现代化旧版应用”服务是一项 3 小时互动培训，旨在帮助技术团队掌握所需策略和技巧，通过 GitHub Copilot 的 AI 技术加快现代化进程。',
    'GitHub Technical Advisory Services': 'GitHub 技术咨询服务',
    "Identify your organization's top priorities for improving software delivery and enabling a digital transformation.":
      '确定组织改善软件交付和推动数字化转型的首要事项。',
    'Workflow Consultation': '工作流咨询',
    'Equip your team with the knowledge they need to evaluate, implement, document, and design a workflow solution optimized for your branching and release management strategy.':
      '帮助团队掌握评估、实施、记录和设计工作流解决方案所需的知识，使其适配分支和发布管理策略。',
    'Our impact': '我们的成果',
    'Learn how GitHub Expert Services has helped the world’s most innovative companies thrive.':
      '了解 GitHub 专家服务如何帮助全球最具创新力的公司取得成功。',
    'How Stripe is changing financial technology on GitHub': 'Stripe 如何借助 GitHub 改变金融科技',
    'Why Adobe is building its SaaS platform on GitHub': 'Adobe 为什么在 GitHub 上构建其 SaaS 平台',
    'Find out why the world’s most innovative companies use GitHub': '了解全球最具创新力的公司为何使用 GitHub',
    'Frequently asked questions': '常见问题',
    'Do you provide hands-on migration services?': '你们提供实际的迁移服务吗？',
    'Yes, we have providers who are able to assist our customers with hands-on migrations.':
      '是的，我们有服务提供者可以协助客户完成实际迁移。',
    'What is the lead time for the delivery of the services?': '服务交付需要多长时间？',
    'Delivery of our services range from 4 to 6 weeks.': '我们的服务交付周期为 4 至 6 周。',
    'What is the schedule like for each training?': '各项培训的时间安排如何？',
    'Depending on the type of training, workshop or advisory services, the schedule can be anywhere between two days and an established cadence of follow ups with our delivery engineers.':
      '根据培训、研讨会或咨询服务的类型，安排可能为两天，也可能包括与交付工程师按既定频率持续跟进。',
    'Can the material be tailored and customized to our needs?': '培训材料可以根据我们的需求定制吗？',
    'Yes. While our offerings consist of fixed materials for trainings, we can work with our customers to provide a more tailored solution, if needed.':
      '可以。虽然我们的培训服务采用固定材料，但如有需要，我们可以与客户合作，提供更贴合需求的方案。',
    'Can the training be provided on-site?': '可以提供现场培训吗？',
    'Yes, we have on-site and remote trainings available.': '可以，我们提供现场和远程培训。',
    'What I’m after isn’t on your list. How do we get help with a specific project?': '我需要的服务不在列表中。如何获得特定项目的帮助？',
    'Our Expert Services team will work with you regarding your goals and propose a custom engagement where needed.':
      '我们的专家服务团队将与你讨论目标，并在需要时提出定制服务方案。',
    'Subscribe to The GitHub Insider': '订阅 The GitHub Insider',
    'A newsletter for developers covering techniques, technical guides, and the latest product innovations coming from GitHub.':
      '面向开发者的通讯，介绍技术技巧、技术指南以及 GitHub 最新产品创新。',
    'Email Address': '电子邮件地址',
    'Yes please, I’d like GitHub and affiliates to use my information for personalized communications, targeted advertising and campaign effectiveness. See the':
      '是的，我同意 GitHub 及其关联公司使用我的信息提供个性化通信和定向广告，并衡量营销活动效果。请参阅',
    'GitHub Privacy Statement': 'GitHub 隐私声明',
    'for more details.': '了解详情。'
  }
} satisfies PageDictionary

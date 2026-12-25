import type { PageDictionary } from '../../../core/types'

/** /resources/articles 后续分页的文章标题与卡片摘要；与 resources-pages 中的首页词条共同覆盖完整列表。 */
export default {
  scoped: {
    'What is CI/CD?': '什么是 CI/CD？',
    'Building automated workflows for faster releases': '通过自动化工作流加快发布速度',
    'What is workflow orchestration?': '什么是工作流编排？',
    'Workflow orchestration is the practice of coordinating multiple automated tasks across systems so they run efficiently and in the correct order. It provides visibility, reliability, and control to a complete, end‑to‑end process.':
      '工作流编排是协调跨系统的多个自动化任务，使其高效并按正确顺序运行的实践。它为完整的端到端流程提供可见性、可靠性和控制能力。',
    'What is Open Source Software (OSS)?': '什么是开源软件 (OSS)？',
    'Open source software (OSS) refers to software that features freely available source code, which users may view, modify, adopt, and share for both commercial and noncommercial purposes.':
      '开源软件 (OSS) 是指源代码可自由获取的软件，用户可以出于商业和非商业目的查看、修改、采用和分享这些源代码。',
    'What is Deep Learning?': '什么是深度学习？',
    'Discover how deep learning works, why it matters, and where it’s going next.': '了解深度学习的工作原理、重要性及未来发展方向。',
    'What is an integrated development environment (IDE)?': '什么是集成开发环境 (IDE)？',
    'Uncover how IDEs help streamline software development and accelerate software delivery.':
      '了解 IDE 如何简化软件开发流程并加快软件交付。',
    'What is an API?': '什么是 API？',
    'An API (application programming interface) is a defined set of rules that allows one piece of software to request data or actions from another. It specifies how requests are made, what information is exchanged, and how responses are returned, so systems can interact without exposing their internal code.':
      'API（应用程序编程接口）是一组明确的规则，允许一个软件向另一个软件请求数据或操作。它规定了请求的发出方式、交换的信息以及响应的返回方式，让系统无需公开内部代码即可交互。',
    'What is risk-based vulnerability management (RBVM)?': '什么是基于风险的漏洞管理 (RBVM)？',
    'Discover how risk-based vulnerability management (RBVM) helps organizations focus on the most critical security risks to optimize protection and allocate resources effectively.':
      '了解基于风险的漏洞管理 (RBVM) 如何帮助组织聚焦最关键的安全风险，从而优化防护并有效分配资源。',
    'What is the DevOps Model? Exploring foundational practices in DevOps': '什么是开发运维模型？探索开发运维的基础实践',
    'DevOps helps teams ship high-quality products faster by reducing the friction between writing, testing, and deploying code. GitHub offers a holistic platform designed to help organizations successfully adopt DevOps, making it easier to continuously ship and improve software.':
      '开发运维通过减少代码编写、测试和部署之间的阻力，帮助团队更快地交付高质量产品。GitHub 提供全面的平台，旨在帮助组织成功采用开发运维，更轻松地持续交付和改进软件。',
    'What are AI agents?': '什么是 AI 智能体？',
    'AI agents transform software development by automating workflows and enhancing security. Explore the different types of AI agents and get a glimpse into the future of AI in development and security.':
      'AI 智能体通过自动化工作流和增强安全性，改变软件开发方式。探索不同类型的 AI 智能体，一窥 AI 在开发和安全领域的未来。',
    'How to accelerate innovation with innersource': '如何通过内部开源加速创新',
    'Not all software can be open source, but nearly any project can benefit from the collaborative processes pioneered by the open source community. Organizations around the world are accelerating their development cycles and tapping into new wells of innovation within their companies through "innersource" projects that share code and resources internally, enabling cross-team collaboration and contributions. Drawing on the experiences of companies ranging from 3M and Ford to Postmates and Spotify, this ebook explores the ways your development team can benefit from innersource best practices.':
      '并非所有软件都能开源，但几乎任何项目都能受益于开源社区首创的协作流程。世界各地的组织正通过内部共享代码和资源的“内部开源”项目，实现跨团队协作与贡献，加快开发周期并发掘公司内部新的创新源泉。本电子书借鉴了 3M、福特、Postmates 和 Spotify 等公司的经验，探索开发团队如何从内部开源最佳实践中获益。',
    'What is Unsupervised Learning?': '什么是无监督学习？',
    'Unsupervised learning finds patterns in unlabeled data, making sense of complex datasets.':
      '无监督学习从未标记的数据中发现模式，帮助理解复杂的数据集。',
    'What is threat modeling?': '什么是威胁建模？',
    'Threat modeling is a structured approach to identifying, analyzing, and mitigating security risks in software applications and IT systems before they become vulnerabilities.':
      '威胁建模是一种结构化方法，用于在软件应用和 IT 系统的安全风险演变为漏洞之前，识别、分析并缓解这些风险。',
    'What is shift left?': '什么是左移？',
    'Shift left is a pivotal practice in software development that reduces costs, drives efficiency, and strengthens application security across the software development lifecycle. Discover how this approach helps teams find and fix software issues early, accelerating development, and improving software quality.':
      '左移是软件开发中的一项关键实践，能够在整个软件开发生命周期中降低成本、提高效率并增强应用安全性。了解这种方法如何帮助团队及早发现和修复软件问题，加快开发并提高软件质量。',
    'What is security testing?': '什么是安全测试？',
    'Read this guide to learn about the types of security testing along with best practices and trends for greater software security. You’ll explore the role of automated security testing tools, including AI-powered tools, and see the importance of incorporating security testing into every phase of software development.':
      '阅读本指南，了解安全测试的类型，以及提升软件安全性的最佳实践和趋势。你将探索包括 AI 驱动工具在内的自动化安全测试工具所发挥的作用，并了解将安全测试融入软件开发各个阶段的重要性。',
    'What is Infrastructure as Code (IaC)?': '什么是基础设施即代码 (IaC)？',
    'Treat servers like code and turn deployment chaos into predictable, automated precision.':
      '像管理代码一样管理服务器，将混乱的部署转变为可预测、自动化的精准流程。',
    'What is open source AI?': '什么是开源 AI？',
    'Open source AI offers more control, clarity, and room to build the way you want.':
      '开源 AI 提供更大的控制权、更高的透明度和更多空间，让你按自己的方式构建。',
    'What are AI models?': '什么是 AI 模型？',
    'Learn how AI models work and how they can help your org.': '了解 AI 模型的工作原理，以及它们如何帮助你的组织。',
    'Tools and techniques for effective code documentation': '编写有效代码文档的工具与技巧',
    'Get a comprehensive overview of code documentation and learn why it’s essential for delivering quality software. Gain valuable insights into best practices, strategies, and tools for well-documented code, including how AI helps developers write code documentation more efficiently.':
      '全面了解代码文档，以及它为何对交付优质软件至关重要。深入了解编写完善代码文档的最佳实践、策略和工具，包括 AI 如何帮助开发者更高效地编写代码文档。',
    'AI Code Reviews': 'AI 代码审查',
    'Code quality and security are paramount in software development, which is why code reviews are such an important step in the development lifecycle. This step can be be time-consuming and tedious—until now.':
      '代码质量和安全性在软件开发中至关重要，因此代码审查是开发生命周期中极其重要的一个环节。以往，这一步骤可能既耗时又繁琐，而如今情况正在改变。',
    'What is runtime application self-protection (RASP)?': '什么是运行时应用自我保护 (RASP)？',
    'Learn how runtime application self-protection (RASP) safeguards software applications against runtime attacks. Explore the features and benefits of RASP and how it complements other solutions to enhance application security.':
      '了解运行时应用自我保护 (RASP) 如何保护软件应用免受运行时攻击。探索 RASP 的功能和优势，以及它如何与其他解决方案互补，增强应用安全性。',
    'Mobile application security': '移动应用安全',
    'Mobile application security safeguards against threats like reverse engineering attacks, tampering, malware, and data theft. Security breaches risk financial loss and damage to brand credibility. To get the most out of mobile application security, it’s important to understand how it works and how to implement best practices.':
      '移动应用安全能够防范逆向工程攻击、篡改、恶意软件和数据窃取等威胁。安全事件可能造成经济损失并损害品牌信誉。要充分发挥移动应用安全的作用，就必须了解其工作原理以及如何落实最佳实践。',
    'What is fuzzing and fuzz testing?': '什么是模糊测试？',
    'Learn how to detect software flaws and security vulnerabilities with fuzzing. Explore fuzz testing techniques, strategies, and best practices you can apply to your software development lifecycle.':
      '了解如何通过模糊测试检测软件缺陷和安全漏洞。探索可应用于软件开发生命周期的模糊测试技术、策略和最佳实践。',
    'Dynamic application security testing (DAST)': '动态应用安全测试 (DAST)',
    'Dynamic application security testing (DAST) is a method of testing the security of an application while it’s running. DAST tools test web applications during their operating states to find security vulnerabilities using simulated attacks, such as SQL injection, cross-site scripting, and insecure server configuration. This application security (AppSec) testing type mimics a malicious hacker to find security issues in the running application, so developers can fix them before the application is deployed to the public.':
      '动态应用安全测试 (DAST) 是一种在应用运行时测试其安全性的方法。DAST 工具在 Web 应用运行期间，通过 SQL 注入、跨站脚本和不安全的服务器配置等模拟攻击来发现安全漏洞。这类应用安全 (AppSec) 测试模仿恶意黑客，在运行中的应用里查找安全问题，让开发者能够在应用向公众部署之前加以修复。',
    'What is Cross-Site Scripting (XSS)': '什么是跨站脚本 (XSS)',
    'Cross-site scripting (XSS) is a persistent threat to web security. Understanding its types, mechanics, and impact is key to adopting effective prevention strategies.':
      '跨站脚本 (XSS) 是 Web 安全面临的持续性威胁。了解其类型、原理和影响，是采取有效预防策略的关键。',
    'What is Natural language processing (NLP)?': '什么是自然语言处理 (NLP)？',
    "Learn what natural language processing (NLP) is and why it's becoming an indispensable technology for developers.":
      '了解什么是自然语言处理 (NLP)，以及它为何正成为开发者不可或缺的技术。',
    'What is containerization?': '什么是容器化？',
    'When it’s successfully implemented, DevOps can transform software reliability by making the software development lifecycle (SDLC) more predictable through a combination of automation and cultural practices that favor deep collaboration and incremental releases. With less chance for variation, fewer code-related issues make it to production.':
      '成功实施开发运维，可以将自动化与强调深度协作、增量发布的文化实践相结合，提高软件开发生命周期 (SDLC) 的可预测性，从而改善软件可靠性。变数越少，进入生产环境的代码问题就越少。',
    'What is vulnerability scanning?': '什么是漏洞扫描？',
    'Vulnerability scanning is a proactive security assessment process that’s used to identify security weaknesses and vulnerabilities within software applications, networks, or systems. Vulnerability scanners are software applications that automatically scan and assess various aspects of systems, devices, code, configurations, and dependencies connected to a network, as well as operating systems running on those devices and related attributes like user accounts and permissions, services, and open ports.':
      '漏洞扫描是一种主动的安全评估流程，用于识别软件应用、网络或系统中的安全弱点和漏洞。漏洞扫描器是一类软件应用，可自动扫描并评估连接到网络的系统、设备、代码、配置和依赖项的各个方面，以及这些设备上运行的操作系统和相关属性，如用户帐户与权限、服务和开放端口。',
    'What is Version Control?': '什么是版本控制？',
    'Learn how version control systems and software help track changes, support collaboration, and ensure code integrity throughout the development process.':
      '了解版本控制系统和软件如何在整个开发过程中跟踪更改、支持协作并确保代码完整性。',
    'What is secret scanning?': '什么是机密扫描？',
    "In today's digital landscape, protecting sensitive information is crucial for maintaining the integrity and security of an organization’s software systems.":
      '在当今的数字环境中，保护敏感信息对于维护组织软件系统的完整性与安全至关重要。',
    'What is Platform engineering?': '什么是平台工程？',
    'Learn what platform engineering is and how it empowers developers by creating internal developer platforms, improving workflows, and reducing operational bottlenecks. Explore the benefits for developers and IT managers alike.':
      '了解什么是平台工程，以及它如何通过创建内部开发者平台、改善工作流和减少运维瓶颈，为开发者提供支持。探索它为开发者和 IT 管理者带来的优势。',
    'What Is Incident Response?': '什么是事件响应？',
    'In today’s evolving threat landscape, a robust incident response plan is essential to minimize damage, protect sensitive data, and ensure business continuity.':
      '面对当今不断演变的威胁，完善的事件响应计划对于减少损害、保护敏感数据和确保业务连续性至关重要。',
    'DevSecOps blends development, security, and operations into a unified approach that empowers teams to deliver secure, high-quality software at speed. By fostering a culture of shared responsibility and integrating automated security checks into the development lifecycle, DevSecOps helps catch vulnerabilities early without slowing innovation.':
      '开发安全运维将开发、安全与运维整合为统一的方法，帮助团队快速交付安全、高质量的软件。通过建立共同承担责任的文化，并将自动化安全检查融入开发生命周期，开发安全运维能够及早发现漏洞，同时保持创新速度。',
    'What is cloud native?': '什么是云原生？',
    'Cloud native is an approach to designing and building applications for dynamic cloud environments. By prioritizing rapid development and frequent updates, organizations are able to innovate faster and reduce operational complexity.':
      '云原生是一种面向动态云环境设计和构建应用的方法。通过优先考虑快速开发和频繁更新，组织能够加快创新，降低运维复杂性。',
    'What is application modernization?': '什么是应用现代化？',
    'Boost performance, strengthen security, and help developers ship faster by modernizing legacy systems.':
      '通过对旧有系统进行现代化改造，提升性能、加强安全性，帮助开发者加快交付。',
    'What is application security and how does it work?': '什么是应用安全，它如何运作？',
    'Application security, sometimes shortened to AppSec, refers to the security measures used to protect software from unauthorized access, use, disclosure, disruption, modification, or destruction. The practice of AppSec implements safeguards and controls to protect software from cyberthreats, and to ensure the confidentiality, integrity, and availability of the application and its data.':
      '应用安全（有时简称 AppSec）是指用于保护软件免遭未经授权的访问、使用、泄露、干扰、修改或破坏的安全措施。应用安全实践通过实施防护措施和控制机制，保护软件免受网络威胁，并确保应用及其数据的机密性、完整性和可用性。',
    'How to improve code with code reviews': '如何通过代码审查改进代码',
    'Learn about code reviews and gain insights into how they’re essential to increasing code quality. See how code review tools, including AI-powered tools, help development teams streamline the code review process, identify issues, and help developers ship great software faster.':
      '了解代码审查，以及它为何对提高代码质量至关重要。了解代码审查工具（包括 AI 驱动的工具）如何帮助开发团队简化代码审查流程、识别问题，并帮助开发者更快地交付出色的软件。',
    'Machine Learning (ML) in Software Development': '软件开发中的机器学习 (ML)',
    'Discover how machine learning (ML) is used in software development to optimize workflows and improve user experiences. Gain insights from real-world examples, learn how developers are integrating ML models into existing pipelines, and explore the future potential of ML in software development.':
      '了解机器学习 (ML) 如何用于软件开发，以优化工作流并改善用户体验。从实际案例中获取洞察，了解开发者如何将机器学习模型集成到现有流水线，并探索机器学习在软件开发中的未来潜力。',
    'What is AI code generation?': '什么是 AI 代码生成？',
    'AI code generation uses machine learning models to write code from input that describes what the code should do, and the models provide context-based code suggestions along the way. AI generated code isn’t always perfect, but it often gives developers a suitable starting point for writing code quickly and efficiently.':
      'AI 代码生成使用机器学习模型，根据描述代码功能的输入编写代码，模型还会在过程中提供基于上下文的代码建议。AI 生成的代码并不总是完美，但通常能为开发者快速、高效地编写代码提供合适的起点。',
    'What are multi-agent systems?': '什么是多智能体系统？',
    'Multi-agent systems carry out complex, multistep tasks by coordinating the actions of two or more agents. Discover how they work and how to build and use them.':
      '多智能体系统通过协调两个或更多智能体的操作，执行复杂的多步骤任务。了解它们如何运作，以及如何构建和使用这类系统。',
    'AI coding tools for beginner and expert coders': '面向编程初学者和专家的 AI 编码工具',
    'How beginner and expert coders use AI coding tools to code faster and ship great software.':
      '编程初学者和专家如何使用 AI 编码工具加快编码，交付出色的软件。',
    'What is retrieval-augmented generation (RAG)?': '什么是检索增强生成 (RAG)？',
    'AI often struggles with knowledge gaps and factual errors. Learn how retrieval-augmented generation (RAG) helps solve this.':
      'AI 经常面临知识缺口和事实错误。了解检索增强生成 (RAG) 如何帮助解决这些问题。',
    'What are microservices?': '什么是微服务？',
    'Microservices break applications into independent services that work together, enabling teams to build, deploy, and scale components separately.':
      '微服务将应用拆分为协同工作的独立服务，让团队能够分别构建、部署和扩展各个组件。',
    'What are AI agent protocols?': '什么是 AI 智能体协议？',
    'AI agent protocols are rules that guide how AI agents communicate and work together. They define how messages are structured and exchanged, helping different agents understand each other, share information, and coordinate tasks across systems.':
      'AI 智能体协议是一组指导 AI 智能体通信与协作的规则。它们定义消息的结构与交换方式，帮助不同智能体相互理解、共享信息，并跨系统协调任务。',
    'What is a security risk assessment?': '什么是安全风险评估？',
    'Keep your software secure with security risk assessments.': '通过安全风险评估保障软件安全。',
    'Application security testing': '应用安全测试',
    'Application security testing (AST) is the process of making applications more resilient to security threats by evaluating the application to identify potential vulnerabilities that can be exploited. Although organizations have invested billions of dollars into application security, web applications are still vulnerable to a range of cyberattacks. To keep software safe, it’s important to use application security testing tools.':
      '应用安全测试 (AST) 通过评估应用，识别可能被利用的潜在漏洞，从而提高应用抵御安全威胁的能力。尽管组织已在应用安全方面投入数十亿美元，Web 应用仍然容易受到多种网络攻击。要确保软件安全，使用应用安全测试工具至关重要。',
    'What is Code Scanning?': '什么是代码扫描？',
    'In the modern software development world, as attacks on applications are on the rise, ensuring code security is more important than ever. Code scanning is a powerful tool that helps developers identify vulnerabilities, improve code quality, and streamline development processes.':
      '在现代软件开发领域，随着针对应用的攻击日益增加，确保代码安全比以往任何时候都更加重要。代码扫描是一种强大的工具，能够帮助开发者识别漏洞、提高代码质量并简化开发流程。',
    'What is software supply chain security?': '什么是软件供应链安全？',
    'Learn how software supply chain security helps organizations protect the safety, reliability, and integrity of their software supply chains from cybersecurity threats.':
      '了解软件供应链安全如何帮助组织保护其软件供应链的安全性、可靠性和完整性，使其免受网络安全威胁。',
    'What are large language models (LLMs)?': '什么是大语言模型 (LLM)？',
    'A large language model (LLM) is an AI model that’s trained on vast amounts of text and code data to understand human language and to generate natural-language content.':
      '大语言模型 (LLM) 是一种使用海量文本和代码数据训练的 AI 模型，能够理解人类语言并生成自然语言内容。',
    'What is software development?': '什么是软件开发？',
    'Software development is the process of designing, building and maintaining applications.': '软件开发是设计、构建和维护应用的过程。',
    'DevOps is a software development culture and set of practices where development and IT operations work together, using shared tools and automation to release software faster and more reliably.':
      '开发运维是一种软件开发文化和实践方法，让开发与 IT 运维团队协同工作，使用共享工具和自动化，更快、更可靠地发布软件。',
    'What is a DevOps engineer and what does a DevOps engineer do?': '什么是开发运维工程师？开发运维工程师负责什么？',
    'A DevOps engineer optimizes an organization’s software delivery process to enable collaboration and innovation. Keep reading to learn more about what DevOps engineers do and what skills they rely on.':
      '开发运维工程师优化组织的软件交付流程，促进协作和创新。继续阅读，了解开发运维工程师的工作内容及所需技能。',
    'What is an SDK?': '什么是 SDK？',
    'Discover what SDKs are, how they work, their purpose, benefits, common tools, and use cases. Get insights into how SDKs help streamline the development process and enhance application functionality.':
      '了解 SDK 的概念、工作原理、用途、优势、常用工具和使用场景。深入了解 SDK 如何简化开发流程并增强应用功能。',
    'What Is Vibe Coding?': '什么是氛围编程？',
    'Vibe coding is an AI-assisted way to code using plain language prompts, allowing developers to build software faster and think more freely. Learn how vibe coding works and how to use it.':
      '氛围编程是一种通过自然语言提示进行 AI 辅助编程的方式，让开发者能够更快地构建软件，更自由地思考。了解氛围编程的工作原理和使用方法。',
    'The fundamentals of continuous integration in DevOps': '开发运维中持续集成的基础知识',
    'What is continuous integration in DevOps? Continuous integration (CI) is a foundational DevOps practice where development teams integrate code changes from multiple contributors into a shared repository.':
      '什么是开发运维中的持续集成？持续集成 (CI) 是开发运维的基础实践，开发团队将多位贡献者的代码更改集成到共享存储库中。',
    'What is AI orchestration?': '什么是 AI 编排？',
    'AI orchestration coordinates how models, agents, tools, and data work together, making complex workflows easier to run, trace, and debug.':
      'AI 编排协调模型、智能体、工具和数据之间的协作，让复杂工作流更易于运行、跟踪和调试。',
    'What is Model Context Protocol (MCP)?': '什么是模型上下文协议 (MCP)？',
    'Model Context Protocol (MCP) connects AI models to tools, data, and services in a standardized way, enabling AI systems to take controlled actions.':
      '模型上下文协议 (MCP) 以标准化方式将 AI 模型连接到工具、数据和服务，让 AI 系统能够执行受控操作。',
    'What is prompt engineering?': '什么是提示工程？',
    'Prompt engineering is the practice of crafting effective instructions that guide AI models to produce accurate, useful results.':
      '提示工程是精心设计有效指令，引导 AI 模型生成准确、实用结果的实践。',
    'What is generative AI (GenAI)?': '什么是生成式 AI (GenAI)？',
    'Generative AI creates new content—text, code, images, audio, and video—from existing data.':
      '生成式 AI 根据现有数据创建新内容，包括文本、代码、图像、音频和视频。',
    'What is a Data Breach?': '什么是数据泄露？',
    'Discover how data breaches occur, their impact on businesses, and the industries most at risk. Learn about common attack methods and tools and best practices for securing sensitive data.':
      '了解数据泄露如何发生、对企业的影响，以及风险最高的行业。了解常见攻击方法和工具，以及保护敏感数据的最佳实践。',
    'What is software architecture?': '什么是软件架构？',
    'Learn how software architecture helps developers build scalable, efficient systems using best practices, key components, and common styles and patterns.':
      '了解软件架构如何通过最佳实践、关键组件以及常见架构风格和模式，帮助开发者构建可扩展、高效的系统。',
    'What is AIOps?': '什么是 AIOps？',
    'AI for IT operations (AIOps) uses AI to help IT teams reduce downtime and scale operations.':
      '智能 IT 运维 (AIOps) 使用 AI，帮助 IT 团队减少停机时间并扩展运维规模。',
    'What are neural networks?': '什么是神经网络？',
    'Discover what neural networks are and why they’re critical to developing intelligent systems.':
      '了解神经网络是什么，以及它们为何对开发智能系统至关重要。',
    'What is technical debt?': '什么是技术债务？',
    'Understand the impact of technical debt on software development. Learn how to manage and mitigate technical debt for long-term code quality and maintainability.':
      '了解技术债务对软件开发的影响。学习如何管理和缓解技术债务，长期保障代码质量和可维护性。',
    'What is software testing?': '什么是软件测试？',
    'Software testing is the systematic process of evaluating and verifying software applications to ensure they function correctly and meet specific requirements.':
      '软件测试是系统性地评估和验证软件应用的过程，确保应用正常运行并满足特定要求。',
    'What is software engineering?': '什么是软件工程？',
    'Software engineering is the job of designing, developing, testing, and maintaining software applications and systems.':
      '软件工程是设计、开发、测试和维护软件应用与系统的工作。',
    'What is the SDLC?': '什么是 SDLC？',
    'Building great software is a big challenge, and development teams rely on the software development lifecycle (SDLC) to help them succeed.':
      '构建出色的软件是一项重大挑战，开发团队依靠软件开发生命周期 (SDLC) 来帮助他们取得成功。',
    'What is enterprise application development?': '什么是企业应用开发？',
    'Enterprise application development is the process of creating customized software that helps entire organizations automate tasks, streamline workflows, and increase productivity and efficiency. Learn how it enables developers to optimize an organization’s existing technology and adapt to changing business needs.':
      '企业应用开发是创建定制软件的过程，帮助整个组织自动执行任务、简化工作流并提高生产力和效率。了解它如何帮助开发者优化组织现有的技术，并适应不断变化的业务需求。',
    'What is DevOps automation?': '什么是开发运维自动化？',
    'DevOps automation is a modern approach to software development that uses tools and processes to automate tasks and streamline workflows. It brings together developers, IT operations, and security teams to help them collaborate effectively and deliver reliable software. With DevOps automation, organizations are able to handle repetitive tasks, optimize processes, and deploy applications to production faster.':
      '开发运维自动化是一种现代软件开发方法，使用工具和流程自动执行任务并简化工作流。它将开发者、IT 运维和安全团队聚集在一起，帮助他们高效协作并交付可靠的软件。通过开发运维自动化，组织能够处理重复性任务、优化流程，并更快地将应用部署到生产环境。',
    'What is an enterprise application?': '什么是企业应用？',
    'An enterprise application is specialized software that helps organizations integrate and automate their core processes, streamline workflows, improve efficiency, and gain valuable insight into their data and performance. Get an overview of enterprise applications and learn why they are important for managing specific operations.':
      '企业应用是一种专用软件，帮助组织集成和自动执行核心流程、简化工作流、提高效率，并从数据和绩效中获得有价值的洞察。概览企业应用，了解它们为何对管理特定业务运营至关重要。',
    'What is agile methodology?': '什么是敏捷方法？',
    'Learn what agile is, its benefits, why it’s so popular, and how you can apply it in software development and other kinds of work.':
      '了解敏捷是什么、有哪些优势、为何如此流行，以及如何将其应用于软件开发和其他类型的工作。',
    'What is a programming language?': '什么是编程语言？',
    'At its core, a programming language is a set of instructions that enables humans to communicate with computers—using a series of symbols that serve as a bridge that allows humans to turn our ideas into instructions computers can understand. Like spoken languages, each language has its own unique syntax, structure, vocabulary, and even slang or shortcuts.':
      '从本质上说，编程语言是一组让人类能够与计算机交流的指令。它使用一系列符号作为桥梁，将我们的想法转化为计算机能够理解的指令。与口语一样，每种编程语言都有其独特的语法、结构、词汇，甚至俚语或简写。',
    'What are code repositories?': '什么是代码存储库？',
    'Ever wonder where all that code you write actually lives? Welcome to the world of code repositories.':
      '想过自己编写的代码究竟存放在哪里吗？欢迎来到代码存储库的世界。',
    'Regression Testing: Definition, Types, and Tools': '回归测试：定义、类型和工具',
    'Regression testing ensures that previously developed and tested software performs similarly after testers or developers change it. Get an overview of regression testing, explore its role in software development, and learn more about its importance for maintaining software stability.':
      '回归测试确保已开发并测试的软件在测试人员或开发者修改后，仍保持相近的运行表现。概览回归测试，探索其在软件开发中的作用，并进一步了解它对维持软件稳定性的重要性。',
    'DevOps monitoring tools: Automating your DevOps monitoring processes': '开发运维监控工具：自动化开发运维监控流程',
    'At its core, DevOps is a fundamentally data-driven practice. The ability to continuously improve the code that drives a product comes from understanding how it performs, what risks it introduces, and where to find opportunities. Monitoring tools tap into each layer of a product’s technology stack to deliver the data to catch code errors early, improve operational efficiency, and respond rapidly to changes in usage.':
      '从本质上说，开发运维是一种以数据为驱动的实践。要持续改进支撑产品的代码，就需要了解代码的运行表现、引入的风险，以及改进机会所在。监控工具深入产品技术栈的每一层，提供所需数据，帮助及早发现代码错误、提高运维效率，并快速应对使用情况的变化。',
    'What is Continuous Deployment?': '什么是持续部署？',
    'One of the more advanced automation practices in DevOps. It requires rigorous testing, cross-team collaboration, advanced tools, and workflow processes throughout the design and development stages.':
      '这是开发运维中较为先进的自动化实践之一。它要求在整个设计和开发阶段开展严格测试与跨团队协作，并采用先进工具和工作流。'
  }
} satisfies PageDictionary

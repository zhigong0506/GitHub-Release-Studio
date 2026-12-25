import type { PageDictionary } from '../../../core/types'

/** 安全产品销售、试用与风险评估页：按真实页面结构补全说明、FAQ 与无障碍文字。 */
export default {
  static: {
    'Need customer support? For questions about your existing GitHub Enterprise installations, contact':
      '需要客户支持？有关现有 GitHub 企业版安装的问题，请联系',
    'Copilot Autofix detects vulnerabilities and provides contextual explanations.': 'Copilot 自动修复可检测漏洞并提供结合上下文的说明。',
    'Native security capabilities including code and secret scanning': '包含代码扫描和机密扫描的原生安全功能',
    'Stay secure with ISO, SOC 2 and GDPR compliance': '符合 ISO、SOC 2 和 GDPR 要求，保障安全',
    'GitHub Advanced Security helps developers fix potential issues before production.':
      'GitHub 高级安全帮助开发者在代码进入生产环境之前修复潜在问题。',
    'Get started with GitHub Advanced Security': '开始使用 GitHub 高级安全',
    'A 30-minute live walkthrough with a GitHub security expert, tailored to your team.':
      '由 GitHub 安全专家为你的团队量身定制的 30 分钟实时演示。',
    'Security and engineering leads evaluating GitHub Advanced Security for enterprise use.':
      '适合正在评估将 GitHub 高级安全用于企业的安全和工程负责人。',
    'Get expert answers, rollout guidance, and real-world best practices.': '获取专家解答、部署指导和实际应用中的最佳实践。',
    'GitHub collaborates with 150+ technical partners, like AWS, Azure, and OpenAI, to build high accuracy secret detectors. This minimizes false positives, letting you focus on what matters.':
      'GitHub 与 AWS、Azure 和 OpenAI 等超过 150 家技术合作伙伴协作，构建高准确率的机密检测器。这有助于减少误报，让你专注于重要事项。',
    'Providers get real-time alerts when their tokens appear in public code, allowing them to quickly quarantine or revoke secrets.':
      '当提供商的令牌出现在公共代码中时，他们会收到实时警报，从而能够迅速隔离或撤销机密。',
    "Prioritize secrets based on additional information about the secret, like the secret owner's contact information or when the secret was last used.":
      '根据机密的其他信息（例如所有者的联系信息或机密的最后使用时间）确定处理优先级。',
    'Preview. Use AI to block unstructured secrets at push before they reach your repository. Uses AI Credits.':
      '预览版。在推送时使用 AI 阻止非结构化机密进入存储库。消耗 AI 额度。',
    'Define secret detectors specific to your enterprise, and configure organization-defined detectors in push protection.':
      '定义企业专用的机密检测器，并在推送保护中配置组织定义的检测器。',
    'Manage alert dismissals. Approve or reject alert dismissal requests from developers.':
      '管理警报消除。批准或拒绝开发者提交的警报消除请求。',
    'Manage who can bypass push protection and when. Approve or reject bypass requests from developers.':
      '管理谁可以绕过推送保护以及何时可以绕过。批准或拒绝开发者提交的绕过请求。',
    "Detect credentials leaked by your enterprise members across arbitrary public GitHub surfaces in real time, even if you don't own those surfaces.":
      '实时检测企业成员在 GitHub 任意公共区域泄露的凭据，即使这些区域不归你所有。',
    "Find vulnerabilities in pull requests for languages and frameworks CodeQL doesn't cover. Uses AI Credits.":
      '在拉取请求中查找 CodeQL 未覆盖的语言和框架中的漏洞。消耗 AI 额度。',
    'Preview. Scan whole repositories on demand, in any language, and track findings as code scanning alerts. Uses AI Credits.':
      '预览版。按需扫描使用任何语言的整个存储库，并以代码扫描警报的形式跟踪发现的问题。消耗 AI 额度。',
    'Preview. Find risks unique to AI apps and agents, like indirect prompt injection, in pull requests. Uses AI Credits.':
      '预览版。在拉取请求中查找 AI 应用和智能体特有的风险，例如间接提示注入。消耗 AI 额度。',
    'Get suggested fixes, with explanations, for CodeQL alerts in pull requests and your backlog.':
      '为拉取请求和待办事项中的 CodeQL 警报获取附带说明的修复建议。',
    'Get pull requests, not just suggestions: assign up to 25 code scanning alerts, and Copilot explores your code and makes the changes. Uses AI Credits.':
      '获得的不只是建议，还有拉取请求：最多分配 25 个代码扫描警报，Copilot 就会探索代码并进行修改。消耗 AI 额度。',
    'Preview. See which Dependabot alerts matter most by checking whether your JavaScript or TypeScript code calls the vulnerable function.':
      '预览版。通过检查 JavaScript 或 TypeScript 代码是否调用了存在漏洞的函数，了解哪些 Dependabot 警报最为重要。',
    'Free during public preview, metered upon general availability': '公开预览期间免费，正式发布后按量计费',
    'Preview. Block malicious and risky npm packages before agents, runners, or IDEs install them.':
      '预览版。在智能体、运行器或 IDE 安装软件包之前，阻止恶意和高风险的 npm 软件包。',
    'Define and enforce an enterprise-wide policy for the licenses of your dependencies.': '为依赖项的许可证制定并执行企业范围的策略。',
    'Dependabot surfaces your most critical alerts using exploitation likelihood, severity scores, triage rules, runtime context, and reachability analysis (public preview).':
      'Dependabot 根据漏洞利用可能性、严重性评分、分类规则、运行时上下文和可达性分析（公开预览版），突出显示最关键的警报。',
    'Map dependencies and dependents, including transitives ones, with one-click SBOMs. Identify and prioritize critical risks faster with key metadata and auto-triage.':
      '一键生成 SBOM，梳理依赖项和依赖这些组件的项目，包括传递依赖关系。借助关键元数据和自动分类，更快地识别关键风险并确定优先级。',
    'Stay secure with automated alerts and pull requests and remediate faster using Copilot Autofix. Dependabot groups updates for faster reviews and merges.':
      '通过自动警报和拉取请求保持安全，并使用 Copilot 自动修复加快修复。Dependabot 会对更新分组，以加快审查和合并。',
    'Protect agents, runners, and IDEs from installing malicious and risky packages with a firewall that works in real time (public preview). Enforce policies for the licenses your open source dependencies can use with enterprise-wide license compliance.':
      '使用实时防火墙（公开预览版），防止智能体、运行器和 IDE 安装恶意及高风险软件包。通过企业范围的许可证合规功能，强制执行开源依赖项可使用哪些许可证的策略。',
    'Explore package firewall': '探索软件包防火墙',
    'GitHub Security Risk Assessments': 'GitHub 安全风险评估',
    'How exposed is your organization? Run a free assessment to find out.': '你的组织面临多大风险？运行免费评估即可了解。',
    'GitHub risk assessments scan your repositories for exposed credentials and code vulnerabilities, giving your team the insight to understand current risk and prioritize what to address next.':
      'GitHub 风险评估扫描存储库中泄露的凭据和代码漏洞，帮助团队了解当前风险，并确定下一步应优先解决哪些问题。',
    'Secret risk assessment': '机密风险评估',
    'Scan your repositories for leaked credentials and see where secrets appear, which types are most common, and where protection can reduce risk.':
      '扫描存储库中泄露的凭据，了解机密出现的位置、最常见的类型，以及在哪些位置实施保护可以降低风险。',
    'Code security risk assessment': '代码安全风险评估',
    'Scan up to 20 active repositories to identify vulnerabilities, understand risk by severity, and see where Copilot Autofix may help speed remediation.':
      '扫描最多 20 个活跃存储库以识别漏洞，按严重性了解风险，并查看 Copilot 自动修复可以在哪些方面加快修复。',
    "What you'll see in your results": '评估结果包含哪些内容',
    "A clear picture of your organization's exposure, so you can understand where risk stands today, align on priorities, and make better business decisions.":
      '清楚了解组织面临的风险，掌握当前风险状况，统一优先事项，并做出更明智的业务决策。',
    'An organization admin or security manager starts the scan. The secret risk assessment reviews every repository in your organization, while the code security risk assessment scans up to 20 repositories you choose. GitHub emails you when your results are ready.':
      '由组织管理员或安全管理员启动扫描。机密风险评估检查组织中的每个存储库，代码安全风险评估则扫描你选择的最多 20 个存储库。结果准备就绪后，GitHub 会通过电子邮件通知你。',
    'Open the Code Security and Secret Protection tabs to review the results from each assessment. Secret Protection results appear as repositories are processed, while Code Security results are available after the full scan is complete.':
      '打开“代码安全”和“机密保护”选项卡，查看各项评估的结果。机密保护结果会随存储库处理进度陆续显示，代码安全结果则在完整扫描结束后提供。',
    "Eligible enterprise admins can start a GitHub Advanced Security trial directly from the risk assessment. If you're not eligible for a self-serve trial, you can enable Secret Protection or Code Security directly from the assessment or talk to an expert at GitHub.":
      '符合条件的企业管理员可以直接从风险评估中开始 GitHub 高级安全试用。如果不符合自助试用条件，你可以直接从评估中启用机密保护或代码安全，或与 GitHub 专家交流。',
    'Your repositories. Your findings. Your call.': '你的存储库。你的发现。由你决定。',
    'Most security evaluations rely on benchmarks, demos, or coverage tables. The assessment analyzes your own repositories, so you can evaluate findings based on what your developers actually ship.':
      '大多数安全评估依赖基准测试、演示或覆盖率表。这项评估分析你自己的存储库，让你能够根据开发者实际交付的代码来评估发现的问题。',
    'Decide with evidence, not assumptions': '根据证据而非假设做出决策',
    'See findings in your own environment before deciding whether GitHub security products are the right fit.':
      '先查看自身环境中发现的问题，再决定 GitHub 安全产品是否适合你。',
    'Validate what’s working and find what isn’t': '验证有效做法，发现不足之处',
    'Quiet results give you evidence that your current practices are working. Specific findings—like credentials, vulnerabilities, or affected repositories—give you a fact-based case for action.':
      '没有发现问题的结果，可以证明当前实践正在发挥作用。凭据、漏洞或受影响存储库等具体发现，则为采取行动提供事实依据。',
    'Run the assessment. Review the results. Decide what’s next.': '运行评估。查看结果。决定下一步行动。',
    'Which GitHub plans and roles can run a security risk assessment?': '哪些 GitHub 计划和角色可以运行安全风险评估？',
    'Organization owners and security managers on GitHub Team or GitHub Enterprise Cloud. The code security risk assessment ships in GitHub Enterprise Server 3.23.':
      'GitHub 团队版或 GitHub 企业云的组织所有者和安全管理员可以运行。代码安全风险评估随 GitHub 企业服务器 3.23 提供。',
    'How much does the GitHub security risk assessment cost?': 'GitHub 安全风险评估的费用是多少？',
    "Nothing. The assessment is free, including the GitHub Actions minutes used to run code scans. You won't be charged for GitHub Code Security or Secret Protection licenses during the assessment.":
      '无需付费。评估完全免费，包括运行代码扫描所用的 GitHub 操作分钟数。评估期间不会收取 GitHub 代码安全或机密保护的许可费用。',
    'How long does a GitHub security risk assessment take to complete?': '完成一次 GitHub 安全风险评估需要多长时间？',
    'Most scans finish within 30 minutes. Larger or more complex organizations may take longer. GitHub emails you when the report is ready. The Secret Protection tab updates as repositories are scanned; the Code Security tab populates when the full scan completes.':
      '大多数扫描在 30 分钟内完成。规模较大或较复杂的组织可能需要更长时间。报告准备就绪后，GitHub 会通过电子邮件通知你。机密保护选项卡会随着存储库扫描进度更新；代码安全选项卡则在完整扫描结束后显示结果。',
    'How often can you run a GitHub security risk assessment?': '多久可以运行一次 GitHub 安全风险评估？',
    'Every 90 days. You can change which repositories are scanned each time.': '每 90 天一次。每次都可以更改要扫描的存储库。',
    'What does the GitHub security risk assessment scan for?': 'GitHub 安全风险评估扫描哪些内容？',
    "For secrets, GitHub reviews your organization's repositories for exposed credentials across provider patterns and generic patterns. For code, GitHub scans up to 20 repositories using CodeQL, defaulting to those with the most commit activity in the last 90 days. You can change the selection before running the scan.":
      '针对机密，GitHub 会检查组织中的存储库，使用提供商模式和通用模式查找泄露的凭据。针对代码，GitHub 会使用 CodeQL 扫描最多 20 个存储库，默认选择过去 90 天内提交最活跃的存储库。你可以在运行扫描之前更改所选存储库。',
    'Will running a GitHub assessment affect my existing code scanning data?': '运行 GitHub 评估会影响现有的代码扫描数据吗？',
    'No. The risk assessment uses a separate upload path and does not modify or interfere with existing code scanning alerts on your repositories.':
      '不会。风险评估使用独立的上传路径，不会修改或干扰存储库中现有的代码扫描警报。',
    'What does it mean if the GitHub security risk assessment finds no issues?': '如果 GitHub 安全风险评估没有发现问题，意味着什么？',
    "That's a good sign. You'll have evidence that your current security practices are catching what matters. Re-run every 90 days to confirm the picture holds.":
      '这是个好迹象。它证明当前的安全实践能够发现重要问题。每 90 天重新运行一次，以确认情况保持不变。',
    'What can I do after reviewing my GitHub security risk assessment results?': '查看 GitHub 安全风险评估结果后，可以采取哪些行动？',
    'Eligible enterprise admins can start a GitHub Advanced Security trial directly from the risk assessment. Depending on your eligibility, you can enable Secret Protection or Code Security, start a GitHub Advanced Security trial, or contact GitHub to speak with an expert.':
      '符合条件的企业管理员可以直接从风险评估中开始 GitHub 高级安全试用。根据资格，你可以启用机密保护或代码安全、开始 GitHub 高级安全试用，或联系 GitHub 专家交流。',
    'Does GitHub share security risk assessment results with its sales teams?': 'GitHub 会向其销售团队分享安全风险评估结果吗？',
    "Your results and contact details are shared with your account team only if you opt in, so they can follow up. If you don't opt in, your account team sees only that your organization ran an assessment. They don't receive your results or contact details.":
      '只有在你选择同意后，评估结果和联系信息才会分享给你的客户团队，以便跟进。如果不同意，客户团队只能看到组织运行过评估，不会收到评估结果或联系信息。',
    'Get started with GitHub Secret Protection': '开始使用 GitHub 机密保护',
    'GitHub Secret Protection is available for organizations and enterprises that need help detecting and preventing secret leaks with secret scanning and push protection.':
      'GitHub 机密保护面向需要借助机密扫描和推送保护来检测及防止机密泄露的组织和企业。',
    'Centrally manage policy, billing, permissions, and benefits for multiple organizations.': '集中管理多个组织的策略、计费、权限和权益。',
    'Note: Copilot Business is currently unavailable for enterprise accounts.': '注意：Copilot 商业版目前不适用于企业帐户。',
    'Free for 30 days, then $49 per month/per committer': '免费试用 30 天，之后每位提交者每月 $49',
    'Free for 30 days, then $21 per user/month': '免费试用 30 天，之后每位用户每月 $21',
    'Create an enterprise account': '创建企业帐户',
    '$19 per user/month': '每位用户每月 $19',
    '$49 per month/per committer for private repositories': '私有存储库每位提交者每月 $49',
    'Create an organization account': '创建组织帐户',
    'Contact Sales | Security': '联系销售 | 安全',
    'See GitHub Advanced Security in action': '了解 GitHub 高级安全的实际应用',
    'Get started with Secret Protection': '开始使用机密保护',
    'Choose an Enterprise plan': '选择企业版计划',
    'Navigation menu. Current page: Supply Chain Security': '导航菜单。当前页面：供应链安全',
    'Need customer support? For questions about your existing GitHub Enterprise installation, contact':
      '需要客户支持？有关现有 GitHub 企业版安装的问题，请联系'
  },
  contextual: [
    [
      'react-app[app-name="landing-pages"][initial-path^="/security/"]',
      {
        'Metadata checks': '元数据检查',
        'Uses AI Credits': '消耗 AI 额度',
        'Alert dismissal controls': '警报消除控制',
        'Public monitoring': '公共监控',
        'Code scanning for AI applications': '面向 AI 应用的代码扫描',
        'Reachability analysis for Dependabot': 'Dependabot 可达性分析',
        'Package firewall': '软件包防火墙',
        'Open Source License Compliance': '开源许可证合规',
        'Run an assessment': '运行评估',
        'Run the assessment': '运行评估',
        'Review the results': '查看结果',
        'Take the next step': '采取下一步行动',
        'Test your actual code': '测试你的实际代码',
        'Decide on the facts': '根据事实做出决策'
      }
    ],
    [
      'main:has(a[href^="/account/enterprises/new?with=secret-protection"])',
      {
        'Enterprise account': '企业帐户',
        'Other options:': '其他选项：',
        'A single organization.': '单个组织。'
      }
    ],
    [
      'main a[href^="https://support.github.com/contact?tags=dotcom-enterprise"]',
      {
        'Enterprise Support': '企业支持'
      }
    ],
    [
      'react-app[initial-path="/security/advanced-security/demo"] h2[class*="LogoSuite"]',
      {
        logos: '客户标志'
      }
    ]
  ],
  // 页面 FAQ 使用 React 注释拆分文本，没有链接；合并后命中已有完整句条目。
  mergeText: ['react-app[initial-path="/security/advanced-security/software-supply-chain"] details[name^="faq-"] p']
} satisfies PageDictionary

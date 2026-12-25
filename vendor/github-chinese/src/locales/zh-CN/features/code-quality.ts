import type { PageDictionary } from '../../../core/types'

/** /features/code-quality：产品介绍、定价、功能清单与常见问题。 */
export default {
  scoped: {
    'GitHub Code Quality surfaces findings in pull requests with reviewable fixes before merge, then helps you enforce consistent standards with Rulesets.':
      'GitHub 代码质量直接在拉取请求中展示发现的问题，并在合并前提供可供审查的修复，再通过规则集帮助你落实一致的标准。',
    'Stay in the workflow': '保持工作流畅',
    'GitHub Code Quality surfaces findings directly in pull requests, so developers don’t have to switch to a separate dashboard.':
      'GitHub 代码质量直接在拉取请求中展示发现的问题，开发者无需切换到单独的仪表板。',
    'Fix issues as you review': '审查时即时修复问题',
    'Each finding includes a reviewable fix developers can apply before merging.':
      '每个发现的问题都附有可供审查的修复，开发者可以在合并前应用。',
    'Reduce backlog and ship faster': '减少积压并加快交付',
    'Spend less time triaging quality issues and more time reviewing and shipping fixes.':
      '减少分类处理质量问题的时间，将更多时间用于审查和交付修复。',
    'Everything you need to enforce quality': '落实代码质量所需的一切',
    'Detection built for AI-era code': '面向 AI 时代代码的检测',
    'Deterministic CodeQL analysis catches what rules handle. AI-assisted detection catches what they miss. Together they keep pace with code your developers generate faster than any rule library grows.':
      '确定性的 CodeQL 分析检测规则能够覆盖的问题，AI 辅助检测补充规则遗漏的问题。两者结合，即使开发者生成代码的速度超过规则库的更新速度，也能及时检测。',
    'See how detection works': '了解检测原理',
    'Fix at the source': '从源头修复',
    'Your developers do not open a dashboard. They open a pull request. Copilot Autofix suggests the fix right there. They review, edit, or dismiss it. Nothing merges on its own.':
      '开发者无需打开仪表板，只需打开拉取请求，Copilot 自动修复就会直接提供修复建议，由开发者审查、编辑或忽略。任何更改都不会自行合并。',
    'Explore Autofix': '了解自动修复',
    'One standard, no matter who or what writes the code': '无论代码由谁编写，都遵循同一标准',
    'The same Rulesets govern the code your developers write, the findings Copilot code review returns, and the pull requests your coding agents open. Quality and security, one workflow.':
      '同一套规则集管理开发者编写的代码、Copilot 代码审查发现的问题，以及编码智能体创建的拉取请求。质量与安全融入同一工作流。',
    'See how rulesets work': '了解规则集的工作原理',
    'Bring Code Quality to your organization': '在组织中使用代码质量',
    'Quality in the pull request, governance across your organization.': '在拉取请求中保障质量，在整个组织中实施治理。',
    'per committer / month + usage': '每位提交者每月另加用量费用',
    "What's included": '包含内容',
    'Hybrid detection (deterministic CodeQL plus AI-assisted)': '混合检测（确定性 CodeQL 分析与 AI 辅助检测）',
    'Autofix in the pull request': '拉取请求内的自动修复',
    'Rulesets quality gates, coverage thresholds, and merge protection': '规则集质量门禁、覆盖率阈值和合并保护',
    'Maintainability and reliability scoring': '可维护性和可靠性评分',
    'Coverage ingestion (Cobertura XML)': '覆盖率报告导入（Cobertura XML）',
    'Organization-wide deployment, dashboards, and APIs': '组织范围的部署、仪表板和 API',
    '$10 USD per committer / month plus usage-based billing for AI features and Actions minutes. Public repositories: $0 per committer + usage-based billing for AI-powered work. Available on GitHub Enterprise Cloud and GitHub Team.':
      '每位提交者每月 10 美元，AI 功能和操作分钟数另按用量计费。公共存储库：每位提交者 0 美元，AI 功能按用量计费。适用于 GitHub 企业云和 GitHub 团队版。',
    'How much does Code Quality cost?': '代码质量如何收费？',
    '$10 per committer per month, plus usage-based billing for AI-powered work. Deterministic CodeQL scans use GitHub Actions minutes. Public repositories carry no per-committer charge, with usage-based billing for AI-powered capabilities.':
      '每位提交者每月 10 美元，AI 功能另按用量计费。确定性的 CodeQL 扫描消耗 GitHub 操作分钟数。公共存储库不按提交者收费，AI 功能按用量计费。',
    'Which languages does Code Quality support?': '代码质量支持哪些语言？',
    'Java, JavaScript, TypeScript, Python, Ruby, C#, and Go.': 'Java、JavaScript、TypeScript、Python、Ruby、C# 和 Go。',
    'Do I need another tool for test coverage?': '测试覆盖率需要其他工具吗？',
    'No. Code Quality renders coverage reports from your existing test tooling in Cobertura XML format, then gates merges on your thresholds through Rulesets. It reads your coverage; it does not instrument your tests.':
      '不需要。代码质量读取现有测试工具生成的 Cobertura XML 格式覆盖率报告，再通过规则集按你设置的阈值限制合并。它读取覆盖率数据，不会为测试添加检测代码。',
    'How is this different from GitHub Advanced Security?': '这与 GitHub 高级安全有何不同？',
    'GitHub Advanced Security covers security: Code Security finds vulnerabilities, and Secret Protection finds exposed credentials. Code Quality covers maintainability, reliability, and coverage, and the two disciplines work together. Quality issues are where vulnerabilities can hide, so cleaner code gives your security team less to reason about. Code Quality and Code Security run on the same CodeQL engine, and both report through one Security and quality overview.':
      'GitHub 高级安全专注安全：代码安全发现漏洞，机密保护发现泄露的凭据。代码质量关注可维护性、可靠性和覆盖率，二者相辅相成。质量问题可能隐藏漏洞，因此更清晰的代码可减轻安全团队的分析负担。代码质量和代码安全使用相同的 CodeQL 引擎，并通过统一的安全与质量概览报告结果。',
    'Does Code Quality work with Copilot code review?': '代码质量可以与 Copilot 代码审查配合使用吗？',
    'Yes, as integrated-but-separate experiences. Copilot code review gives your developers in-context feedback while they author, and its comments are ephemeral. Code Quality gives your leaders persistent findings, enforceable gates, and reporting across repositories and time. Both appear in the pull request.':
      '可以，两者相互集成，又各自独立。Copilot 代码审查在开发者编写代码时结合上下文提供反馈，其评论是临时性的。代码质量为负责人提供持续跟踪的问题、可执行的门禁，以及跨存储库和时间段的报告。两者都显示在拉取请求中。',
    'Is Code Quality a compliance product?': '代码质量是合规产品吗？',
    'No. Code Quality supports internal governance and developer workflow. It is not attestation against a regulatory standard or audit framework.':
      '不是。代码质量支持内部治理和开发者工作流，不能作为符合监管标准或审计框架的证明。',
    'Can I govern quality across my whole organization?': '可以管理整个组织的代码质量吗？',
    'Yes. Deploy Code Quality organization-wide with dashboards, bulk actions, APIs, and repository- and org-level scoring.':
      '可以。在整个组织中部署代码质量，并使用仪表板、批量操作、API 以及存储库和组织级评分。',
    'Where can my team learn to set it up?': '团队可以在哪里学习如何设置？',
    'The GitHub Code Quality learning pathway walks through enabling checks, setting rulesets, fixing findings with Autofix, and reading the dashboards.':
      'GitHub 代码质量学习路径介绍了如何启用检查、设置规则集、使用自动修复处理问题，以及查看仪表板。',
    'Start the pathway': '开始学习路径'
  }
} satisfies PageDictionary

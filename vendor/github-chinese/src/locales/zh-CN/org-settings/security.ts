import { formatDate } from '../helpers'
import type { PageDictionary, RegExpRule } from '../../../core/types'

const ORG = '([\\w.-]+)'

/**
 * Dependabot 规则页（规则列表、新建 / 编辑表单、删除确认）的 scoped 词条。
 * 存储库设置的 Dependabot 规则页是同一组件，由 repo-settings/security.ts 取用；
 * New rule、/ New rule、Rules 在存储库设置由 branches.ts、nav.ts 收录，不放这里
 */
export const DEPENDABOT_RULES_SCOPED: Readonly<Record<string, string>> = {
  'Rule created.': '规则已创建。',
  'Rule saved. It may take a moment for this rule to be applied to matching alerts': '规则已保存。可能需要一段时间才会应用到匹配的警报',
  'Rule saved.': '规则已保存。',
  'Rule was successfully deleted.': '规则已删除。',
  '/ Dependabot rules': '/ Dependabot 规则',
  'GitHub Preset rule': 'GitHub 预设规则',
  'Edit preset rule': '编辑预设规则',
  'GitHub presets': 'GitHub 预设',
  'Managed by GitHub': '由 GitHub 管理',
  'Edit curated rule': '编辑精选规则',
  'Edit rule': '编辑规则',
  // GitHub 预设规则：恶意软件警报
  'Dismiss package malware alerts': '消除软件包恶意软件警报',
  'Matches malware:package': '匹配 malware:package',
  // 查询取值 package 是高亮槽位；说明链接也把原句拆成三段。
  'Matches malware:': '匹配 malware:',
  'This rule auto-dismisses alerts for': '此规则会自动消除',
  'false positives from private packages': '私有软件包误报的警报',
  'as well as public packages where all versions are flagged as malicious.': '以及所有版本都被标记为恶意的公共软件包的警报。',
  'This rule auto-dismisses alerts for false positives from private packages as well as public packages where all versions are flagged as malicious.':
    '此规则会自动消除私有软件包误报的警报，以及所有版本都被标记为恶意的公共软件包的警报。',
  'Dismiss low-impact alerts for development-scoped dependencies': '消除开发范围依赖项的低影响警报',
  'In a developer (non-production or runtime) environment, these alerts are unlikely to be exploitable or have limited effect like slow builds or long-running tests.':
    '在开发环境（非生产、非运行时）中，这些警报不太可能被利用，影响也有限，例如构建变慢或测试耗时较长。',
  'Learn more about this methodology.': '了解此方法。',
  'Repository rules': '存储库规则',
  'Organization rules': '组织规则',
  'Edit custom rule': '编辑自定义规则',
  'The following inputs have errors:': '以下输入有误：',
  'Rule name': '规则名称',
  'Add a rule name': '添加规则名称',
  'Enter rule name': '输入规则名称',
  State: '状态',
  Enforced: '已强制实施',
  // 「目标警报」自动补全只译分组标题，筛选取值（critical、runtime 等）要原样输入查询，照原文
  'Target alerts': '目标警报',
  'Add rule metadata': '添加规则元数据',
  'Enter alert metadata': '输入警报元数据',
  Severities: '严重性',
  Scopes: '范围',
  'Rules will be applied for alerts matching all included metadata.': '规则将应用于匹配所有已包含元数据的警报。',
  'Select one or more rules to apply to matching alerts.': '选择一个或多个规则应用于匹配的警报。',
  'Dependabot will automatically close or reopen alerts based on selected criteria.': 'Dependabot 将根据所选条件自动关闭或重新打开警报。',
  'Until patch is available': '直到有可用补丁',
  // 拉取请求语境的动词 open → 创建（安全更新即 Dependabot 创建的拉取请求）
  'Open a pull request to resolve alerts': '创建拉取请求以解决警报',
  'Dependabot will attempt to open security updates based on selected criteria.': 'Dependabot 将根据所选条件尝试创建安全更新。',
  'Dependabot will always try to open a pull request to resolve open alerts when security updates are enabled.':
    '启用安全更新后，Dependabot 将始终尝试创建拉取请求以解决未处理的警报。',
  'Create rule': '创建规则',
  '/ Edit rule': '/ 编辑规则',
  'Save rule': '保存规则',
  'Delete this rule': '删除此规则',
  'Deleting this rule can potentially reopen associated alerts.': '删除此规则可能会重新打开相关警报。',
  'Are you sure you want to delete this rule?': '确定要删除此规则吗？',
  '/ GitHub Preset rule': '/ GitHub 预设规则'
}

/** Dependabot 规则的正则：安全设置页的已启用条数、删除确认（repo-settings/security.ts 同样取用） */
export const DEPENDABOT_RULES_REGEXP: readonly RegExpRule[] = [
  [/^(\d+) rules? enabled$/, '已启用 $1 条规则'],
  // 规则名两侧的引号随原文，原文无逗号，译文不加
  [
    /^This will permanently delete the rule "([^"]{1,200})" and potentially reopen associated alerts\.$/,
    '这将永久删除规则“$1”并可能重新打开相关警报。'
  ]
]

/**
 * 绕过列表内置参与者的名称（actor.name 原值）：存储库角色 admin、maintain、write，组织管理员角色 Organization admin
 * （新版组件里也可能是 admin，故 admin 只作“管理员”），无名称时的兜底词 Unknown。用 Map 查找，constructor 等原型链键不会命中
 */
const BYPASS_ACTOR_NAMES: ReadonlyMap<string, string> = new Map([
  ['admin', '管理员'],
  ['maintain', '维护'],
  ['write', '写入'],
  ['Organization admin', '组织管理员'],
  ['Unknown', '未知']
])

/**
 * 绕过列表每行菜单按钮的读屏名称：「<名称> Bypass actor actions」（repo-settings/security.ts 同样取用）。
 * 内置参与者用译名（同名的团队、用户也会译出）；其余团队、应用、用户、自定义角色的名称原样保留
 */
export const BYPASS_ACTOR_ACTIONS_RULE: RegExpRule = [
  /^(.+) Bypass actor actions$/,
  (_, name: string) => {
    const builtin = BYPASS_ACTOR_NAMES.get(name)
    return builtin === undefined ? `绕过参与者 ${name} 的操作` : `绕过参与者${builtin}的操作`
  }
]

/**
 * 安全：身份验证安全（双因素身份验证、SAML 单一登录、SSH 证书颁发机构、IP 允许列表）、Advanced Security（配置、全局设置）、
 * Dependabot 规则、已验证和批准的域、合规。
 * 个人和存储库的“代码安全”设置页有大量同名文字，这部分放 scoped。
 */
export default {
  static: {
    // 双因素身份验证、部署密钥策略的保存提示
    'Disabled two-factor authentication requirement policy.': '已禁用双因素身份验证要求策略。',
    'Deploy key policy enabled.': '已启用部署密钥策略。',
    'Deploy key policy disabled.': '已禁用部署密钥策略。',
    // 代码质量（组织）：启用范围选项说明、强制访问、启用确认对话框、保存提示
    'Code Quality will be disabled on all current and future repositories.': '所有当前和未来的存储库都将禁用代码质量。',
    'Code Quality will be disabled on all current and futurerepositories.': '所有当前和未来的存储库都将禁用代码质量。',
    'Maintains access for currently enabled repositories and allows future changes.': '保留当前已启用存储库的访问权限，并允许今后更改。',
    'Maintains access for currently enabled repositoriesand allows future changes.': '保留当前已启用存储库的访问权限，并允许今后更改。',
    'Choose which repositories Code Quality should be enabled and disabled in.': '选择在哪些存储库中启用和禁用代码质量。',
    'Enforce access': '强制实施访问设置',
    'Prevent repository admins from overriding access settings to Code Quality.': '禁止存储库管理员覆盖代码质量的访问设置。',
    'Review enablement and billing changes': '查看启用和计费变更',
    'Licenses and usage': '许可证和使用情况',
    'AI credits usage': 'AI 额度使用情况',
    'Action minutes consumed': '消耗的操作分钟数',
    'Based on usage': '按使用量计费',
    'Code Quality scans your pull requests and default branch, using a mix of deterministic and AI scans.':
      '代码质量结合确定性扫描和 AI 扫描，检查你的拉取请求和默认分支。',
    'Code Quality scans your pull requests and default branch, using a mix of deterministic and AI scans. Learn more about our billing model':
      '代码质量结合确定性扫描和 AI 扫描，检查你的拉取请求和默认分支。了解计费模式',
    'Learn more about our billing model': '了解计费模式',
    'Settings saved.': '设置已保存。',
    'Changes are being applied in the background and may take some time to take effect.': '更改正在后台应用，可能需要一段时间才能生效。',
    // 合规：SOC、ISO、CSA 报告说明
    'Our SOC 2 reports assume the use of certain security features only available to Enterprise customers, such as SAML SSO. As a non-Enterprise customer, your account cannot make use of these security features and the SOC 2 report does not apply; as such, we cannot share this report where it is not applicable.':
      '我们的 SOC 2 报告以使用某些仅面向企业版客户的安全功能（如 SAML SSO）为前提。作为非企业版客户，你的帐户无法使用这些安全功能，SOC 2 报告并不适用；因此，在不适用的情况下我们无法共享此报告。',
    'We provide a SOC 3 report to non-Enterprise customers in order to confirm:': '我们向非企业版客户提供 SOC 3 报告，用于确认：',
    'that controls have been operating throughout the period (as in our SOC 1 and 2 reports, the Auditor’s opinion is included in our SOC 3 report);':
      '控制措施在整个期间内持续运行（与 SOC 1 和 SOC 2 报告一样，SOC 3 报告也包含审计师意见）；',
    "that controls have been operating throughout the period (as in our SOC 1 and 2 reports, the Auditor's opinion is included in our SOC 3 report);":
      '控制措施在整个期间内持续运行（与 SOC 1 和 SOC 2 报告一样，SOC 3 报告也包含审计师意见）；',
    'the scope of GitHub’s services;': 'GitHub 服务的范围；',
    "the scope of GitHub's services;": 'GitHub 服务的范围；',
    'our CUECs (Complementary User Entity Controls), which prospective customers want to see so they know what controls they need to have/implement on their side in order to rely on GitHub’s SOC reports.':
      '我们的 CUEC（补充用户实体控制），潜在客户可据此了解自己需要具备或实施哪些控制措施，才能依赖 GitHub 的 SOC 报告。',
    "our CUECs (Complementary User Entity Controls), which prospective customers want to see so they know what controls they need to have/implement on their side in order to rely on GitHub's SOC reports.":
      '我们的 CUEC（补充用户实体控制），潜在客户可据此了解自己需要具备或实施哪些控制措施，才能依赖 GitHub 的 SOC 报告。',
    'ISO, the International Organization for Standardization, brings global experts together to agree on the best way of doing things.':
      'ISO（国际标准化组织）汇集全球专家，就做事的最佳方式达成共识。',
    "The Cloud Security Alliance Consensus Assessment Initiative Questionnaire (CSA-CAIQ or CAIQ) is a self-assessment that evaluates a cloud provider against CSA's Cloud Control Matrix.":
      '云安全联盟共识评估倡议问卷（CSA-CAIQ 或 CAIQ）是一项自我评估，依据 CSA 的云控制矩阵评估云提供商。',
    'The Cloud Security Alliance Consensus Assessment Initiative Questionnaire (CSA-CAIQ or CAIQ) is a self-assessment that evaluates a cloud provider against CSA’s Cloud Control Matrix.':
      '云安全联盟共识评估倡议问卷（CSA-CAIQ 或 CAIQ）是一项自我评估，依据 CSA 的云控制矩阵评估云提供商。',
    // 已验证和批准的域：验证说明、菜单、确认对话框
    'Wait until your DNS configuration changes. This could take up to 72 hours to propagate.':
      '等待 DNS 配置生效。传播最多可能需要 72 小时。',
    'An error occurred while verifying this DNS record.': '验证此 DNS 记录时出错。',
    'Pending verification': '待验证',
    'Domain menu': '域菜单',
    'Delete this domain': '删除此域',
    'The domain was deleted.': '域已删除。',
    'Are you sure you want to approve this domain? This will allow notifications from GitHub to be sent to users with an email address ending in':
      '确定批准此域吗？这将允许 GitHub 向以下结尾的电子邮件地址发送通知',
    // 身份验证安全：双因素身份验证要求（「… owned by the <strong>组织</strong> organization, …」见 inline）
    'Two-factor authentication adds another level of security for your organization.': '双因素身份验证可为组织增加一层安全保护。',
    'Learn more about requiring two-factor authentication in your organization.': '了解如何在组织中要求双因素身份验证。',
    'View organization membership': '查看组织成员资格',
    'Users can only use secure two-factor methods: authenticator apps, passkeys, security keys, and the GitHub mobile app.':
      '用户只能使用安全的双因素方法：身份验证器应用、通行密钥、安全密钥和 GitHub 移动版应用。',
    'Existing members will lose access to organization resources if they disable two-factor authentication. Outside collaborators will be removed from the organization if they disable two-factor authentication.':
      '现有成员如果禁用双因素身份验证，将无法访问组织资源。外部协作者如果禁用双因素身份验证，将被移出组织。',
    "Users' two-factor authentication methods will not be affected.": '用户的双因素身份验证方法不受影响。',
    // 企业版推广
    'Secure your data and people with GitHub Enterprise': '使用 GitHub 企业版保护你的数据和人员',
    'SAML single sign-on (SSO) gives GitHub Enterprise accounts a way to control and secure access to organization resources like repositories, issues, and pull requests.':
      'SAML 单一登录 (SSO) 让 GitHub 企业版帐户能够控制和保护对存储库、议题、拉取请求等组织资源的访问。',
    'With an SSH certificate authority, enterprise accounts can provide SSH certificates that members can use to access your resources with Git.':
      '借助 SSH 证书颁发机构，企业帐户可以提供 SSH 证书，供成员通过 Git 访问你的资源。',
    'Certified for compliance': '合规认证',
    'GitHub Enterprise Cloud is certified for SOC 1 Type 2, SOC 2 Type 2, FedRAMP LiSaaS. Enterprise customers can download these reports, and more, at any time.':
      'GitHub 企业云已通过 SOC 1 Type 2、SOC 2 Type 2、FedRAMP LiSaaS 认证。企业客户可以随时下载这些报告及更多内容。',
    'Team Synchronization': '团队同步',
    'Enable and disable team synchronization between your identity provider (IdP) and your organizations on GitHub Enterprise accounts.':
      '在 GitHub 企业版帐户中启用和禁用身份提供商 (IdP) 与组织之间的团队同步。',
    'GitHub Enterprise accounts can restrict access to private organization assets by configuring an allow list for specific IP addresses.':
      'GitHub 企业版帐户可以为特定 IP 地址配置允许列表，以限制对组织私有资产的访问。',
    // 高级安全全局设置：Dependabot 运行器、CodeQL、AI 扫描（「The <code>dependabot</code> label …」见 inline）
    'Global Advanced Security settings': '全局高级安全设置',
    "Global Advanced Security settings are enabled for all repositories in this organization where the parent feature is enabled. By enabling these features, you're granting us permission to perform read-only analysis on your organization's repositories.":
      '全局高级安全设置会对此组织中已启用上级功能的所有存储库生效。启用这些功能即表示你授权我们对组织的存储库执行只读分析。',
    'Configure dependabot rules': '配置 Dependabot 规则',
    'Select the runner type used by Dependabot for scans and version and security updates.':
      '选择 Dependabot 用于扫描及版本和安全更新的运行器类型。',
    'Learn about GitHub Actions runners.': '了解 GitHub 操作运行器。',
    'Dependabot will use standard GitHub runners to run scans': 'Dependabot 将使用标准 GitHub 运行器运行扫描',
    'Dependabot will use labeled GitHub or self-hosted runners that you may define.':
      'Dependabot 将使用你定义的带标签的 GitHub 运行器或自托管运行器。',
    'Optional runner information': '可选的运行器信息',
    'Provide any existing runner information you would like to use for Dependabot.': '提供要用于 Dependabot 的现有运行器信息。',
    'Existing name': '现有名称',
    'Verify spelling matches an existing runner group to ensure proper setup.': '请核对拼写与现有运行器组一致，以确保设置正确。',
    'use or create custom labels': '使用或创建自定义标签',
    'Existing label': '现有标签',
    'Verify spelling matches an existing label to ensure proper setup.': '请核对拼写与现有标签一致，以确保设置正确。',
    'Inactive repositories are repositories with no pushes or pull requests in the last 6 months. Applies only to repositories using code scanning default setup.':
      '不活跃存储库是指过去 6 个月内没有推送或拉取请求的存储库。仅适用于使用代码扫描默认设置的存储库。',
    'Expand CodeQL analysis': '扩展 CodeQL 分析',
    'Expand CodeQL to recognize more libraries and frameworks in repositories using CodeQL default setup.':
      '扩展 CodeQL，以在使用 CodeQL 默认设置的存储库中识别更多库和框架。',
    'Configure CodeQL model packs': '配置 CodeQL 模型包',
    'consume AI credits': '消耗 AI 额度',
    'Scan repository default branches with AI for additional security findings.': '使用 AI 扫描存储库默认分支，以获取更多安全发现。',
    'Run AI code scan on pull requests. Only applies for non-CodeQL languages.':
      '对拉取请求运行 AI 代码扫描。仅适用于 CodeQL 不支持的语言。',
    'A valid payment method is required to use AI Scan.': '使用 AI 扫描需要有效的付款方式。',
    'A valid payment method is required to use Scan for AI applications.': '使用“扫描 AI 应用程序”需要有效的付款方式。',
    'Add a payment method': '添加付款方式',
    // 安全配置页：未购买高级安全（「…, <a>upgrade to GitHub Advanced Security.</a>」见 inline）
    'upgrade to GitHub Advanced Security.': '升级到 GitHub 高级安全。',
    'Set up Advanced Security': '设置高级安全',
    'Manage Secret scanning, Code scanning and Dependabot.': '管理机密扫描、代码扫描和 Dependabot。',
    // 代码质量（「… will incur charges in <a>action minutes.</a>」「… found in this <a>open source repository</a>. …」见 inline）
    'Find and fix code quality issues like code coverage, maintainability risks, reliability problems, and more. Get quality insights directly in your development workflow with Copilot-powered autofix.':
      '查找并修复代码覆盖率、可维护性风险、可靠性问题等代码质量问题。借助 Copilot 驱动的自动修复，直接在开发工作流中获取质量洞察。',
    'Build resilient code, at scale': '大规模构建稳健的代码',
    'action minutes.': '操作分钟数费用。',
    'Enable Code Quality': '启用代码质量',
    'What happens once I turn on code quality scanning?': '启用代码质量扫描后会发生什么？',
    'GitHub will perform a point-in-time scan of the default branch of the repository, reporting back code quality findings and suggestions to developers. It will also proactively start scanning pull requests for code quality issues.':
      'GitHub 将对存储库的默认分支执行一次即时扫描，并向开发人员报告代码质量发现和建议。它还会主动开始扫描拉取请求中的代码质量问题。',
    'To enable code coverage reports, you will need to manually commit a workflow file, once code quality is enabled.':
      '要启用代码覆盖率报告，需要在启用代码质量后手动提交工作流文件。',
    'Learn how to configure code coverage': '了解如何配置代码覆盖率',
    'Does Code Quality use AI?': '代码质量是否使用 AI？',
    'Along with standard findings that are detected using the default CodeQL query suite, Code Quality also uses AI to detect additional findings, labeled as AI findings.':
      '除了使用默认 CodeQL 查询套件检测到的标准发现外，代码质量还会使用 AI 检测其他发现，并标记为 AI 发现。',
    'What quality rules and languages are supported?': '支持哪些质量规则和语言？',
    'open source repository': '开源存储库',
    // 合规报告与认证
    'Coverage period': '涵盖期间',
    'SOC 3 Report': 'SOC 3 报告',
    'GitHub ISO certifications': 'GitHub ISO 认证',
    'View CSA CAIQ': '查看 CSA CAIQ',
    // 身份验证安全：双因素身份验证
    'Requiring an additional authentication method adds another level of security for your organization.':
      '要求额外的身份验证方法可以为组织增加一层安全保障。',
    'Require two-factor authentication for everyone in your organization': '要求组织中的所有人启用双因素身份验证',
    // 确认对话框：「… owned by the <strong>组织</strong> organization, but will remain a member of <strong>组织</strong> until … <a>…</a> to see …」按文本节点分段
    'Organization members who do not have two-factor authentication enabled will be unable to access resources owned by the':
      '未启用双因素身份验证的组织成员将无法访问',
    'organization, but will remain a member of': '组织拥有的资源，但在更新设置之前仍是',
    'until they update their settings. Outside collaborators who do not have two-factor authentication enabled will be removed from the organization and notified.':
      '的成员。未启用双因素身份验证的外部协作者将被移出组织并收到通知。',
    'to see which users will be impacted.': '以查看哪些用户会受影响。',
    'Only allow secure two-factor methods': '仅允许安全的双因素方法',
    'Members, billing managers, and outside collaborators who do not have two-factor authentication enabled for their personal account will be removed from the organization and will receive an email notifying them about the change.':
      '未在个人帐户上启用双因素身份验证的成员、账单管理员和外部协作者将被移出组织，并会收到通知电子邮件。',
    'Enabling two-factor authentication requirement.': '正在启用双因素身份验证要求。',
    'Disabled two-factor authentication requirement.': '已禁用双因素身份验证要求。',

    // 身份验证安全：SSH 证书颁发机构
    'SSH Certificate Authorities': 'SSH 证书颁发机构',
    'SSH certificate authorities': 'SSH 证书颁发机构',
    'Provide SSH certificates that members can use to access your resources with Git': '提供 SSH 证书供成员通过 Git 访问你的资源',
    'New CA': '新建证书颁发机构',
    'Add CA': '添加证书颁发机构',
    'Require SSH Certificates': '要求使用 SSH 证书',
    'I understand, please delete this CA': '我已了解，删除此证书颁发机构',

    // 身份验证安全：IP 允许列表
    'An IP allow list lets your organization limit access based on the IP address a person is accessing from.':
      'IP 允许列表可让组织根据访问者的 IP 地址限制访问。',
    // 原文无标点，译文不加
    "Restrict access to your organization's assets by configuring a list of IP addresses that are allowed to connect":
      '配置允许连接的 IP 地址列表以限制对组织资产的访问',
    'Restrict access to your organization’s assets by configuring a list of IP addresses that are allowed to connect':
      '配置允许连接的 IP 地址列表以限制对组织资产的访问',
    'Enable IP allow list': '启用 IP 允许列表',
    'Enable IP allow list configuration for installed GitHub Apps': '为已安装的 GitHub 应用启用 IP 允许列表配置',

    // 身份验证安全：SAML 单一登录（GitHub Enterprise Cloud 组织）
    'Enable SAML authentication': '启用 SAML 身份验证',
    'Sign on URL': '登录 URL',
    'Public certificate': '公共证书',
    'Test SAML configuration': '测试 SAML 配置',

    // Advanced Security：配置
    'Code security configurations': '代码安全配置',
    'New configuration': '新建配置',
    'Apply to': '应用到',
    'Apply configuration': '应用配置',
    'All repositories without configurations': '所有未应用配置的存储库',
    'Detach configuration': '分离配置',
    'Use as default for newly created repositories': '用作新建存储库的默认配置',
    'Enforce configuration': '强制实施配置',
    'Custom configuration': '自定义配置',
    'Update configuration': '更新配置',
    'Dependency scanning': '依赖项扫描',
    'Malware alerts': '恶意软件警报',
    'Scan for AI-detected secrets': '扫描 AI 检测到的机密',
    'Generic patterns': '通用模式',
    'Extended metadata': '扩展元数据',
    'Specific actors': '特定参与者',
    'Select actors': '选择参与者',
    'Specific roles or teams': '特定角色或团队',
    'Add role or team': '添加角色或团队',

    // 机密风险评估、绕过请求、自定义模式
    Assessments: '评估',
    'Scan your organization': '扫描你的组织',
    'Rerun scan': '重新运行扫描',
    'Preview cost and enable Secret Protection': '预览费用并启用机密保护',
    'Review and enable': '查看并启用',
    'For all repositories': '适用于所有存储库',
    'For public repositories for free': '免费用于公共存储库',
    'Configure in settings': '在设置中配置',
    'Approve bypass request': '批准绕过请求',
    'Deny bypass request': '拒绝绕过请求',
    'Push protection bypass': '推送保护绕过',
    'All statuses': '所有状态',
    'Publish pattern': '发布模式',
    'All repositories in the organization': '组织中的所有存储库',

    // Advanced Security：全局设置（组织专用）
    "Security and analysis features help keep your repositories secure and updated. By enabling these features, you're granting us permission to perform read-only analysis on your organization's repositories.":
      '安全与分析功能可帮助你的存储库保持安全和最新。启用这些功能即表示你授权我们对组织的存储库执行只读分析。',
    'Security and analysis features help keep your repositories secure and updated. By enabling these features, you’re granting us permission to perform read-only analysis on your organization’s repositories.':
      '安全与分析功能可帮助你的存储库保持安全和最新。启用这些功能即表示你授权我们对组织的存储库执行只读分析。',
    'Grant Dependabot access to private repositories': '授予 Dependabot 访问私有存储库的权限',
    'In order to update dependencies in your organization, Dependabot accesses dependencies in all public repositories and the selected private repositories. The contents of these repositories will be accessible to all users in your organization through Dependabot updates. Be sure that you want to share these repositories with everyone in your organization or consider using private registries instead.':
      '为了更新组织中的依赖项，Dependabot 会访问所有公共存储库和所选私有存储库中的依赖项。组织中的所有用户都可以通过 Dependabot 更新访问这些存储库的内容。请确认你要与组织中的所有人共享这些存储库，或考虑改用私有注册表。',
    'Add private repositories': '添加私有存储库',
    'Add a private repository': '添加私有存储库',
    'Choose which repositories Dependabot can access.': '选择 Dependabot 可以访问的存储库。',
    'repositories Dependabot can access.': '存储库可供 Dependabot 访问。',
    'Public repositories only': '仅公共存储库',
    'Public and internal repositories only': '仅公共和内部存储库',
    'Grant a team permission to manage security alerts and settings across your organization. This team will also be granted read access to all repositories.':
      '授予团队管理整个组织安全警报和设置的权限。该团队还将获得所有存储库的读取访问权限。',
    'Keep scheduled scans running every 30 days for inactive repositories': '对不活跃存储库每 30 天继续运行一次计划扫描',

    // Dependabot 规则（组织专用）
    'Rules will target all public repositories in this organization.': '规则将针对此组织中的所有公共存储库。',
    'Rule is enabled by default for all public repositories.': '规则默认对所有公共存储库启用。',
    'Rule is enabled for all public repositories and can never be disabled by individual repositories.':
      '规则对所有公共存储库启用，且单个存储库无法禁用。',
    'Rule can never be enabled on any repositories.': '规则无法在任何存储库上启用。',

    // 已验证和批准的域
    "You can verify the domains controlled by your organization to confirm your organization's identity on GitHub. A":
      '你可以验证组织控制的域，以在 GitHub 上确认组织的身份。如果个人资料上显示的所有域（例如公开电子邮件或网站 URL）都已验证，组织个人资料页面上将添加',
    'You can verify the domains controlled by your organization to confirm your organization’s identity on GitHub. A':
      '你可以验证组织控制的域，以在 GitHub 上确认组织的身份。如果个人资料上显示的所有域（例如公开电子邮件或网站 URL）都已验证，组织个人资料页面上将添加',
    "badge will be added to your organization's profile page if all of the domains displayed on your profile (e.g. public email or website URL) are verified. You may also approve a domain by first adding it to the list of eligible domains. Approved domains may be used for email notification routing to users with verified emails that do not belong to a domain that you can verify.":
      '徽章。你也可以先将域添加到合格域列表，再批准该域。已批准的域可用于向电子邮件已验证、但不属于你可验证域的用户路由电子邮件通知。',
    'badge will be added to your organization’s profile page if all of the domains displayed on your profile (e.g. public email or website URL) are verified. You may also approve a domain by first adding it to the list of eligible domains. Approved domains may be used for email notification routing to users with verified emails that do not belong to a domain that you can verify.':
      '徽章。你也可以先将域添加到合格域列表，再批准该域。已批准的域可用于向电子邮件已验证、但不属于你可验证域的用户路由电子邮件通知。',
    'Learn more about verifying or approving a domain for your enterprise.': '了解如何为企业验证或批准域。',
    'Learn more about verifying or approving a domain for your organization.': '了解如何为组织验证或批准域。',
    "Can't verify this domain?": '无法验证此域？',
    'Can’t verify this domain?': '无法验证此域？',
    'Approve it instead': '改为批准',
    'Restrict email notifications to only approved or verified domains': '仅向已批准或已验证的域发送电子邮件通知',

    // 合规
    'Compliance reports': '合规报告',
    'ISO/IEC 27001:2022 certification': 'ISO/IEC 27001:2022 认证',
    'ISO/IEC 27001:2013 certification': 'ISO/IEC 27001:2013 认证',
    'Cloud Security Alliance CAIQ self-assessment (CSA CAIQ - Level 1)': '云安全联盟 CAIQ 自评估 (CSA CAIQ - Level 1)'
  },
  scoped: {
    'Enable SAML single sign-on': '启用 SAML 单一登录',
    'in use by': '使用者为',
    'Disable Code Security': '禁用代码安全',
    'Remove from Code Security?': '从代码安全中移除？',
    'Disabling Code Security will not affect your license usage.': '禁用代码安全不会影响许可证用量。',
    'Remove from Secret Protection?': '从机密保护中移除？',
    'Disabling Secret Protection will not affect your license usage.': '禁用机密保护不会影响许可证用量。',
    'Remove repository': '移除存储库',
    'Could not update Repository settings': '无法更新存储库设置',
    Published: '已发布',
    Unpublished: '未发布',
    'I understand, please delete this CA': '我已了解，删除此证书颁发机构',

    'SSH certificate authority created': 'SSH 证书颁发机构已创建',
    'This is a list of SSH certificate authorities associated with this organization.': '以下是与此组织关联的 SSH 证书颁发机构。',
    'SHA256 Fingerprint': 'SHA256 指纹',
    "Require members and collaborators to use SSH certificates when accessing this organizations's repositories via Git. This will disable Git access using personal access tokens. Access by authorized third-party integrations will not be affected.":
      '要求成员和协作者通过 Git 访问此组织的存储库时使用 SSH 证书。这将禁止使用个人访问令牌通过 Git 访问。已授权第三方集成的访问不受影响。',
    'SSH certificate authority settings have been updated': 'SSH 证书颁发机构设置已更新',
    'Are you sure you want to delete this CA?': '确定要删除此证书颁发机构吗？',
    'be undone. This will permanently delete the CA and if you’d like to use it in the future, you will need to upload it again.':
      '撤销。这将永久删除此证书颁发机构，将来若要使用，需要重新上传。',
    "Disable the 'Require SSH Certificate' feature before deleting the last CA": '删除最后一个证书颁发机构前，请先禁用“要求 SSH 证书”功能',
    'SSH certificate authority destroyed': 'SSH 证书颁发机构已删除',
    'Openssh public key is already in use': 'OpenSSH 公钥已在使用',
    'Standard bill rate may not apply if a coupon or discount is available.': '如有优惠券或折扣，可能不适用标准费率。',
    'Code scanning default setup': '代码扫描默认设置',
    Eligible: '符合条件',
    license: '个许可证',
    'GHAS repository actions': 'GitHub 高级安全存储库操作',
    "To update dependencies, Dependabot accesses all public and selected private repositories. The contents of these repositories become visible to all users in your organization through Dependabot updates. Consider using private registries if you don't want to share these repositories with everyone in your organization.":
      '为更新依赖项，Dependabot 会访问所有公共存储库及选定的私有存储库。通过 Dependabot 更新，组织中的所有用户都可以看到这些存储库的内容。如果不想与组织中的所有人共享这些存储库，请考虑使用私有注册表。',
    'By default, personal access tokens (classic) can access content owned by your enterprise via the GitHub API or Git over HTTPS. This includes both public and private resources such as repositories.':
      '默认情况下，个人访问令牌（经典）可通过 GitHub API 或基于 HTTPS 的 Git 访问企业拥有的内容，包括存储库等公共和私有资源。',
    "If you centrally manage your users' identities and applications with an identity provider (IdP), you can":
      '如果通过身份提供商 (IdP) 集中管理用户身份和应用程序，你可以',
    'configure SAML single sign-on': '配置 SAML 单一登录',
    "to protect your organization's resources on GitHub.": '来保护组织在 GitHub 上的资源。',
    'When you select “Enable SAML authentication,” you’ll be asked for some': '选择“启用 SAML 身份验证”时，你需要提供一些',
    'details about your identity provider (IdP)': '身份提供商 (IdP) 的详细信息',
    'Read a step-by-step guide': '阅读分步指南',

    'You must': '你必须',
    'single sign-on': '进行单一登录验证',

    'Manage your organization’s membership while adding another level of security with SAML.':
      '使用 SAML 管理组织成员，并增加一层安全保障。',
    'Enable SAML authentication for your organization through an identity provider like Azure, Okta, OneLogin, Ping Identity or your custom SAML 2.0 provider.':
      '通过 Azure、Okta、OneLogin、Ping Identity 或自定义 SAML 2.0 标识提供者，为组织启用 SAML 身份验证。',
    'Members will be forwarded here when signing in to your organization': '成员登录组织时会跳转到此处',
    'Before enabling test your SAML SSO configuration': '启用前请测试 SAML 单一登录配置',
    'Requiring SAML SSO will remove all members (excluding outside collaborators) who have not authenticated their accounts. Members will receive an email notifying them about the change. Leaving this option unchecked will allow you to test before requiring.':
      '强制使用 SAML 单一登录会移除尚未验证帐户的所有成员（外部协作者除外）。成员会收到电子邮件通知。不勾选此选项，可在强制实施前进行测试。',
    'Team synchronization': '团队同步',
    'Team synchronization lets you manage team membership through your configured identity provider.':
      '团队同步可让你通过配置的标识提供者管理团队成员。',
    'Unsupported identity provider': '不支持的标识提供者',
    "Currently, team synchronization is only supported for Entra ID and Okta. If you've configured SAML single sign-on with Entra ID or Okta, please contact support for help.":
      '目前，团队同步仅支持 Entra ID 和 Okta。如果你已通过 Entra ID 或 Okta 配置 SAML 单一登录，请联系支持人员获取帮助。',
    'There are no SSH certificate authorities associated with this organization.': '没有与此组织关联的 SSH 证书颁发机构。',
    'Enabling will allow you to restrict access by IP address to resources owned by this organization.':
      '启用后，你可以按 IP 地址限制对组织资源的访问。',
    'Enabling will automatically set up IP allow list entries for installed GitHub Apps. You have no installed GitHub Apps that define their own IP allow list entries.':
      '启用后，系统会自动为已安装的 GitHub 应用设置 IP 允许列表条目。你安装的 GitHub 应用均未定义自己的 IP 允许列表条目。',
    'Automatic IP allow list configuration for GitHub Apps is enabled for the': 'GitHub 应用自动配置 IP 允许列表的启用位置为',
    'enterprise and cannot be disabled for this organization.': '企业，无法为此组织禁用。',
    'must be a valid URL': '必须是有效的网址',
    'must be a valid X509 formatted certificate': '必须是有效的 X509 格式证书',
    'new configurations must be tested before saving': '新配置必须经过测试才能保存',
    'Enterprise configurations': '企业配置',
    'Organization configurations': '组织配置',
    'Learn more about custom patterns.': '详细了解自定义模式。',
    'There are no custom patterns for this organization': '此组织没有自定义模式',
    'Secret Protection repositories': '使用机密保护的存储库',
    'GitHub Advanced Security features are billed per active committer in private and internal repositories. Active committers are users that have had one of their commits pushed to a repository':
      'GitHub 高级安全功能按私有和内部存储库中的活跃提交者计费。活跃提交者是指至少有一个提交被推送到存储库的用户，统计时间为',
    'in the last 90 days.': '最近 90 天。',
    'Learn more about billing for GitHub Advanced Security': '详细了解 GitHub 高级安全的计费方式',
    'In Use': '使用中',
    'Used by unique committers in the organization': '组织中去重后的提交者使用的许可证',
    Unused: '未使用',
    'Licenses available': '可用许可证',
    Purchased: '已购买',
    'Licenses purchased by the enterprise': '企业购买的许可证',
    Unlimited: '无限',
    'This organization has no repositories using Secret Protection licenses.': '此组织没有使用机密保护许可证的存储库。',
    'Code Security repositories': '使用代码安全的存储库',
    'This organization has no repositories using Code Security licenses.': '此组织没有使用代码安全许可证的存储库。',
    'Start AI scans': '启动 AI 扫描',
    'Not now': '暂不',
    'Inherit enterprisesetting': '继承企业设置',
    'Inherit enterprise setting': '继承企业设置',
    'Alert total percentage': '警报总数百分比',
    'False positive rate': '误报率',
    'View organization members without an approved or verified domain email': '查看未使用已批准或已验证域名邮箱的组织成员',
    'Organization members without an eligible domain email': '未使用合格域名邮箱的组织成员',
    'Email notifications will be restricted to only verified or approved domain emails in this organization. The following members will not receive':
      '此组织仅向已验证或已批准域名下的邮箱发送通知。以下成员将无法收到',
    'Enterprise domain': '企业域名',
    'Enterprise domains': '企业域名',

    'Set up a security configuration': '设置安全配置',
    'New security configuration': '新建安全配置',
    'Define the runner label used for code scanning.': '指定用于代码扫描的运行器标签。',
    'Grant approval privileges to at least one actor with custom roles or using the above list.':
      '请通过自定义角色或上方列表向至少一位参与者授予审批权限。',
    'Enterprise owners': '企业所有者',
    'GitHub Agentic Autofix': 'GitHub 智能体自动修复',
    'GitHub Code Quality Agent': 'GitHub 代码质量智能体',
    'GitHub Merge Queue': 'GitHub 合并队列',
    'Not blocking': '不阻止',
    'Free.': '免费。',
    'Blocking AI-detected secrets is currently unavailable at the organization level.': '组织级别暂不支持阻止推送 AI 检测到的机密。',
    'Learn more about reachability': '详细了解可达性',
    'Assign security manager roles': '分配安全管理员角色',
    'Choose a user or team to view security alerts across your organization by assigning the Security Manager role below.':
      '在下方为用户或团队分配安全管理员角色，使其能够查看整个组织的安全警报。',
    'Reachability analysis': '可达性分析',
    'Analyze whether vulnerable dependencies are actually called by your code.': '分析代码是否实际调用了存在漏洞的依赖项。',
    'Learn more about reachability.': '详细了解可达性。',

    'Private and internal repositories with this configuration applied are subject to Secret Protection and Code Security license usage.':
      '应用此配置的私有和内部存储库会计入机密保护和代码安全的许可证用量。',
    'Learn more about Advanced Security billing.': '详细了解高级安全计费。',

    Applied: '已应用',
    'Applied successfully to': '已成功应用于',
    Remaining: '剩余',
    'Apply configurations': '应用配置',
    'Edit GitHub recommended': '编辑 GitHub 推荐配置',
    'Review configuration': '审核配置',
    'Save and enable': '保存并启用',
    'These settings will apply to': '这些设置将应用于',
    existing: '现有的',
    'and all new repositories going forward.': '以及之后新增的所有存储库。',
    'and all new private and internal repositories going forward.': '以及之后新增的所有私有和内部存储库。',
    'existing repositories': '个现有存储库',
    'Additional estimated licenses': '额外预估许可证数量',
    'additional GitHub Advanced Security': '额外的 GitHub 高级安全',
    required: '必需',
    'Use a different query.': '请尝试其他查询。',
    'Edit selected repositories': '编辑所选存储库',
    'Enforced for repository owners': '对存储库所有者强制实施',
    'This blocks repository owners from changing features that are explicitly enabled or disabled.':
      '这会阻止存储库所有者更改明确启用或禁用的功能。',
    'Based on active committers to private repositories within the last 90 days.':
      '根据过去 90 天内对私有存储库有提交活动的提交者数量估算。',
    licenses: '个许可证',
    available: '可用',
    'GitHub Advanced Security is not purchased in your enterprise.': '你的企业尚未购买 GitHub 高级安全。',
    'Private repositories will only have free features enabled.': '私有存储库只会启用免费功能。',
    'After this change, Code Quality will be enabled on': '此更改后，代码质量将在以下存储库中启用',
    'and disabled on': '并在以下存储库中禁用',
    'Domain has already been claimed': '此域名已被认领',
    requested: '已请求',
    'Counting repositories…': '正在统计存储库…',
    'Counting repositories...': '正在统计存储库...',
    'Default for new private and internal repositories.': '新私有和内部存储库的默认配置。',
    'Default for new public repositories.': '新公共存储库的默认配置。',
    'This setting requires two-factor authentication on': '此设置要求在以下帐户上启用双因素身份验证',
    'your account': '你的帐户',
    'does not have two-factor authentication configured. Members without two-factor authentication will be required to set it up to regain access to the organization. See which':
      '尚未配置双因素身份验证。未启用双因素身份验证的成员必须先完成设置，才能重新访问组织。查看哪些',
    'do not have two-factor authentication set up.': '尚未设置双因素身份验证。',
    'Two-factor authentication must be enabled on your personal account to modify it for the organization.':
      '必须先在个人帐户上启用双因素身份验证，才能修改组织的此设置。',
    'This organization does not have': '此组织没有',
    '. Private repositories will only have free features enabled.': '。私有存储库只会启用免费功能。',
    'No repositories will be enabled yet. When you enable repositories, Code Quality will incur additional costs based on:':
      '目前尚未启用任何存储库。启用存储库时，代码质量将根据以下各项产生额外费用：',
    'AI credits usage*': 'AI 额度用量*',
    'Action minutes consumed*': '消耗的操作分钟数*',
    '*Code Quality scans your pull requests and default branch, using a mix of deterministic and AI scans.':
      '*代码质量结合确定性扫描与 AI 扫描，检查拉取请求和默认分支。',
    'Adding domain...': '正在添加域...',
    // 新建 / 编辑安全配置（/organizations/<组织>/settings/security_products/configurations/new）
    'Name*': '名称*',
    'Receive alerts for detected secrets, keys, or other tokens.': '检测到机密、密钥或其他令牌时接收警报。',
    'Verify if a secret is valid by sending it to the relevant partner. GitHub will check detected provider.':
      '将机密发送给相关合作伙伴以验证其是否有效。GitHub 将检查检测到的提供程序。',
    'When enabled, GitHub will attempt to enrich detected secrets with additional metadata from the relevant provider.':
      '启用后，GitHub 将尝试用相关提供程序的其他元数据补充检测到的机密。',
    'Scan for generic secrets using deterministic methods, including traditional pattern matching and regex detectors.':
      '使用确定性方法扫描通用机密，包括传统模式匹配和正则表达式检测器。',
    'AI-detected secrets': 'AI 检测到的机密',
    'Scan for generic secrets detected with AI.': '扫描 AI 检测到的通用机密。',
    'Block AI-detected secrets': '阻止 AI 检测到的机密',
    'Block AI-detected secrets: Not set': '阻止 AI 检测到的机密：未设置',
    'Block AI-detected secrets: Enabled': '阻止 AI 检测到的机密：已启用',
    'Block AI-detected secrets: Disabled': '阻止 AI 检测到的机密：已禁用',
    'consumes AI credits': '消耗 AI 额度',
    'Your organization cannot consume AI credits.': '你的组织无法使用 AI 额度。',
    'Manage protected patterns': '管理受保护的模式',
    'View custom role assignments.': '查看自定义角色分配。',
    'Actors must submit requests to dismiss an alert.': '参与者必须提交请求才能消除警报。',
    'Receive alerts for automatically detected vulnerabilities and coding errors using CodeQL default configuration. Code scanning uses GitHub Actions and costs Actions minutes.':
      '使用 CodeQL 默认配置自动检测漏洞和编码错误并接收警报。代码扫描使用 GitHub 操作，会消耗操作分钟数。',
    'Receive alerts for automatically detected vulnerabilities and coding errors using CodeQL default configuration.':
      '使用 CodeQL 默认配置自动检测漏洞和编码错误并接收警报。',
    'Code scanning uses GitHub Actions and costs Actions minutes.': '代码扫描使用 GitHub 操作，会消耗操作分钟数。',
    'Define the runner used for code scanning.': '定义用于代码扫描的运行器。',
    'Not Set': '未设置',
    'Display license information and vulnerability severity for your dependencies.': '显示依赖项的许可证信息和漏洞严重性。',
    'Automatically detect and report build-time dependencies for select ecosystems. Automatic dependency submission uses GitHub Actions and costs Actions minutes.':
      '自动检测并报告选定生态系统的构建时依赖项。自动依赖项提交使用 GitHub 操作，会消耗操作分钟数。',
    'Receive alerts for vulnerabilities that affect your dependencies.': '接收影响依赖项的漏洞警报。',
    'Allow Dependabot to open pull requests automatically to resolve alerts. For more specific pull request configurations, disable this setting to use Dependabot rules.':
      '允许 Dependabot 自动创建拉取请求来解决警报。如需更具体的拉取请求配置，请禁用此设置以使用 Dependabot 规则。',
    'Require organization owners and security managers to dismiss Dependabot alerts instead of allowing repository collaborators to dismiss alerts directly.':
      '要求由组织所有者和安全管理员消除 Dependabot 警报，不允许存储库协作者直接消除警报。',
    'Receive alerts when malware is detected in dependencies.': '在依赖项中检测到恶意软件时接收警报。',
    'Allow your community to privately report potential security vulnerabilities in public repositories.':
      '允许社区私下报告公共存储库中潜在的安全漏洞。',
    'Block repository owners from changing features that are enabled or disabled by this configuration. Repository owners will still be able to change features that are not set.':
      '禁止存储库所有者更改此配置已启用或禁用的功能。存储库所有者仍可更改未设置的功能。',
    'Override existing repository settings and enablethis feature.': '覆盖现有存储库设置并启用此功能。',
    'Override existing repository settings and enable this feature.': '覆盖现有存储库设置并启用此功能。',
    'Override existing repository settings and disablethis feature.': '覆盖现有存储库设置并禁用此功能。',
    'Override existing repository settings and disable this feature.': '覆盖现有存储库设置并禁用此功能。',
    'Do not override existing repository settings forthis feature.': '不覆盖此功能的现有存储库设置。',
    'Do not override existing repository settings for this feature.': '不覆盖此功能的现有存储库设置。',
    'Override existing repository settings and enabledefault setup.': '覆盖现有存储库设置并启用默认设置。',
    'Override existing repository settings and enable default setup.': '覆盖现有存储库设置并启用默认设置。',
    'Enabled with advanced setup allowed': '已启用并允许使用高级设置',
    'Override existing repository settings and enabledefault setup, unless advanced setup is alreadyenabled. Allow the repository to switch fromdefault to advanced setup.':
      '覆盖现有存储库设置并启用默认设置，除非已启用高级设置。允许存储库从默认设置切换为高级设置。',
    'Override existing repository settings and enable default setup, unless advanced setup is already enabled. Allow the repository to switch from default to advanced setup.':
      '覆盖现有存储库设置并启用默认设置，除非已启用高级设置。允许存储库从默认设置切换为高级设置。',
    'Override existing repository settings and disabledefault setup. This will not affect advanced setup.':
      '覆盖现有存储库设置并禁用默认设置。这不会影响高级设置。',
    'Override existing repository settings and disable default setup. This will not affect advanced setup.':
      '覆盖现有存储库设置并禁用默认设置。这不会影响高级设置。',
    'Anyone with write access': '任何拥有写入权限的人',
    'Default setup will use standard GitHub runners torun scans.': '默认设置将使用标准 GitHub 运行器运行扫描。',
    'Default setup will use standard GitHub runners to run scans.': '默认设置将使用标准 GitHub 运行器运行扫描。',
    Labeled: '带标签的运行器',
    'Default setup will use the labeled GitHub or self-hosted runners defined below.':
      '默认设置将使用下方指定的带标签 GitHub 运行器或自托管运行器。',
    "Override and enable this feature on runnerslabeled 'dependency-submission'.":
      '在带有“dependency-submission”标签的运行器上覆盖并启用此功能。',
    "Override and enable this feature on runners labeled 'dependency-submission'.":
      '在带有“dependency-submission”标签的运行器上覆盖并启用此功能。',
    'Create configuration': '创建配置',
    'Enforce for repository owners': '对存储库所有者强制实施',
    'This configuration enables GitHub Advanced Security features. Applying it to private repositories will only enable free security features.':
      '此配置会启用 GitHub 高级安全功能。应用于私有存储库时只会启用免费安全功能。',
    // 安全配置列表：默认配置、允许修改、各配置的摘要
    'Default for new repositories': '新存储库的默认值',
    'Allow repository owners to modify features': '允许存储库所有者修改功能',
    'Receive alerts for and block secret leaks, validate secrets and scan with AI.': '接收机密泄露警报并阻止泄露、验证机密并使用 AI 扫描。',
    'Receive alerts for vulnerabilities, coding errors, and advanced dependency management.':
      '接收漏洞和编码错误警报，并获得高级依赖项管理。',
    'Receive alerts for vulnerable dependencies with automated update pull requests.': '接收易受攻击依赖项的警报，并获得自动更新拉取请求。',
    // 安全配置页的提示标题与按钮
    Information: '信息',
    'Set up': '设置',
    // 身份验证安全
    'Try risk-free for 30 days': '免费试用 30 天',
    'learn more': '了解更多',
    'dismiss this message.': '关闭此消息。',
    Key: '密钥',
    'IP allow list': 'IP 允许列表',
    'IP address or range in CIDR notation': 'IP 地址或 CIDR 表示的地址范围',
    'Short description of IP address or range': 'IP 地址或范围的简短描述',
    'Check IP address': '检查 IP 地址',
    'Yes, delete this IP allow list entry': '是，删除此 IP 允许列表条目',

    // Advanced Security：配置（与存储库设置共用）
    'Security configurations': '安全配置',
    'GitHub recommended': 'GitHub 推荐',
    'Save configuration': '保存配置',
    Enforce: '强制实施',
    "Don't enforce": '不强制实施',
    'Don’t enforce': '不强制实施',
    'Private and internal': '私有和内部',
    'Not set': '未设置',
    'Security updates': '安全更新',
    'Dependabot on Actions runners': '操作运行器上的 Dependabot',
    'Dependabot on self-hosted runners': '自托管运行器上的 Dependabot',
    Exempt: '豁免',
    'Default setup': '默认设置',
    'Validity checks': '有效性检查',
    'Non-provider patterns': '非提供程序模式',
    'Scan for generic passwords': '扫描通用密码',
    'Bypass privileges': '绕过权限',

    // 推送保护绕过参与者（安全配置、规则集共用的绕过列表组件）；原文无逗号，译文不加
    'Push Protection will run and the selected actor(s) will be prompted to bypass': '推送保护会运行并向所选参与者显示绕过提示',
    'Push Protection will not run and no bypass prompt will be shown': '推送保护不会运行也不显示绕过提示',
    'No actors have been selected': '尚未选择参与者',
    'At least one actor is required.': '至少需要一个参与者。',
    'Bypass actors are managed by policy or security configuration': '绕过参与者由策略或安全配置管理',
    'Bypass actors are managed by policy/security configuration.': '绕过参与者由策略/安全配置管理。',
    'Search for bypass actors': '搜索绕过参与者',
    'Adjust your search term to find other bypass actors': '调整搜索词以查找其他绕过参与者',
    'Actor is already added': '已添加此参与者',
    'Failed to fetch suggestions': '获取建议失败',
    'Failed to update bypass actor.': '更新绕过参与者失败。',
    'Choose which roles and teams can bypass this ruleset': '选择可以绕过此规则集的角色和团队',

    // Advanced Security：全局设置（与个人、存储库“代码安全”设置共用）
    'Try our new settings': '试用新设置',
    'Security & analysis': '安全与分析',
    'Security and analysis features help keep your repositories secure and updated.': '安全与分析功能可帮助你的存储库保持安全和最新。',
    'Disable all': '全部禁用',
    'Enable all': '全部启用',
    // 「全部启用 / 全部禁用」按钮的无障碍标签（与个人设置一致）
    'Enable all private vulnerability reporting': '全部启用专用漏洞报告',
    'Disable all private vulnerability reporting': '全部禁用专用漏洞报告',
    'Enable all dependency graph': '全部启用依赖项关系图',
    'Disable all dependency graph': '全部禁用依赖项关系图',
    'Enable all Dependabot alerts': '全部启用 Dependabot 警报',
    'Disable all Dependabot alerts': '全部禁用 Dependabot 警报',
    'Enable all Dependabot security updates': '全部启用 Dependabot 安全更新',
    'Disable all Dependabot security updates': '全部禁用 Dependabot 安全更新',
    'Enable all grouped security updates': '全部启用分组安全更新',
    'Disable all grouped security updates': '全部禁用分组安全更新',
    'Enable all dependabot on actions': '全部启用操作运行器上的 Dependabot',
    'Disable all dependabot on actions': '全部禁用操作运行器上的 Dependabot',
    'Enable all dependabot self-hosted': '全部启用自托管运行器上的 Dependabot',
    'Disable all dependabot self-hosted': '全部禁用自托管运行器上的 Dependabot',
    'Automatically enable for new public repositories': '为新的公共存储库自动启用',
    'Disable private vulnerability reporting': '禁用专用漏洞报告',
    'Enable by default for new public repositories': '为新的公共存储库默认启用',
    'Automatically enable for new private repositories': '为新的私有存储库自动启用',
    'Enable by default for new private repositories': '为新的私有存储库默认启用',
    'Dependabot alerts': 'Dependabot 警报',
    'Automatically enable for new repositories': '为新存储库自动启用',
    'Enable by default for new repositories': '为新存储库默认启用',
    'Dependabot security updates': 'Dependabot 安全更新',
    'Grouped security updates': '分组安全更新',
    'Learn how to group updates.': '了解如何分组更新。',
    'learn more here': '在此了解更多',
    'Code scanning': '代码扫描',
    'Identify vulnerabilities and errors with': '使用',
    '. Default CodeQL analysis will be set up on': '识别漏洞和错误。默认 CodeQL 分析将设置于',
    eligible: '符合条件的',
    'public repositories.': '公共存储库。',
    'Recommend the extended query suite for repositories enabling default setup': '为启用默认设置的存储库推荐扩展查询套件',
    'The extended query includes the default suite, plus lower severity and precision queries.':
      '扩展查询包含默认套件，外加较低严重性和精确度的查询。',
    'Enable code scanning default setup': '启用代码扫描默认设置',
    'This will turn on CodeQL default setup for all eligible public repositories and repositories with GitHub Advanced Security enabled.':
      '这将为所有符合条件的公共存储库以及已启用 GitHub 高级安全的存储库开启 CodeQL 默认设置。',
    'What makes a repository eligible for default setup?': '存储库需满足哪些条件才能使用默认设置？',
    'Query suites': '查询套件',
    // 「Group of queries」+「to run against your code.」（与存储库设置一致，不加逗号）
    'Group of queries': '一组查询',
    'to run against your code.': '用于对你的代码运行。',
    Extended: '扩展',
    'Recommended by your organization. Queries from the default suite, plus lower severity and precision queries.':
      '由你的组织推荐。默认套件中的查询，外加较低严重性和精确度的查询。',
    'Code scanning uses GitHub Actions. Also, repositories where code scanning is already enabled will not be re-enabled.':
      '代码扫描使用 GitHub 操作。此外，已启用代码扫描的存储库不会被重复启用。',
    'Disable code scanning default setup': '禁用代码扫描默认设置',
    'This will disable CodeQL default setup on all repositories where it is enabled.': '这将在所有已启用 CodeQL 默认设置的存储库中禁用它。',
    'Secret scanning': '机密扫描',
    'Push protection': '推送保护',
    'Block commits that contain': '阻止提交中出现',
    'supported secrets': '受支持的机密',
    'Automatically enable for repositories added to secret scanning': '为添加到机密扫描的存储库自动启用',
    'Add a resource link in the CLI and web UI when a commit is blocked': '提交被阻止时在 CLI 和网页界面中添加资源链接',
    'Add a resource link in the CLI and the web UI when a commit is blocked': '提交被阻止时在 CLI 和网页界面中添加资源链接',
    // 「Link will show in addition to」+「the message GitHub displays」
    'Link will show in addition to': '链接将附加到',
    'the message GitHub displays': 'GitHub 显示的消息',
    'Save link': '保存链接',
    'Save Link': '保存链接',
    'Enable secret scanning for eligible repositories?': '为符合条件的存储库启用机密扫描？',
    'This will turn on secret scanning for all public repositories.': '这将为所有公共存储库开启机密扫描。',
    'Enable for eligible repositories': '为符合条件的存储库启用',
    'Disable secret scanning?': '禁用机密扫描？',
    'This will disable secret scanning on all repositories where it is enabled.': '这将在所有已启用机密扫描的存储库中禁用它。',
    'Disable secret scanning': '禁用机密扫描',
    'Enable push protection for eligible repositories?': '为符合条件的存储库启用推送保护？',
    'This will turn on push protection for all repositories that have secret scanning enabled.':
      '这将为所有已启用机密扫描的存储库开启推送保护。',
    'Push protection coverage': '推送保护覆盖范围',
    'Already enabled': '已启用',
    'Will be enabled': '将启用',
    'Not eligible': '不符合条件',
    'Disable push protection?': '禁用推送保护？',
    'You can still enable push protection at the repository level.': '你仍可在存储库级别启用推送保护。',
    'Disable push protection': '禁用推送保护',
    'Enable push protection': '启用推送保护',
    'This will disable push protection on all repositories where it is enabled.': '这将在所有已启用推送保护的存储库中禁用它。',
    'Learn more about these security privileges': '了解这些安全权限',
    'Search for teams': '搜索团队',
    'Edit runner type for Dependabot': '编辑 Dependabot 的运行器类型',
    'Runner label': '运行器标签',
    'Runner group name': '运行器组名称',
    'Pattern configurations': '模式配置',
    'Organization setting': '组织设置',
    'Enterprise setting': '企业设置',
    'New pattern': '新建模式',
    'Save and dry run': '保存并试运行',
    'Additional settings': '其他设置',

    // Dependabot 存储库访问（组织专用）：显示「Repository access」选择器时，「Select」/「Choose」与后段之间插入的片段，
    // 拼作「选择 其他 存储库」「选择 其他 存储库可供 Dependabot 访问。」
    additional: '其他',

    // Dependabot 规则（与存储库设置共用）
    ...DEPENDABOT_RULES_SCOPED,
    // 以下三条存储库设置由 branches.ts、nav.ts 收录，不放进共用常量
    'New rule': '新建规则',
    '/ New rule': '/ 新建规则',
    Rules: '规则',

    // SAML 单一登录（GitHub Enterprise Cloud 组织）
    Issuer: '颁发者',
    'Signature method': '签名方法',
    'Digest method': '摘要方法',
    'Require SAML SSO authentication for all members': '要求所有成员通过 SAML SSO 进行身份验证',
    'Save SAML settings': '保存 SAML 设置',

    // IP 允许列表条目
    'Edit IP allow list entry': '编辑 IP 允许列表条目',
    'Delete IP allow list entry': '删除 IP 允许列表条目',

    // Advanced Security：配置、安全管理员
    Enforcement: '强制实施',
    'Security manager team': '安全管理员团队',
    'Add team': '添加团队',

    // 已验证和批准的域
    'Approve domain': '批准域'
  },
  contextual: [
    ['details-dialog:has(form[action*="/settings/ssh_certificate_authorities/"]) .Box-body', { 'This action': '此操作', CANNOT: '无法' }],

    ['a[href*="/people?query=two-factor"]', { members: '成员' }],
    ['a[aria-label*="of repositories protected"] + span[data-size="small"]', { 'of repositories protected': '的存储库受到保护' }],
    [
      '[data-testid^="configuration-"][data-testid$="-description"] .text-bold',
      { 'Default for all new repositories.': '所有新存储库的默认配置。' }
    ],
    [
      '[data-testid^="configuration-"][data-testid$="-description"]',
      { 'Suggested settings for Dependabot, secret scanning, and code scanning.': 'Dependabot、机密扫描和代码扫描的建议设置。' }
    ],
    ['[data-testid="bulk-attachment-card"] .Time__f-OSaf', { finished: '已完成' }]
  ],
  regexp: [
    [
      /^You are currently on a GitHub Advanced Security trial until (\d{4}-\d{2}-\d{2})\. No charges will be incurred during that trial\.$/,
      (_, date: string) =>
        '你目前的 GitHub 高级安全试用期截至 ' +
        formatDate(...(date.split('-').map(Number) as [number, number, number])) +
        '。试用期间不会产生费用。'
    ],

    [/^manage ([\w.-]+) configurations in enterprise settings$/, '在企业设置中管理 $1 的配置'],
    [/^in the last (\d[\d,]*) days$/, '最近 $1 天'],
    [/^(\d[\d,]*) active committers?$/, '$1 个活跃提交者'],
    [/^(\d[\d,]*) unique committers?$/, '$1 个唯一提交者'],

    [/^You can define up to (\d[\d,]*) patterns\.$/, '最多可定义 $1 个模式。'],
    [
      /^Pick up to (\d[\d,]*) repositories with Code Security enabled to scan now\.$/,
      '最多选择 $1 个已启用代码安全的存储库，立即开始扫描。'
    ],
    [
      /^before you can require SAML SSO for all members of the ([\w.-]+) organization\.$/,
      '之后，才能要求组织 $1 的所有成员使用 SAML 单一登录。'
    ],

    [/^(\$\d[\d,]*(?:\.\d+)?)\/active committer\.$/, '每位活跃提交者 $1。'],

    [
      /^Free for public repositories and billed per (\d[\d,]*)-day active committer for private and internal repositories\.$/,
      '公共存储库免费，私有和内部存储库按过去 $1 天内的活跃提交者人数计费。'
    ],
    [/^with Pattern configurations under (?:Additional [Ss]ettings|其他设置|其他設定)\.$/, '，请使用“其他设置”下的“模式配置”。'],
    [/^Enable GitHub (?:Secret Protection|机密保护|機密保護) features for this ?configuration\.$/, '为此配置启用 GitHub 机密保护功能。'],
    [/^Disable GitHub (?:Secret Protection|机密保护|機密保護) features for this ?configuration\.$/, '为此配置禁用 GitHub 机密保护功能。'],
    [/^Do not override (?:Secret Protection|机密保护|機密保護) features for this ?configuration\.$/, '不覆盖此配置的机密保护功能设置。'],
    [/^Enable GitHub (?:Code Security|代码安全|程式碼安全性) features for this ?configuration\.$/, '为此配置启用 GitHub 代码安全功能。'],
    [/^Disable GitHub (?:Code Security|代码安全|程式碼安全性) features for this ?configuration\.$/, '为此配置禁用 GitHub 代码安全功能。'],
    [/^Do not override (?:Code Security|代码安全|程式碼安全性) features for this ?configuration\.$/, '不覆盖此配置的代码安全功能设置。'],

    [/^Applied (.+) to ([\d,]+) repositor(?:y|ies)$/, (_, target: string, count: string) => `已将 ${target} 应用于 ${count} 个存储库`],
    [/^Applied successfully to ([\d,]+) repositor(?:y|ies)\.$/, '已成功应用于 $1 个存储库。'],
    [
      /^Applying ([\w.-]*org-config-[\w.-]+) to about ([\d,]+) repositor(?:y|ies)$/,
      (_, configuration: string, count: string) => `正在将 ${configuration} 应用于约 ${count} 个存储库`
    ],
    [/^Edit ([\w.-]*org-config-[\w.-]+)$/, (_, configuration: string) => `编辑 ${configuration}`],
    [/^Enforcement details for ([\w.-]*org-config-[\w.-]+)$/, (_, configuration: string) => `${configuration} 的强制实施详情`],
    [
      /^These settings will apply to (?!\d+ existing repositories)(.+) and all new repositories going forward\.$/,
      '这些设置将应用于$1以及之后新增的所有存储库。'
    ],
    [
      /^Created on ([A-Z][a-z]+) (\d{1,2}), (\d{4})$/,
      (_, month: string, day: string, year: string) => `于 ${year}年${new Date(`${month} 1, 2000`).getMonth() + 1}月${day}日创建`
    ],
    // 双因素身份验证要求的确认对话框（含组织名）
    [
      /^Are you sure you want to require two-factor authentication and only allow secure methods for all users in the ([\w.-]+) organization\?$/,
      '确定要求 $1 组织的所有用户启用双因素身份验证并仅允许安全方式吗？'
    ],
    [
      /^Are you sure you want to remove the two-factor authentication requirement for the ([\w.-]+) organization\?$/,
      '确定移除 $1 组织的双因素身份验证要求吗？'
    ],
    // 代码质量启用确认：存储库数、按提交者计价
    [
      /^Enabling across (\d+) repositor(?:y|ies) in this organization will incur additional costs based on:$/,
      '在此组织的 $1 个存储库中启用将根据以下各项产生额外费用：'
    ],
    [/^(\$[\d,.]+) per active committer\/month$/, '每位活跃提交者每月 $1'],
    // 域：验证码有效期、批准 / 删除确认（域名照录）
    [/^Please note that the code will expire in (\d+) days?\.$/, '请注意，验证码将在 $1 天后过期。'],
    [/^Confirm approval of ([\w-]+(?:\.[\w-]+)+)$/, '确认批准 $1'],
    [/^Are you sure you want to approve the domain ([\w-]+(?:\.[\w-]+)+)\?$/, '确定批准域 $1 吗？'],
    [/^Approve ([\w-]+(?:\.[\w-]+)+)$/, '批准 $1'],
    [/^You approved the domain ([\w-]+(?:\.[\w-]+)+?)(\.?)$/, (_, domain: string, dot: string) => `你已批准域 ${domain}${dot ? '。' : ''}`],
    [/^Confirm deleting ([\w-]+(?:\.[\w-]+)+)$/, '确认删除 $1'],
    [/^Are you sure you want to delete the domain ([\w-]+(?:\.[\w-]+)+)\?$/, '确定删除域 $1 吗？'],
    [/^Delete ([\w-]+(?:\.[\w-]+)+)$/, '删除 $1'],
    [/^Security settings updated for ([\w.-]+)[’']s repositories\.$/, '已更新 $1 的存储库安全设置。'],
    [/^Edit (\d+)$/, '编辑 $1'],
    [/^Enforcement details for (\d+)$/, '$1 的强制实施详情'],
    [
      /^These settings will apply to\s*(\d+) existing repositories and all new repositories going forward\.$/,
      '这些设置将应用于$1 个现有存储库以及之后新增的所有存储库。'
    ],
    [
      /^These settings will apply to\s*(\d+) existing repositories and all new private and internal repositories going forward\.$/,
      '这些设置将应用于$1 个现有存储库以及之后新增的所有私有和内部存储库。'
    ],
    [/^•\s*([\d,]+) available$/, '• $1 个可用'],
    [/^([\d,]+) existing repositories$/, '$1 个现有存储库'],
    [
      /^This will replace (.+) as the default configuration for newly created public repositories\.$/,
      '这将取代 $1，作为新建公共存储库的默认配置。'
    ],
    // 双因素身份验证要求的确认对话框与说明（组织名在句中）
    [
      /^Are you sure you want to require two-factor authentication for all users in ([\w.-]+)\?$/,
      '确定要求 $1 中的所有用户启用双因素身份验证吗？'
    ],
    [
      /^Two-factor authentication will no longer be required to access any resources in the ([\w.-]+) organization\.$/,
      '访问 $1 组织中的任何资源将不再需要双因素身份验证。'
    ],
    [
      /^Users will be required to set up two-factor authentication using a secure method in order to access the ([\w.-]+) organization\.$/,
      '用户必须使用安全方法设置双因素身份验证才能访问 $1 组织。'
    ],
    [
      /^Users will be required to set up two-factor authentication in order to access the ([\w.-]+) organization\.$/,
      '用户必须设置双因素身份验证才能访问 $1 组织。'
    ],
    [
      /^Secure methods of two-factor authentication will no longer be required to access any organization's resources in the ([\w.-]+) organization\.$/,
      '访问 $1 组织中的资源将不再需要安全的双因素身份验证方法。'
    ],
    // 合规报告：下载按钮与涵盖期间
    [/^Download SOC (\d) Report$/, '下载 SOC $1 报告'],
    [/^GitHub\.com (ISO\/IEC [\d:]+) certification$/, 'GitHub.com $1 认证'],
    [/^Download GitHub\.com (ISO\/IEC [\d:]+) certification$/, '下载 GitHub.com $1 认证'],
    [/^(\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/, '$1 至 $2'],
    // 句号随原文
    [
      new RegExp(`^Require two-factor authentication for everyone in the ${ORG} organization(\\.?)$`),
      (_, org: string, dot: string) => `要求 ${org} 组织中的所有人启用双因素身份验证${dot ? '。' : ''}`
    ],
    [
      new RegExp(`^Require SAML SSO authentication for all members of the ${ORG} organization(\\.?)$`),
      (_, org: string, dot: string) => `要求 ${org} 组织的所有成员通过 SAML SSO 进行身份验证${dot ? '。' : ''}`
    ],
    [
      new RegExp(`^You[’']re about to enable private vulnerability reporting on all public repositories in ${ORG}\\.$`),
      '你即将为 $1 中的所有公共存储库启用专用漏洞报告。'
    ],
    [
      new RegExp(`^You[’']re about to disable private vulnerability reporting on all public repositories in ${ORG}\\.$`),
      '你即将为 $1 中的所有公共存储库禁用专用漏洞报告。'
    ],
    [
      new RegExp(`^You[’']re about to enable dependency graph on all private repositories in ${ORG}\\.$`),
      '你即将为 $1 中的所有私有存储库启用依赖项关系图。'
    ],
    [
      new RegExp(
        `^You[’']re about to disable dependency graph on all private repositories in ${ORG}\\. This will also disable Dependabot alerts and Dependabot security updates on those repositories\\.$`
      ),
      '你即将为 $1 中的所有私有存储库禁用依赖项关系图。这也会禁用这些存储库的 Dependabot 警报和 Dependabot 安全更新。'
    ],
    [
      new RegExp(
        `^You[’']re about to enable Dependabot alerts on all repositories in ${ORG}\\. Alerts require the dependency graph, so we[’']ll also turn that on for all repositories\\. No notifications will be sent while Dependabot alerts are being enabled\\.$`
      ),
      '你即将为 $1 中的所有存储库启用 Dependabot 警报。警报需要依赖项关系图，因此我们也会为所有存储库开启它。启用 Dependabot 警报期间不会发送通知。'
    ],
    [
      new RegExp(
        `^You[’']re about to disable Dependabot alerts on all repositories in ${ORG}\\. This will also disable Dependabot security updates on those repositories\\.$`
      ),
      '你即将为 $1 中的所有存储库禁用 Dependabot 警报。这也会禁用这些存储库的 Dependabot 安全更新。'
    ],
    [
      new RegExp(
        `^You[’']re about to enable Dependabot security updates on all repositories in ${ORG}\\. Dependabot security updates require the dependency graph and Dependabot alerts, so we[’']ll also turn that on for all repositories\\.$`
      ),
      '你即将为 $1 中的所有存储库启用 Dependabot 安全更新。Dependabot 安全更新需要依赖项关系图和 Dependabot 警报，因此我们也会为所有存储库开启它们。'
    ],
    [
      new RegExp(`^You[’']re about to disable Dependabot security updates on all repositories in ${ORG}\\.$`),
      '你即将为 $1 中的所有存储库禁用 Dependabot 安全更新。'
    ],
    [
      new RegExp(
        `^You[’']re about to enable grouped security updates on all repositories in ${ORG}\\. Grouped security updates require the dependency graph, Dependabot alerts, Dependabot security updates and Dependabot security updates, so we[’']ll also turn that on for all repositories\\.$`
      ),
      '你即将为 $1 中的所有存储库启用分组安全更新。分组安全更新需要依赖项关系图、Dependabot 警报和 Dependabot 安全更新，因此我们也会为所有存储库开启它们。'
    ],
    [
      new RegExp(`^You[’']re about to disable grouped security updates on all repositories in ${ORG}\\.$`),
      '你即将为 $1 中的所有存储库禁用分组安全更新。'
    ],
    [
      /^This will disable push protection on (\d+) repositor(?:y|ies) where it is enabled\.$/,
      '这将在 $1 个已启用推送保护的存储库中禁用它。'
    ],
    // Dependabot 规则（与存储库设置共用）；「Managed by <组织>」由合并进来的规则集词典收录
    ...DEPENDABOT_RULES_REGEXP,
    // 推送保护绕过列表标题：「3 actors」
    [/^(\d+) actors?$/, '$1 个参与者'],
    // 绕过列表每行菜单按钮的读屏名称：「<名称> Bypass actor actions」（与存储库设置共用）
    BYPASS_ACTOR_ACTIONS_RULE
  ],
  inline: [
    [
      /^(\d[\d,]*) Secret Protection licenses? • (\d[\d,]*) Code Security licenses? in use by \{\}\.$/,
      '$1 个机密保护许可证 • $2 个代码安全许可证，使用者为 {}。'
    ],
    [
      /^(\d[\d,]*) (Secret Protection|Code Security) licenses? in use by \{\}\.$/,
      (_, count: string, product: string) =>
        count + ' 个' + (product === 'Secret Protection' ? '机密保护' : '代码安全') + '许可证，使用者为 {}。'
    ],
    [
      'This action {} be undone. This will permanently delete the CA and if you’d like to use it in the future, you will need to upload it again.',
      '此操作{}撤销。这将永久删除此证书颁发机构，将来若要使用，需要重新上传。'
    ],

    [
      'You must {} before you can require SAML SSO for all members of the {} organization.',
      '你必须先{}，才能要求组织 {} 的所有成员使用 SAML 单一登录。'
    ],
    [
      'Automatic IP allow list configuration for GitHub Apps is enabled for the {} enterprise and cannot be disabled for this organization.',
      '已为企业 {} 启用 GitHub 应用自动配置 IP 允许列表的功能，无法为此组织禁用。'
    ],

    [/^Enable GitHub\{\}features for this ?configuration\.$/, '为此配置启用 GitHub {}功能。'],
    [/^Disable GitHub\{\}features for this ?configuration\.$/, '为此配置禁用 GitHub {}功能。'],
    [/^Do not override\{\}features for this ?configuration\.$/, '不覆盖此配置的{}功能设置。'],
    ['with Pattern configurations under {}.', '，请使用“{}”下的“模式配置”。'],
    ['Applied {} to {} repositories', '已将 {} 应用于 {} 个存储库'],
    ['Applied successfully to {} repositories.', '已成功应用于 {} 个存储库。'],
    [
      'These settings will apply to{} existing repositories and all new repositories going forward.',
      '这些设置将应用于{} 个现有存储库以及之后新增的所有存储库。'
    ],
    [
      'These settings will apply to {} existing repositories and all new repositories going forward.',
      '这些设置将应用于 {} 个现有存储库以及之后新增的所有存储库。'
    ],
    [
      'These settings will apply to{} existing repositories and all new private and internal repositories going forward.',
      '这些设置将应用于{} 个现有存储库以及之后新增的所有私有和内部存储库。'
    ],
    [
      'These settings will apply to {} existing repositories and all new private and internal repositories going forward.',
      '这些设置将应用于 {} 个现有存储库以及之后新增的所有私有和内部存储库。'
    ],
    ['These settings will apply to {} and all new repositories going forward.', '这些设置将应用于{}以及之后新增的所有存储库。'],
    [
      '{} does not have two-factor authentication configured. Members without two-factor authentication will be required to set it up to regain access to the organization. See which {} do not have two-factor authentication set up.',
      '{} 尚未配置双因素身份验证。未启用双因素身份验证的成员必须先完成设置才能重新访问组织。查看哪些{}尚未设置双因素身份验证。'
    ],
    [
      'This organization does not have GitHub Advanced Security, please {}. Private repositories will only have free features enabled.',
      '此组织没有 GitHub 高级安全，请{}。私有存储库只会启用免费功能。'
    ],
    ['This setting requires two-factor authentication on {}.', '此设置要求在{}上启用双因素身份验证。'],
    ['{} This setting requires two-factor authentication on {}.', '{} 此设置要求在{}上启用双因素身份验证。'],
    // 批准域确认：「… with an email address ending in <strong>@example.com</strong>.」
    [
      'Are you sure you want to approve this domain? This will allow notifications from GitHub to be sent to users with an email address ending in {}.',
      '确定批准此域吗？这将允许 GitHub 向电子邮件地址以 {} 结尾的用户发送通知。'
    ],
    // 新建安全配置：被链接、注释拆开的说明
    [
      "Use AI to block pushes containing secrets that don't match known patterns. This feature {}.{}",
      '使用 AI 阻止包含与已知模式不匹配的机密的推送。此功能会{}。{}'
    ],
    [
      'Block commits that contain supported secrets. {} with Pattern configurations under Global Settings.',
      '阻止包含受支持机密的提交。在“全局设置”的“模式配置”中{}。'
    ],
    [
      'Actors with privileges can bypass push protection and approve bypass requests. Bypass privileges can also be granted via custom organization roles. {}',
      '拥有权限的参与者可以绕过推送保护并批准绕过请求。也可以通过自定义组织角色授予绕过权限。{}'
    ],
    // 未购买高级安全的组织：「This organization does not have <a>GitHub Advanced Security</a>, please <a>contact sales</a>. …」
    [
      'This organization does not have {}, please {}. Private repositories will only have free features enabled.',
      '此组织没有 {}，请{}。私有存储库只会启用免费功能。'
    ],
    ['The {} label is used by default. Learn how to {}.', '默认使用 {} 标签。了解如何{}。'],
    ['Identify code security findings using AI. All features {}. {}.', '使用 AI 识别代码安全发现。所有功能都会{}。{}。'],
    [
      'This organization does not have GitHub Advanced Security, which is free for public repositories and billed per active committer for private and internal repositories. To apply configurations with GitHub Advanced Security features to private repositories, {}',
      '此组织没有 GitHub 高级安全，该功能对公共存储库免费，对私有和内部存储库按活跃提交者计费。要将包含 GitHub 高级安全功能的配置应用到私有存储库，请{}'
    ],
    [
      'Ensure your codebases are reliable, maintainable, and efficient by proactively scanning for best practices, reducing bugs, improving readability, and enabling easier testing, collaboration, and scalability. Enabling this feature will incur charges in {}',
      '主动扫描最佳做法、减少缺陷、提高可读性，让测试、协作和扩展更轻松，确保代码库可靠、可维护且高效。启用此功能将产生{}'
    ],
    [
      'We will support quality rules and languages found in this {}. The languages supported with CodeQL for standard findings are: C#, Java, JavaScript/TypeScript, Python, Ruby, and Go. Other languages may be scanned with AI, but will not generate standard findings with CodeQL.',
      '我们将支持此{}中的质量规则和语言。CodeQL 支持生成标准发现的语言有：C#、Java、JavaScript/TypeScript、Python、Ruby 和 Go。其他语言可以使用 AI 扫描，但不会通过 CodeQL 生成标准发现。'
    ]
  ]
} satisfies PageDictionary

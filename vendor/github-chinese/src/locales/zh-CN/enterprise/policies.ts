import type { PageDictionary } from '../../../core/types'
import { policyDeleteLabels } from '../../shared/helpers'
import { runnerSteps } from '../repo-settings/actions'

const basePermissions: Readonly<Record<string, string>> = { 'No permission': '无权限', Read: '读取', Write: '写入', Admin: '管理员' }

// 只在策略参与者控件内翻译内置角色和应用。自定义参与者名称由删除提示保留原样。
export const policyActors = {
  'Organization admin': '组织管理员',
  'Repository admin': '存储库管理员',
  Maintain: '维护',
  Write: '写入',
  'Enterprise owners': '企业所有者',
  'Enterprise App Manager': '企业应用管理员',
  'Enterprise App Manage': '企业应用管理员',
  'Enterprise Open-Source License Manager': '企业开源许可证管理员',
  'Enterprise Security Manager': '企业安全管理员',
  'Repository migrations': '存储库迁移',
  'Copilot code review': 'Copilot 代码审查',
  'Copilot Code Review': 'Copilot 代码审查',
  'Copilot cloud agent': 'Copilot 云端智能体',
  'Copilot Cloud Agent': 'Copilot 云端智能体',
  'GitHub Code Quality Agent': 'GitHub 代码质量智能体',
  'GitHub Agentic Autofix': 'GitHub 智能体自动修复',
  'GitHub Merge Queue': 'GitHub 合并队列',
  Automation: '自动化',
  'GitHub iOS Agents': 'GitHub iOS 智能体',
  'GitHub Android Agents': 'GitHub Android 智能体',
  'GitHub Copilot Android': 'GitHub Copilot Android 版',
  'GitHub Copilot iOS': 'GitHub Copilot iOS 版',
  'Copilot Dreamer': 'Copilot 梦想家'
}
const removeActor = policyDeleteLabels(policyActors, '删除')

/** 企业级组织策略：操作、成员权限、代码空间、项目及网络配置。 */
export default {
  contextual: [
    ['[data-telemetry-action="settings.actor_list.remove"] + [data-component="Tooltip"]', removeActor],
    [
      'body:has(form[action*="/settings/policies/"]) :is([data-component="AnchoredOverlay"], [role="dialog"], [role="menu"]) :is([role="option"], [role="menuitem"])',
      policyActors
    ],
    [
      'body:has(form[action*="/settings/policies/"]) :is([role="listbox"] [role="option"], [data-telemetry-action="shared.filter.select_suggestion"])',
      { name: '名称', org: '组织' }
    ],
    runnerSteps
  ],
  scoped: {
    'New pull request policy': '新建拉取请求策略',
    'Your account does not have an eligible Copilot license. You can still manage enrollment policies for eligible pull request authors.':
      '你的帐户没有符合条件的 Copilot 许可证。你仍可为符合条件的拉取请求作者管理启用策略。',
    'Pull request policies': '拉取请求策略',
    'Create runner group': '创建运行器组',
    'New Runner Group': '新建运行器组',
    'Update Runner Group': '更新运行器组',
    'No pull request policies yet': '尚无拉取请求策略',
    'Provider patterns': '提供商模式',
    'Provider patterns, Generic patterns': '提供商模式、通用模式',
    'Provider patterns, Generic patterns, Custom patterns': '提供商模式、通用模式、自定义模式',
    'Generic patterns, Provider patterns': '通用模式、提供商模式',
    'Generic patterns, Custom patterns, Provider patterns': '通用模式、自定义模式、提供商模式',
    'Generic patterns, Provider patterns, Custom patterns': '通用模式、提供商模式、自定义模式',
    'Generic patterns, Custom patterns': '通用模式、自定义模式',
    'Custom patterns, Generic patterns, Provider patterns': '自定义模式、通用模式、提供商模式',
    'Custom patterns, Provider patterns': '自定义模式、提供商模式',
    'Custom patterns, Provider patterns, Generic patterns': '自定义模式、提供商模式、通用模式',
    'Organization administrators choose whether to allow issue deletes.': '由组织管理员决定是否允许删除议题。',
    'Members with admin permissions will be able to delete issues.': '拥有管理权限的成员将能够删除议题。',
    'Members can now create public and internal repositories.': '成员现在可以创建公共和内部存储库。',
    'Members can now create internal repositories.': '成员现在可以创建内部存储库。',
    'Members can now create private and internal repositories.': '成员现在可以创建私有和内部存储库。',
    'Members can now create public repositories.': '成员现在可以创建公共存储库。',
    'Members can now create private repositories.': '成员现在可以创建私有存储库。',
    'Members can now create public and private repositories.': '成员现在可以创建公共和私有存储库。',
    'Organizations that match the matching pattern will be targeted by this policy.': '此策略将应用于符合匹配模式的组织。',
    'Organizations that do not match the matching pattern will be targeted by this policy.': '此策略将应用于不符合匹配模式的组织。',
    'The policy will be evaluated and the selected actor(s) will be prompted to bypass': '将评估此策略，并提示选定的参与者是否要绕过该策略',
    'The policy will not be evaluated and no bypass prompt will be shown': '不会评估此策略或显示绕过提示',
    'Expected pattern to be present': '必须提供模式',
    "Choose which severity levels of code quality findings block pull request merges. When Code Quality is enabled, merges wait for analysis to finish, and findings at or above the selected severity must be fixed or dismissed. If Code Quality isn't enabled on the repository, this rule has no effect.":
      '选择哪些严重性级别的代码质量问题会阻止合并拉取请求。启用代码质量后，须等分析完成才能合并，且必须修复或消除严重性达到或超过所选级别的问题。如果存储库未启用代码质量，此规则不会生效。',
    'Require minimum code coverage': '要求最低代码覆盖率',
    "Block pull request merges when line coverage is below a minimum or drops more than an allowed amount compared to the default branch. This rule doesn't wait for coverage uploads: if no coverage data exists for the latest commit, the merge isn't blocked. To make sure coverage is evaluated, make the status checks that upload coverage required. Changes must be merged through a pull request.":
      '如果行覆盖率低于最低值，或相对于默认分支的降幅超过允许值，则阻止合并拉取请求。此规则不会等待覆盖率数据上传。如果最新提交没有覆盖率数据，就不会阻止合并。要确保评估覆盖率，请将上传覆盖率数据的状态检查设为必需。更改必须通过拉取请求合并。',
    'The lowest severity of code quality findings that must be fixed or dismissed before merging. "All" also includes findings without a severity.':
      '合并前必须修复或消除的代码质量问题的最低严重性级别。“全部”还包括未指定严重性的问题。',
    'You are about to change the base repository permission for organizations in this enterprise.':
      '你即将更改此企业中各组织的存储库基础权限。',
    'This may change the permissions for organization members to repositories in this enterprise.':
      '这可能会改变组织成员对此企业中存储库的权限。',
    'Repository forking policy updated.': '已更新存储库复刻策略。',
    'Organizations within this enterprise': '此企业内的组织',
    'Members can fork a repository to an organization within this enterprise.': '成员可以将存储库复刻到此企业内的组织。',
    'Within the same organization': '仅限同一组织',
    'Members can fork a repository only within the same organization (intra-org).': '成员只能在同一组织内复刻存储库。',
    'User accounts and within the same organization': '用户帐户和同一组织',
    'Members can fork a repository to their user account or within the same organization.':
      '成员可以将存储库复刻到自己的用户帐户或同一组织。',
    'User accounts and organizations within this enterprise': '用户帐户和此企业内的组织',
    'Members can fork a repository to their user account or an organization within this enterprise.':
      '成员可以将存储库复刻到自己的用户帐户或此企业内的组织。',
    'User accounts': '用户帐户',
    'Members can fork a repository to their user account.': '成员可以将存储库复刻到自己的用户帐户。',
    Everywhere: '任何位置',
    'Members can fork a repository to their user account or an organization, either inside or outside of this enterprise. Internal repositories can only be forked inside of this enterprise.':
      '成员可以将存储库复刻到自己的用户帐户，或企业内外的组织。内部存储库只能在此企业内复刻。',
    "Your organizations' settings without the enterprise policy are shown below. If you adjust this setting with":
      '下方显示未应用企业策略时各组织的设置。如果将此设置调整为',
    ', then the organizations will use the configuration outlined below.': '，各组织将使用下方列出的配置。',
    'Repository admins can now invite outside collaborators.': '存储库管理员现在可以邀请外部协作者。',
    'Private and internal repository forks are disabled and enforced for this enterprise.': '此企业已强制禁止复刻私有和内部存储库。',
    'Private and internal repository forks policy removed.': '已移除私有和内部存储库的复刻策略。',
    'Change base permission to "No policy"': '将基础权限更改为“无策略”',
    'The base repository permission policy is removed.': '已移除存储库基础权限策略。',
    'Users will be removed from the enterprise when removed from all organizations.': '用户从所有组织中移除后，也将从企业中移除。',
    'Users will stay in the enterprise as unaffiliated users when removed from all organizations.':
      '用户从所有组织中移除后，将以未隶属组织的用户身份留在企业中。',
    'Members can no longer create repositories.': '成员不能再创建存储库。',
    'Organization administrators can now change this setting for individual organizations.': '组织管理员现在可以为各个组织单独更改此设置。',
    'Members can now create public, private, and internal repositories.': '成员现在可以创建公共、私有和内部存储库。',
    'Repository admins will not be able to invite outside collaborators.': '存储库管理员将无法邀请外部协作者。',
    'Enterprise owners only can now invite outside collaborators.': '现在只有企业所有者可以邀请外部协作者。',
    'Deploy key policy removed.': '已移除部署密钥策略。',
    'Your organizations may have repositories that use deploy keys. Disabling the policy may break existing workflows.':
      '组织中可能有存储库正在使用部署密钥。禁用此策略可能会导致现有工作流中断。',
    "View organizations' deploy key usage": '查看各组织的部署密钥使用情况',
    'Existing deploy keys in organization repositories will disabled.': '组织存储库中现有的部署密钥将被禁用。',
    'Existing deploy keys in organization repositories will be disabled.': '组织存储库中现有的部署密钥将被禁用。',
    'Organizations choose whether to allow members with admin permissions to change repository visibilities.':
      '由各组织决定是否允许有管理权限的成员更改存储库可见性。',
    'Organizations always allow members with admin permissions to change repository visibilities.':
      '组织始终允许有管理权限的成员更改存储库可见性。',
    'Organizations never allow members with admin permissions to change repository visibilities.':
      '组织从不允许有管理权限的成员更改存储库可见性。',
    'Members can change repository visibilities and this is enforced for this enterprise.': '此企业已强制允许成员更改存储库可见性。',
    'Policy removed for repository visibility change setting.': '已移除更改存储库可见性的策略。',
    'Members cannot change repository visibilities and this is enforced for this enterprise.': '此企业已强制禁止成员更改存储库可见性。',
    'Repository deletion': '删除存储库',
    'Organization administrators choose whether to allow repository deletes and transfers.': '由组织管理员决定是否允许删除和转移存储库。',
    'Members with admin permissions will be able to delete or transfer repositories.': '拥有管理权限的成员将能够删除或转移存储库。',
    'Update GitHub Codespaces settings?': '要更新 GitHub 代码空间设置吗？',
    'This will enable codespaces for all organizations.': '这将为所有组织启用代码空间。',
    'Your GitHub Codespaces access policy has been updated.': '已更新 GitHub 代码空间访问策略。',
    'Any codespaces associated with private or internal repositories in the unselected organizations will be deleted.':
      '未选中组织的私有或内部存储库所关联的代码空间都将被删除。',
    'All codespaces from internal and private repositories within your enterprise will be deleted.':
      '企业内所有内部和私有存储库的代码空间都将被删除。',
    'Evaluate this policy to trial policies and view insights': '评估此策略以试用策略并查看洞察',
    'Evaluate this policy to trial policies and viewinsights': '评估此策略以试用策略并查看洞察',
    'Organization targeting determines which repositories will be protected by this policy.': '组织范围决定此策略将保护哪些存储库。',
    'Require closed secret scanning alerts before merging': '合并前必须关闭机密扫描警报',
    'Which secret types should block merges.': '哪些机密类型应阻止合并。',
    'Custom patterns, Generic patterns': '自定义模式、通用模式',
    'Provider patterns, Custom patterns': '提供商模式、自定义模式',
    'Provider patterns, Custom patterns, Generic patterns': '提供商模式、自定义模式、通用模式',
    'Do not require workflows on creation': '创建时不要求运行工作流',
    'Filter organization': '筛选组织',
    'Back to runners': '返回运行器列表',
    "View organizations' repository visibility change policy": '查看组织的存储库可见性更改策略',
    'Organization members with admin permissions can change repository visibilities.': '具有管理员权限的组织成员可以更改存储库的可见性。',
    'Only organization owners can change repository visibilities.': '只有组织所有者可以更改存储库的可见性。',
    "View organizations' repository deletion and transfer policy": '查看组织的存储库删除和转移策略',
    'Organization members with admin permissions can delete or transfer repositories.': '具有管理员权限的组织成员可以删除或转移存储库。',
    'Only organization owners can delete or transfer repositories.': '只有组织所有者可以删除或转移存储库。',
    'Repository issue deletion': '删除存储库议题',
    "View organizations' issue deletion policy": '查看组织的议题删除策略',
    'Organization members with admin permissions can delete issues.': '具有管理员权限的组织成员可以删除议题。',
    'Only organization owners can delete issues.': '只有组织所有者可以删除议题。',
    'Repository branch renames': '重命名存储库分支',
    'If enabled, members with admin permissions for the repository will be able to rename branches targeted by enterprise-level rulesets, provided the new branch name is still covered by those same rulesets or the repository admin has bypass permission. If disabled, only enterprise owners can rename such branches.':
      '启用后，具有存储库管理员权限的成员可以重命名受企业级规则集约束的分支，前提是新分支名称仍受原有全部规则集约束，或该管理员有绕过权限。禁用后，只有企业所有者可以重命名这些分支。',
    'Repository admins can rename branches protected by enterprise rulesets, provided the new name preserves all ruleset coverage or the admin has bypass permission.':
      '如果新名称仍受原有全部规则集约束，或管理员有绕过权限，存储库管理员便可重命名受企业规则集保护的分支。',
    'Only enterprise owners can rename branches protected by enterprise rulesets.': '只有企业所有者可以重命名受企业规则集保护的分支。',
    'Organization members can create public repositories.': '组织成员可以创建公共存储库。',
    'Organization members can create private repositories.': '组织成员可以创建私有存储库。',
    'Internal repositories': '内部存储库',
    'Organization members can create internal repositories.': '组织成员可以创建内部存储库。',
    'Organization members cannot create repositories.': '组织成员不能创建存储库。',
    'Set organization access': '设置组织访问权限',
    'Selected organizations may control access to Codespaces': '选定的组织可以控制代码空间的访问权限',
    'Selected organizations won’t have access to Codespaces': '选定的组织将无法访问代码空间',
    'Allow enterprise actions and reusable workflows': '允许使用企业内部的操作和可复用工作流',
    '允许 enterprise 的操作和可复用工作流': '允许使用企业内部的操作和可复用工作流',
    '允許 enterprise 的動作和可重複使用的工作流程': '允许使用企业内部的操作和可复用工作流',
    'Allow enterprise, and select non-enterprise, actions and reusable workflows': '允许使用企业内部及选定的企业外部操作和可复用工作流',
    '允许 enterprise 的以及所选的非 enterprise 的操作和可复用工作流': '允许使用企业内部及选定的企业外部操作和可复用工作流',
    '允許 enterprise 以及選定的非 enterprise 動作和可重複使用的工作流程': '允许使用企业内部及选定的企业外部操作和可复用工作流',
    'Actions can be enabled for all organizations or only for specific organizations. If disabled, GitHub Actions cannot run.':
      '可以为所有组织或指定组织启用 GitHub 操作。若禁用，GitHub 操作将无法运行。',
    'Enable for all organizations': '为所有组织启用',
    'Enable for specific organizations': '为指定组织启用',
    'All organizations, including any created in the future, may use GitHub Actions.':
      '所有组织（包括今后创建的组织）都可以使用 GitHub 操作。',
    'All organizations, including any created inthe future, may use GitHub Actions.':
      '所有组织（包括今后创建的组织）都可以使用 GitHub 操作。',
    'All organizations, including any created in the future, may use GitHub Codespaces.':
      '所有组织（包括今后创建的组织）都可以使用 GitHub 代码空间。',
    'All organizations, including any created in the future, may use or create custom images.':
      '所有组织（包括今后创建的组织）都可以使用或创建自定义映像。',
    'Only specifically-selected organizations may use GitHub Actions.': '只有选定的组织可以使用 GitHub 操作。',
    'Enable for specific organizationsOnly specifically-selected organizations mayuse GitHub Actions.':
      '为指定组织启用。只有选定的组织可以使用 GitHub 操作。',
    'No organizations may use GitHub Actions.': '没有组织可以使用 GitHub 操作。',
    'Any action or reusable workflow defined in a repository within the enterprise can be used.':
      '可以使用企业内存储库中定义的任何操作或可复用工作流。',
    'Any action or reusable workflow that matches the specified criteria, plus those defined in a repository within the enterprise, can be used.':
      '可以使用符合指定条件的操作或可复用工作流，以及企业内存储库中定义的操作或工作流。',
    'Choose which organizations are allowed to self manage self-hosted runners at the repository level.':
      '选择哪些组织可以自行管理存储库级别的自托管运行器。',
    'Disable for all organizations': '对所有组织禁用',
    'Repository-level runners will be disabled across all organizations in your Enterprise.':
      '将在企业的所有组织中禁用存储库级别的运行器。',
    'Choose if organizations are allowed to use standard hosted runner labels. If disabled, hosted runners can only be accessed via a runner group.':
      '选择是否允许组织使用标准托管运行器标签。若禁用，只能通过运行器组访问托管运行器。',
    'Choose which organizations are allowed to create custom images to be assigned to runners.':
      '选择哪些组织可以创建自定义映像并将其分配给运行器。',
    'Only specifically-selected organizations may use or create custom images.': '只有选定的组织可以使用或创建自定义映像。',
    'Disabled for all organizations': '对所有组织禁用',
    'No organization may use or create custom images.': '没有组织可以使用或创建自定义映像。',
    'Custom images retention': '自定义映像保留期限',
    'Limits how many versions to store for every image. When this limit is exceeded, the oldest unused image version is deleted.':
      '限制每个映像保留的版本数。超出此限额时，将删除最早且未使用的映像版本。',
    'Sets how long unused image versions are retained. When this policy is enforced, image versions not used for more than the specified number of days are deleted.':
      '设置未使用映像版本的保留期限。强制实施此策略后，超过指定天数未使用的映像版本将被删除。',
    'Defines the maximum age for an image version. After this period, the image version will be disabled and will not be usable by runners.':
      '设置映像版本的最长存续时间。超过此期限后，该映像版本将被禁用，运行器也无法使用。',
    'Hosted compute cloud providers': '托管计算云提供商',
    'Choose whether jobs on GitHub-hosted runners in this enterprise run only on Azure, or may also run on other cloud providers GitHub uses for hosted compute. macOS runners are not affected.':
      '选择此企业中的 GitHub 托管运行器作业是仅在 Azure 上运行，还是也可以在 GitHub 用于托管计算的其他云提供商上运行。此设置不影响 macOS 运行器。',
    'Azure only': '仅限 Azure',
    'Hosted jobs run only on Azure': '托管作业仅在 Azure 上运行',
    'Multi-cloud': '多云',
    'Hosted jobs may run on any cloud provider GitHub uses, including Azure': '托管作业可以在 GitHub 使用的任何云提供商上运行，包括 Azure',
    'Hosted jobs may run on any cloud providerGitHub uses, including Azure': '托管作业可以在 GitHub 使用的任何云提供商上运行，包括 Azure',
    'Choose the default organization settings for checks, workflow runs, statuses, artifacts, and logs. Organizations can set a shorter duration, but not a longer one.':
      '为组织设置检查、工作流运行、状态、产物和日志的默认保留期限。组织只能缩短期限，不能延长。',
    'The maximum number of days checks, workflow runs, statuses, artifacts, and logs can be retained.':
      '检查、工作流运行、状态、产物和日志可保留的最长天数。',
    'All users that are not a member or owner of the repository and not a member of the organization will require approval to run workflows.':
      '非存储库成员或所有者且非组织成员的所有用户，都必须获得批准才能运行工作流。',
    'These settings apply to private and internal repositories. Organization and repository administrators will only be able to change the settings that are enabled here.':
      '这些设置适用于私有和内部存储库。组织和存储库管理员只能更改此处启用的设置。',
    'Choose the default permissions granted to the GITHUB_TOKEN when running workflows in this enterprise. You can specify more granular permissions in the workflow using YAML.':
      '选择此企业中的工作流运行时授予 GITHUB_TOKEN 的默认权限。你可以在工作流的 YAML 中指定更细化的权限。',
    'Organization and repository administrators will only be able to change the default permissions to a more restrictive setting.':
      '组织和存储库管理员只能将默认权限调整为限制更严格的设置。',
    'Host your own runners and customize the environment used to run jobs in your GitHub Actions workflows. Runners added to this enterprise can be used to process jobs in multiple repositories in your organizations.':
      '托管自己的运行器，并自定义 GitHub 操作工作流作业的运行环境。添加到此企业的运行器可用于处理组织中多个存储库的作业。',
    'Not available on Trial plans': '试用计划不提供此功能',
    'Control access to your runners by specifying the organizations that are able to use your shared enterprise runners. New runners will be automatically assigned to the default group if no other group is specified.':
      '指定哪些组织可以使用共享企业运行器，以控制运行器的访问权限。若未指定其他组，新运行器会自动分配到默认组。',
    'All organizations, excluding public repositories': '所有组织，不包括公共存储库',
    'Issuer claim': '颁发者声明',
    'Customize the issuer (iss) claim in the OIDC token, used to identify the token provider.':
      '自定义 OIDC 令牌中的颁发者 (iss) 声明，用于识别令牌提供商。',
    'Use enterprise-specific issuer URL': '使用企业专属颁发者 URL',
    "When enabled, the issuer URL will include your enterprise's slug.": '启用后，颁发者 URL 将包含企业代称。',
    'Save issuer claim': '保存颁发者声明',
    'Unaffiliated users': '未隶属组织的用户',
    'Members can become': '成员从所有组织中移除后可以成为',
    'unaffiliated users': '未隶属组织的用户',
    "when they're removed from all organizations. Choose whether to keep them in the enterprise or remove them completely.":
      '。你可以选择将这些用户保留在企业中或将其彻底移除。',
    'Remain in the enterprise': '保留在企业中',
    'Users stay in the enterprise as unaffiliated users when removed from all organizations.':
      '用户从所有组织中移除后，仍会作为未隶属组织的用户留在企业中。',
    'Remove from the enterprise': '从企业中移除',
    'Users are removed from the enterprise when removed from all organizations.': '用户从所有组织中移除后，也会从企业中移除。',
    'Remove unaffiliated users from the enterprise': '从企业中移除未隶属组织的用户',
    'Members losing organization membership will be removed from this enterprise. Any copilot licenses assigned to these members will also be removed.':
      '失去组织成员身份的成员将从此企业中移除。分配给这些成员的 Copilot 许可证也会一并移除。',
    'Are you sure you want to continue?': '确定要继续吗？',
    'Update policy': '更新策略',
    'Base permissions to the organizations’ repositories apply to all members and excludes outside collaborators. Since organization members can have permissions from multiple sources, members and collaborators who have been granted a higher level of access than the base permissions will retain their higher permission privileges.':
      '组织存储库的基本权限适用于所有成员，但不包括外部协作者。由于组织成员的权限可能来自多个来源，已获准高于基本权限的成员和协作者仍会保留较高权限。',
    'All organizations:': '所有组织：',
    'Organizations choose base repository permissions for their members.': '由组织选择成员的存储库基本权限。',
    'Organization members will only be able to clone and pull public and internal repositories.':
      '组织成员只能克隆和拉取公共及内部存储库。',
    'Organization members will be able to clone and pull all organization repositories.': '组织成员可以克隆和拉取组织中的所有存储库。',
    'Organization members will be able to clone, pull, and push all organization repositories.':
      '组织成员可以克隆、拉取和推送组织中的所有存储库。',
    'Organization members will be able to clone, pull, push, and add new collaborators to all organization repositories.':
      '组织成员可以克隆、拉取、推送组织中的所有存储库，并添加协作者。',
    'Organization members can clone and pull all organization repositories.': '组织成员可以克隆和拉取组织中的所有存储库。',
    'Organization members can clone, pull, and push all organization repositories.': '组织成员可以克隆、拉取和推送组织中的所有存储库。',
    'Organization members can clone, pull, push, and add new collaborators to all organization repositories.':
      '组织成员可以克隆、拉取、推送组织中的所有存储库，并添加协作者。',
    'Organization members with admin permissions can change project visibilities.': '具有管理员权限的组织成员可以更改项目的可见性。',
    'Organization members can fork private repositories.': '组织成员可以复刻私有存储库。',
    'Organization members can invite outside collaborators.': '组织成员可以邀请外部协作者。',
    'Organization members can only clone and pull public repositories.': '组织成员只能克隆和拉取公共存储库。',
    'Organization members can only fork public repositories.': '组织成员只能复刻公共存储库。',
    'Organization owners can choose whether to allow members to create repositories.': '组织所有者可以选择是否允许成员创建存储库。',
    'Organization owners are allowed to create their own network configurations in their organizations.':
      '允许组织所有者在自己的组织中创建网络配置。',
    'Organization owners cannot create their own network configurations and are restricted to using configurations created by the enterprise.':
      '组织所有者无法自行创建网络配置，只能使用企业创建的配置。',
    'Organizations always allow private and internal repositories to be forked.': '组织始终允许复刻私有和内部存储库。',
    'Organizations can set their own deploy keys policy. New organizations will have the policy disabled by default.':
      '组织可以自行设置部署密钥策略。新组织默认禁用此策略。',
    'Organizations choose whether to allow organization projects.': '由组织选择是否允许使用组织项目。',
    'Organizations choose whether to allow private and internal repositories to be forked.': '由组织选择是否允许复刻私有和内部存储库。',
    'Organizations choose whether to allow project admin members to change project visibility.':
      '由组织选择是否允许具有管理员权限的成员更改项目可见性。',
    'Organizations never allow private or internal repositories to be forked.': '组织始终禁止复刻私有和内部存储库。',
    'Organizations always allow project admin members to change project visibility.': '组织始终允许具有管理员权限的成员更改项目可见性。',
    'Organizations never allow project admin members to change project visibility.': '组织始终禁止具有管理员权限的成员更改项目可见性。',
    'Private repository forking': '私有存储库复刻',
    'Organization projects': '组织项目',
    "View organizations' base permissions policy": '查看组织基本权限策略',
    "View organizations' repository creation policy": '查看组织存储库创建策略',
    "View organizations' repository forking policy": '查看组织存储库复刻策略',
    "View organizations' outside collaborators policy": '查看组织外部协作者策略',
    'If enabled, members will be able to create repositories. Outside collaborators can never create repositories.':
      '启用后，成员可以创建存储库。外部协作者始终无法创建存储库。',
    'Members will not be able to create repositories.': '成员将无法创建存储库。',
    'Members can create repositories': '成员可以创建存储库',
    'Members will only be allowed to create the specified types of repositories.': '成员只能创建指定类型的存储库。',
    'If enabled, forking is allowed on all private and internal repositories belonging to this enterprise. If disabled, forking is forbidden on all private and internal repositories belonging to this enterprise.':
      '启用后，允许复刻此企业拥有的所有私有和内部存储库。禁用后，禁止复刻这些存储库。',
    'outside collaborators': '外部协作者',
    'Choose the default branch name for new repositories belonging to this enterprise. You might want to change the default name due to different workflows, or because your integrations still require “master” as the default branch name. You can always change the':
      '选择此企业中新建存储库的默认分支名称。你可能需要根据不同工作流，或因集成仍要求使用“master”作为默认分支名称而更改此名称。如有需要，',
    'Enforce across this enterprise': '在整个企业中强制执行',
    'default branch name': '默认分支名称',
    'on individual repositories.': '也可以随时为单个存储库另行设置。',
    'to repositories.': '加入存储库。',
    'Choose whether to enforce this default branch name across all organizations within this enterprise':
      '选择是否在此企业的所有组织中强制使用此默认分支名称',
    'Deploy keys use an SSH key to grant readonly or write access to a single repository. If you have a more complex project or want more fine-grain control over permissions, consider using a':
      '部署密钥使用 SSH 密钥授予对单个存储库的只读或写入权限。如果项目更复杂，或需要更精细地控制权限，可以考虑使用',
    'GitHub App': 'GitHub 应用',
    'instead. Please note that': '。请注意，',
    'deploy keys': '部署密钥',
    'are not protected by a passphrase and can be a security risk if your server is compromised.':
      '没有密码短语保护；如果服务器遭到入侵，可能会带来安全风险。',
    'Creating and using deploy keys is not possible for any repository owned by the enterprise. Cloning public repositories will be unaffected by this policy.':
      '企业拥有的任何存储库都无法创建或使用部署密钥。此策略不会影响克隆公共存储库。',
    'Deploy keys are allowed to be created and used within the enterprise.': '允许在企业中创建和使用部署密钥。',
    'Manage organization access to GitHub Codespaces': '管理组织对 GitHub 代码空间的访问权限',
    'Assign which organizations will have access to GitHub Codespaces inside your enterprise.':
      '指定企业中哪些组织可以访问 GitHub 代码空间。',
    'Only specifically-selected organizations and public repositories may use GitHub Codespaces.':
      '只有选定的组织和公共存储库可以使用 GitHub 代码空间。',
    'Only public repositories within this enterprise may use GitHub Codespaces.': '只有此企业中的公共存储库可以使用 GitHub 代码空间。',
    'Manage creation of network configurations for organizations': '管理组织网络配置的创建',
    'Projects policies': '项目策略',
    'Projects on GitHub help you organize and prioritize your work. You can create projects for specific feature work, comprehensive roadmaps, or even release checklists. These policy settings apply to all projects and for all organizations in this enterprise unless noted otherwise.':
      'GitHub 项目可帮助你组织并确定工作的优先级。你可以为特定功能、全面路线图或发布检查清单创建项目。除非另有说明，这些策略设置适用于此企业中所有组织的所有项目。',
    'If enabled, members are allowed to create projects for all organizations in this enterprise. Members can create projects to organize and track issues from any organization owned repository.':
      '启用后，成员可以为此企业中的所有组织创建项目，并整理和跟踪任一组织所拥有存储库中的议题。',
    'View your organizations’ current configurations': '查看组织当前的配置',
    "without the enterprise's policy.": '（不受企业策略约束）。',
    'the enterprise policy will override these values.': '企业策略将覆盖这些值。',
    'Organizations with organization projects enabled.': '已启用组织项目的组织。',
    'Organizations with organization projects disabled.': '已禁用组织项目的组织。',
    'Organizations always have organization projects enabled.': '组织始终启用组织项目。',
    'Organizations never have organization projects enabled.': '组织始终禁用组织项目。',
    'Project visibility change permission': '项目可见性更改权限',
    'If enabled, members with admin permissions on a project can make the project public or private in all organizations in this enterprise. If disabled, only organization owners can make the project public or private. All projects are created as private by default.':
      '启用后，拥有项目管理员权限的成员可以在此企业的所有组织中将项目设为公开或私有。禁用后，只有组织所有者可以更改项目的公开或私有状态。所有项目默认设为私有。',
    'Project visibility change': '项目可见性更改',
    'Only organization owners can change project visibilities.': '只有组织所有者可以更改项目可见性。',
    'Bypass Requests': '绕过请求',
    'Exclude managed-by': '排除管理者',
    'Exclude value-type': '排除属性类型',
    'Exclude required': '排除必填要求',
    'Has managed by': '具有管理者',
    'Has property type': '具有属性类型',
    'Has required': '具有必填要求',
    'Has organization': '具有组织'
  },
  regexp: [
    [/^Manage runner group (.+)$/, '管理运行器组 $1'],
    [/^(.+?)['’]s default branch name is already (\S+)\.$/, '$1 的默认分支名称已经是 $2。'],
    [/^(\d[\d,]*) organizations? selected$/, '已选择 $1 个组织'],
    [
      /^The base repository permission is set to "(No permission|Read|Write|Admin)" and is enforced for this enterprise\.$/,
      (_, role: string) => `此企业已强制将存储库基础权限设为“${basePermissions[role]}”。`
    ],
    [
      /^New repositories created in (.+?) will use (\S+) as their default branch\. Organizations will not be able to override this\.$/,
      '在 $1 中新建的存储库将使用 $2 作为默认分支。组织无法替代此设置。'
    ],
    [/^Are you sure you want to disable deploy keys for all organizations in (.+?)\?$/, '确定要为 $1 中的所有组织禁用部署密钥吗？'],

    [/^(?:Delete include of|删除包含项|刪除包含項目) Default$/, '删除包含项“默认分支”'],
    [/^(?:Delete include of|删除包含项|刪除包含項目) All branches$/, '删除包含项“所有分支”'],
    [
      /^Your organizations' cur{1,2}ent settings are shown below\. If you change this settings? to$/,
      '下方显示组织当前设置。如果将此设置更改为'
    ]
  ],
  inline: [
    [/^\{\}['’]s default branch name is already\{\}\.$/, '{} 的默认分支名称已经是 {}。'],
    [/^\{#\}organizations? selected$/, '{#} 个组织已选中'],
    [
      'New repositories created in {} will use {} as their default branch. Organizations will not be able to override this.',
      '在 {} 中新建的存储库将使用 {} 作为默认分支。组织无法替代此设置。'
    ],
    ['Are you sure you want to disable deploy keys for all organizations in {}?', '确定要为 {} 中的所有组织禁用部署密钥吗？']
  ]
} satisfies PageDictionary

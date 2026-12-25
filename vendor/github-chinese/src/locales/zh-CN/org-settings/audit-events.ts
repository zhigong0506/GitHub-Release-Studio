import type { PageDictionary } from '../../../core/types'

/** 审核日志令牌策略事件中的令牌类型 */
const TOKEN_KIND: Readonly<Record<string, string>> = {
  'personal access tokens (classic)': '个人访问令牌（经典）',
  'fine-grained personal access tokens': '精细个人访问令牌'
}
const TOKENS = '(personal access tokens \\(classic\\)|fine-grained personal access tokens)'

/** 令牌有效期事件末尾的「(Not exempting administrators)」 */
const EXEMPT: Readonly<Record<string, string>> = { 'Not exempting': '不豁免管理员', Exempting: '豁免管理员' }

/** 双因素要求事件的动作 */
const TWO_FACTOR_VERB: Readonly<Record<string, string>> = { removed: '移除了', cleared: '清除了', enabled: '启用了', disabled: '禁用了' }

/** Dependabot 规则事件中的规则名称（未收录的照原文） */
const DEPENDABOT_RULE: Readonly<Record<string, string>> = { 'Dismiss package malware alerts': '消除软件包恶意软件警报' }

/** 事件摘要中的动作，不作为可误中用户名或时间片段的短词条收录。 */
const CODESPACE_ACTION: Readonly<Record<string, string>> = { Created: '创建了', Started: '启动了', Stopped: '停止了', Deleted: '删除了' }
const BUDGET_ACTION: Readonly<Record<string, string>> = { created: '创建了', updated: '更新了', deleted: '删除了' }
/** 组织级项目基本角色的取值 */
const PROJECT_ROLE: Readonly<Record<string, string>> = {
  none: '无',
  project_reader: '项目读取者',
  project_writer: '项目写入者',
  project_admin: '项目管理员'
}

/**
 * 审核日志事件说明：组织审核日志（/organizations/<组织>/settings/audit-log）与个人安全日志（/settings/security-log）共用。
 * 事件说明被用户、存储库、组织等链接或 span 拆开，按行内句收录（槽位顺序不能调换）；槽位里的取值见 scoped。
 * 预算与超额策略按真实事件摘要整句翻译，避免动作和布尔值影响其他页面或原始日志字段。
 */
export default {
  static: {
    // 审核日志事件（无槽位）
    'Updated codespace access and security settings to disable access to all repositories':
      '将代码空间访问和安全设置更新为禁止访问所有存储库'
  },
  scoped: {
    'Copilot cloud agent has been enabled for': '已启用 Copilot 云端智能体 适用对象为',
    'by setube.': '操作人 setube。',
    'Filter events by country with': '按国家/地区筛选事件使用',
    'filter by author': '按作者筛选',
    'filter by token ID': '按令牌 ID 筛选',
    'flter by access token': '按访问令牌筛选',
    'filter by access token': '按访问令牌筛选',
    'Enforcement removed from': '已从以下位置移除强制实施',
    'updated to default configuration for all new repositories in': '已更新为以下组织所有新存储库的默认配置',
    'updated to default configuration for new public repositories in': '已更新为以下组织新建公共存储库的默认配置',
    'updated to default configuration for new private and internal repositories in': '已更新为以下组织新建私有和内部存储库的默认配置',
    // 事件槽位里的取值（read / write / private 由同页面类型的其他词条译出）
    'first-time contributors': '首次贡献者',
    'first-time contributors new to GitHub': 'GitHub 新用户中的首次贡献者',
    'users without write access': '没有写入权限的用户',
    'all outside collaborators': '所有外部协作者',
    'not set': '未设置',
    themselves: '自己',
    none: '无',
    'Personal access token (Classic)': '个人访问令牌（经典）',
    yourself: '你自己',
    admin: '管理员'
  },
  contextual: [
    [
      '.audit-log-details-cont > .actor-and-action + div .context:not(:has(a))',
      {
        'no entities': '无实体',
        'all entities': '所有实体',
        'no repositories': '无存储库',
        'selected repositories': '选定的存储库',
        'all repositories': '所有存储库',
        public: '公共',
        private: '私有',
        internal: '内部'
      }
    ],
    ['.audit-log-details-cont > .actor-and-action + div .context', { 'Agent Secrets': '智能体机密' }],
    // 动作与组织名分属两个 context 元素，不能把链接中的同名用户当成动作。
    ['.audit-log-details-cont > .actor-and-action + div > .context:first-child:not(:has(a))', { Prevented: '已禁止', Allowed: '已允许' }],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a[href*="action%3Aorg.set_actions_fork_pr_approvals_policy"]) > .actor-and-action + div > span.context:not(:has(a))',
      {
        'all outside collaborators': '所有外部协作者',
        'first-time contributors': '首次贡献者',
        'first-time contributors new to GitHub': 'GitHub 新用户中的首次贡献者',
        'users without write access': '没有写入权限的用户'
      }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a:is([href*="action%3Aorg.code_quality_entity_policy_update"], [href*="action%3Aorg.code_quality_access_policy_update"], [href*="action%3Arepo.code_quality_entity_policy_update"])) > .actor-and-action + div > span.context',
      { true: '是', false: '否' }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a[href*="action%3Arepo.set_fork_pr_workflows_policy"]) > .actor-and-action + div > span.context',
      { 'DISABLED.': '已禁用。', 'ENABLED.': '已启用。', DISABLED: '已禁用', ENABLED: '已启用' }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a[href*="action%3Aorg.update_repo_self_hosted_runners_policy"]) > .actor-and-action + div > span.context',
      { all: '全部', selected: '选定' }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a:is([href*="action%3Ahook.create"], [href*="action%3Ahook.config_changed"])) > .actor-and-action + div > span.context',
      {
        webhook: 'Web 钩子',
        push: '推送',
        'installation_target, meta, security_advisory': '安装目标、元数据、安全公告'
      }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a:is([href*="action%3Abilling.budget_create"], [href*="action%3Abilling.budget_update"], [href*="action%3Abilling.budget_delete"])) > .actor-and-action + div > span.context',
      { PreventFurtherUsage: '阻止继续使用', ProductPricing: '产品计费', BundlePricing: '组合计费' }
    ],
    ['.audit-log-details-cont > .actor-and-action + div', { in: '在' }],
    // 仅由详情表白名单处理器读取；字段值不能进入通用词典遍历。
    [
      '.entry-details-table th',
      {
        actor_type: '参与者类型',
        new_access: '新访问权限',
        old_access: '旧访问权限',
        config: '配置',
        events: '事件',
        hook_id: 'Web 钩子 ID',
        permissions: '权限',
        config_was: '原配置',
        business_id: '企业 ID',
        current_value: '当前值',
        previous_value: '原值',
        repository: '存储库',
        repository_id: '存储库 ID',
        explanation: '说明',
        repositories_removed: '移除的存储库',
        repositories_removed_names: '移除的存储库名称',
        repository_selection: '存储库选择范围',
        topic: '主题',
        request_category: '请求类别',
        application_client_id: '应用客户端 ID',
        emoji: '表情符号',
        limited_availability: '忙碌状态',
        message: '消息',
        limit: '限额',
        policy: '策略',
        updated_patterns: '已更新模式',
        updated_github_owned_allowed: '已更新允许 GitHub 所有的操作',
        updated_verified_allowed: '已更新允许已验证的操作',
        updated_allowed_types: '已更新允许的类型',
        updated_access_policy: '已更新访问策略',
        invitee: '受邀者',
        inviter: '邀请者',
        ruleset_conditions_updated: '已更新的规则集条件',
        ruleset_enforcement: '规则集实施状态',
        ruleset_id: '规则集 ID',
        ruleset_name: '规则集名称',
        ruleset_source_type: '规则集来源类型',
        previous_visibility: '原可见性',
        repositories_added: '添加的存储库',
        repositories_added_names: '添加的存储库名称',
        sandbox_id: '沙盒 ID',
        environment_name: '环境名称',
        key: '键',
        actor_ip: '参与者 IP',
        enforcement: '强制实施',
        security_configuration_name: '安全配置名称',
        default_for_new_private_repos: '新私有存储库的默认配置',
        default_for_new_public_repos: '新公共存储库的默认配置',
        security_configuration_code_scanning: '安全配置代码扫描',
        security_configuration_code_scanning_delegated_alert_dismissal: '安全配置代码扫描委派消除警报',
        security_configuration_code_security_sku_enabled: '安全配置代码安全产品已启用',
        security_configuration_created_at: '安全配置创建时间',
        security_configuration_dependabot_alerts: '安全配置 Dependabot 警报',
        security_configuration_dependabot_delegated_alert_dismissal: '安全配置 Dependabot 委派消除警报',
        security_configuration_dependabot_security_updates: '安全配置 Dependabot 安全更新',
        security_configuration_dependency_graph: '安全配置依赖项关系图',
        security_configuration_dependency_graph_autosubmit_action: '安全配置依赖项关系图自动提交操作',
        security_configuration_description: '安全配置说明',
        security_configuration_enable_ghas: '安全配置启用 GitHub 高级安全',
        security_configuration_id: '安全配置 ID',
        security_configuration_private_vulnerability_reporting: '安全配置专用漏洞报告',
        security_configuration_secret_protection_sku_enabled: '安全配置机密保护产品已启用',
        security_configuration_secret_scanning: '安全配置机密扫描',
        security_configuration_secret_scanning_delegated_alert_dismissal: '安全配置机密扫描委派消除警报',
        security_configuration_secret_scanning_delegated_bypass: '安全配置机密扫描委派绕过',
        security_configuration_secret_scanning_extended_metadata: '安全配置机密扫描扩展元数据',
        security_configuration_secret_scanning_generic_secrets: '安全配置通用机密扫描',
        security_configuration_secret_scanning_generic_secrets_push_protection: '安全配置通用机密推送保护',
        security_configuration_secret_scanning_non_provider_patterns: '安全配置非提供商模式机密扫描',
        security_configuration_secret_scanning_push_protection: '安全配置机密扫描推送保护',
        security_configuration_secret_scanning_validity_checks: '安全配置机密有效性检查',
        security_configuration_updated_at: '安全配置更新时间',
        actor_is_bot: '参与者是机器人',
        old_token_expiration: '原令牌有效期',
        programmatic_access_type: '编程访问类型',
        exempt_administrators: '豁免管理员',
        token_expiration: '令牌有效期',
        owner_type: '所有者类型',
        domain_name: '域名',
        property_name: '属性名称',
        property_type: '属性类型',
        network_configuration_id: '网络配置 ID',
        runner_group_allow_public: '运行器组允许公共存储库',
        runner_group_id: '运行器组 ID',
        runner_group_name: '运行器组名称',
        runner_group_restricted_to_workflows: '运行器组仅限指定工作流',
        runner_group_selected_workflow_refs: '运行器组选定的工作流引用',
        new_settings: '新设置',
        old_settings: '原设置',
        color: '颜色',
        description: '描述',
        issue_type_name: '议题类型名称',
        old_color: '原颜色',
        old_description: '原描述',
        old_enabled: '原启用状态',
        enabled: '已启用',
        old_issue_type_name: '原议题类型名称',
        enablement: '启用状态',
        business: '企业',
        default_value: '默认值',
        definition_id: '定义 ID',
        old_default_value: '原默认值',
        old_required: '原必填状态',
        old_values_editable_by: '原属性值编辑权限',
        required: '必填',
        values_editable_by: '属性值编辑权限',
        allowed_values: '允许的值',
        value_type: '值类型',
        new_policy: '新策略',
        old_policy: '原策略',
        old_login: '原登录名',
        old_permission: '原权限',
        permission: '权限',
        new_project_base_role: '新的项目基本角色',
        old_project_base_role: '原项目基本角色',
        reason: '原因',
        visibility: '可见性',
        blocked_user: '被阻止的用户',
        oauth_application: 'OAuth 应用',
        oauth_application_id: 'OAuth 应用 ID',
        alert_recipient_user_ids: '警报收件人用户 ID',
        exclude_cost_center_usage: '排除成本中心用量',
        default_workflow_permissions_value: '默认工作流权限',
        workflow_permission_can_approve_pr_value: '工作流可批准拉取请求',
        '@timestamp': '时间戳',
        _document_id: '文档 ID',
        action: '操作',
        actor: '参与者',
        actor_id: '参与者 ID',
        created_at: '创建时间',
        devcontainer_path: '开发容器路径',
        machine_type: '计算机类型',
        name: '名称',
        operation_type: '操作类型',
        org: '组织',
        owner: '所有者',
        public_repo: '公共存储库',
        pull_request_id: '拉取请求 ID',
        repo: '存储库',
        repo_id: '存储库 ID',
        request_access_security_header: '请求访问安全标头',
        request_id: '请求 ID',
        user: '用户',
        user_agent: '用户代理',
        user_id: '用户 ID',
        requested_permissions: '请求的权限',
        revoked_permissions: '撤销的权限',
        token_scopes: '令牌范围',
        uuid: '唯一标识符',
        status: '状态',
        target_amount: '目标金额',
        target_type: '目标类型',
        alert_enabled: '警报已启用',
        budget_limit_type: '预算限制类型',
        old_expires_at: '原过期时间',
        org_id: '组织 ID',
        customer_id: '客户 ID',
        expires_at: '过期时间',
        pricing_target_id: '计费目标 ID',
        pricing_target_type: '计费目标类型',
        origin_repository: '源存储库',
        hashed_token: '令牌哈希值',
        integration: '集成',
        token_id: '令牌 ID',
        target_id: '目标 ID',
        oauth_application_name: 'OAuth 应用名称'
      }
    ],
    [
      '.entry-details-table td',
      {
        user: '用户',
        Repository: '存储库',
        high: '最高',
        auto: '自适应',
        unset: '未设置',
        all: '全部',
        selected: '选定',
        public: '公共',
        private: '私有',
        internal: '内部',
        active: '已启用',
        evaluate: '评估',
        none: '无',
        not_set: '未设置',
        disabled: '已禁用',
        enabled: '已启用',
        'personal access tokens (classic)': '个人访问令牌（经典）',
        User: '用户',
        repository: '存储库',
        business: '企业',
        access: '访问',
        authentication: '身份验证',
        create: '创建',
        modify: '修改',
        remove: '移除',
        restore: '恢复',
        transfer: '转移',
        admin: '管理员',
        true: '是',
        false: '否',
        nil: '无',
        success: '成功',
        Repo: '存储库',
        CustomerResource: '客户资源',
        PreventFurtherUsage: '阻止继续使用',
        ProductPricing: '产品计费',
        BundlePricing: '组合计费',
        project_admin: '项目管理员',
        project_writer: '项目写入者',
        project_reader: '项目读取者',
        repo_archived: '存储库已存档',
        form: '表单',
        'installation_target, meta, security_advisory': '安装目标、元数据、安全公告',
        // 由计算机规格的数字槽位填充，普通文本不按这些片段拆译。
        '{} cores, {} GB RAM, {} GB storage': '{} 核心、{} GB 内存、{} GB 存储空间'
      }
    ]
  ],
  mergeText: ['.audit-log-details-cont > .actor-and-action + div'],
  regexp: [
    [
      /^Copilot cloud agent repository access updated to (enable|disable) access to (all|selected) repositories by ([\w-]+)\.$/,
      (_, action: string, scope: string, login: string) =>
        `${login} 已${action === 'enable' ? '启用' : '禁用'} Copilot 云端智能体对${scope === 'selected' ? '选定' : '所有'}存储库的访问权限。`
    ],
    [/^Updated (.+?) in (.+?) organization$/, '更新了 $1，所属组织为 $2'],
    [/^Created (.+?) in (.+?) organization$/, '创建了 $1，所属组织为 $2'],
    [
      /^(.+?) updated to default configuration for new public repositories in (.+?) organization$/,
      '$1 已更新为新建公共存储库的默认配置，适用于 $2 组织'
    ],
    [
      /^(.+?) updated to default configuration for new private and internal repositories in (.+?) organization$/,
      '$1 已更新为新建私有和内部存储库的默认配置，适用于 $2 组织'
    ],
    [
      /^(.+?) updated to default configuration for all new repositories in (.+?) organization$/,
      '$1 已更新为所有新存储库的默认配置，适用于 $2 组织'
    ],
    [/^Updated custom property ([\w.-]+)$/, '已更新自定义属性 $1'],
    [/^Added custom property ([\w.-]+) to OIDC token claims$/, '已将自定义属性 $1 添加到 OIDC 令牌声明'],
    // 无链接的事件整句；预算与超额策略通过 mergeText 合并 strong / span 后匹配。
    [
      /^(Created|Started|Stopped|Deleted) codespace for ([\w.-]+\/[\w.-]+)$/,
      (_: string, action: string, repository: string) => `${CODESPACE_ACTION[action] ?? action}以下存储库的代码空间 ${repository}`
    ],
    [/^Auth token refreshed and used in codespace on ([\w.-]+\/[\w.-]+)$/, '已刷新身份验证令牌并用于以下存储库的代码空间 $1'],
    [/^Deleted GitHub Pages site in ([\w.-]+\/[\w.-]+)$/, '删除了以下存储库的 GitHub 页面站点 $1'],
    [
      /^authorized permissions for codespaces for(?: (.*?))? :: requested = (\{.*\}) :: revoked = (\{.*\})$/,
      (_: string, target: string, requested: string, revoked: string) =>
        `为${target ? ` ${target} ` : ''}代码空间授权了权限 :: 请求 = ${requested} :: 撤销 = ${revoked}`
    ],
    [
      /^Budget was (created|updated|deleted) (?:with a limit of|to a new limit of) (\d[\d,]*(?:\.\d+)?) \(([^()]*)\)\.(?: Budget alerts (?:are|were) (enabled|disabled)\.)?$/,
      (_: string, action: string, limit: string, policy: string, alerts: string) =>
        `${BUDGET_ACTION[action] ?? action}预算，限额为 ${limit}${policy ? `（${policy === 'PreventFurtherUsage' ? '阻止继续使用' : policy}）` : ''}。${alerts ? `预算警报${alerts === 'enabled' ? '已启用' : '已禁用'}。` : ''}`
    ],
    [
      /^Overage policy was (true|false) for policy type (.+?) and name (.+?)\.$/,
      (_: string, enabled: string, type: string, name: string) =>
        `超额使用策略已设为${enabled === 'true' ? '开启' : '关闭'}，策略类型为${type === 'product' ? '产品' : type}，名称为${name === 'sandbox' ? '沙盒' : name}。`
    ]
  ],
  inline: [
    [
      /^(Created|Removed) runner group (\d+) for \{\}\. Name is "([^"]*)"\. Visibility is "(all|selected|private)"\. Allow public is "(true|false)"\. Restricted to workflows is "(true|false)"\.$/,
      (_, action: string, id: string, name: string, visibility: string, allow: string, restricted: string) =>
        `${action === 'Created' ? '已创建' : '已移除'}运行器组 ${id}，所属组织为 {}。名称为“${name}”。可见性为“${({ all: '全部', selected: '选定', private: '私有' } as Record<string, string>)[visibility]}”。允许公共存储库：${allow === 'true' ? '是' : '否'}。仅限指定工作流：${restricted === 'true' ? '是' : '否'}。`
    ],

    ['Copilot review effort default changed from {} to {} for the {} repository', 'Copilot 默认审查力度从 {} 更改为 {} 适用于 {} 存储库'],
    ['Set actions cache retention duration to {}.', '将操作缓存保留期限设置为 {}。'],
    ['Set actions cache storage limit to {}.', '将操作缓存存储限额设置为 {}。'],
    [/^Workflow unpinned (\d+) on \{\}$/, '取消置顶了工作流 $1 所属存储库为 {}'],
    [/^Workflow pinned (\d+) on \{\}$/, '置顶了工作流 $1 所属存储库为 {}'],
    [
      'Set policy to not require approval for private fork pull request workflows for {}.',
      '将 {} 的私有复刻拉取请求工作流策略设置为无需批准。'
    ],
    [
      'Updated allowed actions and workflows to local actions and workflows for {}',
      '将允许的操作和工作流更新为仅限本地操作和工作流 适用于 {}'
    ],
    ['Updated Actions access permissions from {} to all entities for {}', '将操作访问权限从 {} 更新为所有实体 适用于 {}'],
    ['Updated Actions access permissions from {} to no entities for {}', '将操作访问权限从 {} 更新为无实体 适用于 {}'],
    [
      'Updated Codespaces access to disabled on all internal and private repositories in {}',
      '已将所有内部和私有存储库的代码空间访问权限更新为已禁用 适用于 {}'
    ],
    ['Members can no longer view dependency insights in the {} organization.', '成员不能再查看 {} 组织中的依赖项洞察。'],
    ['Members can no longer delete or transfer repositories in the {} organization.', '成员不能再删除或转让 {} 组织中的存储库。'],
    ['Disabled members from changing repository visibilities in the {} organization.', '已禁止成员更改 {} 组织中的存储库可见性。'],
    [
      'Repository admins can no longer install GitHub Apps for their repositories in {}',
      '存储库管理员不能再为其存储库安装 GitHub 应用 适用于 {}'
    ],
    ['App access requests are now disabled for everyone in {}', '现已禁止所有人申请应用访问请求 适用于 {}'],
    ['App access requests are now limited to members only in {}', '应用访问请求现在仅限成员提出 适用于 {}'],
    ['Members can no longer publish public GitHub Pages in the {} organization.', '成员不能再发布 {} 组织中的公共 GitHub 页面。'],
    ['canceled invitation for {} to {}', '取消了向 {} 发出的邀请 所属存储库为 {}'],
    ['invited {} to {}', '邀请了 {} 加入 {}'],
    ['Transferred {} to {}', '将 {} 转移至 {}'],
    ['Added {} to the {} repository with write permission', '将 {} 添加到 {} 存储库并授予写入权限'],
    ['Changed {} from {} to {}', '将 {} 的可见性从 {} 更改为 {}'],
    ['Unblocked {} on the {} repository', '解除了对 {} 的阻止 所属存储库为 {}'],
    ['Deleted environment {}', '删除了环境 {}'],
    ['Removed secret {} for {}', '移除了机密 {} 所属环境为 {}'],
    ['Created a secret {} for {}', '创建了机密 {} 所属环境为 {}'],
    ['Updated the {} secret {}', '更新了 {} 中的机密 {}'],
    ['Created the {} secret {}', '创建了 {} 中的机密 {}'],
    [/^Removed the \{\} secret (COPILOT_MCP_[A-Z0-9_]+)$/, '移除了 {} 中的机密 $1'],
    ['Removed the {} secret {}', '移除了 {} 中的机密 {}'],
    ['Updated immutable releases settings policy from {} to {} for {}', '已将不可变发行版设置策略从 {} 更新为 {} 所属组织为 {}'],
    [
      /^Updated organization-wide project base role from (\w+) to (\w+) for \{\}$/,
      (_: string, from: string, to: string) =>
        `已将组织级项目基本角色从 ${PROJECT_ROLE[from] ?? from} 更改为 ${PROJECT_ROLE[to] ?? to}，适用于 {}`
    ],

    // 组织审核日志事件：组织名和配置名由链接或 span 单独承载，整句翻译以正确处理介词 in。
    ['Updated {} in {} organization', '更新了 {} 所属组织为 {}'],
    ['Created {} in {} organization', '创建了 {} 所属组织为 {}'],
    [
      '{} updated to default configuration for new public repositories in {} organization',
      '{} 已更新为新建公共存储库的默认配置 适用于 {} 组织'
    ],
    [
      '{} updated to default configuration for new private and internal repositories in {} organization',
      '{} 已更新为新建私有和内部存储库的默认配置 适用于 {} 组织'
    ],
    ['{} updated to default configuration for all new repositories in {} organization', '{} 已更新为所有新存储库的默认配置 适用于 {} 组织'],
    ['{} was removed as the default for new repositories in {} organization', '{} 已不再是 {} 组织中新建存储库的默认配置'],
    ['Updated default branch setting for new repositories in the {} organization to {}', '将 {} 组织中新建存储库的默认分支设置更新为 {}'],
    [
      '{} the creation of public, private, and internal repositories by members of the {} organization',
      '{} {} 组织的成员创建公共、私有和内部存储库'
    ],
    ['{} the creation of only public repositories by members of the {} organization', '{} {} 组织的成员仅创建公共存储库'],
    [
      'Prevented the creation of public, private, and internal repositories by members of the {} organization',
      '禁止 {} 组织的成员创建公共、私有和内部存储库'
    ],
    ['Prevented the creation of only public repositories by members of the {} organization', '禁止 {} 组织的成员仅创建公共存储库'],
    ['Allowed the creation of only public repositories by members of the {} organization', '允许 {} 组织的成员仅创建公共存储库'],
    ['Enabled forking of private repositories in the {} organization.', '已为 {} 组织启用私有存储库复刻。'],
    ['Disabled forking of private repositories in the {} organization.', '已为 {} 组织禁用私有存储库复刻。'],
    ['Disabled collaborators only interaction limit for the {} organization', '已为 {} 组织禁用仅限协作者的互动限制'],
    ['Enabled collaborators only interaction limit for the {} organization', '已为 {} 组织启用仅限协作者的互动限制'],
    ['Disabled contributors only interaction limit for the {} organization', '已为 {} 组织禁用仅限贡献者的互动限制'],
    ['Enabled contributors only interaction limit for the {} organization', '已为 {} 组织启用仅限贡献者的互动限制'],
    ['Disabled existing users interaction limit for the {} organization', '已为 {} 组织禁用仅限现有用户的互动限制'],
    ['Enabled existing users interaction limit for the {} organization', '已为 {} 组织启用仅限现有用户的互动限制'],
    [
      'Allowed the creation of only public and private repositories by members of the {} organization',
      '允许 {} 组织的成员仅创建公共和私有存储库'
    ],
    ['Removed themselves as a moderator for the {} organization', '已将自己从 {} 组织的版主中移除'],
    ['Added themselves as a moderator for the {} organization', '已将自己添加为 {} 组织的版主'],
    ['Unblocked {} from the {} organization', '将 {} 从 {} 组织中取消阻止'],
    ['Transferred the {} application into the {} organization from their account', '已将应用 {} 从其帐户转移至 {} 组织'],

    [
      /^Updated runner group (\d+) for \{\}\. Name is "([^"]*)"\. Visibility is "(all|selected|private)"\. Allow public is "(true|false)"\. Restricted to workflows is "(true|false)"\. Network configuration id is "([^"]*)"\.$/,
      (_, id: string, name: string, visibility: string, allow: string, restricted: string, network: string) =>
        '已更新运行器组 ' +
        id +
        '，所属组织为 {}。名称为“' +
        (name === 'Default' ? '默认' : name) +
        '”。可见性为“' +
        (visibility === 'all' ? '全部' : visibility === 'selected' ? '选定' : '私有') +
        '”。允许公共存储库：“' +
        (allow === 'true' ? '是' : '否') +
        '”。仅限指定工作流：“' +
        (restricted === 'true' ? '是' : '否') +
        '”。网络配置 ID 为“' +
        network +
        '”。'
    ],

    ['Updated the {} issue type in the {} organization.', '更新了议题类型 {}，所属组织为 {}。'],
    ['Created the {} issue type in the {} organization.', '创建了议题类型 {}，所属组织为 {}。'],
    ['Deleted the {} issue type in the {} organization.', '删除了议题类型 {}，所属组织为 {}。'],
    ['Deleted the label {}', '删除了标签 {}'],
    // 代码空间与页面站点：末尾链接后不一定有文本节点，译文全部放在链接前。
    ['Created codespace for {}', '创建了以下存储库的代码空间 {}'],
    ['Started codespace for {}', '启动了以下存储库的代码空间 {}'],
    ['Stopped codespace for {}', '停止了以下存储库的代码空间 {}'],
    ['Deleted codespace for {}', '删除了以下存储库的代码空间 {}'],
    ['Auth token refreshed and used in codespace on {}', '已刷新身份验证令牌并用于以下存储库的代码空间 {}'],
    ['Deleted GitHub Pages site in {}', '删除了以下存储库的 GitHub 页面站点 {}'],
    // 存储库、依赖项更新、源 IP 显示
    ['Renamed the repository {} to {}', '将存储库 {} 重命名为 {}'],
    ['Created the repository {}', '创建了存储库 {}'],
    ['Enabled GitHub Actions for {}', '为 {} 启用了 GitHub 操作'],
    ['Disabled dependency updates on self-hosted actions for {}', '为 {} 禁用了自托管操作的依赖项更新'],
    ['Enabled dependency updates on self-hosted actions for {}', '为 {} 启用了自托管操作的依赖项更新'],
    ['Disabled source ip disclosure for the {} organization.', '为 {} 组织禁用了源 IP 显示。'],
    ['Enabled source ip disclosure for the {} organization.', '为 {} 组织启用了源 IP 显示。'],
    // 令牌策略（开头的 <strong> 是参与者；有效期、访问限制见下方正则）
    [
      '{} requires now that fine-grained personal access token requests made by organization members are subject to administrator review',
      '{} 现在要求组织成员的精细个人访问令牌请求须经管理员审查'
    ],
    [
      '{} allows fine-grained personal access token requests made by organization members to no longer be subject to administrator review',
      '{} 已允许组织成员的精细个人访问令牌请求无需管理员审查'
    ],
    [
      new RegExp(`^\\{\\} unset ${TOKENS} expiration limit$`),
      (_: string, kind: string) => `{} 取消了${TOKEN_KIND[kind] ?? kind}的有效期限制`
    ],
    [
      new RegExp(`^\\{\\} set ${TOKENS} maximum lifetime to (\\d+) days? \\((Not exempting|Exempting) administrators\\)$`),
      (_: string, kind: string, days: string, exempt: string) =>
        `{} 将${TOKEN_KIND[kind] ?? kind}的最长有效期设为 ${days} 天（${EXEMPT[exempt] ?? exempt}）`
    ],
    [
      new RegExp(
        `^\\{\\} changed ${TOKENS} maximum lifetime from (\\d+) days? to (\\d+) days? \\((Not exempting|Exempting) administrators\\)$`
      ),
      (_: string, kind: string, from: string, to: string, exempt: string) =>
        `{} 将${TOKEN_KIND[kind] ?? kind}的最长有效期从 ${from} 天改为 ${to} 天（${EXEMPT[exempt] ?? exempt}）`
    ],
    [
      new RegExp(`^\\{\\} maximum lifetime for ${TOKENS} is (not )?exempting administrators now\\.$`),
      (_: string, kind: string, not: string) => `{} 已将${TOKEN_KIND[kind] ?? kind}的最长有效期设为${not ? '不' : ''}豁免管理员。`
    ],
    [
      new RegExp(`^\\{\\} has (permitted|restricted) access via ${TOKENS} to the organization$`),
      (_: string, verb: string, kind: string) => `{} 已${verb === 'permitted' ? '允许' : '限制'}通过${TOKEN_KIND[kind] ?? kind}访问组织`
    ],
    // 双因素要求（开头是参与者的登录名，纯文本）
    [
      /^([\w-]+) (removed|cleared|enabled) secure two-factor requirement for \{\} organization\.$/,
      (_: string, actor: string, verb: string) => `${actor} ${TWO_FACTOR_VERB[verb] ?? verb} {} 组织的安全双因素要求。`
    ],
    [
      /^([\w-]+) (enabled|disabled) two-factor authentication requirement for \{\} organization$/,
      (_: string, actor: string, verb: string) => `${actor} ${TWO_FACTOR_VERB[verb] ?? verb} {} 组织的双因素身份验证要求`
    ],
    // 第三方应用访问限制、集成、机密
    ['Enabled third-party application access restrictions for the {} organization', '为 {} 组织启用了第三方应用访问限制'],
    ['Disabled third-party application access restrictions for the {} organization', '为 {} 组织禁用了第三方应用访问限制'],
    ['Uninstalled the {} integration', '卸载了 {} 集成'],
    ['Installed the {} integration.', '安装了 {} 集成。'],
    ['Removed {} secret {} for {}', '移除了 {} 机密 {} 于 {}'],
    ['Created {} secret {} available to {} repositories for {}', '创建了 {} 机密 {} 可用于 {} 存储库 于 {}'],
    // 域（域名是纯文本）、部署密钥、推送保护的自定义消息、Dependabot 规则
    [/^Removed the ([\w.-]+) domain from the \{\} organization\.$/, '从 {} 组织中移除了域 $1。'],
    [/^Approved the ([\w.-]+) domain for the \{\} organization\.$/, '为 {} 组织批准了域 $1。'],
    [/^Added the ([\w.-]+) domain to the \{\} organization\.$/, '向 {} 组织添加了域 $1。'],
    [/^Verified the ([\w.-]+) domain for the \{\} organization\.$/, '为 {} 组织验证了域 $1。'],
    [
      'Members can now create and use deploy keys to repositories in the {} organization.',
      '成员现在可以为 {} 组织中的存储库创建和使用部署密钥。'
    ],
    [
      'Updated the custom message to display when GitHub detects and blocks a secret {}',
      '为 {} 更新了 GitHub 检测并阻止机密时显示的自定义消息'
    ],
    [
      'Enabled the custom message to display when GitHub detects and blocks a secret {}',
      '为 {} 启用了 GitHub 检测并阻止机密时显示的自定义消息'
    ],
    [
      'Disabled the custom message to display when GitHub detects and blocks a secret {}',
      '为 {} 禁用了 GitHub 检测并阻止机密时显示的自定义消息'
    ],
    [
      /^Force (enabled|disabled) Dependabot rule "([^"]+)" for \{\}$/,
      (_: string, verb: string, rule: string) =>
        `为 {} 强制${verb === 'enabled' ? '启用' : '禁用'}了 Dependabot 规则“${DEPENDABOT_RULE[rule] ?? rule}”`
    ],
    // Web 钩子、操作策略
    ['Installed {} for {} with {} events', '安装了 {} 于 {} 并订阅 {} 事件'],
    ['Uninstalled {} for {}', '卸载了 {} 于 {}'],
    ['Set policy to default workflow token can create or approve PR to true for {}', '为 {} 允许默认工作流令牌创建或批准拉取请求'],
    ['Set policy to default workflow token permission to write for {}', '为 {} 将默认工作流令牌权限策略设为读写'],
    ['Updated Code Quality entity policy to {} for {}', '已将代码质量实体策略设为 {} 适用对象为 {}'],
    // 真实页面里 true/false 与审批策略取值是普通文本，不是元素槽位。
    ['Updated Code Quality entity policy to true for {}', '已将代码质量实体策略设为是 适用对象为 {}'],
    ['Updated Code Quality entity policy to false for {}', '已将代码质量实体策略设为否 适用对象为 {}'],
    [
      'Set policy to require approval for private fork pull request workflows from {} for {}.',
      '将策略设为来自 {} 的私有复刻拉取请求工作流需经批准，适用于 {}。'
    ],
    [
      'Set policy to require approval for fork pull request workflows from {} for {}.',
      '将策略设为来自 {} 的复刻拉取请求工作流需经批准，适用于 {}。'
    ],
    [
      'Set policy to require approval for private fork pull request workflows from all outside collaborators for {}.',
      '将策略设为来自所有外部协作者的私有复刻拉取请求工作流需经批准，适用于 {}。'
    ],
    [
      'Set policy to require approval for fork pull request workflows from all outside collaborators for {}.',
      '将策略设为来自所有外部协作者的复刻拉取请求工作流需经批准，适用于 {}。'
    ],
    [
      'Set policy to require approval for private fork pull request workflows from first-time contributors for {}.',
      '将策略设为来自首次贡献者的私有复刻拉取请求工作流需经批准，适用于 {}。'
    ],
    [
      'Set policy to require approval for fork pull request workflows from first-time contributors for {}.',
      '将策略设为来自首次贡献者的复刻拉取请求工作流需经批准，适用于 {}。'
    ],
    [
      'Set policy to require approval for fork pull request workflows from first-time contributors new to GitHub for {}.',
      '将策略设为来自 GitHub 新用户中的首次贡献者的复刻拉取请求工作流需经批准，适用于 {}。'
    ],
    ['Set fork pull request workflows policy to {}', '将复刻拉取请求工作流策略设为 {}'],
    ['Set artifact and log retention duration to {}', '将产物和日志保留期限设为 {}'],
    ['Updated list of allowed actions and workflows for {}', '为 {} 更新了允许的操作和工作流列表'],
    [
      'Updated allowed select actions and workflows to allow actions created by GitHub and allow verified actions for {}',
      '为 {} 将允许的选定操作和工作流更新为允许 GitHub 创建的操作和经过验证的操作'
    ],
    ['Updated allowed actions and workflows to all actions and workflows for {}', '为 {} 将允许的操作和工作流更新为所有操作和工作流'],
    [
      'Updated the repo-level self-hosted runners policy from {} entities to {} entities',
      '将存储库级自托管运行器策略从 {} 实体更新为 {} 实体'
    ],
    // Copilot 代码审查、项目、代码空间、自定义属性
    ['Copilot review effort default changed from {} to {} for the {} organization', 'Copilot 审查强度默认值从 {} 更改为 {} 于 {} 组织'],
    ['Created project {} in {}', '创建了项目 {} 于 {}'],
    ['Closed project {} in {}', '关闭了项目 {} 于 {}'],
    ['Reopened project {} in {}', '重新打开了项目 {} 于 {}'],
    ['Created a view in project {} in {}', '为项目 {} 创建了视图 于 {}'],
    ['Created a field in project {} in {}', '为项目 {} 创建了字段 于 {}'],
    ['Deleted a field in project {} in {}', '删除了项目 {} 的字段 于 {}'],
    [
      'Updated Codespaces access to all members and collaborators on all internal and private repositories in {}',
      '将 {} 中代码空间的访问权限更新为所有内部和私有存储库的所有成员和协作者'
    ],
    [
      'Updated Codespaces access to all members on all internal and private repositories in {}',
      '将 {} 中代码空间的访问权限更新为所有内部和私有存储库的所有成员'
    ],
    [
      'Updated Codespaces access to selected users on all internal and private repositories in {}',
      '将 {} 中代码空间的访问权限更新为所有内部和私有存储库的选定用户'
    ],
    ['Allowed themselves to use Codespaces for the {} organization', '允许自己在 {} 组织中使用代码空间'],
    ['Stopped allowing themselves to use Codespaces for the {} organization', '不再允许自己在 {} 组织中使用代码空间'],
    ['Created custom property {}', '创建了自定义属性 {}'],
    ['Deleted custom property {}', '删除了自定义属性 {}'],
    ['Updated custom property {}', '已更新自定义属性 {}'],
    ['Added custom property {} to OIDC token claims', '已将自定义属性 {} 添加到 OIDC 令牌声明'],
    // 成员权限、版主、组织角色（槽位：成员或团队、角色、组织）
    ['Added themselves as a moderator for the {} organization', '将自己添加为 {} 组织的版主'],
    ['Removed themselves as a moderator for the {} organization', '将自己从 {} 组织的版主中移除'],
    ['Members can now delete issues in the {} organization.', '成员现在可以删除 {} 组织中的议题。'],
    ['Members can no longer delete issues in the {} organization.', '成员不能再删除 {} 组织中的议题。'],
    ['Members cannot create new teams for the {} organization.', '成员不能为 {} 组织创建新团队。'],
    [
      'Repository admins can now install GitHub Apps on their repositories in {}',
      '{} 中的存储库管理员现在可以在其存储库上安装 GitHub 应用'
    ],
    ['App access requests are now allowed for members and outside collaborators in {}', '{} 中的成员和外部协作者现在可以提出应用访问请求'],
    ['Members can no longer publish private GitHub Pages in the {} organization.', '成员不能再发布 {} 组织中的私有 GitHub 页面。'],
    ['Disabled forking of private repositories in the {} organization.', '禁用了 {} 组织中私有存储库的复刻。'],
    [
      '{} the creation of only public and private repositories by members of the {} organization',
      '{} {} 组织的成员仅可创建公共和私有存储库'
    ],
    ['{} the creation of only internal repositories by members of the {} organization', '{} {} 组织的成员仅创建内部存储库'],
    [
      '{} the creation of only public and internal repositories by members of the {} organization',
      '{} {} 组织的成员仅创建公共和内部存储库'
    ],
    ['{} members to invite outside collaborators to repositories in the {} organization', '{} {} 组织的成员邀请外部协作者加入存储库'],
    [
      'Only users with at least triage access to repositories in the {} organization can create new discussions in those repositories.',
      '只有至少拥有 {} 组织中存储库分类权限的用户才能在这些存储库中创建新讨论。'
    ],
    [
      'Changed the base repository permission setting from {} to {} for the {} organization.',
      '将基本存储库权限设置从 {} 更改为 {}，适用于 {} 组织。'
    ],
    ['assigned {} to the {} organization role in the {} organization', '将 {} 分配到 {} 组织角色 于 {} 组织'],
    ['assigned the {} team to the {} organization role in the {} organization', '将 {} 团队分配到 {} 组织角色 于 {} 组织'],
    ['unassigned {} from the {} organization role in the {} organization', '将 {} 从 {} 组织角色中取消分配 于 {} 组织'],
    ['unassigned the {} team from the {} organization role in the {} organization', '将 {} 团队从 {} 组织角色中取消分配 于 {} 组织'],
    // 分支保护（第一个槽位是分支名称模式）
    ['Enabled branch protection for {} on {}', '为 {} 启用了分支保护 于 {}'],
    ['Disabled branch protection for {} on {}', '为 {} 禁用了分支保护 于 {}'],
    // 审核日志事件说明（槽位顺序不能调换）
    ['Added themselves to the {} team', '将自己添加到 {} 团队'],
    ['Created the team {}', '创建了团队 {}'],
    ['Renamed organization from {} to {}', '将组织从 {} 重命名为 {}'],
    ['Created the ruleset {} in {}', '创建了规则集 {} 于 {}'],
    ['Updated Codespaces ownership to User in {}', '将代码空间所有权更新为用户 适用于 {}'],
    ['Updated Codespaces ownership to Organization in {}', '将代码空间所有权更新为组织 适用于 {}'],
    ['Created the {} organization', '创建了 {} 组织'],
    ['Added themselves to the {} organization with {} permission', '将自己添加到 {} 组织并获得 {} 权限'],
    ['Created the label {}', '创建了标签 {}'],
    ['Set policy to default workflow token permission to read for {}', '为 {} 将默认工作流令牌权限策略设为只读'],
    ['Set policy to default workflow token can create or approve PR to false for {}', '为 {} 禁止默认工作流令牌创建或批准拉取请求'],
    [
      'Members can no longer create and use deploy keys to repositories in the {} organization.',
      '成员不能再为 {} 组织中的存储库创建和使用部署密钥。'
    ],
    // 个人安全日志：被用户、应用、企业链接拆开的事件描述
    ['Blocked user {}', '阻止了用户 {}'],
    ['Unblocked user {}', '取消阻止了用户 {}'],
    ['Removed authorization for OAuth application {}', '移除了 OAuth 应用 {} 的授权'],
    ['Added {} as an owner of the {} enterprise', '将 {} 添加为 {} 企业的所有者'],
    ['{} added payment details to the {} enterprise', '{} 向 {} 企业添加了付款详细信息'],
    ['Marketplace listing {} was sent back to draft state', '市场上架项 {} 已退回草稿状态'],
    // 存储库主题、合并设置、机密（「via the API」：通过 API 进行的操作）
    ['Added {} to the {} repository', '将 {} 添加到 {} 存储库'],
    ['Removed {} from the {} repository', '将 {} 从 {} 存储库中移除'],
    ['Allowed {} on the {} repository', '允许了 {} 于 {} 存储库'],
    ['Blocked {} on the {} repository', '阻止了 {} 于 {} 存储库'],
    ['Changed {} on the {} repository', '更改了 {} 于 {} 存储库'],
    ['Created a secret for {} via the API', '通过 API 为 {} 创建了机密'],
    ['Created environment {} via the API', '通过 API 创建了环境 {}'],
    [
      'Created a deployment branch protection rule for {} via the API . The environment can only deploy in branches matching a branch policy pattern.',
      '通过 API 为 {} 创建了部署分支保护规则。该环境只能部署到与分支策略模式匹配的分支。'
    ],
    ['Deleted the ruleset {} in {}', '删除了规则集 {} 于 {}'],
    ['Updated the ruleset {} in {}', '更新了规则集 {} 于 {}'],
    // OAuth 授权与令牌（槽位里的令牌类型见 scoped）
    ['Created authorization for personal access token with {} scope(s)', '创建了具有 {} 作用域的个人访问令牌授权'],
    ['Created authorization for OAuth application {} with {} scope(s)', '为 OAuth 应用 {} 创建了具有 {} 作用域的授权'],
    ['Removed authorization for OAuth application was marked as stale {}', '移除了已标记为过时的 OAuth 应用 {} 的授权'],
    ['Created a {} token for {} ending in {}.', '创建了 {} 所有者为 {} 尾号为 {}。'],
    ['Regenerated a {} token for {} ending in {}.', '重新生成了 {} 所有者为 {} 尾号为 {}。'],
    ['Updated a {} token for {} ending in {}.', '更新了 {} 所有者为 {} 尾号为 {}。'],
    ['Revoked a {} token for {} ending in {}.', '撤销了 {} 所有者为 {} 尾号为 {}。'],
    // 精细令牌的访问权限（令牌名在引号里，是纯文本）
    [
      /^\{\} has revoked access to resources owned by yourself for the personal access token "(.+)"$/,
      '{} 已撤销个人访问令牌“$1”对你拥有的资源的访问权限'
    ],
    [
      /^\{\} has granted the personal access token "(.+)" access to resources owned by yourself$/,
      '{} 已授予个人访问令牌“$1”对你拥有的资源的访问权限'
    ],
    [/^\{\} requested access for "(.+)" on resources owned by \{\}$/, '{} 为“$1”请求了对 {} 拥有的资源的访问权限'],
    // 应用的安装、存储库访问
    ['Suspended the {} integration', '暂停了 {} 集成'],
    ['Unsuspended the {} integration', '取消暂停了 {} 集成'],
    ['Added the following repositories to the {} integration: {}', '已将以下存储库添加到 {} 集成：{}'],
    ['Added the following repositories to the {} integration via the API: {}', '已通过 API 将以下存储库添加到 {} 集成：{}'],
    ['Removed the following repositories from the {} integration: {}', '已将以下存储库移出 {} 集成：{}'],
    ['Removed the following repositories from the {} integration via the API: {}', '已通过 API 将以下存储库移出 {} 集成：{}'],
    // 开发人员设置：OAuth 应用、GitHub 应用（integration）
    ['Created the {} application', '创建了 {} 应用'],
    ['Updated the {} application', '更新了 {} 应用'],
    ['Deleted the {} application', '删除了 {} 应用'],
    ['Generated a new client secret for the {} application', '为 {} 应用生成了新的客户端密钥'],
    ['Removed a client secret for the {} application', '移除了 {} 应用的客户端密钥'],
    ['Revoked {} for the {} application', '撤销了 {} 于 {} 应用'],
    ['Enabled token expiration for the {} application', '为 {} 应用启用了令牌过期'],
    ['Disabled token expiration for the {} application', '为 {} 应用禁用了令牌过期'],
    ['Created the {} integration', '创建了 {} 集成'],
    ['Updated the {} integration', '更新了 {} 集成'],
    ['Deleted the {} integration', '删除了 {} 集成'],
    ['Generated a new client secret for the {} integration', '为 {} 集成生成了新的客户端密钥'],
    ['Removed a client secret for the {} integration', '移除了 {} 集成的客户端密钥'],
    ['Revoked {} for the {} integration', '撤销了 {} 于 {} 集成'],
    // 应用的 Web 钩子：应用名是纯文本（组织的 Web 钩子见上方，组织名是链接）
    ['Installed {} with {} events', '安装了 {} 并订阅 {} 事件'],
    [/^Installed \{\} for (.+) with \{\} events$/, '安装了 {} 于 $1 并订阅 {} 事件'],
    [/^Uninstalled \{\} for (.+)$/, '卸载了 {} 于 $1'],
    ['Updated {} configuration for {}', '更新了 {} 配置 于 {}'],
    [/^Updated \{\} configuration for (.+)$/, '更新了 {} 配置 于 $1'],
    ['Updated {} events for {} from {} to {}', '更新了 {} 事件 于 {} 从 {} 改为 {}'],
    [/^Updated \{\} events for (.+) from \{\} to \{\}$/, '更新了 {} 事件 于 $1 从 {} 改为 {}'],
    // 公钥：第二个槽位是指纹段落
    ['Created public key {} {}', '创建了公钥 {} {}'],
    ['Deleted public key {} {}', '删除了公钥 {} {}'],
    ['Verify public key {} {}', '验证了公钥 {} {}'],
    [
      'Verify public key failed for {} key is invalid. You must supply a key in OpenSSH public key format {}',
      '公钥 {} 验证失败，密钥无效。必须提供 OpenSSH 公钥格式的密钥 {}'
    ],
    // 市场协议与上架项、赞助、存储库社交预览图
    ['Signed {} version {}', '签署了 {} {} 版'],
    ['Created draft Marketplace listing {} in the “{}” category', '创建了草稿市场上架项 {}，类别为“{}”'],
    ['`.github/FUNDING.yml` file changed on {} repository.', '更改了 {} 存储库的 `.github/FUNDING.yml` 文件。'],
    [/^Uploaded image “(.+)” to represent \{\}$/, '上传了代表 {} 的图片“$1”']
  ]
} satisfies PageDictionary

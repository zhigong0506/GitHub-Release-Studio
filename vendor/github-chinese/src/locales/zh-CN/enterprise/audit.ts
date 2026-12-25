import type { PageDictionary } from '../../../core/types'

/** 企业审核日志、流式传输和事件保留期限。 */
export default {
  ignore: [
    '.audit-log-details-cont > .actor-and-action + div a:not([href*="/settings/hooks/"])',
    '.audit-log-details-cont:has(a[href*="action%3Aorg.add_member"]) > .actor-and-action + div > span.context:not(:last-child)',
    '.audit-log-details-cont:not(:has(> .actor-and-action .audit-type a:is([href*="action%3Ateam.update_repository_permission"], [href*="action%3Abusiness.update_default_repository_permission"], [href*="action%3Abusiness.update_unaffiliated_users_policy"], [href*="action%3Aorg.advanced_security_entity_policy_update"], [href*="action%3Abusiness.update_member_repository_creation_permission"], [href*="action%3Arepo.change_merge_setting"], [href*="action%3Aorg.add_member"], [href*="action%3Adependabot_repository_access.default_access_level_updated"], [href*="action%3Aorg.update_immutable_releases_settings_policy"], [href*="action%3Aorg.update_member_repository_creation_permission"], [href*="action%3Aorg.update_member_repository_invitation_permission"], [href*="action%3Aorg.update_default_repository_permission"], [href*="action%3Aorg.update_actions_settings"], [href*="action%3Acopilot.code_review_effort_default_changed"], [href*="action%3Arepo.set_fork_pr_workflows_policy"], [href*="action%3Arepo.update_actions_settings"], [href*="action%3Ahook.create"], [href*="action%3Ahook.config_changed"], [href*="action%3Aorg.update_repo_self_hosted_runners_policy"], [href*="action%3Acopilot.swe_agent_repo_enablement_updated"], [href*="action%3Abilling.budget_create"], [href*="action%3Abilling.budget_update"], [href*="action%3Abilling.budget_delete"]))) > .actor-and-action + div > span.context:not(:has(a, code))'
  ],
  scoped: {
    'Log streaming': '日志流式传输',
    'Configure audit log streaming': '配置审核日志流式传输',
    'Set up streaming of audit data from GitHub to an external database management system like Splunk or Azure Event Hubs.':
      '将 GitHub 审核数据以流式传输方式发送到 Splunk 或 Azure 事件中心等外部数据库管理系统。',
    'Configure stream': '配置数据流',
    'Azure Blob Storage': 'Azure Blob 存储',
    'Azure Event Hubs': 'Azure 事件中心',
    'Google Cloud Storage': 'Google 云存储',
    "Enabling will allow you to view IP addresses of current members for enterprise and organization audit log events. As this feature makes your users' IP addresses automatically available, you should review this change with your legal team to determine whether any user notification is required.":
      '启用后 你可以在企业和组织的审核日志事件中查看当前成员的 IP 地址。由于此功能会自动提供用户的 IP 地址 请与法务团队评估此更改 确定是否需要通知用户。',
    'API Requests': 'API 请求',
    'Enable API Request Events': '启用 API 请求事件',
    'GitHub System': 'GitHub 系统'
  },
  contextual: [
    [
      '.entry-details-table td > strong',
      {
        'members:': '成员：',
        'actions:': '操作：',
        'checks:': '检查：',
        'contents:': '内容：',
        'issues:': '议题：',
        'metadata:': '元数据：',
        'packages:': '软件包：',
        'pull_requests:': '拉取请求：',
        'statuses:': '状态：',
        'vulnerability_alerts:': '漏洞警报：',
        'workflows:': '工作流：',
        'pull:': '拉取：',
        'push:': '推送：',
        'admin:': '管理员：',
        'triage:': '分类：',
        'maintain:': '维护：',
        'url:': 'URL：',
        'content_type:': '内容类型：',
        'insecure_ssl:': '不安全 SSL：'
      }
    ],
    [
      '.audit-log-details-cont:has(a[href*="action%3Aorg.add_member"]) > .actor-and-action + div > span.context:last-child',
      { admin: '管理员', member: '成员' }
    ],
    [
      '.audit-log-details-cont:has(a[href*="action%3Adependabot_repository_access.default_access_level_updated"]) > .actor-and-action + div > span.context:not(:has(a))',
      { public: '公共', internal: '内部', 'public and internal': '公共和内部' }
    ],
    [
      '.audit-log-details-cont:has(.audit-type a[href*="action%3Aenterprise_announcement.create"]) > .actor-and-action + div > code',
      { true: '是', false: '否', none: '无' }
    ],
    ['.audit-log-details-cont > .actor-and-action + div > span.context:has(> a)', { organization: '组织' }],

    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a[href*="action%3Arepo.change_merge_setting"]) > .actor-and-action + div > span.context',
      { 'a merge setting': '一项合并设置' }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a[href*="action%3Apublic_key.verification_failure"]) > .actor-and-action + div > p strong',
      { Fingerprint: '指纹' }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a:is([href*="action%3Abusiness.update_member_repository_creation_permission"])) > .actor-and-action + div > span.context:first-child',
      { Allowed: '允许', Prevented: '禁止' }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a:is([href*="action%3Aorg.code_quality_entity_policy_update"], [href*="action%3Aorg.code_quality_access_policy_update"], [href*="action%3Arepo.code_quality_entity_policy_update"])) > .actor-and-action + div > span.context',
      { true: '是', false: '否' }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a:is([href*="action%3Ateam.update_repository_permission"], [href*="action%3Abusiness.update_default_repository_permission"], [href*="action%3Abusiness.update_unaffiliated_users_policy"], [href*="action%3Aorg.advanced_security_entity_policy_update"], [href*="action%3Aorg.update_default_repository_permission"])) > .actor-and-action + div > span.context',
      {
        write: '写入',
        read: '读取',
        maintain: '维护',
        moderate: '调解',
        triage: '分类',
        enterprise: '企业',
        default: '默认',
        extended: '扩展',
        remote: '远程',
        remote_and_local: '远程和本地',
        mixed: '混合',
        'custom-pattern-backfill': '自定义模式回填',
        MemexProject: '项目',
        stay_in_enterprise: '保留在企业中',
        remove_from_enterprise: '从企业中移除',
        all: '全部',
        none: '无',
        code_security_only: '仅代码安全',
        secret_protection_only: '仅机密保护',
        admin: '管理员'
      }
    ],
    [
      '.audit-log-details-cont:has(> .actor-and-action .audit-type a:is([href*="action%3Aip_allow_list_entry.create"], [href*="action%3Aip_allow_list_entry.destroy"], [href*="action%3Aip_allow_list_entry.update"])) > .actor-and-action + div > span.context:last-child > code',
      { active: '已启用', inactive: '已禁用' }
    ],
    [
      '.audit-log-details-cont > .actor-and-action + div',
      {
        'Modified the org-level custom pattern': '已修改组织级自定义模式',
        'in the': '位于',
        Canceled: '已取消',
        '’s invitation to the': '的邀请加入',
        'organization as member': '组织的成员',
        'were created': '已创建',
        'organization with': '组织并授予',
        permission: '权限',
        'Updated repositories that Dependabot can access': '已更新 Dependabot 可以访问的存储库',
        'Repositories were automatically added to the': '存储库已自动添加到',
        'integration.': '集成。',
        The: '该',
        'app was installed automatically.': '应用已自动安装。',
        'Created an SSH certificate authority for the': '已创建 SSH 证书颁发机构 组织为',
        'Deleted an SSH certificate authority from the': '已删除 SSH 证书颁发机构 企业为',
        'with fingerprint': '指纹为',
        'Disabled the SSH certificate requirement for Git authentication for': '已禁用 Git 身份验证的 SSH 证书要求 组织为',
        'Enabled the SSH certificate requirement for Git authentication for': '已启用 Git 身份验证的 SSH 证书要求 组织为',
        'Copilot cloud agent has been enabled for': '已启用 Copilot 云端智能体 适用对象为',
        'Copilot cloud agent has been disabled for': '已禁用 Copilot 云端智能体 适用对象为',
        'Enabled the push protection for the repo-level custom pattern': '已启用存储库级自定义模式的推送保护',
        'Disabled the push protection for the repo-level custom pattern': '已禁用存储库级自定义模式的推送保护',
        'Published the repo-level custom pattern': '已发布存储库级自定义模式',
        'Modified the repo-level custom pattern': '已修改存储库级自定义模式',
        'Created the repo-level custom pattern': '已创建存储库级自定义模式',
        'A secret scanning scan was completed for': '已完成机密扫描 存储库为',
        'Updated default setup configuration for code scanning on': '已更新代码扫描的默认设置 存储库为',
        'Updated authorized users and teams for Dependabot alerts on': '已更新 Dependabot 警报的授权用户和团队 存储库为',
        'Enabled protected alert dismissal of code scanning alerts on': '已启用代码扫描警报的受保护消除 存储库为',
        'Disabled protected alert dismissal of code scanning alerts on': '已禁用代码扫描警报的受保护消除 存储库为',
        'Enabled secret scanning push protection delegated bypass for': '已启用机密扫描推送保护的委派绕过 存储库为',
        'Disabled secret scanning push protection delegated bypass for': '已禁用机密扫描推送保护的委派绕过 存储库为',
        'Enabled secret scanning AI detection for': '已启用机密扫描 AI 检测 存储库为',
        'Disabled secret scanning AI detection for': '已禁用机密扫描 AI 检测 存储库为',
        'Enabled default setup for code scanning on': '已启用代码扫描的默认设置 存储库为',
        'Enabled code security for': '已启用代码安全 存储库为',
        'Enabled secret scanning non-provider patterns for': '已启用机密扫描的非提供程序模式 存储库为',
        'Enabled secret scanning extended metadata for': '已启用机密扫描扩展元数据 存储库为',
        'Enabled secret scanning automatic validity checks for': '已启用机密扫描自动有效性检查 存储库为',
        'Enabled Dependabot security updates for': '已启用 Dependabot 安全更新 存储库为',
        'Enabled Dependabot Vulnerability alerts for': '已启用 Dependabot 漏洞警报 存储库为',
        'Enabled dependency graph for': '已启用依赖关系图 存储库为',
        'Enabled secret scanning push protection for': '已启用机密扫描推送保护 存储库为',
        'Enabled secret scanning for': '已启用机密扫描 存储库为',
        'Changed GitHub Pages visibility to private': '已将 GitHub Pages 可见性改为私有 存储库为',
        'Changed GitHub Pages visibility to public': '已将 GitHub Pages 可见性改为公共 存储库为',
        'Updated AI Scan policy to allowed for': '已将 AI 扫描策略设为允许 企业为',
        'Updated Advanced Security access policy to allow access for': '已将高级安全策略设为允许访问 适用对象为',
        'Updated Advanced Security access policy to deny access for': '已将高级安全策略设为拒绝访问 适用对象为',
        'The base repository permission setting has been cleared for the': '已清除存储库基本权限设置 企业为',
        'The setting for "Members can create repositories" has been cleared for the': '已清除“成员可创建存储库”设置 企业为',
        'The setting for "Members can no longer delete or transfer repositories" has been cleared for the':
          '已清除“成员不能删除或转移存储库”设置 企业为',
        'The setting for "Members can no longer delete issues" has been cleared for the': '已清除“成员不能删除议题”设置 企业为',
        'Members can no longer delete issues in any organizations in the': '成员不能在任何组织中删除议题 企业为',
        'Members can now delete issues in all the organizations in the': '成员现在可以在所有组织中删除议题 企业为',
        'The "Allow forking of private repositories" setting has been cleared on the': '已清除“允许复刻私有存储库”设置 企业为',
        'Enabled forking of private repositories in all organizations in the': '已允许所有组织复刻私有存储库 企业为',
        'Set value of custom property': '已设置自定义属性值',
        'Removed value of custom property': '已移除自定义属性值',
        'Updated Advanced Security access policy to': '已将高级安全访问策略更新为',
        'Verify public key failed for': '公钥验证失败 公钥为',
        'key is invalid. You must supply a key in OpenSSH public key format in': '密钥无效。必须提供 OpenSSH 公钥格式的密钥 存储库为',
        'permission for': '的权限 存储库为',
        from: '从',
        'team to the': '团队到组织',
        'from the': '从团队',
        'to the': '到',
        'repository with admin permission': '存储库 授予管理员权限',
        'repository with admin permission.': '存储库 授予管理员权限。',
        'a merge setting': '一项合并设置',
        team: '团队',
        for: '适用对象为',
        in: '位于',
        on: '所在存储库为',
        the: '企业',
        'with value': '值为',
        'and state': '状态为',
        'Created an IP allow list entry for the': '已创建 IP 允许列表条目 企业为',
        'Updated an IP allow list entry for the': '已更新 IP 允许列表条目 企业为',
        'Deleted an IP allow list entry for the': '已删除 IP 允许列表条目 企业为',
        'Enabled IP allow list configuration for GitHub Apps installed on organizations in':
          '已为以下企业组织中安装的 GitHub 应用启用 IP 允许列表配置',
        'Changed the base repository permission setting from': '已将存储库基本权限从',
        'for all organizations in the': '适用于所有组织 所属企业为',
        'enterprise from': '企业 原策略为',
        Removed: '已移除',
        'from being a billing manager of the': '的账单管理员身份 所属企业为',
        'as a billing manager of the': '为账单管理员 所属企业为',
        'Updated Codespaces Enterprise Account policy to be enabled for all organizations': '已将代码空间企业账户策略设为对所有组织启用',
        'Updated Codespaces Enterprise Account policy to be disabled for all organizations': '已将代码空间企业账户策略设为对所有组织禁用',
        'the creation of public, private, and internal repositories by organization members in the':
          '组织成员创建公共、私有和内部存储库 所属企业为',
        'the creation of only private and internal repositories by organization members in the':
          '组织成员创建仅私有和内部存储库 所属企业为',
        'the creation of only public and internal repositories by organization members in the': '组织成员创建仅公共和内部存储库 所属企业为',
        'the creation of only public and private repositories by organization members in the': '组织成员创建仅公共和私有存储库 所属企业为',
        'the creation of only public repositories by organization members in the': '组织成员创建仅公共存储库 所属企业为',
        'the creation of only private repositories by organization members in the': '组织成员创建仅私有存储库 所属企业为',
        'the creation of only internal repositories by organization members in the': '组织成员创建仅内部存储库 所属企业为',
        'Updated Advanced Security access policy to allow access for all child entities for': '已允许所有下级实体使用高级安全功能的企业为',
        'Updated Advanced Security access policy to allow access for selected child entities for':
          '已允许选定的下级实体使用高级安全功能的企业为',
        'Members can now create and use deploy keys to repositories in all the organizations in the':
          '成员现在可以为以下企业所有组织的存储库创建和使用部署密钥',
        'enterprise.': '企业。',
        'The trial period has started for the': '已开始试用',
        'Added the': '已将组织',
        'organization to the': '添加到企业',
        'enterprise through an organization to enterprise upgrade.': '，此次变更源于组织升级为企业。',
        'Created the': '创建了',
        'Cost Center with ID': '成本中心 ID 为',
        was: '曾为',
        enterprise: '企业',
        'Members can no longer create and use deploy keys to repositories in all the organizations in the':
          '成员不再能为以下企业所有组织的存储库创建和使用部署密钥'
      }
    ],
    [
      'form[action$="/settings/audit-log/streams"] button.select-menu-item',
      {
        'Amazon S3': 'Amazon S3 对象存储',
        Datadog: 'Datadog 监控平台',
        Splunk: 'Splunk 数据平台'
      }
    ],
    [
      '.entry-details-table th',
      {
        openssh_public_key: 'OpenSSH 公钥',
        domain: '域名',
        state: '状态',
        custom_pattern: '自定义模式',
        completed_at: '完成时间',
        custom_pattern_name: '自定义模式名称',
        custom_pattern_scope: '自定义模式范围',
        source: '来源',
        started_at: '开始时间',
        type: '类型',
        query_suite: '查询套件',
        threat_model: '威胁模型',
        active: '已启用',
        project_id: '项目 ID',
        project_kind: '项目种类',
        project_name: '项目名称',
        public_project: '公共项目',
        fingerprint: '指纹',
        read_only: '只读',
        title: '标题',
        environment_id: '环境 ID',
        new_value: '新值',
        old_value: '旧值',
        value: '值',
        new_repo_base_role: '新的存储库基本角色',
        new_repo_permission: '新的存储库权限',
        old_permissions: '原权限',
        old_repo_base_role: '原存储库基本角色',
        new_project_base_role: '新的项目基本角色',
        old_project_base_role: '原项目基本角色',
        old_repo_permission: '原存储库权限',
        team: '团队',
        team_type: '团队类型',
        repository_security_configuration_failure_reason: '存储库安全配置失败原因',
        repository_security_configuration_state: '存储库安全配置状态',
        reason: '原因',
        remove_existing_unaffiliated_users: '移除现有未关联用户',
        users_removed_count: '已移除的用户数',
        ip_allow_list_entry: 'IP 允许列表条目',
        actor_is_agent: '参与者是智能体',
        organization_upgrade: '组织升级',
        permissions: '权限',
        invitation_id: '邀请 ID',
        alert_numbers: '警报编号',
        commit_oid: '提交 OID',
        ref: '引用',
        trigger_id: '触发器 ID',
        access_level: '访问级别',
        members: '成员',
        actions: '操作',
        checks: '检查',
        contents: '内容',
        issues: '议题',
        metadata: '元数据',
        packages: '软件包',
        pull_requests: '拉取请求',
        statuses: '状态',
        vulnerability_alerts: '漏洞警报',
        workflows: '工作流'
      }
    ],
    [
      '.entry-details-table td',
      {
        organization: '组织',
        public_and_internal: '公共和内部',
        unverified: '未验证',
        private_internal: '私有和内部',
        public_internal: '公共和内部',
        public_private: '公共和私有',
        maintain: '维护',
        moderate: '调解',
        triage: '分类',
        enterprise: '企业',
        default: '默认',
        extended: '扩展',
        remote: '远程',
        remote_and_local: '远程和本地',
        mixed: '混合',
        'custom-pattern-backfill': '自定义模式回填',
        MemexProject: '项目',
        stay_in_enterprise: '保留在企业中',
        remove_from_enterprise: '从企业中移除',
        all: '全部',
        none: '无',
        code_security_only: '仅代码安全',
        secret_protection_only: '仅机密保护',
        read: '读取',
        write: '写入',
        project_admin: '项目管理员',
        project_writer: '项目写入者',
        project_reader: '项目读取者',
        repo_archived: '存储库已存档',
        form: '表单'
      }
    ]
  ],
  inline: [
    ['Modified the org-level custom pattern {} in the {} organization', '已修改组织级自定义模式 {} 所属组织为 {}'],
    ['Canceled {}’s invitation to the {} organization', '已取消邀请 {} 加入组织 {}'],
    ['Code scanning alerts {} were created', '已创建代码扫描警报 {}'],
    ['Added {} to the {} organization with {} permission', '已将 {} 添加到组织 {} 并授予{}权限'],
    [
      'Dependabot can now read contents from all {} repositories for the {} organization',
      'Dependabot 现在可以读取所有{}存储库的内容 所属组织为 {}'
    ],
    ['Repositories were automatically added to the {} integration.', '存储库已自动添加到 {} 集成。'],
    ['The {} app was installed automatically.', '已自动安装 {} 应用。'],
    ['Published the org-level custom pattern {} in the {} organization', '已发布组织级自定义模式 {} 所属组织为 {}'],
    ['Created the org-level custom pattern {} in the {} organization', '已创建组织级自定义模式 {} 所属组织为 {}'],
    ['Deleted the repo-level custom pattern {} in {}', '已删除存储库级自定义模式 {} 所属存储库为 {}'],
    [
      'Enabled Standard AI Scan for code scanning alerts on eligible repositories in {}',
      '已为 {} 中符合条件的存储库启用代码扫描警报的标准 AI 扫描'
    ],
    [
      'Enabled scanning inactive repositories for code scanning alerts on eligible repositories in {}',
      '已为 {} 中符合条件的非活跃存储库启用代码扫描警报的扫描'
    ],
    [
      /^Created announcement for the ([\w.-]+) organization with message "([\s\S]*)", dismissibility \{\}, and expiration date \{\}$/,
      '已为组织 $1 创建公告，消息为“$2”，允许关闭：{}，到期日期：{}'
    ],

    ['Added {} team to the {} organization', '已将团队 {} 添加到组织 {}'],
    ['Blocked {} on the {} repository', '已阻止 {} 所属存储库为 {}'],
    [
      'Enabled IP allow list configuration for GitHub Apps installed on organizations in {}',
      '已为 {} 组织中安装的 GitHub 应用启用 IP 允许列表配置'
    ],
    ['Created an IP allow list entry for the {} with value {} and state {}', '已创建 IP 允许列表条目 适用于 {} 值为 {} 状态为 {}'],
    ['Updated an IP allow list entry for the {} with value {} and state {}', '已更新 IP 允许列表条目 适用于 {} 值为 {} 状态为 {}'],
    ['Deleted an IP allow list entry for the {} with value {} and state {}', '已删除 IP 允许列表条目 适用于 {} 值为 {} 状态为 {}'],
    ['the {} enterprise', '企业 {}'],
    ['{} enterprise', '企业 {}'],
    ['Enabled the push protection for the repo-level custom pattern {} in {}', '已启用存储库级自定义模式的推送保护 {} 所属存储库为 {}'],
    ['Disabled the push protection for the repo-level custom pattern {} in {}', '已禁用存储库级自定义模式的推送保护 {} 所属存储库为 {}'],
    ['Published the repo-level custom pattern {} in {}', '已发布存储库级自定义模式 {} 所属存储库为 {}'],
    ['Modified the repo-level custom pattern {} in {}', '已修改存储库级自定义模式 {} 所属存储库为 {}'],
    ['Created the repo-level custom pattern {} in {}', '已创建存储库级自定义模式 {} 所属存储库为 {}'],
    ['A secret scanning scan was completed for {}', '已完成机密扫描 存储库为 {}'],
    ['Updated default setup configuration for code scanning on {}', '已更新代码扫描的默认设置 存储库为 {}'],
    ['Updated authorized users and teams for Dependabot alerts on {}', '已更新 Dependabot 警报的授权用户和团队 存储库为 {}'],
    ['Enabled protected alert dismissal of code scanning alerts on {}', '已启用代码扫描警报的受保护消除 存储库为 {}'],
    ['Disabled protected alert dismissal of code scanning alerts on {}', '已禁用代码扫描警报的受保护消除 存储库为 {}'],
    ['Enabled secret scanning push protection delegated bypass for {}', '已启用机密扫描推送保护的委派绕过 存储库为 {}'],
    ['Disabled secret scanning push protection delegated bypass for {}', '已禁用机密扫描推送保护的委派绕过 存储库为 {}'],
    ['Enabled secret scanning AI detection for {}', '已启用机密扫描 AI 检测 存储库为 {}'],
    ['Disabled secret scanning AI detection for {}', '已禁用机密扫描 AI 检测 存储库为 {}'],
    ['Enabled default setup for code scanning on {}', '已启用代码扫描的默认设置 存储库为 {}'],
    ['Enabled code security for {}', '已启用代码安全 存储库为 {}'],
    ['Enabled secret scanning non-provider patterns for {}', '已启用机密扫描的非提供程序模式 存储库为 {}'],
    ['Enabled secret scanning extended metadata for {}', '已启用机密扫描扩展元数据 存储库为 {}'],
    ['Enabled secret scanning automatic validity checks for {}', '已启用机密扫描自动有效性检查 存储库为 {}'],
    ['Enabled Dependabot security updates for {}', '已启用 Dependabot 安全更新 存储库为 {}'],
    ['Enabled Dependabot Vulnerability alerts for {}', '已启用 Dependabot 漏洞警报 存储库为 {}'],
    [
      'Disabled Dependabot Vulnerability alerts for {} because the repository was archived',
      '已禁用 {} 的 Dependabot 漏洞警报 因为该存储库已存档'
    ],
    [
      'Disabled Dependabot Vulnerability alerts for {} because the repository was unarchived',
      '已禁用 {} 的 Dependabot 漏洞警报 因为该存储库已取消存档'
    ],
    [
      'Enabled Dependabot Vulnerability alerts for {} because the repository was unarchived',
      '已启用 {} 的 Dependabot 漏洞警报 因为该存储库已取消存档'
    ],
    ['Enabled dependency graph for {}', '已启用依赖关系图 存储库为 {}'],
    ['Enabled secret scanning push protection for {}', '已启用机密扫描推送保护 存储库为 {}'],
    ['Enabled secret scanning for {}', '已启用机密扫描 存储库为 {}'],
    ['Changed GitHub Pages visibility to private {}', '已将 GitHub Pages 可见性改为私有 存储库为 {}'],
    ['Changed GitHub Pages visibility to public {}', '已将 GitHub Pages 可见性改为公共 存储库为 {}'],
    ['Updated AI Scan policy to allowed for {}', '已将 AI 扫描策略设为允许 企业为 {}'],
    ['Updated Advanced Security access policy to allow access for {}', '已将高级安全策略设为允许访问 适用对象为 {}'],
    ['Updated Advanced Security access policy to deny access for {}', '已将高级安全策略设为拒绝访问 适用对象为 {}'],
    ['The base repository permission setting has been cleared for the {} enterprise.', '已清除存储库基本权限设置 企业为 {}。'],
    [
      'The setting for "Members can create repositories" has been cleared for the {} enterprise.',
      '已清除“成员可创建存储库”设置 企业为 {}。'
    ],
    [
      'The setting for "Members can no longer delete or transfer repositories" has been cleared for the {} enterprise.',
      '已清除“成员不能删除或转移存储库”设置 企业为 {}。'
    ],
    [
      'The setting for "Members can no longer delete issues" has been cleared for the {} enterprise.',
      '已清除“成员不能删除议题”设置 企业为 {}。'
    ],
    ['Members can no longer delete issues in any organizations in the {} enterprise.', '成员不能在任何组织中删除议题 企业为 {}。'],
    ['Members can now delete issues in all the organizations in the {} enterprise.', '成员现在可以在所有组织中删除议题 企业为 {}。'],
    [
      'The "Allow forking of private repositories" setting has been cleared on the {} enterprise.',
      '已清除“允许复刻私有存储库”设置 企业为 {}。'
    ],
    ['Enabled forking of private repositories in all organizations in the {} enterprise.', '已允许所有组织复刻私有存储库 企业为 {}。'],
    [
      '{} the creation of public, private, and internal repositories by organization members in the {} enterprise.',
      '{}组织成员创建公共、私有和内部存储库 所属企业为 {}。'
    ],
    [
      '{} the creation of only private and internal repositories by organization members in the {} enterprise.',
      '{}组织成员创建仅私有和内部存储库 所属企业为 {}。'
    ],
    [
      '{} the creation of only public and internal repositories by organization members in the {} enterprise.',
      '{}组织成员创建仅公共和内部存储库 所属企业为 {}。'
    ],
    [
      '{} the creation of only public and private repositories by organization members in the {} enterprise.',
      '{}组织成员创建仅公共和私有存储库 所属企业为 {}。'
    ],
    [
      '{} the creation of only public repositories by organization members in the {} enterprise.',
      '{}组织成员创建仅公共存储库 所属企业为 {}。'
    ],
    [
      '{} the creation of only private repositories by organization members in the {} enterprise.',
      '{}组织成员创建仅私有存储库 所属企业为 {}。'
    ],
    [
      '{} the creation of only internal repositories by organization members in the {} enterprise.',
      '{}组织成员创建仅内部存储库 所属企业为 {}。'
    ],
    ['Set value of custom property {} on {}', '已设置自定义属性 {} 的值 存储库为 {}'],
    ['Removed value of custom property {} on {}', '已移除自定义属性 {} 的值 存储库为 {}'],
    ['Updated {} permission for {} from {} to {}', '已更新 {} 在 {} 的权限 从 {} 改为 {}'],
    ['Gave {} access to {} with read permission', '已授予 {} 对 {} 的读取权限'],
    ['Added {} to the {} repository with admin permission', '已将 {} 添加到存储库 {} 并授予管理员权限'],
    ['Added {} to the {} team', '已将 {} 添加到团队 {}'],
    ['Removed {} from the {} team', '已将 {} 移出团队 {}'],
    ['Removed {} from being a billing manager of the {} enterprise', '已移除 {} 在企业 {} 的账单管理员身份'],
    ['Added {} as a billing manager of the {} enterprise', '已将 {} 添加为企业 {} 的账单管理员'],
    ['Updated Code Quality entity policy to {} for {}', '已将代码质量实体策略设为 {} 适用对象为 {}'],
    ['Updated Advanced Security access policy to {} for {}', '已将高级安全访问策略设为 {} 适用对象为 {}'],
    [
      'Changed the base repository permission setting from {} to {} for all organizations in the {} enterprise.',
      '已将存储库基本权限从 {} 改为 {} 适用于企业 {} 的所有组织。'
    ],
    [
      /^([\w-]+) (enabled|disabled) App-delegated credential authorization for the \{\} enterprise$/,
      (_, actor: string, state: string) => actor + (state === 'enabled' ? ' 已启用' : ' 已禁用') + '企业 {} 的应用委派凭据授权'
    ],
    [
      /^([\w-]+) updated the unaffiliated users policy for the \{\} enterprise from \{\} to \{\}$/,
      '$1 已更新企业 {} 的未关联用户策略 从 {} 改为 {}'
    ],
    [
      'Updated Advanced Security access policy to allow access for all child entities for {}',
      '已将企业 {} 的高级安全访问范围设为所有下级实体'
    ],
    [
      'Updated Advanced Security access policy to allow access for selected child entities for {}',
      '已将企业 {} 的高级安全访问范围设为选定的下级实体'
    ],
    [
      'Members can now create and use deploy keys to repositories in all the organizations in the {} enterprise.',
      '成员现在可以为企业 {} 下所有组织的存储库创建和使用部署密钥。'
    ],
    [
      'Members can no longer create and use deploy keys to repositories in all the organizations in the {} enterprise.',
      '成员不再能为企业 {} 下各组织的存储库创建和使用部署密钥。'
    ],
    ['The trial period has started for the {} enterprise.', '企业 {} 的试用期已开始。'],
    [
      'Added the {} organization to the {} enterprise through an organization to enterprise upgrade.',
      '通过将组织升级为企业，已将组织 {} 添加到企业 {}。'
    ],
    ['Created the {} enterprise', '创建了企业 {}']
  ],
  regexp: [
    [/^by ([\w-]+)\.$/, '操作人 $1。'],

    [
      /^Enable API request events to be streamed via audit log streaming\. These events have a retention period of (\d[\d,]*) hours?\.$/,
      '允许通过审核日志流式传输 API 请求事件。这些事件保留 $1 小时。'
    ]
  ]
} satisfies PageDictionary

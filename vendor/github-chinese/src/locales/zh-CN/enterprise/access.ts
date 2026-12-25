import type { PageDictionary } from '../../../core/types'

/** 个人访问令牌和组织赞助策略。 */
export default {
  scoped: {
    'Reducing the time limit on personal access tokens will affect the following organizations:':
      '缩短个人访问令牌的有效期上限将影响以下组织：',
    'Organization administrators can restrict or permit access via personal access tokens (classic).':
      '组织管理员可以限制或允许通过个人访问令牌（经典）进行访问。',
    'Personal access tokens (classic) will no longer have access to your enterprise.': '个人访问令牌（经典）将无法再访问你的企业。',
    'Personal access tokens (classic) are now permitted to access your enterprise.': '现已允许个人访问令牌（经典）访问你的企业。',
    'Set personal access token expiration': '设置个人访问令牌有效期',
    'Organization administrators can restrict or permit access via fine-grained personal access tokens.':
      '组织管理员可以限制或允许通过细粒度个人访问令牌进行访问。',
    'Fine-grained personal access tokens will no longer have access to your enterprise.': '细粒度个人访问令牌将无法再访问你的企业。',
    'Fine-grained personal access tokens are now permitted to access your enterprise.': '现已允许细粒度个人访问令牌访问你的企业。',
    'All organizations can now choose whether to require administrator approval of fine-grained personal access tokens. By default, approval is required.':
      '现在所有组织都可以选择是否要求管理员批准细粒度个人访问令牌。默认需要批准。',
    'All organizations will require review and approval of member requests for fine-grained personal access tokens that target that organization.':
      '所有组织都必须审查并批准成员针对本组织提出的细粒度个人访问令牌申请。',
    'Fine-grained personal access tokens that target organizations in your enterprise will not require approval. Organization administrators cannot override this setting.':
      '针对企业内组织的细粒度个人访问令牌无需批准。组织管理员无法覆盖此设置。',
    'Personal access token policies': '个人访问令牌策略',
    'By default, organizations can enable access to resources using fine-grained access tokens.':
      '默认情况下，组织可以允许使用细粒度访问令牌访问资源。',
    'Allow organizations to configure access requirements': '允许组织配置访问要求',
    'This allows an organization administrator to restrict or permit access via fine-grained personal access tokens.':
      '组织管理员可以限制或允许通过细粒度个人访问令牌进行访问。',
    'This prevents access to organization resources from members using a fine-grained personal access token. Organization administrators cannot disable this restriction.':
      '禁止成员使用细粒度个人访问令牌访问组织资源。组织管理员无法取消此限制。',
    'This allows access to organization resources from members using a fine-grained personal access token. Organization administrators cannot override this setting.':
      '允许成员使用细粒度个人访问令牌访问组织资源。组织管理员无法覆盖此设置。',
    'By default, organization administrators must approve the use of each personal access token with access to that organization.':
      '默认情况下，每个可访问组织的个人访问令牌都须经该组织管理员批准才能使用。',
    'Allow organizations to configure approval requirements': '允许组织配置审批要求',
    'This allows an organization administrator to enable or disable the approval process for fine-grained personal access tokens.':
      '组织管理员可以启用或禁用细粒度个人访问令牌的审批流程。',
    'Require organizations to use the approval flow': '要求组织使用审批流程',
    'This requires all organization members to get approval for their fine-grained personal access tokens that access any organization in your enterprise. Organization administrators cannot disable the approval flow.':
      '所有组织成员使用细粒度个人访问令牌访问企业中的任何组织前，都必须获得批准。组织管理员无法禁用审批流程。',
    'Disable the approval flow in all organizations': '在所有组织中禁用审批流程',
    'This disables the approval requirement in all of the organizations in your enterprise. Organization members will be able to create fine-grained personal access tokens that target your organizations without providing a justification or getting approval.':
      '禁用企业中所有组织的审批要求。组织成员可以创建面向这些组织的细粒度个人访问令牌，无需说明理由或获得批准。',
    administrators: '管理员',
    "Enterprise owners often use personal access tokens to configure user provisioning (SCIM) and other long-lived automations. If your enterprise owners have automation set up that hasn't been moved to a GitHub App yet, you may want to exempt them from this policy.":
      '企业所有者常用个人访问令牌配置用户预配（SCIM）和其他长期运行的自动化任务。如果企业所有者的自动化任务尚未迁移到 GitHub 应用，可考虑让他们免受此策略限制。',
    'By default, personal access tokens (classic) can access content owned by your enterprise via the GitHub API or Git over HTTPS. This includes both public and private resources such as repositories.':
      '默认情况下，个人访问令牌（经典）可以通过 GitHub API 或基于 HTTPS 的 Git 访问企业拥有的内容，包括存储库等公共和私有资源。',
    'Allow organizations to configure personal access tokens (classic) access requirements': '允许组织配置个人访问令牌（经典）的访问要求',
    'Set a maximum lifetime for personal access tokens (classic)': '设置个人访问令牌（经典）的最长有效期',
    'Give your organizations the ability to sponsor projects on GitHub. If you disable sponsorships for an organization their current sponsorships will be canceled and they will not be able to create new sponsorships.':
      '允许组织在 GitHub 上赞助项目。若禁用某个组织的赞助功能，其现有赞助将被取消，且无法创建新赞助。',
    'Add organization': '添加组织',
    'No organizations have been granted permission to create sponsorships.': '尚未授予任何组织创建赞助的权限。',
    'Search organizations by login': '按登录名搜索组织',
    'Enable sponsorships': '启用赞助',
    'Could not update sponsorships policy for the given organization.': '无法更新指定组织的赞助策略。'
  },
  regexp: [[/^(\d[\d,]*) days? → (\d[\d,]*) days?$/, '$1 天 → $2 天']]
} satisfies PageDictionary

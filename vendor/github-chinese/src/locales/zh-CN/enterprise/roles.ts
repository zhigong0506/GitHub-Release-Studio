import type { PageDictionary } from '../../../core/types'
import { BULLET_PERMISSIONS } from '../org-settings/roles'

// 角色编辑器与移除按钮共用权限名；其他名称可能是用户输入，不能整段套用。
const permissions: Readonly<Record<string, string>> = {
  'View usage, budgets, cost centers, and payment information, and download GitHub Enterprise Server licenses for the enterprise':
    '查看企业用量、预算、成本中心和付款信息，并下载 GitHub 企业服务器许可证',
  'Manage usage, budgets, cost centers, and payment information for the enterprise': '管理企业用量、预算、成本中心和付款信息',
  'Edit enterprise license policy': '编辑企业许可证策略',
  'Edit enterprise-level package firewall policy': '编辑企业级软件包防火墙策略',
  'View enterprise license policy': '查看企业许可证策略',
  'View enterprise AI controls': '查看企业 AI 管控设置',
  'View Enterprise Copilot Metrics': '查看企业 Copilot 指标',
  'View Enterprise Copilot Usage Records': '查看企业 Copilot 使用记录',
  'Manage enterprise AI controls': '管理企业 AI 管控设置',
  'Create enterprise organizations': '在企业中创建组织',
  'Edit organization custom properties values at the enterprise level': '在企业级别编辑组织自定义属性值',
  'Manage organization custom properties schema at the enterprise level': '在企业级别管理组织自定义属性架构',
  'Read enterprise audit logs': '读取企业审核日志',
  'Read organization custom properties schema and values at the enterprise level': '在企业级别读取组织自定义属性架构和值',
  'Remove an organization from the enterprise': '从企业中移除组织',
  'Add and remove enterprise admins': '添加和移除企业管理员',
  'Add and remove enterprise members and other non-admin roles': '添加和移除企业成员及其他非管理员角色',
  'View enterprise admins': '查看企业管理员',
  'View enterprise credentials': '查看企业凭据',
  'View custom enterprise roles and assignments': '查看自定义企业角色及其分配情况',
  'View enterprise custom organization roles': '查看企业自定义的组织角色',
  'View enterprise members and other non-admin roles': '查看企业成员及其他非管理员角色',
  'View enterprise single sign-on configuration': '查看企业单一登录配置',
  'Manage enterprise credentials': '管理企业凭据',
  'Manage enterprise custom roles and assignments': '管理企业自定义角色及其分配',
  'Manage enterprise custom organization roles': '管理企业自定义的组织角色',
  'Manage enterprise single sign-on configuration': '管理企业单一登录配置',
  'View repository Copilot cloud agent settings': '查看存储库 Copilot 云端智能体设置',
  'Manage repository Copilot cloud agent settings': '管理存储库 Copilot 云端智能体设置',
  'Manage repository agent secrets': '管理存储库智能体机密',
  'Manage repository agent variables': '管理存储库智能体变量',
  'Manage organization OAuth application policies': '管理组织 OAuth 应用策略',
  'View organization hosted compute network configurations': '查看组织托管计算网络配置',
  'View organization Copilot content exclusion rules': '查看组织 Copilot 内容排除规则',
  'View organization Copilot cloud agent settings': '查看组织 Copilot 云端智能体设置',
  'View Organization Copilot Metrics': '查看组织 Copilot 指标',
  'Manage organization Copilot content exclusion rules': '管理组织 Copilot 内容排除规则',
  'Manage organization agent secrets': '管理组织智能体机密',
  'Manage organization agent variables': '管理组织智能体变量',
  'Manage organization Copilot cloud agent settings': '管理组织 Copilot 云端智能体设置',
  'Edit organization custom properties values at the organization level': '在组织级别编辑组织自定义属性值',
  'Edit repository custom properties values at the organization level': '在组织级别编辑存储库自定义属性值',
  'Manage repository custom properties schema at the organization level': '在组织级别管理存储库自定义属性架构',
  'Manage app installations for repository external custom properties at the organization level.':
    '在组织级别管理用于存储库外部自定义属性的应用安装。',
  'Manage organization-level license policy definition': '管理组织级许可证策略定义',
  'Read organization custom properties values at the organization level': '在组织级别读取组织自定义属性值',
  'View organization-level license policy definition': '查看组织级许可证策略定义',
  'View organization API insights': '查看组织 API 洞察',
  'Manage organization ELM exporter secrets': '管理组织 ELM 导出器机密',
  'View organization credentials': '查看组织凭据',
  'Manage organization credentials': '管理组织凭据'
}

/** 企业自定义角色与权限名称。 */
export default {
  scoped: {
    'View permissions navigation': '查看权限导航',
    'Action unavailable: You can only add repository permissions once a base repository role is selected.':
      '此操作不可用。选择基础存储库角色后，才能添加存储库权限。',
    ...permissions,
    'View enterprise Al controls': permissions['View enterprise AI controls']!,
    'Manage enterprise Al controls': permissions['Manage enterprise AI controls']!,
    'Manage organization custom properties schema at the enterpriselevel':
      permissions['Manage organization custom properties schema at the enterprise level']!,
    'Read organization custom properties schema and values at theenterprise level':
      permissions['Read organization custom properties schema and values at the enterprise level']!,
    'Assign enterprise role': '分配企业角色',
    'Create a new custom enterprise role': '创建自定义企业角色',
    'Create a new custom enterprise owned org role': '创建企业拥有的自定义组织角色',
    'Group teams': '团队分组',
    'Info about Enterprise App Manager': '关于企业应用管理员',
    'Unavailable: roles with repository or organization permissions can only be assigned to teams.':
      '不可用：包含存储库或组织权限的角色只能分配给团队。',
    'Info about Enterprise Open-Source License Manager': '关于企业开源许可证管理员',
    'Info about Enterprise Security Manager': '关于企业安全管理员',
    'What is this role all about?': '此角色的用途是什么？',
    'A short description who this role is for or what permissions it grants.': '简要说明此角色适用于哪些人或授予哪些权限。',
    'Enterprise roles grant access to specific settings and actions in the enterprise account. To manage specific organizations or repositories, use organization or repository roles.':
      '企业角色授予对企业帐户中特定设置和操作的访问权限。如需管理特定组织或存储库，请使用组织角色或存储库角色。',
    'Get started by adding permissions to this role.': '请先为此角色添加权限。',
    'API only': '仅限 API',
    'Identity and access management': '身份和访问管理',
    'Organization roles can include repository permissions. Repository permissions are granted to all repositories in the organization.':
      '组织角色可以包含存储库权限。这些权限适用于组织中的所有存储库。',
    'Organization roles can include repository permissions, which are granted to all repositories in the organization.':
      '组织角色可以包含存储库权限，这些权限适用于组织中的所有存储库。',
    'Choose a repository role to inherit': '选择要继承的存储库角色',
    'You can only add repository permissions once a base repository role is selected.': '选择基础存储库角色后，才能添加存储库权限。',
    'View repository cloud agent settings': '查看存储库云端智能体设置',
    'Manage repository cloud agent settings': '管理存储库云端智能体设置',
    'Inherited from read': '继承自读取角色',
    'Inherited from triage': '继承自分类角色',
    'Inherited from write': '继承自写入角色',
    'Inherited from maintain': '继承自维护角色',
    'Inherited from admin': '继承自管理员角色',
    'Inherited from 写入': '继承自写入角色',
    'Inherited from 寫入': '继承自写入角色',
    'Inherited from 管理员': '继承自管理员角色',
    'Inherited from 管理員': '继承自管理员角色',
    'Enterprise role management': '企业角色管理',
    'Enterprise role assignments': '企业角色分配',
    'No enterprise roles assigned': '尚未分配企业角色',
    'Enterprise roles have not been assigned to any users or teams.': '尚未向任何用户或团队分配企业角色。',
    '否 enterprise roles assigned': '尚未分配企业角色',
    '企业 roles have not been assigned to any users or teams.': '尚未向任何用户或团队分配企业角色。',
    '企業 roles have not been assigned to any users or teams.': '尚未向任何用户或团队分配企业角色。',
    'Enterprise roles give users and enterprise teams access to specific parts of your enterprise settings.':
      '企业角色可让用户和企业团队访问企业设置中的特定部分。',
    'You do not have any custom roles': '你尚无自定义角色',
    'Create custom role': '创建自定义角色',
    'Enterprise App Manager': '企业应用管理员',
    'Grants the ability to manage enterprise-owned integrations.': '授予管理企业拥有的集成的权限。',
    '• Create enterprise-owned integrations': '• 创建企业拥有的集成',
    'Create enterprise-owned integrations': '创建企业拥有的集成',
    '• Delete enterprise-owned integrations': '• 删除企业拥有的集成',
    'Delete enterprise-owned integrations': '删除企业拥有的集成',
    '• Edit all enterprise-owned integrations': '• 编辑所有企业拥有的集成',
    'Edit all enterprise-owned integrations': '编辑所有企业拥有的集成',
    '• View all enterprise-owned integrations': '• 查看所有企业拥有的集成',
    'View all enterprise-owned integrations': '查看所有企业拥有的集成',
    'Grants access to all organizations': '授予对所有组织的访问权限',
    'Grants the ability to manage open-source license policies for an enterprise and all its organizations.':
      '授予管理企业及其所有组织的开源许可证策略的权限。',
    '• Edit enterprise license policy': '• 编辑企业许可证策略',
    '• View enterprise license policy': '• 查看企业许可证策略',
    'Grants the ability to manage security policies, security alerts, and security configurations for an enterprise and all its organizations.':
      '授予管理企业及其所有组织的安全策略、安全警报和安全配置的权限。',
    '• Edit enterprise-level package firewall policy': '• 编辑企业级软件包防火墙策略',
    '• Manage security products for the enterprise': '• 管理企业安全产品',
    'Manage security products for the enterprise': '管理企业安全产品',
    'Learn more about custom organization roles.': '详细了解组织自定义角色。',
    'Enterprise owners only': '仅限企业所有者',
    'Choose who can invite': '选择谁可以邀请',
    'Organization owners only': '仅限组织所有者',
    'Repository admins allowed': '允许存储库管理员',
    'Repository administrators can invite outside collaborators.': '存储库管理员可以邀请外部协作者。',
    'Organization administrators choose whether to allow members to invite outside collaborators.':
      '由组织管理员选择是否允许成员邀请外部协作者。',
    'Only enterprise owners can invite outside collaborators.': '只有企业所有者可以邀请外部协作者。',
    'Only organization owners can invite outside collaborators.': '只有组织所有者可以邀请外部协作者。'
  },
  regexp: [
    [
      /^Create a role and add permissions to it\. You can create up to (\d[\d,]*) custom roles? to fit your needs\.$/,
      '创建角色并为其添加权限。你最多可以创建 $1 个自定义角色，以满足需要。'
    ],
    [
      /^Create a role and add permissions to it\. You can create up to (\d[\d,]*) custom roles? in your enterprise\.$/,
      '创建角色并为其添加权限。你最多可以在企业中创建 $1 个自定义角色。'
    ],
    [/^Grant an enterprise role to a user or enterprise team in (.+?)\.$/, '向企业 $1 中的用户或企业团队分配企业角色。'],
    [/^Users (\d[\d,]*) of (\d[\d,]*)$/, '用户：$1/$2'],
    [
      /^Remove: (.+)$/,
      (_, name: string) => {
        const table = Object.hasOwn(permissions, name) ? permissions : BULLET_PERMISSIONS
        return Object.hasOwn(table, name) ? '移除：' + table[name] : undefined
      }
    ]
  ]
} satisfies PageDictionary

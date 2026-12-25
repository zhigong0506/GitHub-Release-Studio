import { tableEntries } from '../../../core/table'
import type { PageDictionary } from '../../../core/types'
import apps from '../settings-developer/apps'
import permissions from '../settings-developer/permissions'
import { APP_DELIVERY_KEYS } from '../org-apps'

/**
 * 不从个人开发人员设置复用的原文：全站 static 或组织设置其他文件已收录且译文相同的（导航、Web 钩子、
 * IP 允许列表、机密和变量、角色等），以及组织设置页保留现有译法的（Required 为“必填”、Added 为“已添加”、all 语境不定）
 */
const NOT_REUSED: ReadonlySet<string> = new Set([
  // 全站 static
  'Discussion',
  // nav
  'Custom properties',
  'GitHub Apps',
  'Issue Fields',
  'OAuth Apps',
  'Pages',
  'Personal access tokens',
  'Webhooks',
  // webhooks
  'Custom property',
  'Deployments',
  'Meta',
  'Personal access token requests',
  'Personal access token request created, approved, denied, or cancelled.',
  'Secret',
  '(not recommended)',
  'not recommended',
  'Response',
  'Hook request and reponse',
  'Hook request and response',
  // security
  'Dependabot alerts',
  'IP allow list',
  'IP address or range in CIDR notation',
  'Short description of IP address or range',
  'Check IP address',
  // secrets、roles、privileges、actions、third-party
  'Secrets',
  'Variables',
  'Members',
  'Read',
  'No access',
  'write',
  'Installed on',
  // 保留组织设置页现有译法
  'Required',
  'Added',
  'all'
])

/** 个人开发人员设置的 scoped 词条去掉不复用的原文与 Web 钩子请求记录（组织应用设置页由 org-apps 叠加） */
function reuse(entries: readonly (readonly [string, string])[]): Record<string, string> {
  return Object.fromEntries(entries.filter(([key]) => !NOT_REUSED.has(key) && !APP_DELIVERY_KEYS.has(key)))
}

/** 交付耗时由 webhooks 收录 */
const appRules = (apps.regexp ?? []).filter(([pattern]) => !pattern.test('Completed in 1 second'))

/**
 * 组织开发人员设置（/organizations/<组织>/settings/apps、applications、publisher_verification…）：
 * 组织拥有的 GitHub 应用、OAuth 应用列表与发布者验证；注册表单、应用设置页、权限选择器与可订阅事件
 * 与个人开发人员设置同一组件，沿用 settings-developer 的 apps、permissions 词典（scoped 与正则），译法保持一致。
 */
export default {
  static: {
    // GitHub 应用、OAuth 应用列表
    'No Organization Owned Apps': '暂无组织拥有的应用',
    'Url must be a valid URL': '网址必须是有效的网址',
    'our help documentation': '我们的帮助文档',
    'Pending transfer requests': '待处理的转让请求',
    'Application transfer requested by': '转让申请人',
    'organization restricts the applications that may access its data. This application currently has limited, read-only access to this organization’s public data.':
      '组织限制了可访问其数据的应用。此应用目前仅能以只读方式访问该组织的公开数据。',
    'Completing this transfer will remove these restrictions for the': '完成此次转让后以下应用将不再受这些限制',
    'Display name': '显示名称',
    Place: '地点',
    Email: '电子邮件',
    'Verified email': '已验证的电子邮件',
    'Valid profile picture, display name, location and verified email': '有效的个人资料图片、显示名称、地点和已验证的电子邮件',
    'Either organization name, profile picture, email or location is not provided': '尚未提供组织名称、个人资料图片、电子邮件或地点',
    'Two-factor authentication enabled': '已启用双因素身份验证',
    'Edit Security': '编辑安全设置',
    'Domain verification': '域名验证',
    'Verify ownership of your domains and get a "verified" badge on the organization profile.':
      '验证你对域名的所有权，即可在组织个人资料上获得“已验证”徽章。',
    'Request Verification': '申请验证',
    'You can request verification once all the items are checked.': '所有项目均通过检查后，即可申请验证。',
    'Access usage, budgets, cost centers, and payment information, and download GitHub Enterprise Server licenses for the enterprise':
      '访问企业的用量、预算、成本中心和付款信息，并下载 GitHub Enterprise Server 许可证',
    'Search for teams or users by login or full name': '按登录名或全名搜索团队或用户',
    'Search by team, username or full name': '按团队、用户名或全名搜索',
    "Can't grant permission to that person": '无法向此人员授予权限',
    'Do you want to develop an App that uses the GitHub API? Register an App to generate OAuth tokens.':
      '想开发使用 GitHub API 的应用？注册应用以生成 OAuth 令牌。',
    'Want to build something that integrates with and extends GitHub? Register a new GitHub App to get started developing on the GitHub API.':
      '想构建与 GitHub 集成并扩展 GitHub 的工具？注册新的 GitHub 应用，开始基于 GitHub API 开发。',

    // 发布者验证
    'There must be 1 or more GitHub/OAuth App registered by the organization to request publisher verification':
      '组织至少需要注册 1 个 GitHub 应用或 OAuth 应用才能申请发布者验证',
    'You can request publisher verification for your organization. A': '你可以为组织申请发布者验证。验证后，你在市场中发布的应用将添加',
    'badge will be added to your apps published in the marketplace, recognizing that apps and other published materials were created by you.':
      '徽章，表明这些应用和其他发布内容由你创建。',
    'Learn more about publisher verification.': '了解发布者验证。'
  },
  scoped: {
    ...reuse(tableEntries(apps.scoped)),
    ...reuse(tableEntries(permissions.scoped)),
    // 权限名 Watching：settings-developer 不放进 scoped（个人设置由 settings-account 收录），
    // 本区按权限名译“关注”，与权限名拼接（删除关注）一致
    Watching: '关注'
  },
  inline: [
    ...(apps.inline ?? []),
    ['{} has {#} pending application transfer request. You can review those below.', '{} 有 {#} 个待处理的应用转让请求。你可以在下方查看。'],
    ['{} has {#} pending application transfer requests. You can review those below.', '{} 有 {#} 个待处理的应用转让请求。你可以在下方查看。'],
    [
      /^Your organization has third-party application restrictions enabled\. After transferring (.+?), it will no longer be able to access your organization['’]s resources\. For more information on third-party application restrictions and re-enabling access, see \{\}(\.?)$/,
      (_, app: string, dot: string) => `你的组织已启用第三方应用限制。转让 ${app} 后，此应用将无法再访问你组织的资源。有关第三方应用限制及重新启用访问权限的信息，请参阅 {}${dot ? '。' : ''}`
    ],
    [
      'Your organization has third-party application restrictions enabled. After transferring {#}, it will no longer be able to access your organization’s resources. For more information on third-party application restrictions and re-enabling access, see {}',
      '你的组织已启用第三方应用限制。转让 {#} 后，此应用将无法再访问你组织的资源。有关第三方应用限制及重新启用访问权限的信息，请参阅 {}'
    ],
    [
      "Your organization has third-party application restrictions enabled. After transferring {#}, it will no longer be able to access your organization's resources. For more information on third-party application restrictions and re-enabling access, see {}",
      '你的组织已启用第三方应用限制。转让 {#} 后，此应用将无法再访问你组织的资源。有关第三方应用限制及重新启用访问权限的信息，请参阅 {}'
    ],
    [
      'The {} organization restricts the applications that may access its data. This application currently has limited, read-only access to this organization’s public data.',
      '{} 组织限制了可访问其数据的应用。此应用目前仅能以只读方式访问该组织的公开数据。'
    ],
    [
      'Completing this transfer will remove these restrictions for the {} application.',
      '完成此次转让后，{} 应用将不再受这些限制。'
    ]
  ],
  regexp: [
    ...appRules,
    ...(permissions.regexp ?? []),
    [
      /^Your organization has third-party application restrictions enabled\. After transferring ([\w.-]+), it will no longer be able to access your organization’s resources\. For more information on third-party application restrictions and re-enabling access, see (.+?)(\.?)$/,
      (_, app: string, help: string, period: string) => `你的组织已启用第三方应用限制。转让 ${app} 后，此应用将无法再访问你组织的资源。有关第三方应用限制及重新启用访问权限的信息，请参阅 ${help}${period ? '。' : ''}`
    ],
    [
      /^Your organization has third-party application restrictions enabled\. After transferring ([\w.-]+), it will no longer be able to access your organization’s resources\. For more information on third-party application restrictions and re-enabling access, see$/,
      '你的组织已启用第三方应用限制。转让 $1 后，此应用将无法再访问你组织的资源。有关第三方应用限制及重新启用访问权限的信息，请参阅'
    ],
    [/^has (\d+) pending application transfer requests?\. You can review those below\.$/, '有 $1 个待处理的应用转让请求。你可以在下方查看。'],
    [/^These people can manage settings, permissions and webhooks for (.+)\.$/, '这些人员可以管理 $1 的设置、权限和 Web 钩子。']
  ]
} satisfies PageDictionary

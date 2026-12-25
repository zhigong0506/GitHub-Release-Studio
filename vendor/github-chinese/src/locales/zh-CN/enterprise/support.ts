import type { PageDictionary } from '../../../core/types'

/** 企业支持工单和合作伙伴授权。 */
export default {
  scoped: {
    'Add partner': '添加合作伙伴',
    'Allow specified members to view and comment on all enterprise tickets submitted to the':
      '允许指定成员查看和评论提交到以下门户的所有企业工单',
    'GitHub Support portal': 'GitHub 支持门户',
    'upload a support bundle': '上传支持包',
    'Search for a member to add': '搜索要添加的成员',
    'Add support entitlement': '授予支持权限',
    'No users selected': '未选择用户',
    'There aren’t any users selected for the support portal entitlement in this enterprise.': '尚未选择可访问此企业支持门户的用户。',
    'Allow a partner to create and manage support tickets on behalf of this enterprise. This does not give the partner access to this enterprise or its existing tickets.':
      '允许合作伙伴代表此企业创建和管理支持工单。此权限不允许合作伙伴访问企业或其现有工单。',
    'Select a partner': '选择合作伙伴',
    'No partners selected': '未选择合作伙伴',
    'There aren’t any partners approved to manage Support tickets for this enterprise.': '尚未批准任何合作伙伴管理此企业的支持工单。',
    'Adding partner...': '正在添加合作伙伴...',
    'Added partner entitlement.': '已向合作伙伴授予权限。',
    'Support partners': '支持合作伙伴',
    'Remove support partner?': '移除支持合作伙伴？',
    'will no longer be approved to create and manage support tickets on behalf of this enterprise. You can add this partner again later.':
      '将无权再代表此企业创建和管理支持工单。你可以稍后重新添加此合作伙伴。',
    'Remove partner': '移除合作伙伴',
    'Removing partner...': '正在移除合作伙伴...',
    'Removed partner entitlement.': '已撤销合作伙伴权限。'
  },
  inline: [
    [
      'Allow specified members to view and comment on all enterprise tickets submitted to the {} or {}.',
      '允许指定成员查看和评论提交到 {} 的所有企业工单，或{}。'
    ],
    [
      'Allow specified members to view and comment on all enterprise tickets submitted to the {}',
      '允许指定成员查看和评论提交到 {} 的所有企业工单'
    ]
  ],
  regexp: [
    [
      /^Allow members to view and comment on all support tickets for this enterprise\. Enterprise administrators are automatically entitled in addition to the (\d[\d,]*) members? granted below\. Entitled members will need to either use a verified domain email that matches the ticket author or be CC['’]d on the ticket to be able to view and comment\.$/,
      '允许成员查看和评论此企业的所有支持工单。除下方获授权的 $1 位成员外，企业管理员也自动拥有此权限。获授权的成员必须使用与工单提交者匹配的已验证域名邮箱，或被列为工单的抄送人，才能查看和评论工单。'
    ],
    [/^(.+?) - GitHub Partner$/, '$1 - GitHub 合作伙伴'],
    [/^Remove (.+?)(?: - GitHub Partner)? as a support partner$/, '移除支持合作伙伴 $1']
  ]
} satisfies PageDictionary

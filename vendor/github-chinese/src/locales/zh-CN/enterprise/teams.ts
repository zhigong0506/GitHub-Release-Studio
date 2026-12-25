import type { PageDictionary } from '../../../core/types'

/** 企业团队的成员、组织、角色及设置。 */
export default {
  scoped: {
    'Name cannot be empty.': '名称不能为空。',
    'Create Enterprise team': '创建企业团队',
    'Team name available.': '团队名称可用。',
    'Your new team has been successfully created.': '已成功创建团队。',
    'Your team has no members': '你的团队还没有成员',
    "Use the 'Add members' button below to add members and start building your team.": '使用下方的“添加成员”按钮添加成员，开始组建团队。',
    'Select members': '选择成员',
    'Search members': '搜索成员',
    'Find a member...': '查找成员…',
    'Find a member…': '查找成员…',
    'More member actions': '更多成员操作',
    'Removed member might lose permissions to organizations or repositories.': '被移除的成员可能会失去对组织或存储库的访问权限。',
    'Your team has been successfully updated.': '已成功更新团队。',
    'We couldn’t find any matching members': '未找到匹配的成员',
    'No members match your search criteria. Adjust your search or clear the filter to view all members.':
      '没有成员符合你的搜索条件。请调整搜索条件或清除筛选器以查看所有成员。',
    'Comfortable display density': '宽松显示密度',
    'Compact display density': '紧凑显示密度',
    'Add organizations': '添加组织',
    'No more organizations to add': '没有更多可添加的组织',
    'All organizations of your enterprise have been added to this team.': '企业中的所有组织均已添加到此团队。',
    'More organization actions': '更多组织操作',
    "We couldn't find any matching organizations": '未找到匹配的组织',
    'No organization match your search criteria. Adjust your search or clear the filter to view all organizations.':
      '没有组织符合你的搜索条件。请调整搜索条件或清除筛选器以查看所有组织。',
    'You have no assigned roles': '尚未分配任何角色',
    'You can assign multiple enterprise roles to your team.': '你可以为团队分配多个企业角色。',
    "This action cannot be undone and will remove this team's configuration, including its membership list and permission settings. This operation may take time depending on the number of users, organizations, and roles associated.":
      '此操作无法撤销，且会移除此团队的配置，包括成员列表和权限设置。所需时间取决于关联的用户、组织和角色数量。',
    'Edit team': '编辑团队',
    'Team picture': '团队头像',
    "You're about to delete": '你即将删除',
    'You’re about to delete': '你即将删除',
    'Please type': '请输入',
    'to confirm': '以确认',
    'This operation may take time depending on the number of users, organizations, and roles associated.':
      '此操作可能需要一些时间，具体取决于关联的用户、组织和角色数量。',
    "This action cannot be undone and will remove this team's configuration, including its membership list and permission settings. Any access grants through the team will also be removed.":
      '此操作无法撤销，将移除此团队的配置，包括成员列表和权限设置。通过此团队授予的所有访问权限也将被撤销。',
    'Update team': '更新团队',
    'Team organizations': '团队组织',
    'Team roles': '团队角色',
    'Enterprise team roles': '企业团队角色',
    'Enterprise team members': '企业团队成员',
    'Enterprise team organizations': '企业团队组织',
    'Enterprise team details navigation': '企业团队详情导航',
    'Create enterprise team': '创建企业团队',
    'Edit enterprise team': '编辑企业团队',
    'Edit Enterprise team': '编辑企业团队',
    'New enterprise team': '新建企业团队'
  },
  mergeText: [
    '.blankslate-heading, .blankslate-description, .blankslate > :is(h2, h3, p)',
    '[data-component="Blankslate.Heading"], [data-component="Blankslate.Description"], [class*="Blankslate-Heading"], [class*="Blankslate-Description"]'
  ],
  attributeRules: [[':is(dialog, [role="dialog"]) [role="region"]', 'aria-label', /^Time warning$/, '耗时提醒']],
  regexp: [
    [/^Your team has access to all organizations in (.+?)\.$/, '你的团队可访问 $1 中的所有组织。'],
    [/^(\d[\d,]*) enterprise teams?$/, '$1 个企业团队'],
    [/^You['’]re about to delete (\d[\d,]*) enterprise teams?$/, '你即将删除 $1 个企业团队'],
    [/^Please type (.+?) to confirm$/, '请输入 $1 以确认'],
    [/^Select no more than (\d[\d,]*) members? per operation\.$/, '每次操作最多选择 $1 位成员。'],
    [/^You['’]re about to remove (.+?) from the (.+?) team\.$/, '你即将从 $2 团队中移除 $1。']
  ],
  inline: [
    [/^You['’]re about to delete\{#\}enterprise teams?$/, '你即将删除 {#} 个企业团队'],
    ['Please type {} to confirm', '请输入 {} 以确认'],
    [/^You['’]re about to remove\{\}from the\{\}team\.$/, '你即将取消 {} 在 {} 团队中的成员资格。']
  ],
  contextual: [
    [
      'dialog, [role="dialog"]',
      { "You're about to remove": '你即将取消', 'from the': '在', 'team.': '团队中的成员资格。', 'Time warning': '耗时提醒' }
    ]
  ]
} satisfies PageDictionary

import { DATE_SOURCE, translateDate } from '../helpers'
import type { PageDictionary } from '../../../core/types'

const ORG = '([\\w.-]+)'

/**
 * 组织设置「常规」页：组织个人资料表单、产品内消息、服务条款、Patreon、开发人员计划、
 * 危险区域（重命名、存档、取消存档、删除）及确认对话框。
 * 个人设置已收录为 static 的同名词条（Profile picture、Update profile、Upload a photo…、
 * Link to social profile、开发人员计划标题与按钮等）不再重复。
 * 重命名警告片段、Patreon 片段与开发人员计划说明为个人设置共用，放 static。
 */
export default {
  static: {
    'The announcement message is empty.': '公告内容为空。',

    'Member appearance': '成员显示方式',
    'Profile name visibility': '个人资料名称可见性',
    "If enabled, members' profile names will be visible with their handles in places like repositories, issues, pull requests, and discussions.":
      '启用后，存储库、议题、拉取请求和讨论等位置会同时显示成员的个人资料名称和用户名。',
    'Learn more about showing member profile names.': '详细了解如何显示成员的个人资料名称。',

    // 产品指南和推荐
    'Allow GitHub to use product usage data to provide members of your organization with personalized product guidance and recommendations.':
      '允许 GitHub 使用产品使用数据，为组织成员提供个性化的产品指南和推荐。',
    'Unsaved changes to your info form may be lost.': '信息表单中未保存的更改可能会丢失。',
    'Social account': '社交帐户',
    // 接受 GitHub 客户协议（「This business — not <strong>用户</strong> (your user account), …」见 inline）
    'Accept GitHub customer agreement': '接受 GitHub 客户协议',
    'Do you want to give ownership of your organization to your business?': '是否要将组织的所有权转让给你的企业？',
    'Yes, I want to sign the GitHub customer agreement on behalf of my business.': '是，我要代表我的企业签署 GitHub 客户协议。',
    'What is the name of the business that owns this account?': '拥有此帐户的企业名称是什么？',
    'The name of the company that owns this account': '拥有此帐户的公司名称',
    'e.g, Acme, Inc.': '例如：Acme, Inc.',
    'Accepting terms...': '正在接受条款...',
    'GitHub customer agreement': 'GitHub 客户协议',
    "GitHub's customer agreement requires you to transfer the ownership of your organization to your business. Enter your business details below to continue. You can change these at any time by accessing your organization’s billing information.":
      'GitHub 客户协议要求你将组织的所有权转让给你的企业。请在下方输入企业详细信息以继续。你可以随时在组织的计费信息中更改这些信息。',
    'Business/Institution name': '企业/机构名称',
    'An error occurred while saving business information.': '保存企业信息时出错。',
    // 重命名、存档
    'Rename your organization?': '重命名组织？',
    'Type in the name of the organization to confirm that you want to archive this organization.': '输入组织名称以确认存档此组织。',
    // 重命名进度与完成页（「Remember to <a>…</a> to point to the new location.」「View <strong>组织</strong> settings」见 inline）
    'Renaming your organization…': '正在重命名组织…',
    'Renaming your organization...': '正在重命名组织...',
    'This may take a few minutes to complete.': '这可能需要几分钟才能完成。',
    'Your organization has been renamed': '你的组织已重命名',
    // 组织个人资料
    'Organization display name': '组织显示名称',
    'Domain is approved': '域名已获批准',
    'Domain is pending verification': '域名等待验证',
    'Email (will be public)': '电子邮件（将公开）',
    '(will be public)': '（将公开）',
    'Billing email': '计费电子邮件',
    'Add more billing email recipients in the': '如需添加更多计费电子邮件收件人请前往',
    'billing page': '计费页面',
    'Gravatar email': 'Gravatar 电子邮件',
    // 赞助语境的 updates → 动态（与赞助词典“电子邮件动态”一致）
    'Sponsors update email': '赞助动态电子邮件',
    'The developers and organizations that your organization sponsors can send you updates to this email.':
      '你的组织赞助的开发者和组织可以向此电子邮件地址发送动态。',
    "Note: To apply for a publisher verification your organization's profile picture should not be irrelevant, abusive or vulgar. It should not be a default image provided by GitHub.":
      '注意：要申请发布者验证，组织个人资料图片不得无关、侮辱或低俗。图片也不能是 GitHub 提供的默认图像。',
    'Note: To apply for a publisher verification your organization’s profile picture should not be irrelevant, abusive or vulgar. It should not be a default image provided by GitHub.':
      '注意：要申请发布者验证，组织个人资料图片不得无关、侮辱或低俗。图片也不能是 GitHub 提供的默认图像。',

    // 产品内消息
    'In-product messages': '产品内消息',
    'Notify account admins about exclusive GitHub products, services, offers, and events.':
      '向帐户管理员通知 GitHub 独家产品、服务、优惠和活动。',
    'Allow members in your organization to request access to products, budget, or features.': '允许组织成员申请使用产品、预算或功能。',
    'Show your organization members tips about enabled products and features.': '向组织成员显示已启用产品和功能的提示。',
    'Customer Research': '客户调研',
    'Allow GitHub to contact members in your organization for research and feedback surveys.':
      '允许 GitHub 联系组织成员参与调研和反馈问卷。',
    'Product guidance and recommendations': '产品指南和推荐',
    "Your enterprise has disabled these emails. This organization's preference cannot enable them.":
      '你的企业已禁用这些电子邮件。此组织的首选项无法启用。',
    'Your enterprise has disabled these emails. This organization’s preference cannot enable them.':
      '你的企业已禁用这些电子邮件。此组织的首选项无法启用。',

    // 服务条款
    'Best for individuals wanting the freedom to move data and remain independent of a corporation.':
      '适合希望自由迁移数据、不依附于企业的个人。',
    'Read the Standard Terms of Service': '阅读标准服务条款',
    'Best for businesses that need to protect their intellectual property and secure visibility into their data.':
      '适合需要保护知识产权并掌握数据可见性的企业。',
    'Read the GitHub customer agreement': '阅读 GitHub 客户协议',
    'Read the GitHub Customer Agreement': '阅读 GitHub 客户协议',
    'Sign GitHub customer terms': '签署 GitHub 客户条款',
    'Yes, I want to sign these terms on behalf of my business.': '是，我要代表我的公司签署这些条款。',
    'Accept terms': '接受条款',

    // Patreon（个人设置共用片段）：connect → 连接，link → 链接
    'Connect a Patreon account for': '为',
    'to sponsor maintainers with. Get recognition on GitHub for sponsorships made on Patreon when the sponsored person has linked Patreon and GitHub, too, and has a public GitHub Sponsors profile.':
      '连接 Patreon 帐户以赞助维护者。如果被赞助者也链接了 Patreon 和 GitHub，并且拥有公开的 GitHub 赞助个人资料，你在 Patreon 上的赞助也会在 GitHub 上得到认可。',

    // 开发人员计划（个人设置共用）：「Check out the Developer site」+「for guides, …」，片段间原文无逗号，译文不加
    'for guides, our API reference, and other resources for building applications that integrate with GitHub. Make sure your contact information is up-to-date below. Thanks for being a member!':
      '以获取指南、API 参考以及构建 GitHub 集成应用的其他资源。请确保下方联系信息是最新的。感谢你的加入！',
    'Thanks for updating your Developer Program contact information!': '感谢你更新开发人员计划联系信息！',

    // 危险区域：重命名（个人设置共用片段）
    'Rename organization': '重命名组织',
    'Renaming your organization can have': '重命名组织可能会产生',
    'unintended side effects': '意外的副作用',
    'This organization cannot be renamed because it is archived.': '此组织已存档，无法重命名。',
    'Really rename your organization?': '确定要重命名组织吗？',
    // 原文无逗号，译文不加；与 projects/settings.ts 同句一致
    'Unexpected bad things will happen if you don’t read this!': '不读完以下内容可能会造成意想不到的后果！',
    "Unexpected bad things will happen if you don't read this!": '不读完以下内容可能会造成意想不到的后果！',
    'set up redirects for your old profile page.': '为旧的个人资料页面设置重定向。',
    'set up redirects for Pages sites.': '为页面站点设置重定向。',
    'create redirects for your repositories (web and git access).': '为你的存储库创建重定向（网页和 Git 访问）。',
    'You will need to update your local repositories to point to the new location.': '你需要更新本地存储库，使其指向新位置。',
    'Renaming may take a few minutes to complete.': '重命名可能需要几分钟才能完成。',
    'I understand, let’s rename my organization': '我已了解，重命名组织',
    "I understand, let's rename my organization": '我已了解，重命名组织',
    'Rename your organization': '重命名组织',
    'Change organization’s name': '更改组织名称',
    "Change organization's name": '更改组织名称',
    'Organization name may only contain alphanumeric characters or single hyphens, and cannot begin or end with a hyphen':
      '组织名称只能包含字母、数字或单个连字符，且不能以连字符开头或结尾',
    'Organization name is not available': '组织名称不可用',

    // 危险区域：存档
    'Archive this organization': '存档此组织',
    'Mark this organization and all its repositories as archived and read-only.': '将此组织及其所有存储库标记为已存档并设为只读。',
    'Archive organization': '存档组织',
    'Archive the organization': '存档组织',
    'This organization will be archived.': '此组织将被存档。',
    'Modifying settings will be limited and creating new repositories will be blocked.': '修改设置将受到限制，且无法创建新存储库。',
    'All repositories will be': '所有存储库都将',
    'and be read-only.': '并设为只读。',
    'Before you archive, please consider:': '存档前，请考虑：',
    'Updating any organization settings': '更新组织设置',
    'Making a note in your': '添加说明至',
    'organization README': '组织自述文件',
    'I understand the consequences, archive this organization': '我了解后果，存档此组织',
    'Unarchive this organization': '取消存档此组织',
    'Mark this organization as unarchived and read-write.': '将此组织标记为未存档并恢复读写。',
    'Unarchive organization': '取消存档组织',
    'Unarchive the organization': '取消存档组织',
    'This organization will be unarchived.': '此组织将取消存档。',
    'Modifying settings will be possible and creating new repositories will be unblocked.': '将可以修改设置，并可以创建新存储库。',
    // 「Repositories will remain」+ <strong>archived</strong> +「and need to be unarchived separately.」：原文无逗号，译文不加
    'Repositories will be remain': '存储库将保持',
    'Repositories will remain': '存储库将保持',
    'and need to be unarchived separately.': '状态并需要分别取消存档。',
    'I understand the consequences, unarchive this organization': '我了解后果，取消存档此组织',
    'Most organization settings are hidden for an archived organization. This organization must be unarchived to change them.':
      '已存档组织的大多数设置已隐藏。须先取消存档此组织才能更改这些设置。',
    'This organization has been archived.': '此组织已存档。',
    'This organization has been archived and is read-only.': '此组织已存档，处于只读状态。',

    // 危险区域：删除
    'Delete this organization': '删除此组织',
    'Once deleted, it will be gone forever. Please be certain.': '删除后将无法恢复。请谨慎操作。',
    'Are you sure you want to delete this?': '确定要删除吗？',
    'Deleting the': '删除',
    'organization will delete all of its repositories. The': '组织将删除其所有存储库。同时',
    'username will be unavailable for 90 days.': '用户名将在 90 天内不可用。',
    'Before proceeding, please be sure to review the': '继续之前，请务必查看',
    'regarding account deletion.': '中关于删除帐户的内容。',
    'Enter this organization’s name to confirm': '输入此组织的名称以确认',
    "Enter this organization's name to confirm": '输入此组织的名称以确认',
    'Cancel plan and delete the organization': '取消计划并删除组织',
    'Delete organization': '删除组织'
  },
  scoped: {
    'Critical message': '重要消息',
    'Critical message for all members of this organization': '向此组织所有成员显示的重要消息',
    'Expiration date': '到期日期',
    'If set, the announcement will expire at midnight UTC at the start of the chosen day.':
      '设置后，公告将在所选日期开始时的 UTC 午夜到期。',
    'Allow users to dismiss the announcement': '允许用户关闭公告',
    Guidelines: '指南',
    'Use this announcement to display a critical message on all pages of this organization. For a non-critical message, start a':
      '使用此公告在组织的所有页面上显示重要消息。如需发布非重要消息，请发起',
    discussion: '讨论',
    'Limit the message to 1-2 brief sentences to occupy less display space. Link to a discussion for more context, guidance, and optional conversation. Avoid adding headings because they can reduce accessibility.':
      '请将消息限制为 1 至 2 个简短句子，以减少显示空间。可链接到讨论，提供更多背景、指导和交流机会。请避免添加标题，以免影响无障碍访问。',
    'Publish announcement': '发布公告',
    'Publishing announcement...': '正在发布公告...',
    'Error setting announcement: announcements must either have an expiration date or be dismissible.':
      '设置公告时出错：公告必须设置到期日期或允许用户关闭。',
    'The announcement was successfully published. It will be displayed to all users of this organization.':
      '公告已发布，将向此组织的所有用户显示。',
    'The announcement banner will appear to users as shown above.': '用户看到的公告横幅将如上所示。',

    'on behalf of': '代表',
    'Terms of service updated!': '服务条款已更新！',
    // 签署客户条款区域的取消按钮（小写原文）
    cancel: '取消',
    // 开关的状态文字（Primer ToggleSwitch）
    On: '开',
    Off: '关',
    // 保存个人资料后的提示
    'Profile updated.': '组织个人资料已更新。',
    // 与个人设置共用的表单词（「Upload new picture」「Danger zone」团队设置页也用，由 teams 收录为 static）
    Email: '电子邮件',
    Location: '所在地',
    'Select a location': '选择所在地',
    'Find a location...': '查找所在地...',
    'Find a location…': '查找所在地…',
    'Clear Location': '清除所在地',
    'Social accounts': '社交帐户',
    // 「Billing email」+「(Private)」；整段在同一文本节点时另收。非可见性义 private → 私密（与“私密电子邮件”一致）
    '(Private)': '（私密）',
    'Billing email (Private)': '计费电子邮件（私密）',
    'Gravatar email (Private)': 'Gravatar 电子邮件（私密）',
    'Sponsors update email (Private)': '赞助动态电子邮件（私密）',
    // 原文无逗号，与「Add more billing email recipients in the」+「billing page」+「.」拼读结果一致
    'Add more billing email recipients in the billing page.': '如需添加更多计费电子邮件收件人请前往计费页面。',
    'Patreon account': 'Patreon 帐户',
    'Disconnect Patreon': '断开 Patreon 连接',
    'Danger Zone': '危险区域',
    // 重命名
    'Renaming your organization can have unintended side effects.': '重命名组织可能会产生意外的副作用。',
    'set up redirects for your Pages sites.': '为你的页面站点设置重定向。',
    'New organization name': '新组织名称',
    'Enter a new name': '输入新名称',
    'Organization was successfully renamed.': '组织已重命名。',
    'Your organization has been renamed.': '你的组织已重命名。',
    'Your organization is being renamed.': '正在重命名你的组织。',
    // 删除受阻
    'This organization cannot be deleted because it has an active sponsorship.': '此组织有进行中的赞助，无法删除。',
    'Your organization is currently sponsoring': '你的组织当前正在赞助',
    'Cancel your sponsorships before deleting this organization.': '删除此组织前，请先取消赞助。',
    'This organization is part of an enterprise account': '此组织隶属于企业帐户',
    'Remove organization from enterprise': '从企业中移除组织',
    Promotions: '推广',
    'Member requests': '成员请求',
    Tips: '提示',
    Emails: '电子邮件',
    'Unable to update': '无法更新',
    // 全站 static 为个人资料译法，组织设置页另收
    'Profile updated successfully': '组织个人资料已更新',
    Standard: '标准',
    Corporate: '公司',
    // 重命名警告句首的「We」由 inline 整句译出，不单收（与计费日期选择器的星期表头同形）
    archived: '存档',
    'Please provide': '请就此功能提供',
    feedback: '反馈',
    'on this feature.': '。',
    'Please type': '请输入',
    'to confirm.': '以确认。'
  },
  regexp: [
    [
      new RegExp('^Posted to ([\\w.-]+) on (' + DATE_SOURCE + ')$'),
      (_, org: string, date: string) => `${translateDate(date)}发布到 ${org}`
    ],
    // 重命名完成页的按钮未拆开时：View <组织> settings（排除常见词，免得误伤“View organization settings”之类）
    [/^View (?!(?:organization|repository|team|account|all|your|the|my)\b)([\w.-]+) settings$/, '查看 $1 的设置'],
    [/^Link to social profile (\d+)$/, '社交帐户链接 $1'],
    [new RegExp(`^Your organization ${ORG} is being archived\\.$`), '正在存档组织 $1。'],
    [new RegExp(`^Your organization ${ORG} has been unarchived\\.$`), '组织 $1 已取消存档。'],
    [new RegExp(`^Please type ${ORG} to confirm\\.$`), '请输入 $1 以确认。'],
    [new RegExp(`^To confirm, type "${ORG}" in the box below$`), '要确认，请在下方输入框中输入“$1”'],
    [
      new RegExp(
        `^Deleting the ${ORG} organization will delete all of its repositories\\. The ${ORG} username will be unavailable for 90 days\\.$`
      ),
      '删除 $1 组织将删除其所有存储库。$2 用户名将在 90 天内不可用。'
    ],
    [
      new RegExp(
        `^Connect a Patreon account for ${ORG} to sponsor maintainers with\\. Get recognition on GitHub for sponsorships made on Patreon when the sponsored person has linked Patreon and GitHub, too, and has a public GitHub Sponsors profile\\.$`
      ),
      '为 $1 连接 Patreon 帐户以赞助维护者。如果被赞助者也链接了 Patreon 和 GitHub，并且拥有公开的 GitHub 赞助个人资料，你在 Patreon 上的赞助也会在 GitHub 上得到认可。'
    ]
  ],
  // 重命名警告：「We」+ <strong>will</strong> / <strong>will not</strong> + 后半句，槽位里的 will / will not
  // 由 billing.ts 的 static 译成“将 / 不会”，拼读为“我们不会为旧的个人资料页面设置重定向。”
  inline: [
    [
      'This business — not {} (your user account), will own and/or control any content posted to the organization',
      '此企业（而非你的用户帐户 {}）将拥有和/或控制发布到组织的任何内容'
    ],
    ['By clicking “Accept terms”, you agree to the {} and the {}{}.', '点击“接受条款”即表示你同意 {}和{}{}。'],
    ['I agree to the {} and the {}{}.', '我同意{}和{}{}。'],
    ['Remember to {} to point to the new location.', '记得{}，使其指向新位置。'],
    ['View {} settings', '查看 {} 的设置'],
    ['We {} create redirects for your repositories (web and git access).', '我们{}为你的存储库创建重定向（网页和 Git 访问）。'],
    ['We {} set up redirects for your old profile page.', '我们{}为旧的个人资料页面设置重定向。'],
    ['We {} set up redirects for Pages sites.', '我们{}为页面站点设置重定向。'],
    ['We {} set up redirects for your Pages sites.', '我们{}为你的页面站点设置重定向。']
  ]
} satisfies PageDictionary

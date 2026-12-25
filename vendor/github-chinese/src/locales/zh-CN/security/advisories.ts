import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, joinCjk, translateTime } from '../helpers'

/** 状态切换的计数：状态作定语（3 个已发布的） */
const ADVISORY_STATE: Readonly<Record<string, string>> = {
  Draft: '草稿',
  Triage: '待分类的',
  Published: '已发布的',
  Closed: '已关闭的'
}

const LIST_STATE: Readonly<Record<string, string>> = {
  published: '已发布的安全公告',
  draft: '安全公告草稿',
  closed: '已关闭的安全公告',
  triage: '待分类的安全公告'
}

const SEVERITY_FILTER: Readonly<Record<string, string>> = {
  'All severities': '所有严重性',
  Low: '低',
  Moderate: '中',
  High: '高',
  Critical: '严重'
}

const SORT: Readonly<Record<string, string>> = {
  Newest: '最新',
  Oldest: '最早',
  'Recently updated': '最近更新',
  'Least recently updated': '最久未更新'
}

/** 自动补全显示说明；只翻译显示文字，data-value 保持原文。 */
const FILTER_SUGGESTION = '[role="option"][data-action*="repository-advisories-filter#"]'

/** 「octocat, monalisa, and hubot」→「octocat、monalisa 和 hubot」 */
function joinNames(names: string): string {
  return names
    .replace(/,? and /, ' 和 ')
    .split(', ')
    .join('、')
}

/**
 * 安全公告：存储库安全公告列表 / 详情 / 表单、专用漏洞报告、
 * 全局 GitHub Advisory Database（/advisories）。
 */
export default {
  static: {
    // 存储库安全公告列表
    'View known security vulnerabilities and report new vulnerabilities privately to maintainers.':
      '查看已知安全漏洞并向维护者私下报告新漏洞。',
    "View information about security vulnerabilities from this repository's maintainers.": '查看此存储库维护者发布的安全漏洞信息。',
    'View information about security vulnerabilities from this repository’s maintainers.': '查看此存储库维护者发布的安全漏洞信息。',
    "Privately discuss, fix, and publish information about security vulnerabilities in your repository's code.":
      '私下讨论、修复并发布存储库代码中安全漏洞的信息。',
    'Privately discuss, fix, and publish information about security vulnerabilities in your repository’s code.':
      '私下讨论、修复并发布存储库代码中安全漏洞的信息。',
    'Filter advisories: severity:critical, ecosystem:npm': '筛选公告：severity:critical, ecosystem:npm',
    'Filter advisories: severity:critical, ecosystem:npm, sort:newest': '筛选公告：severity:critical, ecosystem:npm, sort:newest',
    'Available filters': '可用筛选器',
    'Clear current search query, filters, and sorts': '清除当前搜索、筛选器和排序',
    'Narrow your search': '缩小搜索范围',
    'New draft security advisory': '新建安全公告草稿',

    // 存储库安全公告详情（维护者）
    'Draft Advisory': '公告草稿',
    'Edit advisory': '编辑公告',
    'Edit advisory credits': '编辑公告致谢',
    'Publish advisory': '发布公告',
    'Request CVE': '申请 CVE',
    'Request CVE ID': '申请 CVE ID',
    'Close security advisory': '关闭安全公告',
    'Reopen security advisory': '重新打开安全公告',
    'Accept and open as draft': '接受并作为草稿打开',
    'Start a temporary private fork': '创建临时私有复刻',
    'Temporary private fork': '临时私有复刻',
    'Collaborate on a patch in private': '私下协作修复',
    'Open a draft security advisory': '创建安全公告草稿',
    'Create draft security advisory': '创建安全公告草稿',
    'Update security advisory': '更新安全公告',
    'Submit report': '提交报告',
    'Private vulnerability report': '专用漏洞报告',
    'Privately report a security vulnerability': '私下报告安全漏洞',
    'Advisory details': '公告详细信息',
    'Advisory Credits': '公告致谢',
    'No known CVE': '无已知 CVE',
    'No CVE': '无 CVE',
    Reporter: '报告者',
    Analyst: '分析者',
    Finder: '发现者',
    Coordinator: '协调者',
    'Remediation developer': '修复开发人员',
    'Remediation reviewer': '修复审查者',
    'Remediation verifier': '修复验证者',
    'Package name': '软件包名称',

    // 公告表单
    'CVE identifier': 'CVE 标识符',
    'Request CVE ID later': '稍后申请 CVE ID',
    'I have an existing CVE ID': '我已有 CVE ID',
    'Affected products': '受影响的产品',
    'Select an ecosystem': '选择生态系统',
    'Add another affected product': '添加其他受影响的产品',
    'Please fill out the details': '请填写详细信息',
    'Common weakness enumerator (CWE)': '通用弱点枚举 (CWE)',
    'Search by CWE': '按 CWE 搜索',

    // 公告字段
    Package: '软件包',
    'Affected versions': '受影响的版本',
    'Patched versions': '已修补的版本',
    'Patched version': '已修补的版本',
    References: '参考资料',
    'No package listed': '未列出软件包',
    'No known source code': '无已知源代码',
    'External ID': '外部 ID',
    'No External ID': '无外部 ID',
    'Malware type': '恶意软件类型',

    // GitHub Advisory Database：列表
    'GitHub Advisory Database': 'GitHub 公告数据库',
    'Filter advisories': '筛选公告',
    'GitHub reviewed advisories': 'GitHub 已审查公告',
    'All reviewed': '全部已审查',
    'Unreviewed advisories': '未审查公告',
    'All unreviewed': '全部未审查',
    'Malware advisories': '恶意软件公告',
    'All malware': '全部恶意软件',
    'CC-BY-4.0 License': 'CC-BY-4.0 许可证',
    'Language support': '语言支持',
    'About GitHub Advisory Database': '关于 GitHub 公告数据库',
    'Search by CVE/GHSA ID, package, severity, ecosystem, credit…': '按 CVE/GHSA ID、软件包、严重性、生态系统、致谢搜索…',
    'Search by CVE/GHSA ID, package, severity, ecosystem, credit...': '按 CVE/GHSA ID、软件包、严重性、生态系统、致谢搜索...',
    'Filter by CWE': '按 CWE 筛选',
    // 公告条目：<CVE> was published for <软件包> (<生态系统>) <时间>；整句见 inline，这里是整句未命中时的片段
    'was published for': '已发布 影响',
    'was published': '发布于',
    // Advisories are also available from the <GraphQL API>
    'Advisories are also available from the': '公告也可从以下接口获取',

    // GitHub Advisory Database：详情
    'GitHub Reviewed': 'GitHub 已审查',
    Unreviewed: '未审查',
    Malware: '恶意软件',
    '• Updated': '• 更新于',
    'Vulnerability details': '漏洞详细信息',
    // Published by the <National Vulnerability Database> <时间>；整句见 inline，这里是整句未命中时的片段
    'Published by the': '发布者',
    'National Vulnerability Database': '美国国家漏洞数据库',
    'Published to the GitHub Advisory Database': '发布到 GitHub 公告数据库',
    'Checking history': '正在检查历史记录',
    'See something to contribute?': '有内容要补充？',
    'Suggest improvements for this vulnerability': '为此漏洞提出改进建议',
    'Suggest improvements for this advisory on the GitHub Advisory Database.': '在 GitHub 公告数据库中为此公告提出改进建议。',
    'See advisory in GitHub Advisory Database': '在 GitHub 公告数据库中查看公告',
    'See all of your affected repositories': '查看所有受影响的存储库',
    'Advisory links': '公告链接',
    'Improve this advisory': '改进此公告'
  },
  scoped: {
    // 其他区域也出现的同形文字，本区域内单独生效
    // 公告致谢（计费页的 Credits 是额度，见 settings-account/billing）
    Credits: '致谢',
    'Security vulnerability database inclusive of CVEs and GitHub originated security advisories from the world of open source software.':
      '收录开源软件领域 CVE 及 GitHub 发起的安全公告的安全漏洞数据库。',
    'Last updated': '最后更新',
    Advisory: '公告',
    Reviewed: '审查于',
    'was closed': '关闭于',
    'Advisory status: Closed': '公告状态：已关闭',
    'Source code': '源代码',
    // 时间线：<用户> published to <存储库> <时间>；整句见 inline，这里是整句未命中时的片段
    'published to': '发布到',
    advisories: '条公告',
    advisory: '条公告',
    Collaborators: '协作者',
    Other: '其他',
    'An unexpected error occurred. Please try again.': '发生意外错误。请重试。',
    // 安全公告维护者界面；公告正文和描述模板仍属于用户内容。
    'Give some credit!': '表达谢意！',
    'You can now credit people to thank them for helping with this Security Advisory': '现在可以在此安全公告中向提供帮助的人致谢',
    'Not now': '暂不',
    'Comments can only be seen by collaborators and will remain private when the advisory is published.':
      '评论仅协作者可见，公告发布后仍保持私密。',
    'Required advisory information': '必需的公告信息',
    'We need to know a few more details before we can publish this advisory.': '发布此公告前，还需要补充一些详细信息。',
    'Required information missing': '缺少必需信息',
    'Please edit the advisory and list affected version(s).': '请编辑公告并列出受影响的版本。',
    'Please edit the advisory and add a severity.': '请编辑公告并添加严重性。',
    'Suggested advisory information': '建议的公告信息',
    'Provide additional information to help your users prioritize and remediate this advisory appropriately.':
      '提供补充信息，帮助用户确定此公告的优先级并采取适当的修复措施。',
    'Notify your users of safe update options.': '告知用户可安全更新的选项。',
    'Once requested, GitHub will review this advisory in order to assign a CVE.': '申请后，GitHub 将审查此公告并分配 CVE。',
    'We may contact you for more information.': '我们可能会联系你了解更多信息。',
    'Learn more about repository security advisories.': '了解存储库安全公告。',
    'Confidential. Only maintainers will see this comment.': '机密。仅维护者可见此评论。',
    'Confidential.': '机密。',
    'Only maintainers will see this comment.': '仅维护者可见此评论。',
    '— Please edit the advisory and list affected version(s).': '— 请编辑公告并列出受影响的版本。',
    '— Notify your users of safe update options.': '— 告知用户可安全更新的选项。',
    'Add your confidential comment here...': '在此添加私密评论...',
    'Add users or teams': '添加用户或团队',
    'Only the following users and teams can see and collaborate on this advisory:': '只有以下用户和团队可查看此公告并参与协作：',
    Publishers: '发布者',
    'Only the following users and teams can publish this advisory:': '只有以下用户和团队可发布此公告：',
    'Lock advisory': '锁定公告',
    'Are you sure you want to lock this advisory?': '确定要锁定此公告吗？',
    "Other users can't edit or update this advisory.": '其他用户无法编辑或更新此公告。',
    'Other users can’t edit or update this advisory.': '其他用户无法编辑或更新此公告。',
    'Repository administrators can still make changes.': '存储库管理员仍可进行更改。',
    'You can always unlock this advisory again in the future.': '以后随时可以再次解锁此公告。',
    'Optionally, choose a reason for locking this advisory.': '可选择锁定此公告的原因。',
    'Unlock advisory': '解锁公告',
    'Are you sure you want to unlock this advisory?': '确定要解锁此公告吗？',
    'Everyone with access will be able to edit this advisory once more.': '所有具有访问权限的人都将能够再次编辑此公告。',
    'You can always lock this advisory again in the future.': '以后随时可以再次锁定此公告。',
    'Collaborate on a patch': '协作修复',
    'Use the temporary private fork to collaborate on a patch for this advisory.': '使用临时私有复刻协作修复此公告涉及的漏洞。',
    'the temporary private fork': '临时私有复刻',
    'Clone and create a new branch': '克隆并新建分支',
    'Make your changes, then push': '进行更改后推送',
    'Delete temporary private fork': '删除临时私有复刻',
    'I want to delete this temporary private fork': '我要删除此临时私有复刻',
    'The temporary fork was deleted!': '临时复刻已删除！',
    "Hang tight. We're creating the repository for you.": '请稍候。正在为你创建存储库。',
    'Hang tight. We’re creating the repository for you.': '请稍候。正在为你创建存储库。',
    'Creating a security update': '正在创建安全更新',
    'Creating ogame-vue-ts-ghsa-m47w-m673-45c7': '正在创建 ogame-vue-ts-ghsa-m47w-m673-45c7',
    'It might take a few minutes for large repositories.': '大型存储库可能需要几分钟。',
    'created the temporary private fork setube/ogame-vue-ts-ghsa-m47w-m673-45c7':
      '创建了临时私有复刻 setube/ogame-vue-ts-ghsa-m47w-m673-45c7',
    'deleted the temporary private fork setube/ogame-vue-ts-ghsa-m47w-m673-45c7':
      '删除了临时私有复刻 setube/ogame-vue-ts-ghsa-m47w-m673-45c7',
    'No changes': '无更改',
    'No changes are waiting to be merged.': '没有等待合并的更改。',
    'Send this advisory to GitHub for review.': '将此公告发送给 GitHub 审查。',
    'This advisory will become public immediately.': '此公告将立即公开。',
    'The advisory was updated.': '公告已更新。',
    'Are you sure you want to publish this advisory? This action can only be undone by contacting support.':
      '确定要发布此公告吗？此操作只能通过联系支持撤销。',
    'The advisory was published!': '公告已发布！',
    'This advisory has been published.': '此公告已发布。',
    'You can still request a CVE for this advisory below.': '仍可在下方为此公告申请 CVE。',
    'Are you sure you want to request a CVE?': '确定要申请 CVE 吗？',
    'Requesting...': '申请中...',
    'A CVE has been requested for this advisory.': '已为此公告申请 CVE。',
    'No user/team found': '未找到用户/团队',
    'Atom feed': 'Atom 订阅源',
    // 生态系统筛选项、公告表单的生态系统选项（与 npm、pip 等并列）；产品名按用户规定译出
    'GitHub Actions': 'GitHub 操作'
  },
  contextual: [
    [
      `${FILTER_SUGGESTION} .autocomplete-text-qualifier`,
      {
        'critical, high, moderate, low': '严重、高、中、低',
        'filter by package name': '按软件包名称筛选',
        'newest, oldest, severity': '最新、最早、严重性'
      }
    ],
    [
      'dialog#advisory-lock-conversation select#lock-reason[name="reason"] option',
      { 'Choose a reason': '选择原因', 'Under-review': '审查中', Spam: '垃圾信息', Invalid: '无效', Final: '已定稿' }
    ],
    [
      'dialog#advisory-lock-conversation strong',
      { "can't edit or update": '无法编辑或更新', 'can’t edit or update': '无法编辑或更新', 'can still make changes': '仍可进行更改' }
    ],
    ['dialog#advisory-unlock-conversation strong', { Everyone: '所有人', 'Everyone with access': '所有具有访问权限的人' }],
    ['[data-advisory-info-show="js-show-if-publishing"] .description .text-bold', { immediately: '立即' }],
    [
      '.TimelineItem:has(.octicon-lock) > .TimelineItem-body > strong',
      { 'under-review': '审查中', spam: '垃圾信息', invalid: '无效', final: '已定稿' }
    ],
    [
      '.TimelineItem-body',
      {
        'Unlocked this advisory': '解锁了此公告',
        'created the temporary private fork': '创建了临时私有复刻',
        'deleted the temporary private fork': '删除了临时私有复刻',
        'closed this': '关闭了此公告',
        'published this': '发布了此公告',
        'requested a CVE': '申请了 CVE',
        'Locked and limited editing to repository admins': '锁定了此公告并限制仅存储库管理员可编辑'
      }
    ]
  ],
  regexp: [
    [/^Delete ([\w.-]+-ghsa-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4})$/, '删除 $1'],
    [/^· ([0-9][0-9,]*) comments?$/, '· $1 条评论'],
    // 公告列表状态切换：3 Published
    [/^([\d,]+) (Draft|Triage|Published|Closed)$/, (_, count, state) => `${count} 个${ADVISORY_STATE[state]}`],
    [
      /^There aren['’]t any (published|draft|closed|triage) security advisories(\.?)$/,
      (_, state, period) => `暂无${LIST_STATE[state]}${period ? '。' : ''}`
    ],
    // 原文是两句，没有逗号，译文不加
    [/^Exact package name not found on (.+)\. You can still submit this report\.$/, '在 $1 上未找到完全匹配的软件包名称。仍可提交此报告。'],
    // GitHub Advisory Database 列表
    [/^([\d,]+) advisor(?:y|ies)$/, '$1 条公告'],
    [/^Filter by severity - (All severities|Low|Moderate|High|Critical)$/, (_, level) => `按严重性筛选 - ${SEVERITY_FILTER[level]}`],
    [/^Sort by - (Newest|Oldest|Recently updated|Least recently updated)$/, (_, sort) => `排序依据 - ${SORT[sort]}`],
    [/^Credited to ([\w-]+(?:, [\w-]+)*,? and [\w-]+|[\w-]+)$/, (_, names) => `致谢 ${joinNames(names)}`],
    // 撤回说明：前缀与日期用 joinCjk 拼接，日期后接中文不加空格
    [
      new RegExp(`^This advisory was withdrawn on (${DATE_SOURCE})(\\.?)$`),
      (_, date, period) => `${joinCjk('此公告已于', translateTime(date))}撤回${period ? '。' : ''}`
    ]
  ],
  ignore: [
    // GitHub Advisory Database 详情页标题（公告摘要）
    'h2.lh-condensed.Subhead-heading',
    // GitHub Advisory Database 列表：<CVE> was published for <软件包> (<生态系统>) 中的软件包名
    'div.mt-1.text-small.color-fg-muted span.text-bold ~ span:not(.Label.Label--secondary)'
  ],
  // 被元素拆开的公告条目整句；槽位顺序不变，未命中时按片段翻译（published、by、was published for、published to）
  inline: [
    // 维护者锁定对话框中的强调文字不能因汉化而丢失。
    ['Other users {} this advisory.', '其他用户{}此公告。'],
    ['Repository administrators {}.', '存储库管理员{}。'],
    ['{} with access will be able to edit this advisory once more.', '{}只要有访问权限就能再次编辑此公告。'],
    ['{} will be able to edit this advisory once more.', '{}都将能够再次编辑此公告。'],
    ['Once published, this advisory will be visible at {}.', '发布后，可在 {} 查看此公告。'],
    ['Use a temporary private fork of {} to collaborate on a fix.', '使用 {} 的临时私有复刻协作修复。'],
    ['Use {} to collaborate on a patch for this advisory.', '使用{}协作修复此公告涉及的漏洞。'],
    ['This advisory will become public {}.', '此公告将{}公开。'],
    [
      'GitHub reviews published security advisories. Upon review, we may use this advisory to send Dependabot alerts to affected repositories and redistribute the advisory through our {} and {}.',
      'GitHub 会审查已发布的安全公告。审查后，我们可能会使用此公告向受影响的存储库发送 Dependabot 警报，并通过我们的 {} 和 {} 重新分发公告。'
    ],
    ['Locked as {} and limited editing to repository admins {}', '以{}为由锁定了此公告并限制仅存储库管理员可编辑 {}'],
    // 存储库安全公告详情页头：<a>用户</a> published <span>GHSA-…</span> <relative-time>
    ['{} published {} {}', '{} 将 {} 于 {}发布'],
    // 存储库安全公告列表、安全概述页：GHSA-… <span class="opened-by">published <relative-time> by <a>用户</a></span>
    ['published {} by {}', '于 {}由 {} 发布'],
    // GitHub Advisory Database 列表：<span>CVE-…</span> was published for <span>软件包</span> (pip) <relative-time>
    [/^\{\} was published for \{\} \(([^()]+)\) \{\}$/, '{} 针对 {} ($1) 于 {}发布'],
    // GitHub Advisory Database 详情时间线：Published by the <a>National Vulnerability Database</a> <relative-time>
    // 链接文字译成中文（美国国家漏洞数据库），槽位两侧不留空格
    ['Published by the {} {}', '由{}于 {}发布'],
    // GitHub Advisory Database 详情时间线：<a>头像</a> <a>用户</a> published to <a>存储库</a> <relative-time>
    ['{} {} published to {} {}', '{} {} 向 {} 于 {}发布'],
    // GitHub Advisory Database 详情时间线：Published to the GitHub Advisory Database <relative-time>
    ['Published to the GitHub Advisory Database {}', '于 {}发布到 GitHub 公告数据库']
  ]
} satisfies PageDictionary

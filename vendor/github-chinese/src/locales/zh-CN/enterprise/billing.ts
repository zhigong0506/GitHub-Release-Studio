import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, translateDate } from '../helpers'
import { BILLING_FULL_DATE_SOURCE, USAGE_SERIES_SOURCE, billingDate, groupedBy, usageSeriesName } from '../settings-account/billing'

/** 企业计费、用量、席位和成本中心。 */
export default {
  scoped: {
    'Top organization this month': '本月用量最多的组织',
    'Show usage breakdown': '显示用量明细',
    'Hide usage breakdown': '隐藏用量明细',
    "Organizations and repositories aren't supported": '不支持组织和存储库',
    'The AI credit included usage cap only supports users and teams. Remove any organizations or repositories, or turn off the cap, before saving.':
      '内含 AI 额度使用上限仅支持用户和团队。保存前，请移除所有组织和存储库，或关闭此上限。',
    'Delete cost center': '删除成本中心',
    'Once deleted, usage and spend incurred by resources included in this cost center will be attributed to your enterprise account.':
      '删除后，此成本中心所含资源产生的用量和支出将计入企业帐户。',
    'Edit Cost Center': '编辑成本中心',
    'Edit cost center': '编辑成本中心',
    'Sandbox usage grouped by skus': '按 SKU 分组的沙盒用量',
    'Included AI credits consumed by selected user.': '所选用户消耗的内含 AI 额度。',
    'Showing currently applied usage and credits for your enterprise.': '显示企业当前已计入的用量和抵扣额度。',
    'Metered usage grouped by cost centers': '按成本中心分组的按量计费用量',
    'Group by: Cost centers': '分组依据：成本中心',
    'Cost Center': '成本中心',
    'This product is currently in a free trial period.': '此产品目前处于免费试用期。',
    'Licenses will be shown here once billing starts.': '开始计费后，许可证将显示在这里。',
    'Code Security usage': '代码安全用量',
    'Secret Protection usage': '机密保护用量',
    'Enterprise usage': '企业版用量',
    'Total spend on Enterprise for the selected timeframe, excluding applicable discounts.':
      '所选时间范围内的企业版总支出，未扣除适用折扣。',
    'View current and past pricing information': '查看当前和以往的定价信息',
    'Usage grouped by users': '按用户分组的用量',
    'Usage grouped by products': '按产品分组的用量',
    'Usage grouped by organizations': '按组织分组的用量',
    'Usage grouped by cost centers': '按成本中心分组的用量',
    'Included AI credits consumed by users in your account.': '帐户中的用户消耗的内含 AI 额度。',
    'to track Copilot usage. Your past usage in premium request units for the selected timeframe is available via the AI usage report, premium request analytics API, and the metered usage report.':
      '来跟踪 Copilot 用量。你可以通过 AI 用量报告、高级请求分析 API 和按量计费用量报告，查看所选时间范围内以高级请求为单位的历史用量。',
    'View metered usage': '查看按量计费的用量',
    'License history': '许可证历史记录',
    'Daily snapshots of license additions and removals to monitor usage over time.': '每天记录许可证的增减情况，以便跟踪用量变化。',
    'Effective date': '生效日期',
    'Performed by': '操作人',
    'View detail': '查看详情',
    'Performed on': '操作日期',
    'Effective on:': '生效日期：',
    'Performed on:': '操作日期：',
    each: '每个',
    'Disable Advanced Security for this enterprise': '为此企业禁用高级安全',
    'Organizations and repositories will be blocked from enabling Advanced Security features in private and internal repositories':
      '组织和存储库将无法为私有及内部存储库启用高级安全功能',
    'To allow enablement in the future, you must update the policy under Advanced Security policies.':
      '如需日后允许启用，请在“高级安全策略”下更新策略。',
    'Advanced Security has been disabled and is not available for enablement in this enterprise. Your billing will continue through the end of the current billing cycle.':
      '已禁用高级安全，此企业目前无法启用该功能。计费将持续到当前计费周期结束。',
    'GHEC usage': 'GitHub 企业云用量',
    'GHEC usage grouped by skus': '按 SKU 分组的 GitHub 企业云用量',
    'No repositories match this search': '没有符合搜索条件的存储库',
    'If you require invoices,': '如需发票，',
    'Add billing contact': '添加计费联系人',
    'Add billing contact email': '添加计费联系人电子邮件地址',
    'Email does not look like an email address': '电子邮件地址格式不正确',
    'Remove email contact': '移除电子邮件联系人',
    'Successfully removed email from billing recipients.': '已从计费通知收件人列表中移除该电子邮件地址。',
    'Payment History': '付款历史记录',
    'Cost Centers': '成本中心',
    'New Cost Center': '新建成本中心',
    'Estimated next payment': '预计下次付款金额',
    'Actions custom image storage': '操作自定义映像存储',
    'Open organization usage options': '打开组织使用情况选项',
    '查看全部 repository usage': '查看所有存储库的使用情况',
    '查看全部 组织 usage': '查看所有组织的使用情况',
    'View all repository usage': '查看所有存储库的使用情况',
    'View all organization usage': '查看所有组织的使用情况',
    'View all organizations usage': '查看所有组织的使用情况',
    'Al usage': 'AI 使用情况',
    'Includes amounts spent for organizations and repositories across all services.': '包括组织和存储库在所有服务上的支出。',
    'View current and past pricing information.': '查看当前和以往的定价信息。',
    'Timeframe:': '时间范围：',
    'Filter by user, model, organization or cost center': '按用户、模型、组织或成本中心筛选',
    'About Enterprise Cloud consumed licenses': '关于企业云已用许可证',
    'Organization members and outside collaborators consume enterprise licenses.': '组织成员和外部协作者会占用企业许可证。',
    "You don't have any server licenses or instances. Download a new license in the Enterprise Server license keys section.":
      '你还没有服务器许可证或实例。请在企业服务器版许可证密钥部分下载新许可证。',
    'View Al usage': '查看 AI 使用情况',
    'View AI usage': '查看 AI 使用情况',
    'Cost centers allow enterprises to logically group metered usage and optionally to charge that usage to specific Azure subscriptions.':
      '企业可以使用成本中心对按量计费的用量进行分组，并选择是否将费用计入指定的 Azure 订阅。',
    'No cost centers created': '尚未创建成本中心',
    'Create cost centers to track spending and bill separately for a group of organizations and repositories within your enterprise.':
      '创建成本中心，即可跟踪企业内一组组织和存储库的支出并单独计费。',
    'New cost center': '新建成本中心',
    '新建 cost center': '新建成本中心',
    '新增 cost center': '新建成本中心',
    'Cost center name': '成本中心名称',
    'Provide a unique identifier for the cost center.': '为成本中心提供唯一标识符。',
    'enterprise teams': '企业团队',
    'Select enterprise teams': '选择企业团队',
    'Select the enterprise teams to include in this cost center. You can only add/remove the enterprise teams that you have access to.':
      '选择要纳入此成本中心的企业团队。只能添加或移除你有权访问的企业团队。',
    'Search enterprise teams': '搜索企业团队',
    'No enterprise teams match this search': '没有符合搜索条件的企业团队',
    'Set caps on each cost center so usage stops at the included credits your licenses already cover.':
      '为每个成本中心设置上限，用完许可证包含的额度后即停止使用。',
    'AI credit included usage cap': '内含 AI 额度使用上限',
    'Caps included usage at the total AI credits that come with the Copilot licenses attributed to this cost center.':
      '将内含用量限制为此成本中心名下所有 Copilot 许可证包含的 AI 额度总和。',
    'Create cost center': '创建成本中心',
    'Unable to save cost center with no name': '无法保存未命名的成本中心',
    'Track spending using budgets': '使用预算跟踪支出',
    'You can create budgets to track your spending on products like Actions and Copilot for an organization, repository, cost center or the entire enterprise.':
      '你可以为组织、存储库、成本中心或整个企业创建预算，跟踪 Actions 和 Copilot 等产品的支出。',
    'This is a paid feature and is not included as part of your trial.': '这是付费功能，不包含在试用版中。',
    'Learn more about budgets': '详细了解预算',
    'Billing Cycle': '计费周期',
    'This enterprise is': '此企业',
    'billed monthly': '按月计费',
    'To complete your purchase of GitHub Enterprise, enter your payment information below and click':
      '要完成 GitHub 企业版购买，请在下方输入付款信息并单击',
    'Add billing information for your account in order to add shipping information.': '请先为帐户添加计费信息，再添加配送信息。',
    'Add billing and shipping information for your account in order to add a payment method.':
      '请先为帐户添加计费和配送信息，再添加付款方式。',
    'You are about to remove the billing information for this account.': '你即将移除此帐户的计费信息。',
    'Add an email address to receive billing notifications regarding payments and budget threshold alerts.':
      '添加电子邮件地址以接收付款通知和预算阈值警报。',
    'Email contacts': '电子邮件联系人',
    'No marketplace apps installed by any organization yet': '尚无组织安装市场应用',
    'No sponsorships created by any organization yet': '尚无组织创建赞助'
  },
  regexp: [
    [
      new RegExp(
        String.raw`^(${USAGE_SERIES_SOURCE}|[\w.-]+) (${BILLING_FULL_DATE_SOURCE}), Gross: (N/A|\$[\d,.]+) Billed: (N/A|\$[\d,.]+) Discount: (N/A|\$[\d,.]+)\.$`
      ),
      (_, series: string, date: string, gross: string, billed: string, discount: string) =>
        `${usageSeriesName(series)} ${billingDate(date)}，总额：${gross === 'N/A' ? '不适用' : gross} 计费：${billed === 'N/A' ? '不适用' : billed} 折扣：${discount === 'N/A' ? '不适用' : discount}。`
    ],
    [
      new RegExp('^Usage for (' + DATE_SOURCE + ') - (' + DATE_SOURCE + ')\\.$'),
      (_, from: string, to: string) => {
        const start = billingDate(from),
          end = billingDate(to)
        return (!start.includes('年') ? (end.match(/^\d{4}年/)?.[0] ?? '') : '') + start + ' - ' + end + '的用量。'
      }
    ],
    [
      new RegExp('^((?:Actions (?:Linux|Windows|macOS))|[\\w.-]+(?:/[\\w.-]+)?) (' + BILLING_FULL_DATE_SOURCE + ')$'),
      (_, series: string, date: string) => usageSeriesName(series) + ' ' + billingDate(date)
    ],
    [
      /^none usage grouped by (organizations|repositories|users|products|cost centers|skus)$/,
      (_, group: string) => groupedBy(group) + '的未分配用量'
    ],
    [/^(\d[\d,]*(?:\.\d+)?) minutes?$/, '$1 分钟'],
    [/^Showing (\d[\d,]*) of (\d[\d,]*) enterprise teams?$/, '已显示 $1 个企业团队，共 $2 个'],
    [/^(\d[\d,]*) (?:active) cost centers?$/, '$1 个活跃成本中心'],
    [/^(\d[\d,]*) (?:deleted|删除了|已删除|已刪除) cost centers?$/, '$1 个已删除成本中心'],
    [/^(\d[\d,]*) Enterprise Teams?$/, '$1 个企业团队'],
    [/^(\d[\d,]*) Repositories$/, '$1 个存储库'],
    [/^(\d[\d,]*) Users?$/, '$1 个用户'],
    [/^Remove ([\w.-]+(?:\/[\w.-]+)?)$/, '移除 $1'],
    [
      /^Cost center '(.+)' saved successfully! Resource updates are processed in the background and may take a few minutes to complete\.$/,
      '成本中心“$1”已保存！资源更新将在后台处理，可能需要几分钟才能完成。'
    ],
    [/^(?:Actions 自定义映像存储|Actions 自訂映像儲存空間)$/, '操作自定义映像存储'],
    [/^(\d[\d,]*(?:\.\d+)?) GiB included Actions custom image storage$/, '包含 $1 GiB 的操作自定义映像存储空间'],
    [/^(\d{4}) \(All times in UTC\)$/, '$1 年（所有时间均为 UTC）'],

    [new RegExp(`^Effective on: (${DATE_SOURCE})$`), (_, date: string) => `生效日期：${translateDate(date)}`],
    [new RegExp(`^Performed on: (${DATE_SOURCE})$`), (_, date: string) => `操作日期：${translateDate(date)}`],
    [
      /^Based on (\d[\d,]*(?:\.\d+)?) additional AI credits? beyond your included usage across Code Security and Deep Security Research\.$/,
      '按代码安全和深度安全研究超出内含用量的 $1 AI 额度计算。'
    ],
    [
      /^Based on (\d[\d,]*(?:\.\d+)?) additional AI credits? beyond your included Secret Protection usage\.$/,
      '按机密保护超出内含用量的 $1 AI 额度计算。'
    ],
    [/^(?:Added|已添加|已新增) (\d[\d,]*) licenses?$/, '已添加 $1 个许可证'],
    [/^(?:Removed|已移除) (\d[\d,]*) licenses?$/, '已移除 $1 个许可证'],
    [/^(\d[\d,]*) Enterprise licenses?$/, '$1 个企业版许可证'],
    [/^(\$\d[\d,]*(?:\.\d+)?)\/user per month$/, '每位用户每月 $1'],
    [
      /^Select the (organizations?|组织|組織) to include in this cost center\. You can only add\/remove the \1 that you have access to\.$/,
      '选择要纳入此成本中心的组织。只能添加或移除你有权访问的组织。'
    ],
    [
      /^Select the (repositor(?:y|ies)|存储库|儲存庫) to include in this cost center\. You can only add\/remove the \1 that you have access to\.$/,
      '选择要纳入此成本中心的存储库。只能添加或移除你有权访问的存储库。'
    ],
    [/^Showing (\d[\d,]*) of (\d[\d,]*) organizations?$/, '已显示 $1 个组织，共 $2 个'],
    [/^Showing (\d[\d,]*) of (\d[\d,]*) repositor(?:y|ies)$/, '已显示 $1 个存储库，共 $2 个'],
    [/^Email ([^\s@]+@[^\s@]+) added as a billing recipient\.$/, '已将 $1 添加为计费通知收件人。'],
    [/^Are you sure you want to remove \(([^\s@]+@[^\s@]+)\) from the billing contacts\?$/, '确定要从计费联系人中移除 $1 吗？'],
    [/^(\d[\d,]*(?:\.\d+)?) GiB used \/ (\d[\d,]*(?:\.\d+)?) GiB included$/, '已用 $1 GiB / 包含 $2 GiB'],
    [
      /^Set the resources that will be a part of this cost center\. A maximum of (\d[\d,]*) resources? can be added or removed at a time\.$/,
      '设置此成本中心包含的资源。每次最多可添加或移除 $1 个资源。'
    ],
    [/^\. ?If you require invoices,$/, '。如需发票，'],
    [
      /^Primary contacts can['’]t be removed\. Set ?another email contact as primary ?instead\.$/,
      '无法移除主要联系人。请先将其他电子邮件联系人设为主要联系人。'
    ],
    [/^(.+?) \| Cost Centers$/, '$1 | 成本中心'],
    [
      new RegExp(`^Estimated next payment due for the (${DATE_SOURCE}) [-–] (${DATE_SOURCE}) billing cycle\\.$`),
      (_, start: string, end: string) => {
        const from = translateDate(start),
          to = translateDate(end)
        if (!from || !to) return undefined
        const sameYear = !from.includes('年') && to.includes('年')
        return `${sameYear ? to.slice(0, 5) : ''}${from}至${sameYear ? to.slice(5) : to}计费周期的预计下次付款金额。`
      }
    ],
    [new RegExp(`^The next billing date is (${DATE_SOURCE})\\.$`), (_, date: string) => `下次计费日期为 ${translateDate(date)}。`]
  ],
  inline: [
    ['Showing {#} of {#} enterprise team', '已显示 {#}/{#} 个企业团队'],
    ['Showing {#} of {#} enterprise teams', '已显示 {#}/{#} 个企业团队'],
    ['{#} Enterprise license', '{#} 个企业版许可证'],
    ['{#} Enterprise licenses', '{#} 个企业版许可证'],
    ['Showing {#} of {#} organizations', '已显示 {#}/{#} 个组织'],
    ['Showing {#} of {#} organization', '已显示 {#}/{#} 个组织'],
    ['Added {#} licenses', '已添加 {#} 个许可证'],
    ['Added {#} license', '已添加 {#} 个许可证'],
    ['Removed {#} licenses', '已移除 {#} 个许可证'],
    ['Removed {#} license', '已移除 {#} 个许可证'],
    [
      'Select the {} to include in this cost center. You can only add/remove the {} that you have access to.',
      '选择要纳入此成本中心的{}。只能添加或移除你有权访问的{}。'
    ],
    ['Email {} added as a billing recipient.', '已将 {} 添加为计费通知收件人。'],
    ['Are you sure you want to remove ({}) from the billing contacts?', '确定要从计费联系人中移除 {} 吗？']
  ],
  contextual: [
    ['nav[aria-label="Breadcrumbs"], h1, h2', { 'cost center': '成本中心' }],
    ['td, [role="cell"], [role="gridcell"], [data-testid="list-row"], [data-component="ListItem"]', { system: '系统' }]
  ]
} satisfies PageDictionary

import type { PageDictionary } from '../../../core/types'
import { groupedBy } from './billing'

const NUMBER = '((?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d+)?)'
const GROUP = '(?:[Pp]roducts?|SKUs?|skus?|[Rr]epositor(?:y|ies)|[Mm]odels?|[Oo]rganizations?|[Uu]sers?|[Cc]ost centers?)'
const MONTH_LABELS: Readonly<Record<string, string>> = {
  Jan: '1月',
  January: '1月',
  Feb: '2月',
  February: '2月',
  Mar: '3月',
  March: '3月',
  Apr: '4月',
  April: '4月',
  May: '5月',
  Jun: '6月',
  June: '6月',
  Jul: '7月',
  July: '7月',
  Aug: '8月',
  August: '8月',
  Sep: '9月',
  Sept: '9月',
  September: '9月',
  Oct: '10月',
  October: '10月',
  Nov: '11月',
  November: '11月',
  Dec: '12月',
  December: '12月'
}

/** 计费使用情况、单位与电子邮件警报补漏；保留数值精度及仓库标识。 */
export default {
  static: {
    'Get AI Usage Report': '获取 AI 使用情况报告',
    'AI credits included with your plan, reset monthly. Enable additional usage to continue with pay-as-you-go credits once your run out of your included usage.':
      '计划包含的 AI 额度每月重置。启用额外使用量，在包含的使用量用尽后继续使用按量付费的额度。',
    'Additional usage budget': '额外使用量预算',
    'Cap your maximum spend on additional pay-as-you-go usage when you run out of AI credits included with your plan.':
      '为计划包含的 AI 额度用尽后的额外按量付费使用量设置最高支出限额。',
    'Entering amount as $0 disables additional usage': '将金额设为 $0 会禁用额外使用量',
    'Code Security AI Credits': '代码安全 AI 额度',
    'Included usage:': '包含的使用量：',
    'Overage:': '超额：',
    'Daily usage': '每日使用情况',
    'Monthly usage': '每月使用情况',
    '(All times in UTC)': '（所有时间均为 UTC）',
    'Accessing historical usage': '查看历史使用情况',
    'GitHub now uses': 'GitHub 现已使用',
    'to track Copilot usage. Your past usage in premium request units for the selected timeframe is available via the AI usage report.':
      '来跟踪 Copilot 使用情况。所选时间范围内以高级请求单位计量的历史使用情况，可通过 AI 使用情况报告查看。',
    'Turn on included usage email alerts': '开启包含的使用量电子邮件警报',
    'Turn off included usage email alerts': '关闭包含的使用量电子邮件警报',
    'This includes Actions, Git LFS, Packages, and Sandbox': '包括操作、Git LFS、软件包和沙盒',
    'Email alerts will be sent when included usage reaches 90% and 100%.': '包含的使用量达到 90% 和 100% 时将发送电子邮件警报。',
    'Email alerts will no longer be sent when included usage reaches 90% and 100%.':
      '包含的使用量达到 90% 和 100% 时将不再发送电子邮件警报。',
    'No budgets to show': '暂无可显示的预算'
  },
  inline: [
    ['{} minutes', '{} 分钟'],
    ['{} gigabyte-hours', '{} GB·小时'],
    ['{} ai-units', '{} AI 单位'],
    ['{} hours', '{} 小时'],
    ['{} gigabyte-months', '{} GB·月']
  ],
  contextual: [
    [
      'react-app[app-name="billing-app"]',
      {
        Category: '类别',
        Spend: '支出',
        Month: '月',
        Months: '月'
      }
    ],
    [
      // 图表数据表格通过 Portal 挂在 billing-app 之外，仅翻译列标题，保留模型名称。
      'body:has(react-app[app-name="billing-app"]) #__primerPortalRoot__ [data-component="Dialog"][role="dialog"] [data-component="Table.Container"][class*="ChartCardTableContainer__"] th[data-component="Table.Header"][scope="col"]',
      { Category: '类别' }
    ],
    [
      'react-app[app-name="billing-app"] svg.highcharts-root .highcharts-xaxis-labels, react-app[app-name="billing-app"] [data-testid="usage-table"] [data-testid="identifier-td"]',
      MONTH_LABELS
    ],
    [
      // 每月使用情况的悬浮提示将月份放在 foreignObject 中，不属于坐标轴或数据表格。
      'react-app[app-name="billing-app"]:has(button[data-telemetry-action="billing.ai_usage.view_time"][aria-pressed="true"]) svg.highcharts-root .highcharts-tooltip foreignObject > div > div:first-child',
      MONTH_LABELS
    ],
    [
      // 图表数据表格通过 Portal 挂到 billing-app 外；仅月份视图的行标题属于日期，不处理模型分类。
      'body:has(react-app[app-name="billing-app"]):has(button[data-telemetry-action="billing.ai_usage.view_time"][aria-pressed="true"]) #__primerPortalRoot__ [data-component="Dialog"][role="dialog"] [data-component="Table.Container"][class*="ChartCardTableContainer__"] table[data-component="Table"] th[data-component="Table.Cell"][scope="row"][role="rowheader"]',
      MONTH_LABELS
    ]
  ],
  regexp: [
    [new RegExp('^' + NUMBER + ' minutes?$'), '$1 分钟'],
    [new RegExp('^' + NUMBER + ' hours?$'), '$1 小时'],
    [new RegExp('^' + NUMBER + ' gigabyte-hours?$'), '$1 GB·小时'],
    [new RegExp('^' + NUMBER + ' gigabyte-months?$'), '$1 GB·月'],
    [new RegExp('^' + NUMBER + ' ai-units?$'), '$1 AI 单位'],
    [new RegExp('^' + NUMBER + ' compute-sec$'), '$1 计算秒'],
    [new RegExp('^' + NUMBER + ' GB-sec$'), '$1 GB·秒'],
    [/^\/ (\$\d[\d,]*(?:\.\d+)?) budget$/, '/ $1 预算'],
    [/^(\d{4}) \(All times in UTC\)$/, '$1年（所有时间均为 UTC）'],
    [new RegExp('^' + NUMBER + ' credits?$'), '$1 额度'],
    [new RegExp('^' + NUMBER + ' GB-months?$'), '$1 GB·月'],
    [/^Actions (Linux|Windows|macOS) (\d+)-core usage$/, '操作 $1 $2 核使用情况'],
    [
      new RegExp('^([A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9_.-]+) usage grouped by (' + GROUP + ')$'),
      (_, repository, group) => groupedBy(group) + '的 ' + repository + ' 使用情况'
    ]
  ]
} satisfies PageDictionary

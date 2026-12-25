import type { PageDictionary } from '../../../core/types'
import { formatDate } from '../helpers'
import { translateDuration } from './pulse'

const METRICS = 'react-app[app-name="copilot-metrics-insights-repo"]'
const MONTHS: Readonly<Record<string, string>> = Object.fromEntries(
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, index) => [
    month,
    formatDate(undefined, index + 1, undefined)
  ])
)
const REVIEW: Readonly<Record<string, string>> = { 'Max review': '最高强度审查', 'Balanced review': '均衡审查', 'Lite review': '轻量审查' }
const CATEGORY: Readonly<Record<string, string>> = {
  Concurrency: '并发性',
  Performance: '性能',
  'Codebase conventions': '代码库约定',
  'Test coverage': '测试覆盖率',
  'Discrepancy with pr description': '与 PR 描述不符'
}

/** 存储库洞察概览（/:owner/:repo/insights）：拉取请求吞吐量与 Copilot 代码审查指标。 */
export default {
  attributeRules: [
    [
      `${METRICS} svg.highcharts-root [role="img"]`,
      'aria-label',
      /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec), (No value|[\d,]+(?:\.\d+)?%)\. (Max review|Balanced review|Lite review)\.$/,
      (_, month, value, review) => `${MONTHS[month]}，${value === 'No value' ? '无数值' : value}。${REVIEW[review]}。`
    ],
    [
      `${METRICS} svg.highcharts-root [role="img"]`,
      'aria-label',
      /^(Codebase conventions|Test coverage|Discrepancy with pr description|Concurrency|Performance), ([\d,]+)\. Addressed comments\.$/,
      (_, category, count) => `${CATEGORY[category]}，${count}。已处理的评论。`
    ]
  ],
  static: {
    'Share of Copilot review comments that developers acted on.': '开发者已处理的 Copilot 审查评论占比。',
    'Share of high-severity comments that developers acted on.': '开发者已处理的高严重性评论占比。',
    'Copilot-reviewed PRs with no later human request for changes.': '经 Copilot 审查后没有收到人工更改请求的 PR。',
    'PRs that merged without receiving feedback from Copilot.': '未经 Copilot 提供反馈就已合并的 PR。',
    'Change in address rate by review effort, over the last six months.': '过去六个月按审查强度划分的处理率变化。',
    'Top categories of addressed comments for the selected period.': '所选时段内已处理评论的主要类别。',
    'No data is available for this metric in the selected period.': '所选时段内没有此指标的数据。',
    'Address rate across severity levels.': '不同严重级别的处理率。',
    'Address rate by depth of review effort.': '按审查深度划分的处理率。',
    'Address rate by customization type.': '按自定义类型划分的处理率。',
    'Repository insights': '存储库洞察',
    'Repo insights': '存储库洞察',
    'How efficiently work moves through the repository, measured by pull request throughput and median time to merge.':
      '通过拉取请求吞吐量和合并耗时中位数衡量工作在存储库中的推进效率。',
    'No pull request data to show for this time period.': '此时间段内没有可显示的拉取请求数据。',
    'How developers act on Copilot code review feedback, across evaluated review comments.':
      '开发者如何处理评估范围内的 Copilot 代码审查评论反馈。',
    'No Copilot code review data to show for this time period.': '此时间段内没有可显示的 Copilot 代码审查数据。',
    'About Copilot code review metrics': '关于 Copilot 代码审查指标',
    'How to use these insights': '如何使用这些洞察',
    'Understand how Copilot code review is working in this repository: how often it reviews pull requests, which feedback developers address, and which comment categories appear most often. Address rate metrics are automated estimates and exclude comments the evaluator could not classify, so treat comparisons as directional rather than causal.':
      '了解 Copilot 代码审查在此存储库中的工作情况：审查拉取请求的频率、开发者处理了哪些反馈，以及最常出现的评论类别。处理率指标为自动估算值，不包括评估程序无法分类的评论，因此比较结果只能作为趋势参考而非因果依据。',
    'Learn about Copilot code review': '了解 Copilot 代码审查',
    'Pull request throughput': '拉取请求吞吐量',
    'Total PRs merged for the week, with daily breakdown.': '本周合并的 PR 总数，按天细分。',
    'Median time to merge': '合并耗时中位数',
    'Weekly trend for median time taken between opening and merging PRs.': '从创建到合并 PR 所用时间中位数的每周趋势。'
  },
  scoped: {
    Concurrency: '并发性',
    Performance: '性能',
    'Overall address rate': '总体处理率',
    'Not enough data': '数据不足',
    'High-severity address rate': '高严重性处理率',
    'No human follow-up request': '无后续人工更改请求',
    PRs: 'PR',
    'No Copilot-reviewed PRs': '没有经 Copilot 审查的 PR',
    'Merged without Copilot review': '未经 Copilot 审查即合并',
    'Automatic review is off': '自动审查已关闭',
    'Address rate over time': '处理率趋势',
    'Max review': '最高强度审查',
    'Balanced review': '均衡审查',
    'Lite review': '轻量审查',
    'Address rate': '处理率',
    'Addressed comments by category': '按类别划分的已处理评论',
    'Error message': '错误消息',
    'Operational implications': '运行影响',
    'Api design': 'API 设计',
    'Best practices': '最佳实践',
    'All other categories': '所有其他类别',
    'Codebase conventions': '代码库约定',
    'Test coverage': '测试覆盖率',
    'Discrepancy with pr description': '与 PR 描述不符',
    'Discrepancy with pr…': '与 PR 描述不符',
    'Discrepancy with pr...': '与 PR 描述不符',
    'Addressed comments': '已处理的评论',
    'Addressed comments:': '已处理的评论：',
    'Max review:': '最高强度审查：',
    'Balanced review:': '均衡审查：',
    'Lite review:': '轻量审查：',
    'No data available': '暂无数据',
    'Feedback severity': '反馈严重性',
    'Review effort': '审查强度',
    Customization: '自定义',
    Max: '最高',
    Balanced: '均衡',
    Lite: '轻量',
    'Agent skills': '智能体技能',
    'Custom instructions': '自定义指令',
    'No customization': '无自定义',
    'No data found': '未找到数据',
    'PRs merged': '已合并的 PR',
    'merged ·': '已合并 ·',
    'PRs merged ·': '个 PR 已合并 ·',
    'PRs merged:': '已合并的 PR：',
    'Merge time (days)': '合并耗时（天）',
    'Median time to merge:': '合并耗时中位数：'
  },
  regexp: [
    [/^([\d,]+(?:\.\d+)?)% of Copilot-reviewed PRs$/, '$1% 的 Copilot 已审查 PR'],
    [/^([\d,]+(?:\.\d+)?)% of merged PRs$/, '$1% 的已合并 PR'],
    [/^([\d,]+) of ([\d,]+) comments$/, '$2 条评论中的 $1 条'],
    // 图表说明的两个数字可能在同一文本节点，也可能分别在 span 中。
    [
      /^(?:([\d,]+) )?PRs? merged · ([\d,]+) opened$/,
      (_, merged, opened) => `${merged ? `${merged} ` : ''}个 PR 已合并 · ${opened} 个已创建`
    ],
    [/^PR merged · ([\d,]+)$/, '已合并的 PR · $1'],
    [/^PRs merged: ([\d,]+)$/, '已合并的 PR：$1'],
    [/^Median time to merge: ([\d,]+(?:\.\d+)?) days?$/, (_, amount) => `合并耗时中位数：${translateDuration(amount, 'day')}`],
    // 提示框的耗时在独立 strong 中，保留小数精度。
    [/^([\d,]+(?:\.\d+)?) days?$/, (_, amount) => translateDuration(amount, 'day')]
  ],
  // 悬浮框的月份独立于横轴；仅在此官方指标应用的 Highcharts 提示框中译出。
  contextual: [[`${METRICS} svg.highcharts-root .highcharts-tooltip`, MONTHS]],
  inline: [
    ['{} of Copilot-reviewed PRs', '{} 的 Copilot 已审查 PR'],
    ['{} of merged PRs', '{} 的已合并 PR']
  ]
} satisfies PageDictionary

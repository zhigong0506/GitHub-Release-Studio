import type { PageDictionary } from '../../core/types'
import { mergeDictionaries, translateDate, DATE_SOURCE } from './helpers'
import securityReports from './enterprise/security'

const severities: Readonly<Record<string, string>> = { critical: '严重', high: '高', moderate: '中', low: '低' }
const funnelFilter =
  '(?:has:patch|severity:(?:critical|high|moderate|low)(?:,(?:critical|high|moderate|low))*|epss_percentage:(?:[<>]=?|=)?\\d+(?:\\.\\d+)?)'
function translateFunnelFilter(value: string): string {
  if (value === 'has:patch') return '有可用补丁'
  if (value.startsWith('severity:'))
    return (
      '严重性：' +
      value
        .slice(9)
        .split(',')
        .map(name => severities[name])
        .join('、')
    )
  return 'EPSS 百分比：' + value.slice('epss_percentage:'.length)
}

/** 组织安全中心复用企业安全图表和动态计数。 */
export default mergeDictionaries(securityReports, {
  scoped: {
    'Average age of open alerts': '未解决警报的平均存在时长',
    'Total open alerts that were reopened during the period': '此期间重新打开的未解决警报总数',
    'Top 10 repositories and vulnerabilities that pose the biggest impact on your application security.':
      '对应用安全影响最大的前 10 个存储库和漏洞。',
    'SAST vulnerabilities': '静态应用程序安全测试漏洞',
    'Common Weakness Enumerator': '通用弱点枚举',
    'Average age of closed alerts (excludes alerts closed as false positive)': '已关闭警报的平均存在时长（不含作为误报关闭的警报）',
    'Percentage of closed alerts to newly created alerts': '已关闭警报与新建警报的百分比',
    'View All Branches CodeQL report': '查看所有分支的 CodeQL 报告',
    'Total CodeQL vulnerabilities fixed in pull requests before they are merged into the main branch':
      '在拉取请求合并到主分支前修复的 CodeQL 漏洞总数',
    'Total CodeQL vulnerabilities fixed with an accepted autofix out of all with a suggested autofix':
      '所有提供自动修复建议的 CodeQL 漏洞中通过采纳自动修复而修复的总数',
    'Code scanning enabled': '已启用代码扫描',
    'Date Picker': '日期选择器',
    'Go to previous month': '转到上个月',
    'Go to next month': '转到下个月',
    'Select a start date from the grid.': '从日历中选择开始日期。',
    'Select an end date from the grid.': '从日历中选择结束日期。',
    'organization settings': '组织设置',
    'Alert trends and insights across your organization.': '组织内的警报趋势和分析。',
    'Quality dashboard': '质量仪表板',
    Campaigns: '活动',
    'Data from': '数据来自',
    'accessible repositories': '可访问的存储库',
    accessible: '可访问',
    'only.': '。',
    'Alerts, security updates': '警报、安全更新',
    'Alerts, pull request alerts, default setup': '警报、拉取请求警报、默认设置',
    'Alerts, push protection': '警报、推送保护',
    Age: '存在时长',
    'To start monitoring Code quality across the repositories in this organization, enable Code quality in your':
      '要监控此组织各存储库的代码质量，请在以下位置启用代码质量',
    'organization settings.': '组织设置。',
    'Learn how to enable Code quality.': '了解如何启用代码质量。',
    'Accelerate the remediation of alerts.': '加快修复警报。',
    'No campaigns available': '暂无活动',
    'Security campaigns help teams remediate security alerts.': '安全活动帮助团队修复安全警报。',
    'Learn more about security campaigns': '详细了解安全活动',
    Secrets: '机密',
    'No secrets found': '未找到机密',
    "to view all of this organization's secret alerts.": '以查看此组织的所有机密警报。',
    'A report of vulnerabilities by Dependabot.': 'Dependabot 漏洞报告。',
    'Alert prioritization': '警报优先级',
    'Most vulnerabilities': '漏洞最多',
    'Configure funnel categories': '配置漏斗类别',
    'Configure funnel order': '配置漏斗顺序',
    Relationship: '依赖关系',
    'Artifact registry URL': '构件注册表 URL',
    'Artifact registry': '构件注册表',
    Indirect: '间接依赖',
    'The percentage of repositories with Dependabot enabled.': '已启用 Dependabot 的存储库百分比。',
    'Repositories enabled (%)': '已启用的存储库 (%)',
    'Dependabot enabled': '已启用 Dependabot',
    'Security updates enabled': '已启用安全更新',
    'The percentage of repositories with at least one code scanning analysis.': '至少有一次代码扫描分析的存储库百分比。',
    'The percentage of repositories with secret scanning enabled.': '已启用机密扫描的存储库百分比。',
    'Secret scanning enabled': '已启用机密扫描',
    'Push protection enabled': '已启用推送保护',
    'Open alert counts across your organization.': '组织内未解决的警报数量。'
  },
  inline: [['Data from {} repositories only.', '数据仅来自{}的存储库。']],
  regexp: [
    [new RegExp(`^(${funnelFilter})$`), (_, value: string) => translateFunnelFilter(value)],
    [
      new RegExp(`^(Move|Advanced move) (${funnelFilter})$`),
      (_, action: string, value: string) => (action === 'Move' ? '移动' : '高级移动') + translateFunnelFilter(value)
    ],
    [/^Choose period\.\.\. Currently selected: Last (\d+) days$/, '选择时间段... 当前选择：最近 $1 天'],
    [
      /^Bypass requests (open|approved|rejected|cancelled)$/,
      (_, state: string) => ({ open: '未解决', approved: '已批准', rejected: '已拒绝', cancelled: '已取消' })[state] + '的绕过请求'
    ],
    [
      new RegExp(
        `^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (${DATE_SOURCE}) \\((Start of selected range|Inside selected range|End of selected range)\\)$`
      ),
      (_, date: string, state: string) =>
        translateDate(date) +
        '（' +
        { 'Start of selected range': '所选范围的开始', 'Inside selected range': '在所选范围内', 'End of selected range': '所选范围的结束' }[
          state
        ] +
        '）'
    ],
    [
      new RegExp(`^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (${DATE_SOURCE})$`),
      (_, date: string) => translateDate(date)
    ],
    [/^Alerts closed in the last (\d+) days$/, '最近 $1 天关闭的警报'],
    [/^(\d[\d,]*) fixed with Dependabot$/, '通过 Dependabot 修复 $1 条'],
    [/^(\d[\d,]*) manually dismissed$/, '手动消除 $1 条'],
    [/^(\d[\d,]*) auto-dismissed$/, '自动消除 $1 条'],
    [/^View all (NaN|\d[\d,]*) alerts$/, '查看全部 $1 条警报'],
    [new RegExp(`^as of (${DATE_SOURCE})$`), (_, date: string) => '截至 ' + translateDate(date)]
  ]
}) satisfies PageDictionary

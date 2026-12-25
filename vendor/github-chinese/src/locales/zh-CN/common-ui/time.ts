import type { PageDictionary } from '../../../core/types'
import { timeActionRules, ZONE_SOURCE } from '../../shared/helpers'
import { formatDate, isLocalZone, joinCjk, MONTH_SOURCE, relativeTime, TIME_SOURCE, translateTime } from '../helpers'

/**
 * 时间与日期：相对时间、日期、带时刻的完整时间（title / aria-label），以及时间元素前后的片段。
 * 写法：3天前、2026年10月26日、2026年10月26日 08:03、10月19日 7:05。
 * 完整时间只写日期与时刻：时区与浏览器本地时区相同时不写，不同时写在时刻后的括号里（10:03 (GMT-7)）。
 */

const MONTHS: ReadonlyMap<string, number> = new Map(
  ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].map((name, index) => [name, index + 1])
)

/** 月份名 → 数字；MONTH_SOURCE 匹配到的名称一定能换算 */
function monthOf(name: string): number {
  const month = MONTHS.get(name.slice(0, 3).toLowerCase())
  if (month === undefined) throw new Error(`未知月份：${name}`)
  return month
}

/** 年月日 → 2026年10月26日；缺年 → 10月26日 */
function dateOf(month: string, day: string, year: string): string {
  return formatDate(year ? Number(year) : undefined, monthOf(month), Number(day))
}

/** 月份与年 → 2024年1月（January 2024） */
export function formatMonthYear(month: string, year: string): string {
  return formatDate(Number(year), monthOf(month), undefined)
}

/** 小时换成 24 小时制：8 PM → 20，12 AM → 0；没有 AM / PM 时原样 */
function hour24Of(hour: string, meridiem: string): number {
  const value = Number(hour)
  return meridiem ? (value % 12) + (meridiem.toUpperCase() === 'PM' ? 12 : 0) : value
}

/** 时刻：12 小时制换成 24 小时制；pad 时补零（Intl 带时区输出 08:03，不带时区输出 8:03） */
export function formatClock(hour: string, minute: string, meridiem = '', pad = false): string {
  const hour24 = hour24Of(hour, meridiem)
  return `${pad ? String(hour24).padStart(2, '0') : hour24}:${minute}`
}

/** React 评论菜单等处的 aria-label 时间：7:05 AM today / 3:00 AM on July 1 / 3:00 AM on July 1, 2025 */
export const ARIA_DATE_SOURCE = `\\d{1,2}:[0-5]\\d [AP]M (?:today|yesterday|on ${MONTH_SOURCE} \\d{1,2}(?:, \\d{4})?)`
const ARIA_DATE_RE = new RegExp(`^(\\d{1,2}):([0-5]\\d) ([AP]M) (?:(today|yesterday)|on (${MONTH_SOURCE}) (\\d{1,2})(?:, (\\d{4}))?)$`)

/** 7:05 AM on October 19 → 10月19日 7:05；7:05 AM today → 今天 7:05 */
export function translateAriaDate(text: string): string {
  const match = ARIA_DATE_RE.exec(text)
  if (!match) throw new Error(`无法解析时间：${text}`)
  const [, hour, minute, meridiem, named, month, day, year] = match
  const date = named ? (named === 'today' ? '今天' : '昨天') : dateOf(month!, day!, year ?? '')
  return `${date} ${formatClock(hour!, minute!, meridiem)}`
}

/** 经典页面的 aria-label 时间：07:51AM on October 16 / 05:49PM on December 22, 2024 */
export const COMPACT_DATE_SOURCE = `\\d{1,2}:[0-5]\\d[AP]M on ${MONTH_SOURCE} \\d{1,2}(?:, \\d{4})?`
const COMPACT_DATE_RE = new RegExp(`^(\\d{1,2}):([0-5]\\d)([AP]M) on (${MONTH_SOURCE}) (\\d{1,2})(?:, (\\d{4}))?$`)

/** 07:51AM on October 16 → 10月16日 7:51 */
export function translateCompactDate(text: string): string {
  const match = COMPACT_DATE_RE.exec(text)
  if (!match) throw new Error(`无法解析时间：${text}`)
  const [, hour, minute, meridiem, month, day, year] = match
  return `${dateOf(month!, day!, year ?? '')} ${formatClock(hour!, minute!, meridiem)}`
}

/** 时长单位：Last 7 days → 最近 7 天、30 days → 30 天 */
const DURATION_UNITS: Readonly<Record<string, string>> = {
  second: '秒',
  minute: '分钟',
  hour: '小时',
  day: '天',
  week: '周',
  month: '个月',
  year: '年'
}

/** 2 days → 2 天；1 month → 1 个月 */
function duration(amount: string, unit: string): string {
  return `${amount} ${DURATION_UNITS[unit.replace(/s$/, '')]!}`
}

/** 紧凑相对时间的单位：2d ago、1mo ago（m 为分钟，mo 为月） */
const MICRO_UNITS: Readonly<Record<string, Intl.RelativeTimeFormatUnit>> = {
  s: 'second',
  m: 'minute',
  h: 'hour',
  d: 'day',
  w: 'week',
  mo: 'month',
  y: 'year'
}

/**
 * 完整时间里的时区：GMT±h、GMT（零时区）、UTC，以及 en-US 给美洲时区用的缩写（PST、EDT、AKST、HAST 等）。
 * 与本地时区不同时才写出，缩写按 zh-CN Intl 写成 GMT 偏移
 */
const ZONE_OFFSETS: Readonly<Record<string, string>> = {
  AST: 'GMT-4',
  ADT: 'GMT-3',
  EST: 'GMT-5',
  EDT: 'GMT-4',
  CST: 'GMT-6',
  CDT: 'GMT-5',
  MST: 'GMT-7',
  MDT: 'GMT-6',
  PST: 'GMT-8',
  PDT: 'GMT-7',
  AKST: 'GMT-9',
  AKDT: 'GMT-8',
  HST: 'GMT-10',
  HDT: 'GMT-9',
  // 阿留申（America/Adak）
  HAST: 'GMT-10',
  HADT: 'GMT-9'
}

/** 带时刻的完整时间：Oct 26, 2026, 10:03 AM GMT+8 / … PDT / on Oct 26, 2026, 10:03 AM / October 26, 2026 02:03 */
const DATETIME_RE = new RegExp(
  `^(?:on )?(${MONTH_SOURCE}) (\\d{1,2})(?:, (\\d{4}))?,? (\\d{1,2}):([0-5]\\d)(?: ?([AP]M))?(?: (${ZONE_SOURCE}))?$`
)

/** 复用完整时间解析，供状态横幅等含日期和时刻的句子使用。 */
export function translateDateTime(text: string): string {
  const match = DATETIME_RE.exec(text)
  if (!match) return translateTime(text)
  const [, month, day, year, hour, minute, meridiem, zone] = match
  return translateDateTimeParts(text, month!, day!, year ?? '', hour!, minute!, meridiem ?? '', zone ?? '')
}

function translateDateTimeParts(
  _: string,
  month: string,
  day: string,
  year: string,
  hour: string,
  minute: string,
  meridiem: string,
  zone: string
): string {
  const date = dateOf(month, day, year)
  if (!zone) return `${date} ${formatClock(hour, minute, meridiem)}`
  const time = `${date} ${formatClock(hour, minute, meridiem, true)}`
  const local = isLocalZone(zone, year ? Number(year) : undefined, monthOf(month), Number(day), hour24Of(hour, meridiem), Number(minute))
  return local ? time : `${time} (${ZONE_OFFSETS[zone] ?? zone})`
}

/** 动作与时间构成的完整句型；槽位中的作者和时间仍保留原生节点。 */
const actions = timeActionRules(
  {
    Closed: '关闭',
    Merged: '合并',
    Reopened: '重新打开',
    'opened this': '打开了此议题',
    'closed this': '关闭了此议题',
    'reopened this': '重新打开了此议题',
    'locked this conversation': '锁定了此对话',
    'unlocked this conversation': '解锁了此对话',
    'mentioned this': '提及了此项',
    Updated: '更新',
    updated: '更新',
    'Last updated': ['最后', '更新'],
    '· Updated': ['· ', '更新'],
    '• Updated': ['• ', '更新'],
    '• updated': ['• ', '更新'],
    '• subscribed': ['• ', '订阅'],
    '· First unlocked': ['· 首次', '解锁'],
    '· Unlocked': ['· ', '解锁'],
    Requested: '申请',
    'Auto-deletes': '自动删除',
    'Auto-delete': '自动删除',
    Created: '创建',
    created: '创建',
    opened: '打开',
    Opened: '打开',
    authored: '编写',
    committed: '提交',
    pushed: '推送',
    commented: '评论',
    replied: '回复',
    edited: '编辑',
    Edited: '编辑',
    'Last edited': ['最后', '编辑'],
    'released this': '发布',
    'tagged this': '打标签',
    'drafted this': '起草',
    Published: '发布',
    Released: '发布',
    Installed: '安装',
    Added: '添加',
    'Added on': '添加',
    Invited: '邀请',
    Submitted: '提交',
    Deleted: '删除',
    cached: '缓存',
    'Last used': ['最后', '使用'],
    deployed: '部署',
    Started: '开始',
    succeeded: '成功',
    failed: '失败',
    cancelled: '取消',
    skipped: '跳过',
    completed: '完成',
    'timed out': '超时',
    approved: '批准',
    rejected: '拒绝',
    passed: '通过',
    closed: '关闭',
    merged: '合并',
    'was closed': '关闭',
    'This pull request was merged': ['此拉取请求已', '合并'],
    'edited this page': '编辑了此页面',
    'Dependency files checked': '检查依赖文件',
    'Last active': ['最后', '活跃'],
    Resets: '重置',
    Ends: '结束',
    Fixed: '修复',
    'Last scan': '完成上次扫描',
    'Next scan': '进行下次扫描',
    'Last accessed': ['上次', '访问'],
    'Last accessed on': ['上次', '访问'],
    'Last accessed -': ['上次', '访问'],
    'Registered -': '注册',
    'Last used for authentication -': ['上次', '用于身份验证'],
    'last edited': ['最后', '编辑'],
    published: '发布',
    posted: '发表',
    started: '发起',
    modified: '修改',
    Modified: '修改',
    revised: '修订',
    renamed: '重命名',
    'revised this gist': '修订了此代码片段',
    'created this gist': '创建了此代码片段',
    'renamed this gist': '重命名了此代码片段',
    'and pushed': ['并', '推送'],
    'authored and committed': '编写并提交',
    'deleted this content': '删除了此内容',
    'changes requested': '请求更改',
    'previously suggested changes': ['先前', '建议更改'],
    'This package version was published': ['此软件包版本已', '发布'],
    'was merged': '合并',
    'was opened': '打开',
    reopened: '重新打开',
    fixed: '修复',
    dismissed: '消除',
    'auto-dismissed': '自动消除',
    reviewed: '审查',
    Reviewed: '审查',
    'previously approved': ['先前', '批准'],
    'previously commented': ['先前', '评论'],
    'previously reviewed': ['先前', '审查'],
    'previously recommended approval': ['先前', '建议批准'],
    'recommended approval': '建议批准',
    'commented on': '评论',
    asked: '提问',
    announced: '发布公告',
    Joined: '加入',
    'Joined on': '加入',
    archived: '归档',
    restored: '还原',
    'Completed on': '完成',
    'Due by': '截止',
    'Due on': '截止',
    'Starts on': '开始',
    'First detected': ['首次', '检测到'],
    'was published': '发布',
    'You agreed to these terms': ['你', '同意了这些条款'],
    'Restriction ends': ['限制将', '结束'],
    'Free responses reset': ['免费额度将', '重置'],
    'Your installation was suspended by you on': ['你', '暂停了此安装'],
    'Your request for Copilot Business was declined by an admin on': ['管理员', '拒绝了你的 Copilot 商业版申请'],
    'This was referenced': ['此项', '被引用'],
    'added at': '添加',
    'Created on': '创建',
    'Updated on': '更新',
    'Last updated on': ['最后', '更新'],
    'Last modified': ['最后', '修改'],
    'Last pushed': ['上次', '推送'],
    Expires: '到期',
    Expired: '到期',
    'Expires on': '到期',
    'Expires at': '到期',
    'Published on': '发布',
    released: '发布',
    joined: '加入',
    'was reopened': '重新打开'
  },
  '于',
  translateDateTime
)

export default {
  static: {
    // 时间元素前后的片段：Updated <relative-time>、octocat authored <relative-time>
    Updated: '更新于',
    updated: '更新于',
    on: '于',
    opened: '打开于',
    authored: '编写于',
    committed: '提交于',
    edited: '已编辑',
    Edited: '已编辑',

    // 日期范围
    Today: '今天',
    Yesterday: '昨天',
    'Just now': '刚刚',
    'This week': '本周',
    'This month': '本月',
    'This year': '今年',
    'Last week': '上周',
    'Last month': '上个月',
    'Last year': '去年',
    'After today': '今天结束后',
    'After this week': '本周结束后',
    'After a month': '一个月后',
    Never: '从不'
  },
  timeInline: [
    actions.inline,
    [/^Last edited by \{\}\{\}$/, '由 {} 最后于 {}编辑'],
    [/^Created by \{\}\{\}$/, '由 {} 于 {}创建'],
    [/^Updated by \{\}\{\}$/, '由 {} 于 {}更新']
  ],
  regexp: [
    // 3 days ago、last week、Oct 26, 2026、on Jul 1
    [new RegExp(`^(${TIME_SOURCE})$`), (_, time: string) => translateTime(time)],
    // 紧凑格式：2d ago、1mo ago
    [/^(\d{1,4})(mo|[smhdwy]) ago$/, (_, amount: string, unit: string) => relativeTime(-Number(amount), MICRO_UNITS[unit]!)],
    actions.text,

    // 带时刻的完整时间：2026年10月26日 08:03；时区不是本地时区时写在时刻后：2026年10月26日 10:03 (GMT-7)
    [DATETIME_RE, translateDateTimeParts],
    [new RegExp(`^(${ARIA_DATE_SOURCE})$`), (_, date: string) => translateAriaDate(date)],
    [new RegExp(`^(${COMPACT_DATE_SOURCE})$`), (_, date: string) => translateCompactDate(date)],
    [
      /^(Today|Yesterday) at (\d{1,2}):([0-5]\d) ([AP]M)$/,
      (_, day: string, hour: string, minute: string, meridiem: string) =>
        `${day === 'Today' ? '今天' : '昨天'} ${formatClock(hour, minute, meridiem)}`
    ],

    // 时间范围：Last 7 days → 最近 7 天、Past 24 hours → 过去 24 小时
    [
      /^(Last|Past) (\d+) (hours?|days?|weeks?|months?|years?)$/,
      (_, range: string, amount: string, unit: string) => joinCjk(range === 'Last' ? '最近' : '过去', duration(amount, unit))
    ],
    // 独立时长：24 hours、30 days、1 week
    [/^(\d+) (seconds?|minutes?|hours?|days?|weeks?|months?|years?)$/, (_, amount: string, unit: string) => duration(amount, unit)],

    // 编辑历史
    [/^Edited (\d[\d,]*) times?$/, '已编辑 $1 次'],
    [/^edited by ([\w.-]+(?:\[bot\])?)$/, '由 $1 编辑']
  ]
} satisfies PageDictionary

/**
 * 更新时间着色：存储库文件列表（首页、目录页）各项的最近提交时间、最近一次提交的时间（文件列表上方、文件页），以及搜索结果中的更新时间，
 * 按距今远近改文字颜色，可加背景色。范围、时段（「N 天内」与「更早」）及各时段的颜色可在设置页改（见 shared/freshness）：
 * 默认按时段先后用 GitHub 主题的成功色、提示色、严重色等，更早的不变；背景色默认为同色调的柔和底色。
 * 只改颜色，不改文字；时间取自 datetime 或搜索结果的完整时间提示。
 * 思路参考 GitHub-Freshness（rational-stars），不搬运代码
 */
import {
  cssSupports,
  DEFAULT_FRESHNESS_RANGES,
  DEFAULT_FRESHNESS_SCOPES,
  isGradient,
  isValidColor,
  toneOf,
  type CssSupports,
  type FreshnessKey,
  type FreshnessPaint,
  type FreshnessRanges,
  type FreshnessScope,
  type FreshnessTone,
  type ThemedColor
} from '../shared/freshness'
import { pageSite } from './page'
import { zoneOffset } from './time-text'

/** 着色的设置：时段与颜色、是否加背景色、生效范围 */
export interface FreshnessConfig {
  readonly ranges: FreshnessRanges
  readonly background: boolean
  readonly scopes?: readonly FreshnessScope[]
}

export interface FreshnessDeps {
  /** 是否开启（总开关与本功能的开关） */
  readonly active: () => boolean
  /** 时段、颜色与生效范围；不给时用默认 */
  readonly config?: () => FreshnessConfig
  /** 当前时间（毫秒时间戳）；不给时用 Date.now */
  readonly now?: () => number
}

export interface FreshnessMarker {
  /** 设置或页面变化后：关闭时移除，开启时补上，范围、时段、颜色变了时重新标记、换样式 */
  refresh(): void
  /** 停止：移除颜色，不再处理 */
  stop(): void
}

/** 加的属性：值为时段的序号（从近到远，0 起），更早的为 stale */
export const FRESHNESS_ATTRIBUTE = 'data-gcn-freshness'

const STYLE_ID = 'gcn-freshness-style'
const DAY_MS = 24 * 60 * 60 * 1000
/** 搜索结果页：github.com 与企业版主站（见 pageSite）的 /search */
const SEARCH_PATH = '/search'
const DEFAULT_CONFIG: FreshnessConfig = {
  ranges: DEFAULT_FRESHNESS_RANGES,
  background: false,
  scopes: DEFAULT_FRESHNESS_SCOPES
}
/** 各范围的时间元素：文件列表与最近提交（窄屏、宽屏各一处）；搜索结果列表（React 与旧版/企业版列表） */
const SCOPE_SELECTORS: Readonly<Record<FreshnessScope, string>> = {
  repository: [
    '.react-directory-commit-age relative-time',
    '[data-testid="latest-commit"] relative-time',
    '[data-testid="latest-commit-details"] relative-time'
  ].join(', '),
  search: [
    '[data-testid="results-list"] relative-time',
    '.codesearch-results relative-time',
    '[data-testid="results-list"] [data-inline="true"][title] > span[title]'
  ].join(', ')
}

function isSearchPage(doc: Document): boolean {
  const location = doc.defaultView?.location
  return location !== undefined && pageSite(location).kind === 'github' && location.pathname === SEARCH_PATH
}

/** 仅认紧邻时间的更新标签；同一条结果也可能有创建、打开等其他时间。 */
function isUpdateTime(time: Element): boolean {
  const target = time.matches('span') ? time.parentElement : time
  let label = target?.previousSibling
  while (label && !label.textContent?.trim()) label = label.previousSibling
  return /(?:\bupdated(?: on)?|更新[于於])$/i.test(label?.textContent?.trim() ?? '')
}

/** React 搜索结果用带 title 的 span 显示日期。中文日期中的时区可能在时刻前。 */
function timestamp(time: Element): string | null {
  if (!time.matches('span')) return time.getAttribute('datetime')
  const title = time.getAttribute('title') ?? ''
  const parts = /^(\d{4})年\s*(\d{1,2})月\s*(\d{1,2})日\s*(GMT[+-][\d:]+|UTC|GMT)?\s*(上午|下午)?(\d{1,2}):(\d{2})(?:\s*\[([^\]]+)\])?$/.exec(title)
  if (!parts) return title
  const [, year, month, day, zone, period, hour, minute, suffix] = parts
  const offset = zoneOffset(zone ?? suffix ?? '')
  const h = period ? (Number(hour) % 12) + (period === '下午' ? 12 : 0) : Number(hour)
  if (Number(month) < 1 || Number(month) > 12 || Number(day) < 1 || Number(day) > 31 || h > 23 || Number(minute) > 59) return null
  if (offset === undefined) {
    if (zone || suffix) return null
    return new Date(Number(year), Number(month) - 1, Number(day), h, Number(minute)).toISOString()
  }
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), h, Number(minute)) - offset * 60000).toISOString()
}

/**
 * 默认文字色：主题的各色调（旧版主题的变量名、默认主题的值兜底）；更早的不变。
 * currentColor 在 color 属性里取继承的颜色，即时间原本的颜色
 */
const DEFAULT_TEXT: Readonly<Record<FreshnessTone, string>> = {
  success: 'var(--fgColor-success, var(--color-success-fg, #1a7f37))',
  attention: 'var(--fgColor-attention, var(--color-attention-fg, #9a6700))',
  severe: 'var(--fgColor-severe, var(--color-severe-fg, #bc4c00))',
  danger: 'var(--fgColor-danger, var(--color-danger-fg, #d1242f))',
  done: 'var(--fgColor-done, var(--color-done-fg, #8250df))',
  accent: 'var(--fgColor-accent, var(--color-accent-fg, #0969da))',
  neutral: 'currentColor'
}

/** 默认背景色：主题的各色调的柔和底色 */
const DEFAULT_BACKGROUND: Readonly<Record<FreshnessTone, string>> = {
  success: 'var(--bgColor-success-muted, var(--color-success-subtle, #dafbe1))',
  attention: 'var(--bgColor-attention-muted, var(--color-attention-subtle, #fff8c5))',
  severe: 'var(--bgColor-severe-muted, var(--color-severe-subtle, #fff1e5))',
  danger: 'var(--bgColor-danger-muted, var(--color-danger-subtle, #ffebe9))',
  done: 'var(--bgColor-done-muted, var(--color-done-subtle, #fbefff))',
  accent: 'var(--bgColor-accent-muted, var(--color-accent-subtle, #ddf4ff))',
  neutral: 'var(--bgColor-neutral-muted, var(--color-neutral-muted, #818b981f))'
}

/** 加背景色时的内边距与圆角：换行时每行各自带上 */
const BOX = 'padding: 0 4px !important; border-radius: 6px !important; -webkit-box-decoration-break: clone; box-decoration-break: clone;'
/** 文字按 background-image 显示（渐变文字） */
const TEXT_FILL = '-webkit-text-fill-color: transparent !important;'

/** 距今远近：days 为各时段的天数（从小到大）；datetime 无效时为 undefined；晚于当前（时钟偏差）的算第一个时段 */
export function freshnessOf(datetime: string | null, now: number, days: readonly number[]): FreshnessKey | undefined {
  const time = datetime === null ? Number.NaN : Date.parse(datetime)
  if (!Number.isFinite(time)) return undefined
  const age = (now - time) / DAY_MS
  const index = days.findIndex(limit => age <= limit)
  return index === -1 ? 'stale' : index
}

/** 改过的一项：浏览器不认的值按没改（见 isValidColor） */
interface Picked {
  readonly light: string | undefined
  readonly dark: string | undefined
}

function pick(color: ThemedColor, supports: CssSupports): Picked {
  const value = (text: string): string | undefined => (isValidColor(text, supports) ? text.trim() : undefined)
  return { light: value(color.light), dark: value(color.dark) }
}

function changed(color: Picked): boolean {
  return color.light !== undefined || color.dark !== undefined
}

function hasGradient(color: Picked): boolean {
  return [color.light, color.dark].some(value => value !== undefined && isGradient(value))
}

/** light-dark() 取值：没改的一侧用默认 */
function lightDark(color: Picked, fallback: string): string {
  return `light-dark(${color.light ?? fallback}, ${color.dark ?? fallback})`
}

/** 按图像（light-dark() 的两个值须同为颜色或同为图像）：颜色写成单色渐变 */
function lightDarkImage(color: Picked, fallback: string): string {
  const image = (value: string | undefined): string => {
    if (value !== undefined && isGradient(value)) return value
    const solid = value ?? fallback
    return `linear-gradient(${solid}, ${solid})`
  }
  return `light-dark(${image(color.light)}, ${image(color.dark)})`
}

/** 一个时段的声明；不用改的为空串 */
function declarations(paint: FreshnessPaint, tone: FreshnessTone, background: boolean, supports: CssSupports): string {
  const text = pick(paint.text, supports)
  const textFallback = DEFAULT_TEXT[tone]
  if (!background) {
    if (hasGradient(text)) {
      return `background-image: ${lightDarkImage(text, textFallback)} !important; -webkit-background-clip: text !important; background-clip: text !important; ${TEXT_FILL}`
    }
    if (changed(text)) return `color: ${lightDark(text, textFallback)} !important;`
    return tone === 'neutral' ? '' : `color: ${textFallback} !important;`
  }
  const fill = pick(paint.background, supports)
  const fillFallback = DEFAULT_BACKGROUND[tone]
  // 渐变文字：文字一层裁到文字，背景另起一层（各层分别裁切）
  if (hasGradient(text)) {
    return (
      `background-image: ${lightDarkImage(text, textFallback)}, ${lightDarkImage(fill, fillFallback)} !important; ` +
      `-webkit-background-clip: text, padding-box !important; background-clip: text, padding-box !important; ${TEXT_FILL} ${BOX}`
    )
  }
  const color = changed(text)
    ? `color: ${lightDark(text, textFallback)} !important; `
    : tone === 'neutral'
      ? ''
      : `color: ${textFallback} !important; `
  const fillDeclaration = hasGradient(fill)
    ? `background-image: ${lightDarkImage(fill, fillFallback)} !important;`
    : `background-color: ${changed(fill) ? lightDark(fill, fillFallback) : fillFallback} !important;`
  return `${color}${fillDeclaration} ${BOX}`
}

/**
 * 样式：每个时段一条，不用改的（默认的「更早」且不加背景色）不加。改过的颜色用 light-dark() 按页面的 color-scheme
 * （GitHub 按当前主题设置，跟随系统时随系统）取浅色或深色主题的值，没改的一侧用默认；浏览器不认的值按默认（见 isValidColor）
 */
export function freshnessStyle(config: FreshnessConfig, supports: CssSupports = cssSupports): string {
  const { ranges, stale } = config.ranges
  const segments: [FreshnessKey, FreshnessPaint][] = [
    ...ranges.map((range, index): [FreshnessKey, FreshnessPaint] => [index, range]),
    ['stale', stale]
  ]
  return segments
    .flatMap(([key, paint]) => {
      const body = declarations(paint, toneOf(key), config.background, supports)
      return body === '' ? [] : [`:is(relative-time, span)[${FRESHNESS_ATTRIBUTE}="${key}"] { ${body} }`]
    })
    .join('\n')
}

export function createFreshness(doc: Document, deps: FreshnessDeps): FreshnessMarker {
  const now = deps.now ?? (() => Date.now())
  const config = deps.config ?? (() => DEFAULT_CONFIG)
  let scheduled = false
  let stopped = false

  function ensureStyle(current: FreshnessConfig): void {
    const css = freshnessStyle(current)
    const existing = doc.getElementById(STYLE_ID)
    if (existing) {
      if (existing.textContent !== css) existing.textContent = css
      return
    }
    const style = doc.createElement('style')
    style.id = STYLE_ID
    style.textContent = css
    ;(doc.head ?? doc.documentElement).append(style)
  }

  // Turbo 恢复的是克隆节点，不能依赖上一次扫描时保留的元素引用。
  function clearMarks(keep?: ReadonlySet<Element>): void {
    for (const element of doc.querySelectorAll(`[${FRESHNESS_ATTRIBUTE}]`)) {
      if (!keep?.has(element)) element.removeAttribute(FRESHNESS_ATTRIBUTE)
    }
  }

  function removeAll(): void {
    clearMarks()
    doc.getElementById(STYLE_ID)?.remove()
  }

  function scan(): void {
    scheduled = false
    if (stopped) return
    if (!deps.active()) {
      removeAll()
      return
    }
    const current = config()
    const scopes = current.scopes ?? DEFAULT_FRESHNESS_SCOPES
    const times = new Set<Element>()
    if (scopes.includes('repository')) {
      for (const time of doc.querySelectorAll(SCOPE_SELECTORS.repository)) times.add(time)
    }
    if (scopes.includes('search') && isSearchPage(doc)) {
      for (const time of doc.querySelectorAll(SCOPE_SELECTORS.search)) {
        if (isUpdateTime(time)) times.add(time)
      }
    }
    if (!times.size) {
      removeAll()
      return
    }
    clearMarks(times)
    ensureStyle(current)
    const at = now()
    const days = current.ranges.ranges.map(range => range.days)
    for (const time of times) {
      const key = freshnessOf(timestamp(time), at, days)
      if (key === undefined) time.removeAttribute(FRESHNESS_ATTRIBUTE)
      else if (time.getAttribute(FRESHNESS_ATTRIBUTE) !== String(key)) time.setAttribute(FRESHNESS_ATTRIBUTE, String(key))
    }
  }

  function schedule(records: MutationRecord[]): void {
    if (scheduled || stopped) return
    // 默认关闭时只检查新增子树，避免每次页面变动都扫描整个文档。
    if (!deps.active()) {
      const selector = `[${FRESHNESS_ATTRIBUTE}], #${STYLE_ID}`
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element && (node.matches(selector) || node.querySelector(selector))) {
            removeAll()
            return
          }
        }
      }
      return
    }
    if (records.every(record => record.attributeName === 'title' && !(record.target as Element).matches('span, [data-inline]'))) return
    scheduled = true
    queueMicrotask(scan)
  }

  // 新出现的行、软导航换掉的列表；同一元素换了时间（React 复用节点）
  const observer = new MutationObserver(schedule)
  observer.observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['datetime', 'title'] })
  scan()

  return {
    refresh: scan,
    stop() {
      stopped = true
      observer.disconnect()
      removeAll()
    }
  }
}

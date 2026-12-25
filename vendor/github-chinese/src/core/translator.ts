/**
 * 翻译引擎：把页面界面文字替换为译文，并与 React 共存。
 *
 * 与 React 共存的约束：
 * - 只改 Text.data 与属性值，绝不插入、删除、替换、包裹节点（React 之后的 removeChild / insertBefore 依赖原节点）。
 * - React 重渲染会把英文写回：按记录区分自身写入与外部改写，外部改写后以新内容为原文重译。
 * - 相邻文本节点（中间只隔注释）先拼接整体匹配，命中则译文写入第一个节点、其余置空（不删除）。
 * - 被 <kbd> 拆开的句子整句匹配，译文按 kbd 文字切分后写回各段文字（见 inline.ts）。
 *
 * 遍历：TreeWalker + FILTER_REJECT 跳过忽略区域；变动根节点按父元素判断祖先，同一批变动内同一父元素只判断一次。
 * 忽略区域内的重新进入区域（REENTRY_SELECTORS）：遍历后只在被拒的忽略区域里按容器类名查找，再单独遍历；
 * 纯代码容器、跳过标签内不查。
 * 忽略区域里的固定界面文字照常翻译：占位文字（PLACEHOLDER_TEXTS）、正文里的表单空字段（FORM_BLANK_TEXTS），
 * 以及名称区域（LABEL_SELECTORS）里的默认标签名、说明、
 * 预置列表名和默认类型名（语言包的名称表、说明表与标签正则、预置列表名表、默认类型名称表，名称区域、说明区域、
 * 星标列表名称区域、议题类型名称区域分开匹配），
 * 都只在最外层的忽略区域根上判断。安全日志详情表另按字段白名单处理，原始用户数据不进入通用词典。
 * 一轮（一次全量遍历或一批变动）内同一文本节点的原文只取一次（取原文有副作用，见 records.ts）；
 * 一轮结束时，统一处理行内元素旁的孤立标点与全角标点两侧的空白（见 fit.ts）。
 * 时间元素：设 lang、prefix、hour-cycle，由元素自己渲染中文；渲染出的文字与 title 在中文与数字之间补空格（见 time-text.ts）。
 * hour-cycle 取翻译语言的默认小时制（zh-TW 12 小时制，zh-CN 24 小时制）：元素没有 hour-cycle 时按浏览器默认语言取，
 * 与词典按翻译语言生成的时刻会不一致。
 */
import { bilingualScopeOf, DEFAULT_BILINGUAL_SCOPES, type BilingualScope, type BilingualStyle } from '../shared/bilingual'
import { formatTime } from '../shared/time-format'
import { createBilingualDisplay, type BilingualTextOptions } from './bilingual'
import { chartDateTitle, fitChartDate, isChartDate } from './chart-date'
import {
  ADVISORY_DESCRIPTION_HINT_SELECTOR,
  ADVISORY_DESCRIPTION_HINTS,
  CLASSIC_PREVIEW_SELECTOR,
  CODE_CONTAINER_SELECTORS,
  EDITOR_CONTENT_SELECTOR,
  EDITOR_PLACEHOLDER_SELECTOR,
  EDITOR_PLACEHOLDER_TEXT,
  EXIT_ATTRIBUTES,
  EXIT_SELECTORS,
  FILTER_SUGGESTION_NAME,
  FORM_BLANK_TEXTS,
  FORM_BODY_SELECTOR,
  IGNORE_SELECTORS,
  IGNORE_TAGS,
  ISSUE_TYPE_NAME_SELECTORS,
  ISSUE_TYPE_SUGGESTION_NAME_SELECTOR,
  KEEP_ORIGINAL_ATTRIBUTES,
  LABEL_DESCRIPTION_SELECTORS,
  LABEL_SELECTORS,
  LABEL_SUGGESTION_NAME_SELECTOR,
  LABEL_SUMMARY_SELECTORS,
  LIST_NAME_SELECTORS,
  MIRROR_ATTRIBUTES,
  MIRROR_SELECTOR,
  PICKED_TEXT_FIELDS,
  PLACEHOLDER_LIST_SELECTOR,
  PLACEHOLDER_SELECTOR,
  PLACEHOLDER_TEXTS,
  PULL_CHECK_TITLE_SELECTOR,
  PULL_CHECK_TITLES,
  REENTRY_CONTAINER_CLASS,
  REENTRY_SELECTORS,
  RULE_ONLY_ATTRIBUTES,
  SCANNING_REENTRY_CLASS,
  SCANNING_REENTRY_SELECTOR,
  SCANNING_TIMELINE_SELECTOR,
  SCANNING_LIST_TITLE_SELECTOR,
  SCANNING_TITLE_SELECTOR,
  SCANNING_TITLES,
  SKIP_TAG_RELEASE_SELECTORS,
  SUB_ISSUE_ACTION_TOOLTIP_SELECTOR,
  SUB_ISSUE_STATUS_SELECTOR,
  TRANSLATABLE_ATTRIBUTES
} from './ignore'
import {
  ELEMENT_NODE,
  FILTER_ACCEPT,
  FILTER_REJECT,
  SHOW_ELEMENT,
  SHOW_TEXT,
  TEXT_NODE,
  TIME_TAGS,
  childTexts,
  isRunNode,
  isTextNode,
  textRun,
  titleElement
} from './dom'
import { createTextFit, SPACE_ONLY_RE } from './fit'
import { besideKbd, createInlineFragments, isFullPunct, isHalfPunct, isKbd, kbdNeighbor } from './inline'
import { normalizeText, type Matcher } from './matcher'
import { detectPages } from './page'
import { createPositionMemo } from './position-memo'
import { CONTESTED, createRecordStore, type Contested } from './records'
import { createTimeOrder } from './time-order'
import {
  attributeMatches,
  compileIgnoreIndex,
  elementMatches,
  safeMatches,
  splitSelectorList,
  tagMatches,
  type IgnoreIndex
} from './selectors'
import { applyAttributeRules, compileAttributeRules, EMPTY_ATTRIBUTE_RULES, isButtonInput, type AttributeRuleSet } from './attribute-rules'
import { createTimeText, TIME_UPDATED_EVENT, type TimeAffixes } from './time-text'
import { translateTitleText } from './title'
import type { LabelPart, PageKey } from './types'
import { createUntranslatedBuffer, isSensitivePath, type UntranslatedDelta } from './untranslated'

export interface TranslatorFeatures {
  /** 界面正文的中英对照；属性、时间、标签页标题仍按原有单语规则处理 */
  readonly bilingual: boolean
  readonly bilingualStyle: BilingualStyle
  readonly bilingualScopes: readonly BilingualScope[]
  /** <relative-time> 等时间元素改用中文格式 */
  readonly translateTime: boolean
  /** 时间元素的自定义格式（见 shared/time-format）；空串时用元素按中文渲染的写法 */
  readonly timeFormat: string
  /** 翻译标签页标题 */
  readonly translateTitle: boolean
  /** 收集未翻译文本（诊断用，仅测试启用，见 core/untranslated） */
  readonly collectUntranslated: boolean
}

/** 引擎依赖的全局对象（内容脚本中即 globalThis） */
export interface TranslatorHost {
  readonly document: Document
  readonly location: Location
  readonly MutationObserver: typeof MutationObserver
  readonly performance?: { now(): number }
}

export interface TranslatorOptions extends Partial<TranslatorFeatures> {
  readonly matcher: Matcher
  readonly host?: TranslatorHost
  /** 由当前地址推断页面类型；默认 detectPages */
  readonly resolvePages?: (location: Location) => readonly PageKey[]
  /** 检测到地址变化时调用（在重新计算页面类型之前；可在其中 stop） */
  readonly onLocationChange?: (href: string) => void
  /** 待取出的未翻译条目上限 */
  readonly maxUntranslated?: number
  /** 时间元素（<relative-time> 等）渲染所用的 lang；默认 TIME_LANG。元素的 hour-cycle 取这个语言的默认小时制 */
  readonly timeLang?: string
}

export interface Translator {
  readonly active: boolean
  /** 当前页面类型 */
  readonly pages: readonly PageKey[]
  readonly features: TranslatorFeatures
  /** 变动回调次数（诊断用） */
  readonly batches: number
  /** 全量翻译并开始观察 */
  start(): void
  /** 断开观察并还原全部文本、属性、标题、时间元素属性 */
  stop(): void
  /** 更换匹配器（自定义词条变化）：基于原文重译 */
  setMatcher(matcher: Matcher): void
  /** 更换语言：匹配器与时间元素的 lang、hour-cycle 一并更换，基于原文重译 */
  setLocale(matcher: Matcher, timeLang: string): void
  setFeatures(features: Partial<TranslatorFeatures>): void
  /** 比较地址；页面类型变化时基于原文重译。返回是否已全量重译 */
  checkLocation(): boolean
  /** 导航已开始：新插入节点使用目标范围，旧页面等渲染完成再全量重译 */
  beginNavigation(): void
  /** 渲染完成或访问失败：补齐范围重译并同步处理尚未回调的 DOM 变动 */
  endNavigation(): void
  /** 立即处理尚未回调的变动 */
  flush(): void
  /** 在自动加载的列表项接入文档前本地化缺少 datetime 的时间元素后备文案 */
  prepareDetachedTimes(roots: readonly Element[]): void
  /** 已翻译的文本节点与属性数 */
  translatedCount(): number
  /** 取出未翻译增量（诊断用） */
  drainUntranslated(): UntranslatedDelta[]
}

/** 时间元素渲染所用 lang 的默认值 */
export const TIME_LANG = 'zh-CN'
const TIME_ATTRIBUTES: readonly string[] = ['lang', 'prefix', 'hour-cycle']
/** 未升级时间元素的后备日期仍可随分页复用时刻、时区与格式。 */
const TIME_FALLBACK_ATTRIBUTES: readonly string[] = ['datetime', 'time-zone', 'format']
const TIME_FALLBACK_DATE_RE =
  /^(?:on )?(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?) ([1-9]|[12]\d|3[01]), (\d{4})$/
/** 组件升级前也可能由服务端输出相对时间或带时刻的日期。 */
const TIME_FALLBACK_RELATIVE_RE =
  /^(?:(?:about |almost |over )?(?:\d+|an?|one) (?:second|minute|hour|day|week|month|year)s? ago|just now|now|yesterday|today|tomorrow)$/
const TIME_FALLBACK_CLOCK_RE = /,? \d{1,2}:[0-5]\d(?: [AP]M)?$/
const TIME_FALLBACK_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/** GitHub 的账单明细会原生输出“1月 2026”；只在日期标识列调整为中文年月顺序。 */
const BILLING_LOCAL_MONTH_RE = /^(\s*)(1[0-2]|[1-9])月\s+(\d{4})(\s*)$/
/** 原生转换弹窗的分类名称只查默认分类表，避免把自定义分类误当成通用界面文字。 */
const DISCUSSION_CATEGORY_OPTION_SELECTOR =
  '[role="dialog"][data-component="Dialog"] select[data-component="Select"] > option[data-component="Select.Option"][value^="DIC_"]'
const ISSUE_DESCRIPTION_HINT_SELECTOR = '.markdown-body[data-testid="markdown-body"]'
/** GitHub 的管理员署名是“显示名 Admin”，公开视图和管理员视图使用不同的原生身份容器。 */
const DISCUSSION_ADMIN_IDENTITY_SELECTOR = [
  '#partial-discussion-header .gh-header-show .color-fg-muted.my-1 > span.Link--secondary.text-bold',
  '.sticky-header-container .author > span.d-none.d-md-inline-block',
  '.sticky-header-container .author > div.flex-column.Truncate > span.Truncate-text.text-bold',
  '.timeline-comment-header-text .Truncate > :is(a[data-hovercard-type="user"], span).Truncate > div.flex-column.Truncate > span.Truncate-text.text-bold',
  'discussion-spotlight-preview span.Truncate-text.Truncate-text--primary[aria-label]',
  '#sidebar-events .discussion-event-wrapper .discussion-event-timeline-item > .TimelineItem-body > strong.css-truncate'
].join(', ')
const DISCUSSION_ADMIN_SUFFIX_RE = /\S\s+Admin\s*$/
const BILLING_DATE_CELL_SELECTOR = 'react-app[app-name="billing-app"] [data-testid="usage-table"] [data-testid="identifier-td"]'
/** relative-time 认可的 hour-cycle 取值，其余按浏览器默认 */
const HOUR_CYCLES: ReadonlySet<string> = new Set(['h11', 'h12', 'h23', 'h24'])
/** GitHub auto-check-element 用于浏览器原生有效性提示的默认消息。 */
const AUTO_CHECK_VALIDITY_MESSAGES: ReadonlySet<string> = new Set(['Verifying…', 'Verifying...', 'Validation failed'])

/**
 * 语言的默认小时制，取法与 relative-time 判断浏览器默认相同（hour12 为 true 即 h12，否则 h23）：
 * zh-TW → h12，zh-CN → h23；空数组表示浏览器默认语言。取不到时为 undefined
 */
export function defaultHourCycle(locales: string | readonly string[]): string | undefined {
  try {
    return new Intl.DateTimeFormat(locales as string | string[], { hour: 'numeric' }).resolvedOptions().hour12 === true ? 'h12' : 'h23'
  } catch {
    return undefined
  }
}
const TIME_SELECTOR = [...TIME_TAGS].join(', ')
const LATIN_RE = /[A-Za-z]/
const NON_SPACE_RE = /\S/

/** 跳过子树的标签（小写）；head 内只有标题需要处理，单独负责 */
const SKIP_TAGS: ReadonlySet<string> = new Set([...[...IGNORE_TAGS].map(tag => tag.toLowerCase()), 'head'])
const SKIP_TAG_SELECTOR = [...SKIP_TAGS, ...TIME_TAGS].join(', ')
const SUGGESTION_REENTRY_SELECTOR = REENTRY_SELECTORS.join(', ')
/** 检查服务把固定扫描结果和配置验证摘要放在 Markdown 容器内；仅按完整句型与检查签名重新进入。 */
const PULL_CHECK_SUMMARY_SELECTOR = '.js-selected-check-run [id^="check_run_"] > .markdown-body'
const PULL_CHECK_PATH_RE = /^\/[^/]+\/[^/]+\/pull\/[1-9]\d*\/checks\/?$/
const CHECK_RUN_PATH_RE = /^\/[^/]+\/[^/]+\/(?:runs\/|actions\/runs\/[1-9]\d*\/job\/)([1-9]\d*)\/?$/
const PULL_CHECK_SUMMARY_FRAGMENT_SELECTOR = [
  PULL_CHECK_SUMMARY_SELECTOR + ' > h2.f3',
  PULL_CHECK_SUMMARY_SELECTOR + ' > .ml-0 > p',
  PULL_CHECK_SUMMARY_SELECTOR + ' > .ml-0 > h3'
].join(', ')
/** 容器版本标题把 GitHub 的 Latest 徽标放在受保护的版本号内。 */
const PACKAGE_VERSION_BADGE_SELECTOR = 'h1 > span.overflow-hidden.lh-condensed > span.Label[data-view-component]'
const REENTRY_SELECTOR = [
  SUGGESTION_REENTRY_SELECTOR,
  SCANNING_REENTRY_SELECTOR,
  PULL_CHECK_SUMMARY_FRAGMENT_SELECTOR,
  PACKAGE_VERSION_BADGE_SELECTOR,
  SUB_ISSUE_ACTION_TOOLTIP_SELECTOR,
  SUB_ISSUE_STATUS_SELECTOR
].join(', ')
const RELEASE_SELECTOR = SKIP_TAG_RELEASE_SELECTORS.join(', ')
/** 重新进入区域不越过的祖先：跳过标签、时间元素、显式退出标记、纯代码容器 */
const HARD_SKIP_SELECTOR = [SKIP_TAG_SELECTOR, ...EXIT_SELECTORS, ...CODE_CONTAINER_SELECTORS].join(', ')
/** 诊断界面只越过混有警报的代码表格外壳；不越过代码格、正文、显式退出标记 */
const SCANNING_HARD_SKIP_SELECTOR = [
  SKIP_TAG_SELECTOR,
  ...EXIT_SELECTORS,
  ...CODE_CONTAINER_SELECTORS.filter(selector => selector !== '.js-file-line-container'),
  '.markdown-body',
  '.comment-body'
].join(', ')
/** Actions 把原生检查定位与策略标题插在代码表格中；只允许越过表格外壳。 */
const ACTIONS_ANNOTATION_HARD_SKIP_SELECTOR = [
  SKIP_TAG_SELECTOR,
  ...EXIT_SELECTORS,
  ...CODE_CONTAINER_SELECTORS.filter(selector => selector !== '.js-file-line-container'),
  '.markdown-body',
  '.comment-body'
].join(', ')
const ACTIONS_ANNOTATION_LABEL_SELECTOR =
  '.js-file-line-container > tbody > tr.js-inline-annotations > td > .check-annotation > p > ' +
  ':is(span.color-fg-muted.d-inline-block, span.annotation-title)'
const DIFF_REACTION_CONTAINER_SELECTOR = '[class*="ReactionViewerContainer__"]'
const DIFF_REACTION_TOOLTIP_SELECTOR = DIFF_REACTION_CONTAINER_SELECTOR + ' [role="toolbar"] > span[data-component="Tooltip"]'
/** AI 资源结果头部把固定前缀与用户查询放在同一个 Text；查询必须逐字保留。 */
const SEARCH_RESULT_HEADING_SELECTOR =
  'div[class*="ResultsHeader__"] > h2#search-results-count[data-component="Heading"], ' +
  'div[class*="ResultsHeader__"] > span[aria-hidden="true"][class*="ResultsHeading__"]'
const SEARCH_RESULT_HEADING_HARD_SKIP_SELECTOR = HARD_SKIP_SELECTOR + ', .markdown-body, .comment-body, [data-testid="results-list"]'
const DASHBOARD_RELEASE_CARD_SELECTOR = 'article.js-feed-item-component[data-hydro-view]'
const DASHBOARD_RELEASE_READ_MORE_SELECTOR = '.markdown-body a[href]'
const DASHBOARD_RELEASE_PATH_RE = /^\/[^/]+\/[^/]+\/releases\/tag\/[^/]+\/?$/
const DASHBOARD_MERGED_PULL_REQUEST_PATH_RE = /^\/[^/]+\/[^/]+\/pull\/\d+\/?$/
const MARKDOWN_ALERT_TITLE_SELECTOR = 'div.markdown-alert > p.markdown-alert-title'
/** 审核日志摘要里只有这些固定取值可以放进元素槽位中翻译；成员名和原始数据不参与。 */
const AUDIT_SUMMARY_SLOT_VALUES: ReadonlySet<string> = new Set([
  'all outside collaborators',
  'first-time contributors',
  'first-time contributors new to GitHub',
  'users without write access',
  'true',
  'false'
])
const ISSUE_FILE_PREVIEW_LINE_SELECTOR = 'div.Box.Box--condensed > div.Box-header > p.color-fg-muted'
const ISSUE_FILE_PREVIEW_LINE_RE = /^(?:Line \d+|Lines \d+ to \d+) in$/
/** 仅放行这四类 Markdown 渲染器标题；Note、正文与自定义标题继续保留原文。 */
const MARKDOWN_ALERT_TITLES: Readonly<Record<string, string>> = {
  tip: 'Tip',
  important: 'Important',
  warning: 'Warning',
  caution: 'Caution'
}
const EXIT_SELECTOR = EXIT_SELECTORS.join(', ')
// 筛选建议由页面词典启用忽略规则；加入名称区域索引以复用文本变化、节点替换和还原流程。
const LABEL_REGIONS = [...LABEL_SELECTORS, LABEL_SUGGESTION_NAME_SELECTOR, ISSUE_TYPE_SUGGESTION_NAME_SELECTOR]
const LABEL_SELECTOR = LABEL_REGIONS.join(', ')
const SAVED_REPLY_SELECTOR = 'li[role="option"][class*="SavedReplies__"]'
/** /notifications 查询框内由 GitHub 提供的固定筛选值；动态作者、组织和存储库名不在其中。 */
const NOTIFICATION_FILTER_VALUES: ReadonlySet<string> = new Set([
  'repo:',
  'is:',
  'reason:',
  'author:',
  'org:',
  'read',
  'unread',
  'done',
  'check-suite',
  'commit',
  'gist',
  'release',
  'repository-invitation',
  'repository-vulnerability-alert',
  'repository-advisory',
  'discussion',
  'issue-or-pull-request',
  'Reasons',
  'assign',
  'author',
  'comment',
  'invitation',
  'manual',
  'mention',
  'review-requested',
  'security-advisory-credit',
  'security-alert',
  'state-change',
  'subscribed',
  'team-mention',
  'ci-activity',
  'approval-requested',
  'member-feature-requested',
  'agent-session-finished',
  'automation-proposal',
  'Authors'
])
/** 标签区域里逐层包装的层数上限（标签页的标签链接里，文字套在三层元素里） */
const MAX_LABEL_DEPTH = 6
const TRANSLATABLE: ReadonlySet<string> = new Set(TRANSLATABLE_ATTRIBUTES)
/** 保持原文的属性（见 ignore 的 KEEP_ORIGINAL_ATTRIBUTES）：属性名 → 原文 → 元素选择器 */
const KEEP_ORIGINAL: ReadonlyMap<string, ReadonlyMap<string, string>> = groupKeepOriginal(KEEP_ORIGINAL_ATTRIBUTES)
/** 合并区域内不能有的元素：链接、按钮、表单控件、时间元素、跳过标签（含 kbd） */
const UNMERGEABLE_TAGS: ReadonlySet<string> = new Set(['a', 'button', 'input', 'select', ...SKIP_TAGS, ...TIME_TAGS])
const MIRROR: ReadonlySet<string> = new Set(MIRROR_ATTRIBUTES)
const OBSERVED_ATTRIBUTES = [
  ...new Set([
    ...TRANSLATABLE_ATTRIBUTES,
    ...RULE_ONLY_ATTRIBUTES,
    // PR 检查链接切换用途时，重新判断已知检查名称的保护边界。
    'data-action',
    // Copilot 原生代码块的工具栏与提示通过这些属性关联。
    'data-telemetry-action',
    // MarkdownViewer 原生折叠控件复用或取消折叠时重新验证保护边界。
    'data-clamped-content-rest',
    'data-clamped-content-collapse',
    'aria-labelledby',
    'aria-controls',
    'aria-modal',
    'aria-describedby',
    'aria-hidden',
    // 系统工作流的侧栏选中状态可能晚于页头和运行标签到达。
    'aria-current',
    // 自托管运行器命令复制控件通过 for 与命令元素关联。
    'for',
    // 区域词条依赖的结构属性变动只重判已命中的少量文字，不触发整页遍历。
    'class',
    'id',
    'name',
    'role',
    'data-component',
    'data-testid',
    'data-hovercard-type',
    'data-hovercard-url',
    'data-hydro-view',
    'data-hydro-click',
    'data-marker-navigation-comment-id',
    'data-marker-navigation-comment-thread-id',
    'aria-haspopup',
    'popover',
    // 账单图表切换月份 / 模型视图时，Portal 表格可能复用原节点。
    'aria-pressed',
    // 非按钮 input 不再禁用时还原规则写入的 value
    'disabled',
    ...TIME_ATTRIBUTES,
    ...TIME_FALLBACK_ATTRIBUTES,
    ...MIRROR_ATTRIBUTES,
    ...EXIT_ATTRIBUTES
  ])
]
const OBSERVE_OPTIONS: MutationObserverInit = {
  childList: true,
  subtree: true,
  characterData: true,
  attributes: true,
  attributeFilter: OBSERVED_ATTRIBUTES
}
/** 依赖子节点、兄弟节点的忽略选择器（:has()、:empty、位置伪类、兄弟组合符）：子节点增删可能让它们改变命中 */
const STRUCTURAL_RE = /:has\(|:empty|-child|-of-type|\+|~(?!=)/

/** 遍历模式：重译时，新命中忽略规则的区域要还原 */
type WalkMode = 'translate' | 'retranslate'

/**
 * 变动根节点的父元素：已被同批的其他根节点包含（covered）、不在跳过区域内（open）、
 * 在跳过区域内且不能重新进入（closed）、在跳过区域内但其中可能有重新进入区域（search）
 */
type ParentState = 'covered' | 'open' | 'closed' | 'search'

/** 非按钮 input 的 value、disabled 变化：交给 syncInputValue（只按属性规则改写 value） */
function isInputValueChange(element: Element, name: string): boolean {
  return (name === 'value' || name === 'disabled') && element.localName === 'input' && !isButtonInput(element)
}

/** 按属性名、原文分组；同一原文的选择器合并 */
function groupKeepOriginal(
  entries: readonly (readonly [selector: string, attribute: string, source: string])[]
): ReadonlyMap<string, ReadonlyMap<string, string>> {
  const groups = new Map<string, Map<string, string>>()
  for (const [selector, attribute, source] of entries) {
    const sources = groups.get(attribute) ?? new Map<string, string>()
    const existing = sources.get(source)
    sources.set(source, existing === undefined ? selector : `${existing}, ${selector}`)
    groups.set(attribute, sources)
  }
  return groups
}

/** 属性要保持原文：原文在 KEEP_ORIGINAL 中、元素命中对应的选择器 */
function keepsOriginal(element: Element, name: string, source: string): boolean {
  const selector = KEEP_ORIGINAL.get(name)?.get(normalizeText(source))
  return selector !== undefined && safeMatches(element, selector)
}

/** 镜像文字属性白名单内的元素 */
function isMirrorElement(element: Element): boolean {
  return MIRROR_ATTRIBUTES.some(name => element.hasAttribute(name)) && safeMatches(element, MIRROR_SELECTOR)
}

function meaningfulCount(sources: readonly string[]): number {
  let count = 0
  for (const source of sources) if (NON_SPACE_RE.test(source)) count++
  return count
}

/** 跳过标签中按选择器放行的元素 */
function isReleasedTag(element: Element): boolean {
  return RELEASE_SELECTOR !== '' && safeMatches(element, RELEASE_SELECTOR)
}

/** 元素是否是可重新进入的区域 */
function isReentry(element: Element, security: boolean): boolean {
  if (safeMatches(element, SCANNING_TIMELINE_SELECTOR)) {
    return security && !element.closest(HARD_SKIP_SELECTOR) && element.querySelector('.TimelineItem, .branch-name') !== null
  }
  if (safeMatches(element, SCANNING_REENTRY_SELECTOR)) {
    return security && !element.parentElement?.closest(SCANNING_HARD_SKIP_SELECTOR)
  }
  return safeMatches(element, SUGGESTION_REENTRY_SELECTOR) && !element.parentElement?.closest(HARD_SKIP_SELECTOR)
}

/** element 自身或祖先中、scope 以内（不含 scope）有无重新进入区域 */
function hasReentryWithin(element: Element, scope: Element): boolean {
  for (let current: Element | null = element; current && current !== scope; current = current.parentElement) {
    if (safeMatches(current, REENTRY_SELECTOR)) return true
  }
  return false
}

/** element.closest；选择器出错（个别引擎对已通过校验的选择器仍可能在匹配时抛错）按未命中处理 */
function closestOf(element: Element, selector: string): Element | null {
  try {
    return element.closest(selector)
  } catch {
    return null
  }
}

function isCovered(element: Element, roots: ReadonlySet<Element>): boolean {
  for (let current: Element | null = element; current; current = current.parentElement) {
    if (roots.has(current)) return true
  }
  return false
}

/** 元素里唯一的子元素：标签名为 localName、不带属性，其余子节点只有空白文字；否则 null */
function soleChild(parent: Element | null, localName: string): Element | null {
  const child = parent?.firstElementChild ?? null
  if (child === null || child !== parent!.lastElementChild || child.localName !== localName || child.attributes.length > 0) return null
  for (let node = parent!.firstChild; node; node = node.nextSibling) {
    if (node !== child && !(isTextNode(node) && !NON_SPACE_RE.test(node.data))) return null
  }
  return child
}

/** 块里只有一个文本节点时为块，否则 null */
function withSoleText(block: Element | null): Element | null {
  const node = block?.firstChild ?? null
  return node !== null && node === block!.lastChild && isTextNode(node) ? block : null
}

/**
 * 区域里唯一的段落（经典评论框预览区的占位段落，不查选择器）：不带属性的 <p>，其余子节点只有空白文字，
 * 段落里只有一个文本节点；否则 null
 */
function soleParagraph(region: Element): Element | null {
  return withSoleText(soleChild(region, 'p'))
}

/**
 * 区域里唯一的列表项（赞助等级的默认回报，不查选择器）：区域里只有一个不带属性的 <ul>、列表里只有一个不带属性的 <li>
 * （其余子节点只有空白文字），列表项里只有一个文本节点；否则 null
 */
function soleListItem(region: Element): Element | null {
  return withSoleText(soleChild(soleChild(region, 'ul'), 'li'))
}

/** React 议题空描述：唯一的原生帮助 span，普通 Markdown 段落和带退出标记的节点不放行。 */
function soleDescriptionHint(region: Element): Element | null {
  const child = region.firstElementChild
  if (
    child === null ||
    child !== region.lastElementChild ||
    child.localName !== 'span' ||
    !safeMatches(child, '[class*="MarkdownViewerHelpText__"], [class^="IssueMarkdownViewer-module_"][class$="_MarkdownViewerHelpText"]') ||
    safeMatches(child, EXIT_SELECTOR)
  )
    return null
  for (let node = region.firstChild; node; node = node.nextSibling) {
    if (node !== child && !(isTextNode(node) && !NON_SPACE_RE.test(node.data))) return null
  }
  return withSoleText(child)
}

/** 判断占位文字的区域根：元素是区域里唯一的段落、唯一的列表或其中唯一的列表项时为区域，否则为元素自身 */
function placeholderRegionOf(element: Element): Element {
  const parent = element.parentElement
  if (parent === null) return element
  // 议题模板编辑器把空模板提示包在预览 div 的 span 中。
  if (element.classList.contains('js-template-content-preview')) return parent
  switch (element.localName) {
    case 'span':
      if (parent.classList.contains('js-template-content-preview')) return parent.parentElement ?? element
      return soleDescriptionHint(parent) === element ? parent : element
    case 'p':
      return soleParagraph(parent) === element ? parent : element
    case 'ul':
      return soleListItem(parent)?.parentElement === element ? parent : element
    case 'li': {
      const region = parent.parentElement
      return region !== null && soleListItem(region) === element ? region : element
    }
    default:
      return element
  }
}

/**
 * 表单空字段的文本节点（见 ignore 的 FORM_BLANK_TEXTS）：em 里只有一个文本节点，em 是段落里唯一的子节点，
 * 段落紧跟在字段标题（h3）之后；否则 null。不查文字与选择器
 */
function formBlankNode(em: Element): Text | null {
  const node = em.firstChild
  const paragraph = em.parentElement
  if (em.localName !== 'em' || !isTextNode(node) || node !== em.lastChild) return null
  if (paragraph === null || paragraph.localName !== 'p' || paragraph.firstChild !== em || paragraph.lastChild !== em) return null
  return paragraph.previousElementSibling?.localName === 'h3' ? node : null
}

/**
 * 只有图标的元素：svg，或里面只有图标（svg、只有图标的包装）与空白的元素，如已存档标签令牌里包着存档图标的元素。
 * 标签区域里不算一段文字；图片表情（img）、空元素不是图标，仍算一段
 */
function isIconOnly(element: Element, depth = 0): boolean {
  if (element.localName === 'svg') return true
  if (depth >= MAX_LABEL_DEPTH) return false
  let icon = false
  for (let child = element.firstChild; child; child = child.nextSibling) {
    if (isTextNode(child)) {
      if (NON_SPACE_RE.test(child.data)) return false
    } else if (child.nodeType === ELEMENT_NODE) {
      if (!isIconOnly(child as Element, depth + 1)) return false
      icon = true
    }
  }
  return icon
}

export function createTranslator(options: TranslatorOptions): Translator {
  const host = options.host ?? (globalThis as unknown as TranslatorHost)
  const doc = host.document
  const clock = (): number => host.performance?.now() ?? Date.now()
  const resolvePages = (): readonly PageKey[] => (options.resolvePages ?? detectPages)(host.location)
  const records = createRecordStore(clock)
  const untranslated = createUntranslatedBuffer({ maxPending: options.maxUntranslated })

  let matcher = options.matcher
  let timeLang = options.timeLang ?? TIME_LANG
  /** 各翻译语言的默认小时制（见 defaultHourCycle） */
  const hourCycles = new Map<string, string | undefined>()
  /** 浏览器默认小时制：元素及祖先、<html> 都没有 hour-cycle 时元素按它渲染 */
  let browserHourCycle: string | undefined
  let features: TranslatorFeatures = {
    bilingual: options.bilingual ?? false,
    bilingualStyle: options.bilingualStyle ?? 'inline',
    bilingualScopes: options.bilingualScopes ?? DEFAULT_BILINGUAL_SCOPES,
    translateTime: options.translateTime ?? true,
    timeFormat: options.timeFormat ?? '',
    translateTitle: options.translateTitle ?? true,
    collectUntranslated: options.collectUntranslated ?? false
  }
  let active = false
  let pages = resolvePages()
  let pagesKey = pages.join('|')
  const bilingualHere = (): boolean => features.bilingual && features.bilingualScopes.includes(bilingualScopeOf(pages))
  const bilingual = createBilingualDisplay({
    doc,
    records,
    enabled: bilingualHere,
    style: () => features.bilingualStyle
  })
  /** 对照展示前的单语译文：镜像属性仍写单语，不能把英文拼进表单属性 */
  let translatedValues = new WeakMap<Text, string>()
  /** 具有区域词条候选的少量节点：结构变化后重判资格，移出区域时恢复原文。 */
  const contextualNodes = new Set<Text>()
  let lastHref = ''
  let ignore: IgnoreIndex = compileIgnoreIndex([], doc.createElement('div'))
  /** 依赖子节点、兄弟节点的忽略选择器（逗号连接）；没有时为空串 */
  let structuralSelector = ''
  let attributeRules: AttributeRuleSet = EMPTY_ATTRIBUTE_RULES
  /** 整段合并的元素 */
  let mergeIndex: IgnoreIndex = compileIgnoreIndex([], doc.createElement('div'))
  /** 本轮判断过的合并区域：true 表示已整段写入，false 表示不能合并或整段未命中、照常逐组处理 */
  let mergedRegions = new Map<Element, boolean>()
  /** 本轮重新遍历过的合并区域：其中的文字已照常处理 */
  let releasedRegions = new Set<Element>()
  /** 整段写入过的合并区域：不能再合并或整段不再命中时其中的文字要照常重算 */
  let mergedOnce = new WeakSet<Element>()
  /** 本轮已取得的原文：只记取原文有副作用的节点（有记录、当前不是自身写入）；不在一轮中时为 null */
  let roundSources: Map<Text, string | Contested> | null = null
  /** 当前页面范围内有无行内句规则 */
  let inlineEnabled = false
  /** 标签区域的索引（选择器固定）：忽略区域根按特征预判是否标签区域 */
  const labelIndex = compileIgnoreIndex(LABEL_REGIONS, doc.createElement('div'))
  /** 标签说明区域的索引：文字所在的最内层标签区域是否说明区域（见 labelPartOf） */
  const descriptionIndex = compileIgnoreIndex(LABEL_DESCRIPTION_SELECTORS, doc.createElement('div'))
  /** 创建弹窗中的多标签摘要；与普通名称分开，避免拆分自定义单标签。 */
  const summaryIndex = compileIgnoreIndex(LABEL_SUMMARY_SELECTORS, doc.createElement('div'))
  /** 星标列表名称区域的索引：文字所在的最内层区域是否列表名（见 labelPartOf） */
  const listIndex = compileIgnoreIndex(LIST_NAME_SELECTORS, doc.createElement('div'))
  /** 议题类型名称区域的索引：文字所在的最内层区域是否类型名（见 labelPartOf） */
  const typeIndex = compileIgnoreIndex([...ISSUE_TYPE_NAME_SELECTORS, ISSUE_TYPE_SUGGESTION_NAME_SELECTOR], doc.createElement('div'))
  /** 匹配器有无名称表、说明表、标签正则、预置列表名表或默认类型名称表：都没有时不判断标签区域 */
  let labelsEnabled = false
  let skipSelector = SKIP_TAG_SELECTOR
  let observer: MutationObserver | null = null
  /** Turbo 可能先改地址、再等待资源与动画帧；期间旧 DOM 仍可见 */
  let navigating = false
  let pendingPageRefresh = false
  /** 范围变化时仍显示的旧译文；导航中新译出的节点不在其中，仍可随页面更新重算 */
  let navigationWrites: WeakSet<Node> | null = null
  let batches = 0
  let textMisses = new WeakMap<Text, string>()
  let attributeMisses = new WeakMap<Element, Map<string, string>>()
  /** 当前地址是否允许收集（令牌、恢复码、账单等页面不收集） */
  let collectHere = true
  /** 在不收集的页面上出现过的节点（不随清空重置） */
  const sensitiveNodes = new WeakSet<Node>()
  /** 遍历中遇到的镜像文字元素：文字处理完后统一同步；不在遍历中时为 null */
  let mirrorPending: Element[] | null = null
  /** 遍历中命中忽略规则被拒的元素：遍历后在其中查找重新进入区域；不在遍历中时为 null */
  let rejectedPending: Element[] | null = null
  /**
   * 时间元素是否位于跳过区域（见 isSkippedElement），供渲染后补空格时判断：补过空格的元素每次定时刷新都派发事件
   * （有不足 1 分钟的时间时每秒一次），逐次按忽略选择器查找祖先开销大，按元素沿用（见 position-memo.ts）。
   * 忽略规则重新编译、页面增删节点或改动观察的属性后作废
   */
  const timePositions = createPositionMemo(isSkippedElement)
  const timeAffixes = new WeakMap<Element, TimeAffixes>()
  const awaitingTime = new WeakSet<Element>()
  /** 按中文渲染的时间元素（克隆体带着 lang，也算）：渲染后补空格及时间句中缺少文本节点的部分。 */
  const timeText = createTimeText(
    doc,
    element => features.translateTime && element.getAttribute('lang') === timeLang && !timePositions.get(element),
    { pattern: () => features.timeFormat, lang: () => timeLang, affixes: element => timeAffixes.get(element) }
  )
  const timeOrder = createTimeOrder({
    records,
    source: sourceOf,
    enabled: () => active && features.translateTime,
    skipped: insideSkipped,
    timeAllowed: element => !timePositions.get(element),
    translate: key => matcher.translateTimeInline(key, pages),
    inline: key => matcher.translateInline(key, pages),
    write: (node, source, value, parent) =>
      writeTranslation(node, source, value, {
        host: parent,
        getHoverSource: () => sourceTextOf(parent),
        forceHover: true
      }),
    release: (node, written) => {
      if (translatedValues.get(node) !== written || !records.ownText(node)) return
      if (active && node.isConnected && node.parentElement && !insideSkipped(node.parentElement)) {
        applyText(node, sourceOf(node), false)
        return
      }
      bilingual.forget(node)
      translatedValues.delete(node)
      records.restoreText(node)
    },
    decorate: (element, value) => {
      if (value) timeAffixes.set(element, value)
      else timeAffixes.delete(element)
      if (!value && (!active || !features.translateTime || !element.isConnected || timePositions.get(element))) {
        restoreTime(element)
        return true
      }
      if (element.shadowRoot) {
        if (value && !element.shadowRoot.textContent?.trim()) {
          awaitingTime.add(element)
          timeAffixes.delete(element)
          return false
        }
        timeText.syncText(element)
        return true
      }
      translateTimeFallback(element)
      if (!value || timeFallbackNodes.has(element)) return true
      timeAffixes.delete(element)
      awaitingTime.add(element)
      return false
    }
  })

  function compileIgnore(): void {
    const probe = doc.createElement('div')
    ignore = compileIgnoreIndex([...IGNORE_SELECTORS, ...matcher.ignoreSelectors(pages)], probe)
    skipSelector = ignore.selector ? `${SKIP_TAG_SELECTOR}, ${ignore.selector}` : SKIP_TAG_SELECTOR
    structuralSelector = splitSelectorList(ignore.selector)
      .filter(selector => STRUCTURAL_RE.test(selector))
      .join(', ')
    attributeRules = compileAttributeRules(matcher.attributeRules(pages), probe)
    mergeIndex = compileIgnoreIndex(matcher.mergeSelectors(pages), probe)
    inlineEnabled = matcher.hasInline(pages)
    labelsEnabled = matcher.hasLabels()
    timePositions.invalidate()
  }

  /** 原生校验消息不是 DOM 文本；仅记录本实例写入的默认消息，以便重译和停用还原。 */
  const autoCheckValidity = new Map<HTMLInputElement, { source: string; translated: string }>()
  let autoCheckValiditySession = 0

  function translateAutoCheckValidity(input: HTMLInputElement): void {
    const previous = autoCheckValidity.get(input)
    const current = input.validationMessage
    if (!previous && !AUTO_CHECK_VALIDITY_MESSAGES.has(current)) return
    const source = previous && current === previous.translated ? previous.source : current
    const allowed = input.isConnected && input.closest('auto-check') !== null && !isSkippedElement(input)
    const translated =
      allowed && input.validity.customError && AUTO_CHECK_VALIDITY_MESSAGES.has(source) ? matcher.translateRaw(source, pages) : undefined
    const desired = translated ?? source
    if (desired !== current) input.setCustomValidity(desired)
    if (translated !== undefined && translated !== source) autoCheckValidity.set(input, { source, translated })
    else autoCheckValidity.delete(input)
  }

  /** 重判已译出的少量输入框，释放断开或移入忽略区域的节点；新输入框随正常遍历处理。 */
  function refreshAutoCheckValidity(): void {
    for (const input of autoCheckValidity.keys()) translateAutoCheckValidity(input)
  }

  /**
   * GitHub 使用 Event 子类，其自定义 detail/message/setValidity 在扩展隔离世界不可见。
   * dispatchEvent 返回后它会同步设置原生消息；微任务只读取可跨世界访问的 validationMessage。
   */
  function onAutoCheckValidity(event: Event): void {
    const input = event.target instanceof HTMLInputElement ? event.target : null
    if (!active || !input || !input.closest('auto-check')) return
    const session = autoCheckValiditySession
    void Promise.resolve().then(() => {
      if (active && session === autoCheckValiditySession) translateAutoCheckValidity(input)
    })
  }

  /** 元素自身或祖先中最近的跳过区域；组合选择器出错时退回只按标签判断 */
  function closestSkipped(element: Element): Element | null {
    for (let current: Element | null = element; current;) {
      let skipped: Element | null
      try {
        skipped = current.closest(skipSelector)
      } catch {
        skipped = current.closest(SKIP_TAG_SELECTOR)
      }
      if (!skipped || !isReleasedSkipTag(skipped)) return skipped
      current = skipped.parentElement
    }
    return null
  }

  /** 放行的跳过标签：自身未命中忽略规则时不算跳过区域，继续向上找 */
  function isReleasedSkipTag(element: Element): boolean {
    const fixedUi =
      isFixedUiCodeLabel(element) ||
      isFixedActionsLabel(element) ||
      isFixedNotificationFilterLabel(element) ||
      isHostedRunnerHeading(element) ||
      isNativeMarkdownUi(element)
    return ((SKIP_TAGS.has(element.localName) && isReleasedTag(element)) || fixedUi) && (!elementMatches(ignore, element) || fixedUi)
  }

  const nativeMarkdownBlocks = new Set<Element>()
  const featurePreviewHeadingPrefix = 'feature-preview-dialog-heading-'
  const featurePreviewDialogSelector = '[data-component="Dialog"][role="dialog"][aria-modal="true"]'
  const featurePreviewToggleSelector =
    'div[data-telemetry-action="shared.feature_preview.toggle_feature"][class*="prc-ToggleSwitch-ToggleSwitch-"]'

  /** 功能预览对话框中的功能开关使用固定的 On / Off 标签；验证原生 tab 关联后再允许覆盖页面词典。 */
  function isFeaturePreviewPanel(panel: Element): boolean {
    if (!safeMatches(panel, '[role="tabpanel"]')) return false
    const dialog = panel.closest(featurePreviewDialogSelector)
    const heading = panel.querySelector('h1[data-component="Heading"][id^="' + featurePreviewHeadingPrefix + '"]')
    if (!dialog || !heading || heading.closest('[role="tabpanel"]') !== panel) return false
    const feature = heading.id.slice(featurePreviewHeadingPrefix.length)
    if (!feature || !panel.id.endsWith('-panel-' + feature)) return false
    const tabId = panel.getAttribute('aria-labelledby')
    const tab = tabId ? doc.getElementById(tabId) : null
    return !!(
      tab &&
      tab.getAttribute('role') === 'tab' &&
      tab.id.endsWith('-tab-' + feature) &&
      tab.getAttribute('aria-controls') === panel.id &&
      tab.closest('[role="tablist"]') &&
      tab.closest(featurePreviewDialogSelector) === dialog
    )
  }

  function isFeaturePreviewDialog(dialog: Element): boolean {
    return (
      safeMatches(dialog, featurePreviewDialogSelector) && [...dialog.querySelectorAll('[role="tabpanel"]')].some(isFeaturePreviewPanel)
    )
  }

  /** 同一个状态词在页面词典里可能是介词（On branch）；只处理功能预览的原生开关。 */
  function featurePreviewState(node: Text, source: string): string | undefined {
    const state = normalizeText(source)
    if (state !== 'On' && state !== 'Off') return undefined
    const parent = node.parentElement
    if (!parent || parent.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)) return undefined
    // Primer ToggleSwitch 的 On / Off 是按钮旁的只读标签，不在按钮内部，也没有 radiogroup。
    // 用 GitHub 的功能开关标记及按钮到标题的关联识别，兼容没有 tabpanel 的窄屏详情。
    const toggle = parent.closest(featurePreviewToggleSelector)
    if (toggle) {
      const status = parent.parentElement
      const button = [...toggle.children].find(child => safeMatches(child, 'button[aria-pressed][aria-labelledby]'))
      const headingId = button?.getAttribute('aria-labelledby')
      const heading = headingId ? doc.getElementById(headingId) : null
      const dialog = toggle.closest(featurePreviewDialogSelector)
      const panel = toggle.closest('[role="tabpanel"]')
      const states = status && [...status.children].map(item => normalizeText(sourceTextOf(item)))
      if (
        parent.children.length === 0 &&
        safeMatches(parent, 'span[class*="prc-ToggleSwitch-StatusTextItem-"][data-hidden]') &&
        status?.parentElement === toggle &&
        safeMatches(status, 'span[class*="prc-ToggleSwitch-StatusText-"][aria-hidden="true"]') &&
        states?.length === 2 &&
        states.includes('On') &&
        states.includes('Off') &&
        heading &&
        safeMatches(heading, 'h1[data-component="Heading"]') &&
        heading.id.startsWith(featurePreviewHeadingPrefix) &&
        heading.id.length > featurePreviewHeadingPrefix.length &&
        dialog &&
        heading.closest(featurePreviewDialogSelector) === dialog &&
        (!panel || (heading.closest('[role="tabpanel"]') === panel && isFeaturePreviewPanel(panel)))
      ) {
        const translated = matcher.translateRaw(source, ['common', 'dashboard'])
        if (translated !== undefined) contextualNodes.add(node)
        return translated
      }
      return undefined
    }
    const control = parent?.closest('button,[role="radio"],[role="switch"],label')
    if (!control) return undefined
    const panel = control.closest('[role="tabpanel"]')
    if (!panel || !isFeaturePreviewPanel(panel)) return undefined
    const dialog = panel.closest(featurePreviewDialogSelector)
    if (!dialog || !isFeaturePreviewDialog(dialog)) return undefined

    const group = control.closest('[role="radiogroup"],[role="group"],fieldset') ?? control.parentElement
    if (!group || group === dialog) return undefined
    const states = new Set(
      [...group.querySelectorAll('button,[role="radio"],[role="switch"],label')].map(item => normalizeText(sourceTextOf(item)))
    )
    if (!states.has('On') || !states.has('Off')) return undefined

    const translated = matcher.translateRaw(source, ['common', 'dashboard'])
    if (translated !== undefined) contextualNodes.add(node)
    return translated
  }

  /** 识别使用 Markdown 的 GitHub 官方指南和弹窗说明，保留用户内容与退出标记。 */
  function isNativeMarkdownUi(element: Element): boolean {
    if (
      element.localName !== 'div' ||
      !element.classList.contains('markdown-body') ||
      element.classList.contains('comment-body') ||
      element.closest(HARD_SKIP_SELECTOR) ||
      element.parentElement?.closest('.markdown-body, .comment-body')
    )
      return false
    if (pages.includes('git-guides') && safeMatches(element, 'main.font-mktg > div.git-guide[data-hpc]')) return true
    // 工作流编辑器的官方文档面板；市场结果、文件预览及正文中的同名结构仍跳过。
    if (
      pages.includes('code') &&
      /^\/[^/]+\/[^/]+\/(?:new|edit)\//.test(host.location.pathname) &&
      safeMatches(element, '[class*="ServerSideDocumentation-"][class*="VerifiedHTMLBox"]') &&
      element.parentElement?.getAttribute('data-testid') === 'editor-side-panel' &&
      element.querySelector('a[href="https://docs.github.com/articles/configuring-workflows"]')
    )
      return true
    const panel = element.closest('[role="tabpanel"]')
    if (panel !== null && isFeaturePreviewPanel(panel)) return true
    if (
      !pages.includes('search') ||
      !/^\/search\/?$/.test(host.location.pathname) ||
      !safeMatches(element, '[class*="dialogBody__"]') ||
      element.parentElement?.getAttribute('data-component') !== 'Dialog.Body'
    )
      return false
    const dialog = element.closest(featurePreviewDialogSelector)
    const heading = dialog?.querySelector('h1[data-component="Dialog.Title"][id]')
    return !!(
      dialog &&
      heading &&
      dialog.getAttribute('aria-labelledby')?.split(/\s+/).includes(heading.id) &&
      normalizeText(sourceTextOf(heading)) === 'Search cheat sheet' &&
      element.querySelector('a[href="https://docs.github.com/articles/about-searching-on-github"]')
    )
  }

  /** 关联可能晚于说明到达；仅重查变动所在的官方弹窗，失去原生结构的旧说明先还原。 */
  function refreshNativeMarkdownUi(elements: Iterable<Element>): void {
    for (const description of nativeMarkdownBlocks) {
      if (description.isConnected && isNativeMarkdownUi(description)) continue
      restoreSubtree(description)
      forgetWithin(description)
      nativeMarkdownBlocks.delete(description)
    }
    const dialogs = new Set<Element>()
    for (const element of elements) {
      const dialog = element.closest(featurePreviewDialogSelector)
      if (dialog) dialogs.add(dialog)
    }
    for (const dialog of dialogs) {
      for (const description of dialog.querySelectorAll('div.markdown-body')) {
        if (!nativeMarkdownBlocks.has(description) && isNativeMarkdownUi(description)) walk(description, 'translate')
      }
      // 标题、aria 关联或开关标记可能晚于状态文字到达，届时重判实际开关。
      for (const toggle of dialog.querySelectorAll(featurePreviewToggleSelector)) walk(toggle, 'translate')
    }
  }

  /** 原生指标筛选建议、Dependabot 系统工作流和默认分支后缀；其余名称保持原文。 */
  function isFixedActionsLabel(element: Element): boolean {
    if (
      !pages.includes('actions') ||
      element.children.length > 0 ||
      element.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)
    )
      return false
    const source = normalizeText(
      childTexts(element)
        .map(node => records.peekText(node))
        .join('')
    )
    const pathname = host.location.pathname
    if (
      /^\/[^/]+\/[^/]+\/actions\/metrics\/(?:usage|performance)\/?$/.test(pathname) &&
      /^(?:Has workflow|Has Workflow)$/.test(source) &&
      safeMatches(element, '#metrics-filter-results li[data-telemetry-action="shared.filter.select_suggestion"] [class*="displayName__"]')
    ) {
      const option = element.closest('li[role="option"]')
      return !!option && records.attributeSource(option, 'aria-label', option.getAttribute('aria-label')) === 'Has Workflow, Workflow'
    }
    if (source === 'Dependabot Updates') {
      if (safeMatches(element, 'a[href$="/actions/workflows/dependabot/dependabot-updates"] [data-sidebar-collapse-content]')) return true
      return (
        /^\/[^/]+\/[^/]+\/actions\/workflows\/dependabot\/dependabot-updates\/?$/.test(pathname) &&
        safeMatches(element, '[class*="MainContent__"] strong')
      )
    }
    if (
      !/^.+ \(default\)$/.test(source) ||
      !safeMatches(element, 'li[data-telemetry-action="shared.filter.select_suggestion"] [class*="displayName__"]')
    )
      return false
    const option = element.closest('li[role="option"]')
    if (!option) return false
    return records.attributeSource(option, 'aria-label', option.getAttribute('aria-label')) === source + ', Branch'
  }

  /** 通知查询框只放行明确收录的固定筛选选项，任意作者、组织和存储库取值仍受保护。 */
  function isFixedNotificationFilterLabel(element: Element): boolean {
    if (
      !pages.includes('notifications') ||
      !/^\/notifications\/?$/.test(host.location.pathname) ||
      !safeMatches(element, 'query-builder .QueryBuilder-ListWrap [data-type="filter-item"] .ActionListItem-label')
    )
      return false
    const option = element.closest('li[data-type="filter-item"]')
    return option !== null && NOTIFICATION_FILTER_VALUES.has(normalizeText(sourceTextOf(element)))
  }

  /** 运行器列表的两种托管类别是固定界面标题；自托管运行器名称仍受列表标题保护。 */
  function isHostedRunnerHeading(element: Element): boolean {
    if (
      !pages.includes('actions') ||
      !/^\/[^/]+\/[^/]+\/actions\/runners\/?$/.test(host.location.pathname) ||
      !safeMatches(element, '[data-listview-item-title-container] > h4') ||
      element.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR) ||
      !/^(?:Standard|Larger) GitHub-hosted runners$/.test(normalizeText(sourceTextOf(element)))
    )
      return false
    const list = element.closest('[data-listview-component="items-list"]')
    const labelId = list?.getAttribute('aria-labelledby')
    const label = labelId ? doc.getElementById(labelId) : null
    return !!label && normalizeText(sourceTextOf(label)) === 'GitHub-hosted runners list'
  }

  /** 类别名称可在列表骨架之后到达或复用标题；只重判变动附近的运行器列表标题。 */
  function refreshHostedRunnerHeadings(roots: Iterable<Element>): void {
    if (!pages.includes('actions') || !/^\/[^/]+\/[^/]+\/actions\/runners\/?$/.test(host.location.pathname)) return
    const selector = '[data-listview-item-title-container] > h4'
    const candidates = new Set<Element>()
    for (const root of roots) {
      if (!root.isConnected) continue
      const heading = root.closest(selector)
      if (heading) candidates.add(heading)
      for (const child of root.querySelectorAll(selector)) candidates.add(child)
      // 列表标题可能先插入空节点，之后才收到文本；由 aria-labelledby 反向找依赖它的列表。
      if (root.id) {
        for (const list of doc.querySelectorAll('[data-listview-component="items-list"]')) {
          if (list.getAttribute('aria-labelledby')?.split(/\s+/).includes(root.id)) {
            for (const child of list.querySelectorAll(selector)) candidates.add(child)
          }
        }
      }
    }
    for (const heading of candidates) {
      if (isHostedRunnerHeading(heading) && heading.parentElement && !insideSkipped(heading.parentElement)) walk(heading, 'translate')
    }
  }

  /**
   * Code Scanning 警报详情和操作策略提示用 code/branch-name 包装固定界面标签。
   * 只放行详情页中可确认的固定形态；正文、代码行和动态分支名仍按忽略规则处理。
   */
  function isFixedUiCodeLabel(element: Element): boolean {
    // 公告摘要中的固定布尔值和空日期可以翻译；消息、名称及其他 code 内容仍保持原样。
    if (
      isAuditLogPage() &&
      safeMatches(element, '.audit-log-details-cont > .actor-and-action + div > code') &&
      /^(true|false|none)$/.test(normalizeText(sourceTextOf(element))) &&
      element.closest('.audit-log-details-cont')?.querySelector('.actor-and-action .audit-type a')?.textContent?.trim() ===
        'enterprise_announcement.create' &&
      !element.parentElement?.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)
    )
      return true
    if (
      isAuditLogPage() &&
      safeMatches(element, '.audit-log-details-cont > .actor-and-action + div > span.context:last-child > code') &&
      /^(active|inactive)$/.test(normalizeText(sourceTextOf(element))) &&
      /^ip_allow_list_entry\.(create|update|destroy)$/.test(
        element.closest('.audit-log-details-cont')?.querySelector('.actor-and-action .audit-type a')?.textContent?.trim() ?? ''
      ) &&
      !element.parentElement?.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)
    )
      return true
    // 操作策略有时把内置事件包在 code 或过滤标签内。只放行本页词典确认的原生选项，源码和参与者名称仍跳过。
    if (
      pages.includes('enterprise-actions-policy') &&
      (element.localName === 'code' || element.hasAttribute('data-filterable-item-text')) &&
      element.children.length === 0 &&
      !safeMatches(element, EXIT_SELECTOR) &&
      !element.parentElement?.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)
    ) {
      const label = normalizeText(sourceTextOf(element))
      return (
        /^(?:[a-z_]+|Automation)$/.test(label) &&
        matcher.contextual(label, ['enterprise-actions-policy']).some(([selector]) => element.closest(selector))
      )
    }
    if (
      pages.includes('issues') &&
      element.localName === 'code' &&
      safeMatches(element, '#issues-index-tip code') &&
      element.children.length === 0 &&
      normalizeText(sourceTextOf(element)) === 'bug'
    )
      return true
    if (
      (pages.includes('org-settings') || pages.includes('repo-settings')) &&
      /^\/(?:(?:organizations|orgs)\/[^/]+|[^/]+\/[^/]+)\/settings\/actions\/rules\/?$/.test(host.location.pathname) &&
      safeMatches(element, '[data-component="Flash"] > code') &&
      element.children.length === 0 &&
      normalizeText(sourceTextOf(element)) === 'pull_request_target' &&
      !element.parentElement?.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)
    )
      return true
    if (!pages.includes('security') || !/^\/[^/]+\/[^/]+\/security\/code-scanning\/\d+\/?$/.test(host.location.pathname)) return false
    const timelineLabel = element.classList.contains('branch-name') && element.closest('.code-scanning-timeline') !== null
    if (element.localName !== 'code' && !timelineLabel) return false
    const value = normalizeText(element.textContent ?? '')
    // mitigated 也可能是真实分支名，只在原生时间线的关闭原因前缀后放行。
    if (
      value === 'mitigated' &&
      element.closest('.code-scanning-timeline') !== null &&
      element.closest('a') === null &&
      [...element.querySelectorAll('*')].every(child => child.localName === 'span')
    ) {
      const prefix = element.previousSibling
      return isTextNode(prefix) && /(?:^|\s)(?:closed this as|Closed as)$/.test(normalizeText(records.peekText(prefix)))
    }
    if (timelineLabel) return value === 'false positive'
    if (value === 'false_positive' || value === 'false positive') {
      // React may wrap the fixed label in an inline span, but it must not contain a link.
      return [...element.querySelectorAll('*')].every(child => child.localName === 'span')
    }
    if (value === 'on branch') {
      if (element.childNodes.length === 1 && isTextNode(element.firstChild)) return true
      return [...element.querySelectorAll('*')].every(child => child.localName === 'span')
    }
    // GitHub may put the branch link inside the same code element. Only allow the
    // fixed prefix plus one explicit tree link; the branch name remains protected.
    if (!value.startsWith('on branch ')) return false
    const first = element.firstChild
    const links = [...element.querySelectorAll('a')]
    return (
      isTextNode(first) &&
      normalizeText(first.data) === 'on branch' &&
      links.length === 1 &&
      links[0]!.getAttribute('href')?.includes('/tree/') === true &&
      [...element.querySelectorAll('*')].every(child => child.localName === 'a' || child.localName === 'span')
    )
  }

  /** 元素自身或祖先是否属于跳过区域：最近的跳过区域内有重新进入区域包含元素时不算 */
  function insideSkipped(element: Element): boolean {
    const skipped = closestSkipped(element)
    if (!skipped) return false
    const reentry = element.closest(REENTRY_SELECTOR)
    return !(reentry && reentry !== skipped && skipped.contains(reentry) && isReentryHere(reentry))
  }

  const pullCheckSummaryFragments = new Set<Element>()
  const dependabotCheckLinks = new Set<Element>()
  const packageVersionBadges = new Set<Element>()
  const discussionAdminNodes = new Set<Text>()
  const subIssueNativeControls = new Set<Element>()

  /** 子议题原生控件位于受保护的树项标题中；只放行固定操作提示与已知状态说明。 */
  function isSubIssueNativeControl(element: Element): boolean {
    const status = safeMatches(element, SUB_ISSUE_STATUS_SELECTOR)
    const checklist = element.previousElementSibling?.getAttribute('data-telemetry-action') === 'shared.task_list.open_options_menu'
    if (!pages.includes('issues') || (!status && !safeMatches(element, SUB_ISSUE_ACTION_TOOLTIP_SELECTOR))) return false
    const button = element.previousElementSibling
    const content = element.closest(checklist ? '.markdown-body' : '.PRIVATE_TreeView-item-content-text')
    if (
      (!status && (!element.id || button?.getAttribute(checklist ? 'aria-describedby' : 'aria-labelledby') !== element.id)) ||
      element.childNodes.length !== 1 ||
      !isTextNode(element.firstChild) ||
      normalizeText(records.peekText(element.firstChild)) !==
        (status ? 'Backlog' : checklist ? 'Checklist item options' : 'More list item action bar')
    )
      return false
    for (let current: Element | null = element; current; current = current.parentElement) {
      if (
        safeMatches(current, HARD_SKIP_SELECTOR) ||
        (current !== content && !(checklist && current.classList.contains('markdown-body')) && elementMatches(ignore, current))
      )
        return false
    }
    subIssueNativeControls.add(element)
    return true
  }

  /** 按变动附近的树项补判，支持先插入提示、后关联按钮，以及节点复用。 */
  function refreshSubIssueNativeControls(roots: Iterable<Element>): void {
    if (!pages.includes('issues')) return
    const candidates = new Set<Element>()
    for (const root of roots) {
      if (!root.isConnected) continue
      if (safeMatches(root, SUB_ISSUE_ACTION_TOOLTIP_SELECTOR)) candidates.add(root)
      if (safeMatches(root, SUB_ISSUE_STATUS_SELECTOR)) candidates.add(root)
      const content = root.closest('.PRIVATE_TreeView-item-content-text')
      for (const tooltip of (content ?? root).querySelectorAll('span[data-component="Tooltip"][popover]')) candidates.add(tooltip)
      for (const status of (content ?? root).querySelectorAll(SUB_ISSUE_STATUS_SELECTOR)) candidates.add(status)
    }
    for (const tooltip of candidates) if (isSubIssueNativeControl(tooltip)) walkTree(tooltip, 'translate')
  }

  /** 仅放行原生管理员署名的第一个文本节点；作者姓名、登录名和正文仍使用原有保护。 */
  function discussionAdminIdentityNode(element: Element): Text | null {
    if (!pages.includes('discussions') || !/^\/[^/]+\/[^/]+\/discussions\/[1-9]\d*\/?$/.test(host.location.pathname)) return null
    if (!safeMatches(element, DISCUSSION_ADMIN_IDENTITY_SELECTOR)) return null
    const identity = element.closest('a.author, span.author, a[data-hovercard-type="user"]')
    for (let current: Element | null = element; current; current = current.parentElement) {
      if (safeMatches(current, HARD_SKIP_SELECTOR) || (current !== identity && elementMatches(ignore, current))) return null
    }
    const node = [...element.childNodes].find(child => !isTextNode(child) || NON_SPACE_RE.test(records.peekText(child)))
    if (!isTextNode(node) || !DISCUSSION_ADMIN_SUFFIX_RE.test(records.peekText(node))) return null
    const separator = element.firstElementChild
    if (separator && !(safeMatches(separator, 'span.color-fg-muted') && /^[•·]$/.test(normalizeText(separator.textContent ?? ''))))
      return null
    if (element.closest('discussion-spotlight-preview')) {
      const label = records.attributeSource(element, 'aria-label', element.getAttribute('aria-label'))
      if (label !== 'Posted as Admin') return null
    }
    return node
  }

  /** 只检查变动附近的身份容器，并重判已写过的少量节点；不扫描每次变动的整页或放开作者链接。 */
  function refreshDiscussionAdminIdentities(roots: Iterable<Element>): void {
    const candidates = new Set<Element>()
    for (const node of [...discussionAdminNodes]) {
      const parent = node.parentElement
      if (!node.isConnected || !parent || discussionAdminIdentityNode(parent) !== node) {
        bilingual.forget(node)
        translatedValues.delete(node)
        records.restoreText(node)
        discussionAdminNodes.delete(node)
      } else candidates.add(parent)
    }
    if (!pages.includes('discussions')) return
    for (const root of roots) {
      if (!root.isConnected) continue
      const parent = root.closest(DISCUSSION_ADMIN_IDENTITY_SELECTOR)
      if (parent) candidates.add(parent)
      for (const element of root.querySelectorAll(DISCUSSION_ADMIN_IDENTITY_SELECTOR)) candidates.add(element)
    }
    const role = translate('Admin')
    for (const element of candidates) {
      const node = discussionAdminIdentityNode(element)
      if (!node) continue
      const source = sourceOf(node)
      if (source === CONTESTED) continue
      if (role === undefined) {
        restoreSource(node, source)
        discussionAdminNodes.delete(node)
        continue
      }
      writeTranslation(
        node,
        source,
        source.replace(/Admin(?=\s*$)/, () => role),
        { forceHover: true }
      )
      discussionAdminNodes.add(node)
    }
  }

  /** 原文模板只把直接子元素当槽位，不读取代码、链接及工具输出的内容。 */
  function checkSummaryTemplate(element: Element): string {
    return normalizeText(
      [...element.childNodes].map(node => (isTextNode(node) ? records.peekText(node) : node.nodeType === ELEMENT_NODE ? '{}' : '')).join('')
    )
  }

  /** 运行详情和 PR 检查页共用原生检查摘要；普通 Markdown 页不进入。 */
  function isCheckSummaryPage(): boolean {
    return (
      (pages.includes('pulls') && PULL_CHECK_PATH_RE.test(host.location.pathname)) ||
      (pages.includes('actions') && CHECK_RUN_PATH_RE.test(host.location.pathname))
    )
  }

  /** Dependabot 的完整固定成功摘要及官方外链签名，不把任意检查输出当作界面。 */
  function isDependabotCheckSummary(body: Element): boolean {
    if (!isCheckSummaryPage() || !safeMatches(body, PULL_CHECK_SUMMARY_SELECTOR)) return false
    const run = body.parentElement
    if (
      !run ||
      !/^check_run_[1-9]\d*$/.test(run.id) ||
      !run.closest('.js-selected-check-run') ||
      run.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)
    )
      return false
    const runRoute = CHECK_RUN_PATH_RE.exec(host.location.pathname)
    if (runRoute && run.id !== `check_run_${runRoute[1]}`) return false
    if (!runRoute) {
      const ids = new URL(host.location.href).searchParams.getAll('check_run_id')
      if (ids.length > 0 && (ids.length !== 1 || run.id !== `check_run_${ids[0]}`)) return false
    }
    if (body.children.length !== 2) return false
    const heading = body.firstElementChild!
    const content = body.lastElementChild!
    const paragraph = content.firstElementChild
    if (
      !safeMatches(heading, 'h2.f3') ||
      heading.children.length !== 0 ||
      checkSummaryTemplate(heading) !== 'Dependabot config file validation' ||
      !safeMatches(content, 'div.ml-0') ||
      content.children.length !== 1 ||
      !paragraph ||
      !safeMatches(paragraph, 'p[dir="auto"]') ||
      paragraph.children.length !== 0 ||
      checkSummaryTemplate(paragraph) !== 'All changes look good'
    )
      return false
    const links: Element[] = []
    for (const child of run.children) {
      if (child === body || !safeMatches(child, 'div.tmp-mx-4.tmp-mb-4') || child.children.length !== 1) continue
      const link = child.firstElementChild!
      if (
        link.localName !== 'a' ||
        ![...link.children].every(element => element.localName === 'svg' && element.getAttribute('aria-hidden') === 'true') ||
        normalizeText(
          childTexts(link)
            .map(node => records.peekText(node))
            .join('')
        ) !== 'View more details on Dependabot'
      )
        continue
      try {
        if (new URL(link.getAttribute('href') ?? '', host.location.href).href === 'https://dependabot-api.githubapp.com/') links.push(link)
      } catch {
        /* 非官方或无效的外链不构成检查摘要签名。 */
      }
    }
    if (links.length !== 1) return false
    dependabotCheckLinks.add(links[0]!)
    return true
  }

  /** 只允许 GitHub 扫描摘要的固定句型，任意作业的自定义 Markdown 仍受保护。 */
  function isPullCheckSummaryFragment(element: Element): boolean {
    if (!isCheckSummaryPage() || !safeMatches(element, PULL_CHECK_SUMMARY_FRAGMENT_SELECTOR) || element.closest(HARD_SKIP_SELECTOR))
      return false
    const body = element.closest('.markdown-body')
    if (!body || !/^check_run_[1-9]\d*$/.test(body.parentElement?.id ?? '') || body.parentElement?.closest('.markdown-body, .comment-body'))
      return false
    const template = checkSummaryTemplate(element)
    if (isDependabotCheckSummary(body)) {
      if (element === body.firstElementChild || element === body.lastElementChild?.firstElementChild) {
        pullCheckSummaryFragments.add(element)
        return true
      }
    }
    // 原有 CodeQL 摘要仅用于 PR 检查页，不扩大其他工具 Markdown 的翻译边界。
    if (!pages.includes('pulls') || !PULL_CHECK_PATH_RE.test(host.location.pathname)) return false
    let allowed = false
    if (element.localName === 'h2' && element.children.length === 0) {
      allowed = template === 'No new alerts in code changed by this pull request' || /^\d+ configurations? not found$/.test(template)
    } else if (element.localName === 'h3' && element.children.length === 1 && element.firstElementChild?.localName === 'code') {
      allowed = template === 'Actions workflow ({})'
    } else if (element.localName === 'p') {
      const children = [...element.children]
      if (children.length === 2 && children[0]?.localName === 'strong' && children[1]?.localName === 'code') {
        allowed =
          checkSummaryTemplate(children[0]) === 'Warning' &&
          /^\{\}: Code scanning cannot determine the alerts introduced by this pull request, because \d+ configurations? present on \{\} (?:was|were) not found:$/.test(
            template
          )
      } else if (children.length === 1 && children[0]?.localName === 'a' && template === '{}.') {
        const link = children[0]
        const source = normalizeText(
          childTexts(link)
            .map(node => records.peekText(node))
            .join('')
        )
        try {
          const target = new URL(link.getAttribute('href') ?? '', host.location.href)
          const repository = host.location.pathname.split('/').slice(0, 3).join('/')
          allowed =
            source === 'View all branch alerts' &&
            link.children.length === 0 &&
            target.origin === host.location.origin &&
            target.pathname === repository + '/security/code-scanning'
        } catch {
          /* 无效链接不作为固定界面处理。 */
        }
      }
    }
    if (allowed) pullCheckSummaryFragments.add(element)
    return allowed
  }

  /** 标题、成功说明和外链可分批插入或复用；签名恢复后重判两段固定文案。 */
  function refreshDependabotCheckSummaries(elements: Iterable<Element>): void {
    if (!isCheckSummaryPage()) return
    const runs = new Set<Element>()
    for (const element of elements) {
      if (!element.isConnected) continue
      const run = element.closest('[id^="check_run_"]')
      if (run) runs.add(run)
      else for (const child of element.querySelectorAll('.js-selected-check-run [id^="check_run_"]')) runs.add(child)
    }
    for (const run of runs) {
      for (const body of run.children) {
        if (!isDependabotCheckSummary(body)) continue
        for (const fragment of [body.firstElementChild!, body.lastElementChild!.firstElementChild!]) {
          if (isPullCheckSummaryFragment(fragment)) walkTree(fragment, 'translate')
        }
      }
    }
  }

  function isReentryHere(element: Element): boolean {
    return (
      isReentry(element, pages.includes('security')) ||
      isPullCheckSummaryFragment(element) ||
      isPackageVersionBadge(element) ||
      isSubIssueNativeControl(element)
    )
  }

  /** 只放行包版本页的固定状态，不放行版本号、任意标签或用户正文。 */
  function isPackageVersionBadge(element: Element): boolean {
    const allowed =
      pages.includes('packages') &&
      safeMatches(element, PACKAGE_VERSION_BADGE_SELECTOR) &&
      element.children.length === 0 &&
      !element.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR) &&
      normalizeText(
        childTexts(element)
          .map(node => records.peekText(node))
          .join('')
      ) === 'Latest'
    if (allowed) packageVersionBadges.add(element)
    return allowed
  }

  function translate(source: string): string | undefined {
    return LATIN_RE.test(source) ? matcher.translateRaw(source, pages) : undefined
  }

  /** 已保存回复的选项 ID 是列表索引；按标题和预览的完整原文识别预置项，避免误译自定义回复。 */
  function isDefaultSavedReply(reply: Element): boolean {
    const title = reply.querySelector('[data-component="ActionList.Item.Label"]')
    const preview = reply.querySelector('[data-component="ActionList.Description"]')
    if (!title || !preview || title.children.length > 0 || preview.children.length > 0) return false
    return normalizeText(sourceTextOf(title)) === 'Duplicate issue' && normalizeText(sourceTextOf(preview)) === 'Duplicate of #'
  }

  /** 文本节点的译文：原生分类只查默认名称，其余在词典未命中时再查区域词条（见 ContextualRule）。 */
  function translateNode(node: Text, source: string): string | undefined {
    const parent = node.parentElement
    // 指标筛选用提供方区分固定的存在性建议与同名自定义工作流。
    if (
      pages.includes('actions') &&
      /^\/[^/]+\/[^/]+\/actions\/metrics\/(?:usage|performance)\/?$/.test(host.location.pathname) &&
      /^(?:Has workflow|Has Workflow)$/.test(normalizeText(source)) &&
      parent &&
      safeMatches(parent, '#metrics-filter-results li[data-telemetry-action="shared.filter.select_suggestion"] [class*="displayName__"]')
    ) {
      contextualNodes.add(node)
      return isFixedActionsLabel(parent) ? translate(source) : undefined
    }
    if (parent && isFixedActionsLabel(parent) && /^.+ \(default\)$/.test(normalizeText(source))) {
      contextualNodes.add(node)
      const label = translate('Default')
      return label === undefined ? undefined : source.replace(/ \(default\)(\s*)$/, '（' + label + '）$1')
    }
    if (
      pages.includes('security') &&
      parent?.matches(
        '.js-navigation-item[role="option"][data-value]:is([data-action*="code-scanning-alert-filter#"], [data-action*="repository-advisories-filter#"]) > .text-bold'
      )
    ) {
      const match = /^(tool|branch|rule|tag|language|ecosystem):(\S.*)$/.exec(normalizeText(source))
      if (match) {
        const exact = matcher.contextual(source, pages).find(([selector]) => parent.closest(selector))?.[1]
        const prefix = matcher.contextual(match[1] + ':', pages).find(([selector]) => parent.closest(selector))?.[1]
        if (exact !== undefined || prefix !== undefined) {
          contextualNodes.add(node)
          return exact ?? prefix! + match[2]
        }
      }
    }
    // 审核日志筛选建议的二级项把限定符与动态值拼在一起（如 country:中国香港），只译限定符前缀。
    if (
      (pages.includes('org-settings') || pages.includes('settings')) &&
      parent?.matches('audit-log-filter .js-navigation-item[role="option"][data-value] > .text-bold')
    ) {
      const match = /^(action|actor|country|created|operation|org|repo|token_id|user|hashed_token):(\S.*)$/.exec(normalizeText(source))
      if (match) {
        const exact = matcher.contextual(source, pages).find(([selector]) => parent.closest(selector))?.[1]
        // 未收录的事件代码由页面词典按命名空间生成译名，优先于只译限定符的后备。
        const translated = exact ?? translate(source)
        const prefix = matcher.contextual(match[1] + ':', pages).find(([selector]) => parent.closest(selector))?.[1]
        if (translated !== undefined || prefix !== undefined) {
          contextualNodes.add(node)
          return translated ?? prefix! + match[2]
        }
      }
    }
    // 审核日志建议接口是原生 li[role=option] 列表，沿用同一套操作码译名。
    if (
      (pages.includes('settings') || pages.includes('org-settings') || pages.includes('enterprise')) &&
      /\/suggestions\/?$/.test(host.location.pathname) &&
      parent?.matches('li[role="option"]')
    ) {
      const exact = matcher.contextual(source, pages).find(([selector]) => parent.closest(selector) !== null)?.[1]
      const translated = exact ?? translate(source)
      if (translated !== undefined) {
        contextualNodes.add(node)
        return translated
      }
    }
    // 内置事件代码在事件菜单中优先使用动作译名，同名工作流仍由忽略规则保护。
    if (pages.includes('actions') && parent && /^\s*[a-z_]+\s*$/.test(source)) {
      const event = matcher.contextual(source, ['actions']).find(([selector]) => parent.closest(selector))?.[1]
      if (event !== undefined) {
        contextualNodes.add(node)
        return event
      }
    }
    const previewState = featurePreviewState(node, source)
    if (previewState !== undefined) return previewState
    // 项目搜索的类型建议与作者、标签共用节点；按原生说明只识别默认议题类型。
    if (pages.includes('projects') && parent?.closest('#filter-bar-component-results [data-component="ActionList.Item.Label"]')) {
      const option = parent.closest('[role="option"]')
      const current = option?.getAttribute('aria-label')
      const original = option && current !== null && current !== undefined ? records.attributeSource(option, 'aria-label', current) : null
      if (typeof original === 'string' && /^.+, Type$/.test(original) && !/^(?:No|Has) Type, Type$/.test(original)) {
        contextualNodes.add(node)
        return matcher.translateLabel(source, 'type')
      }
    }
    if (parent?.localName === 'option' && pages.includes('issues') && safeMatches(parent, DISCUSSION_CATEGORY_OPTION_SELECTOR)) {
      contextualNodes.add(node)
      return matcher.contextual(source, pages).find(([selector]) => selector === DISCUSSION_CATEGORY_OPTION_SELECTOR)?.[1]
    }
    // 操作策略中的同名事件和移除提示优先使用控件译名，避免命中计数、可见性或通用删除规则。
    if (
      parent &&
      (pages.includes('enterprise') || pages.includes('repo-settings')) &&
      /^\s*(?:fork|label|public|Delete [a-z_]+)\s*$/.test(source) &&
      /^\/[^/]+\/[^/]+\/settings\/(?:policies\/actions|actions\/rules)(?:\/|$)/.test(host.location.pathname)
    ) {
      const event = matcher.contextual(source, pages).find(([selector]) => parent.closest(selector))?.[1]
      if (event !== undefined) {
        contextualNodes.add(node)
        return event
      }
    }
    const billingMonth = BILLING_LOCAL_MONTH_RE.exec(source)
    if (billingMonth && pages.includes('settings') && parent?.closest(BILLING_DATE_CELL_SELECTOR)) {
      const translated = translate(`${TIME_FALLBACK_MONTHS[Number(billingMonth[2]) - 1]} ${billingMonth[3]}`)
      if (translated !== undefined) {
        contextualNodes.add(node)
        return billingMonth[1] + translated + billingMonth[4]
      }
    }
    // 编辑发行版的标题把 Edit 与自定义名称写在同一文本节点；只改原生页头的动词前缀。
    if (
      pages.includes('releases') &&
      /^\/[^/]+\/[^/]+\/releases\/edit\/.+/.test(host.location.pathname) &&
      parent?.localName === 'strong' &&
      parent.children.length === 0 &&
      childTexts(parent).filter(text => NON_SPACE_RE.test(records.peekText(text))).length === 1 &&
      parent.parentElement?.children.length === 1 &&
      safeMatches(parent.parentElement, 'h1.Subhead-heading') &&
      !parent.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR) &&
      /^\s*Edit\s+\S/.test(source)
    ) {
      const verb = translate('Edit')
      if (verb !== undefined) {
        contextualNodes.add(node)
        return source.replace(/^(\s*)Edit(?=\s+\S)/, (_, space: string) => space + verb)
      }
    }
    // 参与者名称可由应用或团队自定义；只翻译关联原生删除按钮的提示前缀。
    if (
      ((pages.includes('repo-settings') && /^\/[^/]+\/[^/]+\/settings\/(?:actions\/)?rules\/[^/]+\/?$/.test(host.location.pathname)) ||
        (pages.includes('enterprise') &&
          /^\/enterprises\/[^/]+\/settings\/policies\/(?:repositories|code|actions)\/[^/]+\/?$/.test(host.location.pathname))) &&
      parent?.matches(
        ':is([data-telemetry-action="settings.actor_list.remove"], [data-telemetry-action="repo.ruleset_form.delete_environment"]) + [data-component="Tooltip"]'
      ) &&
      parent.children.length === 0 &&
      parent.id &&
      parent.previousElementSibling?.getAttribute('aria-labelledby')?.split(/\s+/).includes(parent.id) &&
      /^\s*Delete\s+\S.{0,199}\s*$/.test(source)
    ) {
      const exact = matcher.contextual(source, pages).find(([selector]) => parent.matches(selector))?.[1]
      const verb = translate('Delete')
      if (exact !== undefined || verb !== undefined) {
        contextualNodes.add(node)
        return exact ?? source.replace(/^(\s*)Delete(?=\s+\S)/, (_, space: string) => space + verb)
      }
    }
    // 团队权限菜单的 Moderate 是角色；通用严重性词条中的同名词不能覆盖它。
    if (pages.includes('organization') && parent?.closest('select-panel[id^="permission-select-team-"] [data-menu-button-text]')) {
      const role = matcher.contextual(source, pages).find(([selector]) => parent.closest(selector))?.[1]
      if (role !== undefined) {
        contextualNodes.add(node)
        return role
      }
    }
    // 审核日志摘要的语境 span 优先使用语境词条（例如 selected repositories），
    // 避免组织设置通用词条把计数用的「个所选存储库」套到单个取值上。
    if (parent?.matches('.audit-log-details-cont > .actor-and-action + div > .context') && matcher.hasContextual(pages)) {
      for (const [selector, hit] of matcher.contextual(source, pages)) {
        if (parent.closest(selector) !== null) {
          contextualNodes.add(node)
          return hit
        }
      }
    }
    const translated = translate(source)
    if (translated !== undefined || !matcher.hasContextual(pages)) {
      if (
        translated !== undefined &&
        (isIssueDescriptionHint(node, source) ||
          isIssueTemplateContentHint(node, source) ||
          (parent?.closest('h4') && isHostedRunnerHeading(parent.closest('h4')!)))
      )
        contextualNodes.add(node)
      else contextualNodes.delete(node)
      return translated
    }
    if (parent === null) return undefined
    const candidates = matcher.contextual(source, pages)
    if (candidates.length === 0) contextualNodes.delete(node)
    else contextualNodes.add(node)
    for (const [selector, hit] of candidates) {
      if (parent.closest(selector) !== null) {
        const savedReply = parent.closest(SAVED_REPLY_SELECTOR)
        if (savedReply && !isDefaultSavedReply(savedReply)) continue
        return hit
      }
    }
    return undefined
  }

  /** 只检查具有区域词条候选的节点，不为每个新增代码行扫描祖先或整页。 */
  function rejudgeContextualNodes(): void {
    for (const node of contextualNodes) {
      if (!node.isConnected) {
        bilingual.forget(node)
        translatedValues.delete(node)
        records.restoreText(node)
        contextualNodes.delete(node)
        continue
      }
      const source = sourceOf(node)
      if (source === CONTESTED) continue
      const parent = node.parentElement
      const hintRegion = parent && placeholderRegionOf(parent)
      const formHint =
        hintRegion &&
        (isAdvisoryDescriptionHint(node, source) || isIssueDescriptionHint(node, source) || isIssueTemplateContentHint(node, source)) &&
        isOuterIgnoredRoot(hintRegion)
      if (parent && insideSkipped(parent) && !formHint) restoreSource(node, source)
      else applyText(node, source, false)
    }
  }

  // ---------- 选中项写回原文 ----------

  /** 元素内的原文：自身写入的文本节点取写入前的原文 */
  function sourceTextOf(element: Element): string {
    let text = ''
    const walker = doc.createTreeWalker(element, SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const textNode = node as Text
      text += records.ownText(textNode) ? records.peekText(textNode) : textNode.data
    }
    return text
  }

  /**
   * 页面脚本把选中项的文字写进表单字段（见 PICKED_TEXT_FIELDS）：字段值是选中项当前文字（译文）时写回原文。
   * 在 window 上冒泡阶段监听，晚于页面在 document 上委托的点击处理
   */
  function onPickedClick(event: Event): void {
    const target = event.target as Node | null
    const element = target?.nodeType === ELEMENT_NODE ? (target as Element) : (target?.parentElement ?? null)
    if (element === null) return
    for (const [itemSelector, fieldSelector] of PICKED_TEXT_FIELDS) {
      const item = element.closest(itemSelector)
      if (item === null) continue
      const field = doc.querySelector(fieldSelector)
      const shown = item.textContent ?? ''
      const source = sourceTextOf(item)
      if (field !== null && source !== shown && field.getAttribute('value') === shown) field.setAttribute('value', source)
    }
  }

  // ---------- 未翻译收集 ----------

  /** 最具体的页面类型 */
  function currentPage(): PageKey {
    return pages[pages.length - 1] ?? 'common'
  }

  function shouldCollect(node: Node, source: string): boolean {
    // 不收集的页面上出现过的节点做标记：离开后页面类型变化、重新遍历时也不收集
    if (!collectHere) {
      sensitiveNodes.add(node)
      return false
    }
    return features.collectUntranslated && LATIN_RE.test(source) && !sensitiveNodes.has(node)
  }

  /**
   * 文档内现有的全部节点（含已翻译的、忽略区域内的）记为不收集。
   * 离开不收集的页面时旧 DOM 还在：Turbo 先改地址再换正文，重走旧 DOM 会把该页的文字记到新页面类型下
   */
  function markDocument(): void {
    const root = doc.documentElement
    if (!root) return
    sensitiveNodes.add(root)
    const walker = doc.createTreeWalker(root, SHOW_ELEMENT | SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) sensitiveNodes.add(node)
  }

  /** 按当前地址更新收集开关；页面类型不变也要更新（仓库设置在同一帧内导航） */
  function updateCollectHere(): void {
    const next = !isSensitivePath(host.location.pathname)
    if (next && !collectHere) markDocument()
    collectHere = next
  }

  function noteTextMiss(node: Text, source: string): void {
    // 合成身份里的姓名不进入通用未翻译收集；角色尾缀由专用结构处理。
    if (DISCUSSION_ADMIN_SUFFIX_RE.test(source) && node.parentElement && discussionAdminIdentityNode(node.parentElement) === node) return
    if (
      node.parentElement?.localName === 'option' &&
      pages.includes('issues') &&
      safeMatches(node.parentElement, DISCUSSION_CATEGORY_OPTION_SELECTOR)
    )
      return
    if (!shouldCollect(node, source)) return
    const text = normalizeText(source)
    if (textMisses.get(node) === text) return
    textMisses.set(node, text)
    untranslated.add(text, 'text', currentPage())
  }

  /**
   * 整句未命中（文本组、kbd 句子）：nodes 为句中全部文本节点，记在第一个上。
   * 任一节点在不收集的页面上出现过时，整句含该页的文字：不记，其余节点一并标记
   */
  function noteRunMiss(nodes: readonly Text[], source: string): void {
    const first = nodes[0]
    if (!first) return
    if (!collectHere || nodes.some(node => sensitiveNodes.has(node))) {
      for (const node of nodes) sensitiveNodes.add(node)
      return
    }
    noteTextMiss(first, source)
  }

  function noteAttributeMiss(element: Element, name: string, source: string): void {
    if (!shouldCollect(element, source)) return
    const text = normalizeText(source)
    let seen = attributeMisses.get(element)
    if (seen?.get(name) === text) return
    if (!seen) attributeMisses.set(element, (seen = new Map()))
    seen.set(name, text)
    untranslated.add(text, 'attr', currentPage())
  }

  // ---------- 文本 ----------

  /** 全角标点两侧的空白；只有空白的页面文字不在忽略、跳过区域内时才置空 */
  const fitting = createTextFit(records, node => node.parentElement !== null && !insideSkipped(node.parentElement))

  /**
   * 文本节点的原文：一轮内同一节点只取一次。没有记录、或当前为自身写入时取原文没有副作用，不必记下；
   * 否则再取会多计一次改回，或在解析器刚追加标点（CONTESTED、记录已改写）后取到追加后的原文
   */
  function sourceOf(node: Text): string | Contested {
    // 等待换屏时，spinner 等无关变动也可能重扫旧文字；保留仍由本实例拥有的译文。
    // 页面实际改写的节点不再 ownText，照常按目标范围翻译；渲染结束后统一重判。
    if (preserveNavigationText(node)) return CONTESTED
    const known = roundSources?.get(node)
    if (known !== undefined) return known
    if (roundSources === null || !records.hasText(node) || records.ownText(node)) return records.textSource(node)
    const source = records.textSource(node)
    roundSources.set(node, source)
    return source
  }

  /**
   * 写入未命中节点的原文（同时清除过期的记录）；已转为全角的孤立标点留给轮末重算；
   * 只有空白的紧邻全角标点时置空（见 fit.ts）
   */
  function restoreSource(node: Text, source: string): void {
    bilingual.forget(node)
    translatedValues.delete(node)
    if (isHalfPunct(source) && isFullPunct(node.data) && records.ownText(node)) return
    const desired = SPACE_ONLY_RE.test(source) ? fitting.space(node, source) : source
    if (node.data !== desired || records.hasText(node)) records.writeText(node, source, desired)
  }

  /** 只装饰词典命中的正文，原文记录始终使用节点自己的真实原文 */
  function writeTranslation(
    node: Text,
    source: string,
    translated: string,
    options?: BilingualTextOptions & { contextual?: boolean }
  ): void {
    if (!options?.contextual) contextualNodes.delete(node)
    translatedValues.set(node, translated)
    // 图表文字有固定位置与宽度，双语在悬停中展示，避免轴标签和图例被英文撑开。
    const display = node.parentElement?.namespaceURI === 'http://www.w3.org/2000/svg' ? { ...options, forceHover: true } : options
    records.writeText(node, source, fitting.fit(node, bilingual.format(node, options?.hoverSource ?? source, translated, display)))
  }

  const editorPlaceholders = new Set<Element>()

  /** 只处理 CodeMirror 自己生成的只读占位小部件，文件内容与外层退出标记仍受保护。 */
  function translateEditorPlaceholder(element: Element): void {
    if (!element.classList.contains('cm-placeholder') && !editorPlaceholders.has(element)) return
    const restore = (): void => {
      if (editorPlaceholders.delete(element)) restoreSubtree(element)
    }
    const content = element.parentElement?.parentElement
    const scroller = content?.parentElement
    // cm-content 自带 translate=no；例外仅限只读占位，滚动容器及外层的退出标记仍然生效。
    if (
      !pages.includes('code') ||
      !/^\/[^/]+\/[^/]+\/(?:new|edit)\/[^/]+(?:\/|$)/.test(host.location.pathname) ||
      !safeMatches(element, EDITOR_PLACEHOLDER_SELECTOR) ||
      element.childNodes.length !== 1 ||
      !isTextNode(element.firstChild) ||
      !content ||
      !scroller ||
      safeMatches(content, '.notranslate, [data-gcn-ignore]') ||
      closestSkipped(scroller) !== null ||
      closestSkipped(element) !== content
    ) {
      restore()
      return
    }
    const node = element.firstChild
    const source = sourceOf(node)
    if (source === CONTESTED) return
    const translated = normalizeText(source) === EDITOR_PLACEHOLDER_TEXT ? translate(source) : undefined
    if (translated === undefined) {
      restoreSource(node, source)
      editorPlaceholders.delete(element)
      return
    }
    writeTranslation(node, source, translated)
    editorPlaceholders.add(element)
  }

  function translateEditorPlaceholders(scope: Element): void {
    if (!pages.includes('code')) return
    if (scope.classList.contains('cm-placeholder')) translateEditorPlaceholder(scope)
    else if (scope.classList.contains('cm-line') || safeMatches(scope, EDITOR_CONTENT_SELECTOR)) {
      for (const placeholder of scope.getElementsByClassName('cm-placeholder')) translateEditorPlaceholder(placeholder)
    }
  }

  /** 被保护的扫描标题只匹配完整标准名称，不对用户/第三方工具的标题应用通用词典。 */
  function translateScanningTitle(element: Element): void {
    const path = host.location.pathname
    const isAlertDetail = /^\/[^/]+\/[^/]+\/security\/code-scanning\/[1-9]\d*\/?$/.test(path)
    const isAlertList = /^\/[^/]+\/[^/]+\/security\/code-scanning\/?$/.test(path)
    if (
      !pages.includes('security') ||
      !(
        (isAlertDetail && safeMatches(element, SCANNING_TITLE_SELECTOR)) ||
        (isAlertList && safeMatches(element, SCANNING_LIST_TITLE_SELECTOR))
      ) ||
      element.children.length > 0 ||
      safeMatches(element, SCANNING_HARD_SKIP_SELECTOR) ||
      element.parentElement?.closest(SCANNING_HARD_SKIP_SELECTOR) ||
      closestSkipped(element) !== element
    )
      return
    const nodes = childTexts(element)
    const sources = nodes.map(sourceOf)
    if (sources.includes(CONTESTED)) return
    const originals = sources as string[]
    const source = originals.join('')
    const translated = SCANNING_TITLES.has(normalizeText(source)) ? translate(source) : undefined
    nodes.forEach((node, index) => {
      if (translated === undefined) restoreSource(node, originals[index]!)
      else writeTranslation(node, originals[index]!, index === 0 ? translated : '')
    })
  }

  const pullCheckTitleNodes = new Map<Element, Element>()

  /** 已知检查名称仍位于受保护的列表标题内，只对真实检查链接里的完整名称放行。 */
  function translatePullCheckTitle(element: Element): void {
    if (!pages.includes('pulls')) return
    const heading = element.closest('h4')
    if (!heading) return
    const previous = pullCheckTitleNodes.get(heading)
    const restore = (): void => {
      if (!previous) return
      restoreSubtree(previous)
      pullCheckTitleNodes.delete(heading)
    }
    const route = /^(\/[^/]+\/[^/]+\/pull\/[1-9]\d*)(?:\/checks)?\/?$/.exec(host.location.pathname)
    if (
      !route ||
      !safeMatches(heading, PULL_CHECK_TITLE_SELECTOR) ||
      heading.children.length !== 1 ||
      safeMatches(heading, HARD_SKIP_SELECTOR)
    ) {
      restore()
      return
    }
    const link = heading.firstElementChild!
    if (link.localName !== 'a' || link.getAttribute('data-action') !== 'view_check_details' || link.children.length !== 1) {
      restore()
      return
    }
    const title = link.firstElementChild!
    if (
      title.localName !== 'span' ||
      title.children.length > 0 ||
      childTexts(heading).some(node => NON_SPACE_RE.test(node.data)) ||
      childTexts(link).some(node => NON_SPACE_RE.test(node.data)) ||
      closestSkipped(title) !== heading ||
      (heading.parentElement && closestSkipped(heading.parentElement) !== null)
    ) {
      restore()
      return
    }
    try {
      const href = link.getAttribute('href')
      if (!href) {
        restore()
        return
      }
      const target = new URL(href, host.location.href)
      const runIds = target.searchParams.getAll('check_run_id')
      if (
        target.origin !== host.location.origin ||
        target.pathname !== `${route[1]}/checks` ||
        runIds.length !== 1 ||
        !/^[1-9]\d*$/.test(runIds[0]!)
      ) {
        restore()
        return
      }
    } catch {
      restore()
      return
    }
    if (previous && previous !== title) restore()
    const nodes = childTexts(title)
    const sources = nodes.map(sourceOf)
    if (sources.includes(CONTESTED)) return
    const originals = sources as string[]
    const source = originals.join('')
    const normalized = normalizeText(source)
    const translated = PULL_CHECK_TITLES.has(normalized) || /^.+ succeeded$/.test(normalized) ? translate(source) : undefined
    nodes.forEach((node, index) => {
      if (translated === undefined) restoreSource(node, originals[index]!)
      else writeTranslation(node, originals[index]!, index === 0 ? translated : '')
    })
    if (translated === undefined) pullCheckTitleNodes.delete(heading)
    else pullCheckTitleNodes.set(heading, title)
  }

  /** Highcharts 把过长的日期缩成 N…，完整原文保存在同一 text 的 title 内。 */
  function applyTruncatedChartDate(node: Text, source: string): boolean {
    const title = chartDateTitle(node)
    if (title === null || !/(?:…|\.{3})$/.test(source)) return false
    const sources = childTexts(title).map(sourceOf)
    if (sources.includes(CONTESTED)) return false
    const full = (sources as string[]).join('')
    const prefix = source.replace(/(?:…|\.{3})$/, '')
    // 仅接受日期和其实际缩写；相同结构的用户类别、系列名不在这里推测。
    if (!prefix || !full.startsWith(prefix) || !isChartDate(full)) return false
    const translated = translateNode(node, full)
    if (translated === undefined) return false
    writeTranslation(node, source, fitChartDate(node, source, translated), { hoverSource: full, forceHover: true })
    return true
  }

  /** 按已取得的原文处理单个文本节点；collect 为 false 时不记未翻译 */
  function applyText(node: Text, source: string | Contested, collect: boolean): void {
    if (source === CONTESTED) return
    const translated = translateNode(node, source)
    if (translated !== undefined) {
      writeTranslation(node, source, translated, { contextual: contextualNodes.has(node) })
      return
    }
    if (applyTruncatedChartDate(node, source)) return
    restoreSource(node, source)
    if (collect) noteTextMiss(node, source)
  }

  /**
   * 整体匹配：原文都已取得、有意义的文字不少于两段且拼接后命中时，译文写入第一个节点、其余置空，返回 true；
   * 否则不写入
   */
  function applyJoined(nodes: readonly Text[], sources: readonly (string | Contested)[], region?: Element): boolean {
    if (sources.includes(CONTESTED) || meaningfulCount(sources as string[]) < 2) return false
    const parent = nodes[0]?.parentElement
    // 原生分类是单一文本节点；异常拆分时也不能绕过分类白名单落入全局词典。
    if (parent?.localName === 'option' && pages.includes('issues') && safeMatches(parent, DISCUSSION_CATEGORY_OPTION_SELECTOR)) return false
    const source = (sources as string[]).join('')
    const translated = translate(source)
    if (translated === undefined) return false
    nodes.forEach((node, i) => {
      if (i === 0) {
        writeTranslation(node, sources[i] as string, translated, { hoverSource: source, host: region })
      } else {
        contextualNodes.delete(node)
        bilingual.forget(node)
        translatedValues.set(node, '')
        records.writeText(node, sources[i] as string, '')
      }
    })
    return true
  }

  /**
   * 按已取得的原文处理文本组：先整体匹配，未命中再逐个匹配。
   * collect 为 false 时不记未翻译（由调用方记录整句）。
   */
  function applyRun(run: readonly Text[], sources: readonly (string | Contested)[], collect: boolean): void {
    if (run.length <= 1) {
      if (run[0]) applyText(run[0], sources[0]!, collect)
      return
    }
    if (applyJoined(run, sources)) return
    const clean = !sources.includes(CONTESTED)
    let hits = 0
    const misses: [Text, string][] = []
    run.forEach((node, i) => {
      const source = sources[i]!
      if (source === CONTESTED) return
      const translated = translateNode(node, source)
      if (translated === undefined) {
        if (applyTruncatedChartDate(node, source)) {
          hits++
          return
        }
        restoreSource(node, source)
        misses.push([node, source])
      } else {
        writeTranslation(node, source, translated, { contextual: contextualNodes.has(node) })
        hits++
      }
    })
    if (!collect) return
    if (clean && hits === 0) noteRunMiss(run, (sources as string[]).join(''))
    else for (const [node, source] of misses) noteTextMiss(node, source)
  }

  /** 被 kbd、其他元素拆开的句子，孤立标点 */
  const inline = createInlineFragments({
    records,
    textSource: sourceOf,
    translate,
    writeTranslation,
    sourceTextOf,
    applyRun,
    noteRunMiss,
    translateInline: key => matcher.translateInline(key, pages),
    translateSlot: (node, source) => {
      const slot = node.parentElement
      if (!slot || slot.closest('a') || !AUDIT_SUMMARY_SLOT_VALUES.has(normalizeText(source))) return undefined
      // 真实页面的取值槽位未必带 context 类，也可能嵌在一层包装元素里；只要位于审核日志摘要事件区即可。
      const entry = slot.closest('.audit-log-details-cont')
      return entry !== null && entry.querySelector('.actor-and-action') !== null ? translateNode(node, source) : undefined
    },
    inlineEnabled: () => inlineEnabled,
    touch: node => fitting.touch(node),
    skipped: element => insideSkipped(element)
  })

  function beginRound(): void {
    mergedRegions = new Map()
    releasedRegions = new Set()
    roundSources = new Map()
    inline.beginRound()
    fitting.beginRound()
  }

  function endRound(movedRoots?: ReadonlySet<Element>): void {
    inline.endRound()
    timeOrder.flush(movedRoots && (parent => movedRoots.size > 0 && isCovered(parent, movedRoots)))
    fitting.endRound()
    mergedRegions = new Map()
    releasedRegions = new Set()
    roundSources = null
  }

  // ---------- 整段合并 ----------

  /** 元素自身或祖先中最近的合并区域 */
  function closestMerge(element: Element): Element | null {
    return mergeIndex.selector ? closestOf(element, mergeIndex.selector) : null
  }

  /** 元素自身或祖先中的合并区域，从外到内 */
  function mergeChain(element: Element): Element[] {
    const chain: Element[] = []
    for (let region = closestMerge(element); region; region = region.parentElement && closestMerge(region.parentElement)) {
      chain.unshift(region)
    }
    return chain
  }

  /**
   * 合并区域内的文本节点，按文档顺序；区域自身命中忽略规则、区域内有不能合并的元素（含忽略区域）时返回 undefined
   */
  function mergeTexts(region: Element): Text[] | undefined {
    if (elementMatches(ignore, region)) return undefined
    const texts: Text[] = []
    const walker = doc.createTreeWalker(region, SHOW_ELEMENT | SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === TEXT_NODE) texts.push(node as Text)
      else if (UNMERGEABLE_TAGS.has((node as Element).localName) || elementMatches(ignore, node as Element)) return undefined
    }
    return texts
  }

  /**
   * 合并区域：区域内（含后代）的全部文字连成一段匹配（见 applyJoined），命中时译文写入第一个文本节点、其余置空。
   * 每轮每个区域判断一次；返回 false 表示区域内有不能合并的元素或整段未命中，不写入，由遍历照常处理其中的文字。
   * 整段写入时区域及其祖先下的孤立标点轮末重算（区域里的文字可能是外面包着标点的 span 的语境，见 inline.ts）
   */
  function processMerge(region: Element): boolean {
    let merged = mergedRegions.get(region)
    if (merged !== undefined) return merged
    const texts = mergeTexts(region)
    merged = texts !== undefined && applyJoined(texts, texts.map(sourceOf), region)
    mergedRegions.set(region, merged)
    if (merged) {
      mergedOnce.add(region)
      inline.noteRewritten(region)
    }
    return merged
  }

  /**
   * 之前整段写入过、现在不能合并或整段未命中：清除记号，区域内新命中忽略规则的部分还原（整段写入时置空的文字遍历不到）。
   * 返回之前是否整段写入过（其中的文字要照常重算）
   */
  function unmerge(region: Element): boolean {
    if (!mergedOnce.delete(region)) return false
    restoreIgnoredWithin(region)
    return true
  }

  /** 遍历到的合并区域：整段命中时整段处理；否则由遍历照常处理其中的文字 */
  function enterMerge(region: Element): boolean {
    if (processMerge(region)) return true
    unmerge(region)
    return false
  }

  /**
   * element 所在的合并区域，从外到内：第一个整段命中的整段处理；之前整段写入过、现在不能合并或未命中的照常重新遍历
   * 整个区域（每轮一次），其中的合并区域由遍历处理。返回处理过的区域，没有时返回 null
   */
  function handleMerge(element: Element, mode: WalkMode): Element | null {
    for (const region of mergeChain(element)) {
      if (processMerge(region) || releasedRegions.has(region)) return region
      if (!unmerge(region)) continue
      releasedRegions.add(region)
      collecting(mode, () => walkSubtree(region, mode, null))
      return region
    }
    return null
  }

  /**
   * 相邻文本组。紧邻 kbd 的文本组、只有孤立标点的文本组交给 inline 处理。
   * beside 为遍历时已知的「是否紧邻 kbd」。
   */
  function processRun(run: readonly Text[], beside = besideKbd(run)): void {
    if (inline.claimRun(run, beside)) return
    const single = run.length === 1 ? run[0] : undefined
    if (single) {
      applyText(single, sourceOf(single), true)
      return
    }
    const sources = run.map(node => sourceOf(node))
    applyRun(run, sources, true)
  }

  // ---------- 属性 ----------

  const packageCopyControls = new Set<Element>()
  const runnerComments = new Map<Element, Text>()
  const packageCopySources = new WeakMap<Element, Map<string, string>>()
  const packageCopyAttributeNames = ['aria-label', 'data-copy-feedback'] as const
  const markdownCopyControls = new Set<Element>()
  const issueKeywordTooltips = new Set<Element>()
  const issueKeywordSelector = 'span.issue-keyword.tooltipped[aria-label]'
  const markdownCopySources = new WeakMap<Element, Map<string, string>>()
  const markdownCopySelector = 'clipboard-copy.ClipboardButton.js-clipboard-copy[role="button"][value]'
  const markdownCopyLabels = new Set(['Copy', 'Copy code', 'Copy code to clipboard', 'Copied!'])
  const markdownCopyExitSelector = EXIT_SELECTORS.filter(selector => selector !== '.notranslate').join(', ')
  const markdownClampControls = new Map<Element, Text>()
  const collapsedCodeHiddenLineLabels = new Map<Element, Text>()
  const actionsAnnotationLabels = new Map<Element, Text>()
  const hovercardFormBlanks = new Map<Element, Text>()
  const diffReactionLabels = new Map<Element, Text>()
  const diffReactionButtons = new Map<Element, Element>()
  const searchResultHeadings = new Map<Element, Text>()
  const markdownUiLabels = new Map<Element, Text>()
  const rulesetRefFilters = new Map<Element, Text>()
  const advisoryAuthorLabels = new Map<Element, Text>()
  const advisoryAuthorSelector =
    '.discussion-sidebar-item span.js-hovercard-left[data-hovercard-type="user"] > span.ml-1 > span.Label[data-view-component]'
  const rulesetRefFilterSelector = '.ref-selector-button-text-container > [class*="RefSelectorText__"]'
  const dashboardReleaseReadMoreLabels = new Map<Element, Text>()
  const markdownClampSelector =
    'details[data-clamped-content-rest] > summary, details[data-clamped-content-rest] > button[data-clamped-content-collapse]'
  const collapsedCodeHiddenLinesSelector = 'details[data-collapsible-code-hidden][data-total-lines][data-hidden-lines] > summary'
  const copilotCodeBlocks = new Map<Element, { texts: Set<Text>; attributes: Set<Element> }>()
  const codeBlockUiAttributes = ['aria-label', 'title', 'data-visible-text', 'data-copy-feedback'] as const

  /** 等待换屏时保留旧屏片段；同页面类型的不同路由也不能因 spinner 变动还原英文。 */
  function retainsNativeLabel(node: Text): boolean {
    return node.isConnected && preserveNavigationText(node)
  }

  /** 固定原生片段单独记账；结构失效、页面切换或节点复用时立即恢复。 */
  function syncNativeLabel(
    labels: Map<Element, Text>,
    element: Element,
    node: Text | null,
    translator: (source: string) => string | undefined = translate
  ): void {
    const previous = labels.get(element)
    if (previous && previous !== node) {
      if (retainsNativeLabel(previous)) return
      bilingual.forget(previous)
      translatedValues.delete(previous)
      records.restoreText(previous)
      labels.delete(element)
    }
    if (!node) return
    labels.set(element, node)
    const source = sourceOf(node)
    if (source === CONTESTED) return
    const translated = translator(source)
    if (translated !== undefined) writeTranslation(node, source, translated)
    else restoreSource(node, source)
  }

  /** 合并变动范围后才查找原生片段，避免代码虚拟滚动逐行扫描。 */
  function nativeLabelScopes(
    elements: Iterable<Element>,
    hardSkip: string,
    resolve: (element: Element) => Element = element => element
  ): Set<Element> {
    const roots = new Set(elements)
    const scopes = new Set<Element>()
    for (const element of roots) {
      let covered = false
      for (let parent = element.parentElement; parent; parent = parent.parentElement) {
        if (roots.has(parent)) {
          covered = true
          break
        }
      }
      if (covered || !element.isConnected) continue
      const scope = resolve(element)
      if (!scope.closest(hardSkip)) scopes.add(scope)
    }
    return scopes
  }

  /** 只翻译原生结果模板，不能把 query 交给会合并空白或翻译同形词的通用匹配器。 */
  function translateSearchResultHeading(source: string): string | undefined {
    for (const prefix of ['Results for', 'Loading AI resources for']) {
      if (!source.startsWith(prefix + ' ')) continue
      const translated = translate(prefix + ' {}')
      return translated?.replace('{}', () => source.slice(prefix.length + 1))
    }
    const counted = /^(\d[\d.,]*[kKMB]?) (results?) for ([\s\S]*)$/.exec(source)
    if (!counted) return undefined
    const translated = translate(counted[1] + ' ' + counted[2] + ' for {}')
    return translated?.replace('{}', () => counted[3]!)
  }

  function refreshSearchResultHeadings(elements: Iterable<Element>): void {
    const candidates = new Set(searchResultHeadings.keys())
    const activeHere = pages.includes('search') && /^\/search\/?$/.test(host.location.pathname)
    if (activeHere) {
      for (const scope of nativeLabelScopes(elements, SEARCH_RESULT_HEADING_HARD_SKIP_SELECTOR)) {
        if (safeMatches(scope, SEARCH_RESULT_HEADING_SELECTOR)) candidates.add(scope)
        for (const heading of scope.querySelectorAll(SEARCH_RESULT_HEADING_SELECTOR)) candidates.add(heading)
      }
    }
    for (const heading of candidates) {
      const node = heading.firstChild
      const valid =
        activeHere &&
        heading.isConnected &&
        safeMatches(heading, SEARCH_RESULT_HEADING_SELECTOR) &&
        !heading.closest(SEARCH_RESULT_HEADING_HARD_SKIP_SELECTOR) &&
        node === heading.lastChild &&
        isTextNode(node)
      // 连 bare query 也跟踪：Type 等查询不能被其他界面词条误译。
      syncNativeLabel(searchResultHeadings, heading, valid && isTextNode(node) ? node : null, translateSearchResultHeading)
    }
  }

  /** 发行版动态的 Read more 位于用户可写的 Markdown 中，只放行发行版卡片的原生发行版链接。 */
  function isDashboardReleaseCard(card: Element): boolean {
    if (!safeMatches(card, DASHBOARD_RELEASE_CARD_SELECTOR)) return false
    try {
      const metadata = JSON.parse(card.getAttribute('data-hydro-view') ?? 'null') as {
        payload?: { feed_card?: { card_type?: unknown } }
      } | null
      return typeof metadata?.payload?.feed_card?.card_type === 'string' && /release/i.test(metadata.payload.feed_card.card_type)
    } catch {
      return false
    }
  }

  /** 合并拉取请求动态中的正文展开链接。 */
  function isDashboardMergedPullRequestCard(card: Element): boolean {
    if (!safeMatches(card, DASHBOARD_RELEASE_CARD_SELECTOR)) return false
    try {
      const metadata = JSON.parse(card.getAttribute('data-hydro-view') ?? 'null') as {
        payload?: { feed_card?: { card_type?: unknown } }
      } | null
      return metadata?.payload?.feed_card?.card_type === 'MERGED_PULL_REQUEST'
    } catch {
      return false
    }
  }

  function dashboardReleaseReadMoreNode(link: Element): Text | null {
    if (!safeMatches(link, DASHBOARD_RELEASE_READ_MORE_SELECTOR) || link.closest(HARD_SKIP_SELECTOR)) return null
    const nodes = new Set<Text>(childTexts(link))
    for (const child of link.querySelectorAll('*')) {
      for (const node of childTexts(child)) nodes.add(node)
    }
    const visibleNodes = [...nodes].filter(node => !node.parentElement?.closest('svg') && NON_SPACE_RE.test(records.peekText(node)))
    return visibleNodes.length === 1 && normalizeText(records.peekText(visibleNodes[0]!)) === 'Read more' ? visibleNodes[0]! : null
  }

  function isDashboardReleaseReadMoreLink(link: Element): boolean {
    if (!dashboardReleaseReadMoreNode(link)) return false
    try {
      const target = new URL(link.getAttribute('href') ?? '', host.location.href)
      return target.origin === host.location.origin && DASHBOARD_RELEASE_PATH_RE.test(target.pathname)
    } catch {
      return false
    }
  }

  function isDashboardMergedPullRequestReadMoreLink(link: Element): boolean {
    if (!safeMatches(link, 'a[data-hovercard-type="pull_request"]') || !dashboardReleaseReadMoreNode(link)) return false
    try {
      const click = JSON.parse(link.getAttribute('data-hydro-click') ?? 'null') as {
        payload?: { click_target?: unknown }
      } | null
      const target = new URL(link.getAttribute('href') ?? '', host.location.href)
      return (
        click?.payload?.click_target === 'pull_request_body' &&
        target.origin === host.location.origin &&
        DASHBOARD_MERGED_PULL_REQUEST_PATH_RE.test(target.pathname)
      )
    } catch {
      return false
    }
  }

  function refreshDashboardReleaseReadMore(elements: Iterable<Element>): void {
    const candidates = new Set(dashboardReleaseReadMoreLabels.keys())
    const activeHere = pages.includes('dashboard') && /^\/(?:dashboard|dashboard-feed|feed)?\/?$/.test(host.location.pathname)
    if (activeHere) {
      for (const element of elements) {
        const card = element.closest(DASHBOARD_RELEASE_CARD_SELECTOR)
        if (card) {
          if (isDashboardReleaseCard(card) || isDashboardMergedPullRequestCard(card)) {
            for (const link of card.querySelectorAll(DASHBOARD_RELEASE_READ_MORE_SELECTOR)) candidates.add(link)
          }
        } else {
          for (const candidate of element.querySelectorAll(DASHBOARD_RELEASE_CARD_SELECTOR)) {
            if (!isDashboardReleaseCard(candidate) && !isDashboardMergedPullRequestCard(candidate)) continue
            for (const link of candidate.querySelectorAll(DASHBOARD_RELEASE_READ_MORE_SELECTOR)) candidates.add(link)
          }
        }
      }
    }
    for (const link of candidates) {
      const card = link.closest(DASHBOARD_RELEASE_CARD_SELECTOR)
      const releaseCard = !!card && isDashboardReleaseCard(card)
      const mergedPullRequestCard = !!card && isDashboardMergedPullRequestCard(card)
      const valid =
        activeHere &&
        link.isConnected &&
        !!card &&
        !!link.closest('.markdown-body') &&
        ((releaseCard && isDashboardReleaseReadMoreLink(link)) || (mergedPullRequestCard && isDashboardMergedPullRequestReadMoreLink(link)))
      syncNativeLabel(dashboardReleaseReadMoreLabels, link, valid ? dashboardReleaseReadMoreNode(link) : null)
    }
  }

  /** 公告协作者的作者徽章位于用户悬停容器中，只翻译固定角色，账号名仍受保护。 */
  function refreshAdvisoryAuthorLabels(elements: Iterable<Element>): void {
    const candidates = new Set(advisoryAuthorLabels.keys())
    const activeHere =
      pages.includes('security') && /^\/[^/]+\/[^/]+\/security\/advisories\/(?:new|GHSA-[\w-]+)\/?$/.test(host.location.pathname)
    const hardSkip = '.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR
    if (activeHere) {
      for (const scope of nativeLabelScopes(elements, hardSkip)) {
        if (safeMatches(scope, advisoryAuthorSelector)) candidates.add(scope)
        for (const badge of scope.querySelectorAll('span.Label[data-view-component]')) {
          if (safeMatches(badge, advisoryAuthorSelector)) candidates.add(badge)
        }
      }
    }
    for (const badge of candidates) {
      const node = badge.firstChild
      const valid =
        activeHere &&
        badge.isConnected &&
        safeMatches(badge, advisoryAuthorSelector) &&
        !badge.closest(hardSkip) &&
        node === badge.lastChild &&
        isTextNode(node)
      syncNativeLabel(advisoryAuthorLabels, badge, valid && isTextNode(node) ? node : null, source =>
        normalizeText(source) === 'Author' ? translate(source) : undefined
      )
    }
  }

  /** 规则列表和活动页的固定筛选项复用分支名容器，具体分支名仍受保护。 */
  function refreshRulesetRefFilters(elements: Iterable<Element>): void {
    const candidates = new Set(rulesetRefFilters.keys())
    const rulesetPage = pages.includes('repo-settings') && /^\/[^/]+\/[^/]+\/settings\/rules\/?$/.test(host.location.pathname)
    const activityPage = pages.includes('commits') && /^\/[^/]+\/[^/]+\/activity\/?$/.test(host.location.pathname)
    const activeHere = rulesetPage || activityPage
    const hardSkip = '.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR
    if (activeHere) {
      for (const scope of nativeLabelScopes(elements, hardSkip)) {
        if (safeMatches(scope, rulesetRefFilterSelector)) candidates.add(scope)
        for (const filter of scope.querySelectorAll(rulesetRefFilterSelector)) candidates.add(filter)
      }
    }
    for (const filter of candidates) {
      const node = filter.firstChild
      const button = filter.closest('button[data-telemetry-action="code_view.ref_selector.open"]')
      const activityFilter =
        activityPage &&
        button !== null &&
        records.attributeSource(button, 'aria-label', button.getAttribute('aria-label')) === 'Filter by branch: All branches'
      const valid =
        activeHere &&
        filter.isConnected &&
        safeMatches(filter, rulesetRefFilterSelector) &&
        !filter.closest(hardSkip) &&
        node === filter.lastChild &&
        isTextNode(node)
      syncNativeLabel(rulesetRefFilters, filter, valid && isTextNode(node) ? node : null, source => {
        if (rulesetPage && normalizeText(source) === 'All')
          return matcher.contextual(source, pages).find(([selector]) => selector === rulesetRefFilterSelector)?.[1]
        if (activityFilter && normalizeText(source) === 'All branches') return translate(source)
        return undefined
      })
    }
  }

  /** 只处理 Markdown 渲染器生成的提示标题和文件预览行号。 */
  function refreshMarkdownUiLabels(elements: Iterable<Element>): void {
    const candidates = new Set(markdownUiLabels.keys())
    const issuePage = pages.includes('issues')
    const selector = issuePage ? MARKDOWN_ALERT_TITLE_SELECTOR + ', ' + ISSUE_FILE_PREVIEW_LINE_SELECTOR : MARKDOWN_ALERT_TITLE_SELECTOR
    const scopes = nativeLabelScopes(elements, HARD_SKIP_SELECTOR, element => element.closest(selector) ?? element)
    for (const scope of scopes) {
      if (safeMatches(scope, selector)) candidates.add(scope)
      for (const label of scope.querySelectorAll(selector)) candidates.add(label)
    }
    for (const title of candidates) {
      const alert = title.parentElement
      const nodes = childTexts(title).filter(node => NON_SPACE_RE.test(records.peekText(node)))
      const node = nodes.length === 1 ? nodes[0]! : null
      const inBody = node !== null && title.isConnected && title.closest('.markdown-body') !== null && !title.closest(HARD_SKIP_SELECTOR)
      let valid = false
      if (inBody && title.children.length === 1) {
        const source = normalizeText(records.peekText(node))
        if (safeMatches(title, MARKDOWN_ALERT_TITLE_SELECTOR)) {
          const kinds = Object.keys(MARKDOWN_ALERT_TITLES).filter(kind => alert?.classList.contains('markdown-alert-' + kind))
          valid =
            alert?.firstElementChild === title &&
            kinds.length === 1 &&
            safeMatches(title.firstElementChild!, 'svg.octicon[aria-hidden="true"]') &&
            source === MARKDOWN_ALERT_TITLES[kinds[0]!]
        } else {
          valid =
            issuePage &&
            safeMatches(title, ISSUE_FILE_PREVIEW_LINE_SELECTOR) &&
            safeMatches(title.firstElementChild!, 'a.commit-tease-sha[data-pjax][href*="/commit/"]') &&
            !!alert?.nextElementSibling?.classList.contains('blob-wrapper-embedded') &&
            ISSUE_FILE_PREVIEW_LINE_RE.test(source)
        }
      }
      syncNativeLabel(markdownUiLabels, title, valid ? node : null)
    }
  }

  /** 只翻译原生定位模板和已知策略警告；检查名、注释正文与 YAML 事件仍保持原文。 */
  function refreshActionsAnnotationLabels(elements: Iterable<Element>): void {
    const candidates = new Set(actionsAnnotationLabels.keys())
    const activeHere = pages.includes('actions') && /^\/[^/]+\/[^/]+\/actions\/runs\/[1-9]\d*\/workflow\/?$/.test(host.location.pathname)
    if (activeHere) {
      for (const scope of nativeLabelScopes(elements, ACTIONS_ANNOTATION_HARD_SKIP_SELECTOR)) {
        if (safeMatches(scope, ACTIONS_ANNOTATION_LABEL_SELECTOR)) candidates.add(scope)
        for (const label of scope.querySelectorAll(ACTIONS_ANNOTATION_LABEL_SELECTOR)) candidates.add(label)
      }
    }
    for (const label of candidates) {
      const node = label.firstChild
      const valid =
        activeHere &&
        label.isConnected &&
        safeMatches(label, ACTIONS_ANNOTATION_LABEL_SELECTOR) &&
        !label.closest(ACTIONS_ANNOTATION_HARD_SKIP_SELECTOR) &&
        node === label.lastChild &&
        isTextNode(node) &&
        (label.classList.contains('annotation-title')
          ? normalizeText(records.peekText(node)) === 'Workflow execution policy warning (evaluate mode)'
          : /^Check (?:warning|failure|notice) on line \d+(?: to \d+)? in .+$/.test(normalizeText(records.peekText(node))))
      syncNativeLabel(actionsAnnotationLabels, label, valid && isTextNode(node) ? node : null)
    }
  }

  /** 新版文件差异内的评审反应控件位于受保护的差异表格里，正文是其兄弟节点。 */
  function refreshDiffReactionLabels(elements: Iterable<Element>): void {
    const candidates = new Set(diffReactionLabels.keys())
    const activeHere = pages.includes('pulls') && /^\/[^/]+\/[^/]+\/pull\/[1-9]\d*\/(?:changes|files)(?:\/|$)/.test(host.location.pathname)
    if (activeHere) {
      for (const scope of nativeLabelScopes(elements, ACTIONS_ANNOTATION_HARD_SKIP_SELECTOR)) {
        const container = scope.closest(DIFF_REACTION_CONTAINER_SELECTOR)
        if (container)
          for (const label of container.querySelectorAll('[role="toolbar"] > span[data-component="Tooltip"]')) candidates.add(label)
        else for (const label of scope.querySelectorAll(DIFF_REACTION_TOOLTIP_SELECTOR)) candidates.add(label)
      }
    }
    for (const label of candidates) {
      const button = label.previousElementSibling
      const node = label.firstChild
      const comment = label.closest(
        '[class*="ReviewThreadContainer__"][data-marker-navigation-comment-id][data-marker-navigation-comment-thread-id]'
      )
      const source = isTextNode(node) ? normalizeText(records.peekText(node)) : ''
      const valid =
        activeHere &&
        label.isConnected &&
        label.id !== '' &&
        safeMatches(label, DIFF_REACTION_TOOLTIP_SELECTOR) &&
        !label.closest(ACTIONS_ANNOTATION_HARD_SKIP_SELECTOR) &&
        comment !== null &&
        node === label.lastChild &&
        source === 'React' &&
        button !== null &&
        safeMatches(button, 'button[data-component="IconButton"][aria-haspopup="true"]:has(svg.octicon-smiley)') &&
        ['aria-labelledby', 'aria-describedby'].some(name => button.getAttribute(name)?.split(/\s+/).includes(label.id))
      const previousButton = diffReactionButtons.get(label)
      const previousLabel = diffReactionLabels.get(label)
      if (!valid && previousLabel && retainsNativeLabel(previousLabel)) continue
      if (previousButton && (!valid || previousButton !== button)) {
        if (!(
          navigationWrites?.has(previousButton) &&
          records.ownAttribute(previousButton, 'aria-label', previousButton.getAttribute('aria-label'))
        ))
          records.restoreAttributes(previousButton, ['aria-label'])
        diffReactionButtons.delete(label)
      }
      syncNativeLabel(
        diffReactionLabels,
        label,
        valid && isTextNode(node) ? node : null,
        text => matcher.contextual(text, pages).find(([selector]) => label.closest(selector))?.[1]
      )
      if (valid && button) {
        diffReactionButtons.set(label, button)
        translateAttribute(button, 'aria-label', button.getAttribute('aria-label'))
      }
    }
  }

  /** 议题悬浮卡片会把表单 h3 转成 p；只在服务端的议题摘要里识别独立空字段。 */
  function hovercardFormBlankNode(em: Element): Text | null {
    const node = em.firstChild
    const paragraph = em.parentElement
    const summary = paragraph?.parentElement
    const root = summary?.parentElement?.parentElement
    if (
      !em.isConnected ||
      em.localName !== 'em' ||
      !isTextNode(node) ||
      node !== em.lastChild ||
      !FORM_BLANK_TEXTS.has(normalizeText(records.peekText(node))) ||
      paragraph?.localName !== 'p' ||
      paragraph.firstChild !== em ||
      paragraph.lastChild !== em ||
      paragraph.previousElementSibling?.localName !== 'p' ||
      !summary?.classList.contains('markdown-body-short') ||
      !root ||
      em.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)
    )
      return null
    try {
      const metadata = JSON.parse(root.firstElementChild?.getAttribute('data-hydro-view') ?? 'null')
      if (metadata?.event_type !== 'issue-hovercard-hover') return null
      const target = new URL(metadata.payload?.originating_url, host.location.href)
      if (target.origin !== host.location.origin || !/^\/[^/]+\/[^/]+\/issues\/[1-9]\d*\/hovercard$/.test(target.pathname)) return null
      const path = target.pathname.slice(0, -'/hovercard'.length)
      if (![...root.querySelectorAll('a[href]')].some(link => new URL(link.getAttribute('href')!, host.location.href).pathname === path))
        return null
    } catch {
      return null
    }
    return node
  }

  function refreshHovercardFormBlanks(elements: Iterable<Element>): void {
    const candidates = new Set(hovercardFormBlanks.keys())
    for (const scope of nativeLabelScopes(elements, '.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)) {
      const summary = scope.closest('.markdown-body-short')
      if (summary) for (const em of summary.getElementsByTagName('em')) candidates.add(em)
      else {
        // 元数据与议题链接是摘要的兄弟节点；晚关联或恢复关联也要重新验证该卡片。
        let card = scope
        for (let parent: Element | null = scope; parent && parent !== doc.body; parent = parent.parentElement) {
          if (parent.firstElementChild?.hasAttribute('data-hydro-view')) {
            card = parent
            break
          }
        }
        for (const em of card.querySelectorAll('.markdown-body-short > p > em')) candidates.add(em)
      }
    }
    for (const em of candidates) syncNativeLabel(hovercardFormBlanks, em, hovercardFormBlankNode(em))
  }

  /** 正文中的关闭关键词由 GitHub 生成提示；只翻译与相邻议题链接一致的属性。 */
  function refreshIssueKeywordTooltips(elements: Iterable<Element>): void {
    const candidates = new Set(issueKeywordTooltips)
    for (const scope of nativeLabelScopes(elements, HARD_SKIP_SELECTOR)) {
      if (safeMatches(scope, issueKeywordSelector)) candidates.add(scope)
      const previous = (scope.closest('a.issue-link.js-issue-link') ?? scope).previousElementSibling
      if (previous && safeMatches(previous, issueKeywordSelector)) candidates.add(previous)
      for (const keyword of scope.querySelectorAll(issueKeywordSelector)) candidates.add(keyword)
    }
    for (const keyword of candidates) {
      const current = keyword.getAttribute('aria-label')
      if (navigationWrites?.has(keyword) && records.ownAttribute(keyword, 'aria-label', current)) continue
      const source = records.attributeSource(keyword, 'aria-label', current)
      const number = typeof source === 'string' ? /^This pull request closes issue #([1-9]\d*)\.$/.exec(source)?.[1] : undefined
      const link = keyword.nextElementSibling
      let valid = false
      if (
        number &&
        keyword.isConnected &&
        safeMatches(keyword, issueKeywordSelector) &&
        keyword.closest('.markdown-body') &&
        !keyword.closest(HARD_SKIP_SELECTOR) &&
        link &&
        safeMatches(link, 'a.issue-link.js-issue-link[data-hovercard-type="issue"][href][data-hovercard-url]') &&
        link.textContent?.trim() === '#' + number
      ) {
        try {
          const target = new URL(link.getAttribute('href')!, host.location.href)
          const card = new URL(link.getAttribute('data-hovercard-url')!, host.location.href)
          valid =
            target.origin === host.location.origin &&
            card.origin === target.origin &&
            /^\/[^/]+\/[^/]+\/issues\/[1-9]\d*$/.test(target.pathname) &&
            target.pathname.endsWith('/' + number) &&
            card.pathname === target.pathname + '/hovercard'
        } catch {
          // 原生链接尚未完整关联时保持原文。
        }
      }
      if (valid) {
        issueKeywordTooltips.add(keyword)
        translateAttribute(keyword, 'aria-label', current)
      } else if (issueKeywordTooltips.delete(keyword)) records.restoreAttributes(keyword, ['aria-label'])
    }
  }

  /** 高亮或纯文本代码块外壳自带 notranslate；只放行原生复制按钮的固定提示。 */
  function translateMarkdownCopyControl(control: Element): void {
    const container = control.parentElement
    const highlight = container?.parentElement
    const valid =
      control.isConnected &&
      safeMatches(control, markdownCopySelector) &&
      container?.classList.contains('zeroclipboard-container') &&
      highlight &&
      safeMatches(highlight, '.highlight, .snippet-clipboard-content') &&
      [...highlight.children].some(child => child.localName === 'pre') &&
      !control.closest('pre, code') &&
      !safeMatches(control, EXIT_SELECTOR) &&
      !safeMatches(container, EXIT_SELECTOR) &&
      // .notranslate 仅豁免此原生外壳；显式退出属性与所有外层退出标记继续生效。
      !safeMatches(highlight, markdownCopyExitSelector) &&
      !highlight.parentElement?.closest(HARD_SKIP_SELECTOR)
    if (!valid) {
      if (markdownCopyControls.delete(control)) records.restoreAttributes(control, packageCopyAttributeNames)
      markdownCopySources.delete(control)
      return
    }
    for (const name of packageCopyAttributeNames) {
      const current = control.getAttribute(name)
      if (current === null || (navigationWrites?.has(control) && records.ownAttribute(control, name, current))) continue
      const raw = records.attributeSource(control, name, current)
      if (raw === null || raw === CONTESTED) continue
      // GitHub 缓存当前 aria-label，复制后再写回；本实例生成的译文回流时仍记住英文原文。
      const source = markdownCopySources.get(control)?.get(raw) ?? raw
      const desired = markdownCopyLabels.has(normalizeText(source)) ? (translate(source) ?? source) : source
      if (desired !== current || desired !== source) {
        records.writeAttribute(control, name, current, source, desired)
        if (desired !== source) {
          let generated = markdownCopySources.get(control)
          if (!generated) markdownCopySources.set(control, (generated = new Map()))
          generated.set(desired, source)
        }
      }
    }
    markdownCopyControls.add(control)
  }

  function refreshMarkdownCopyControls(elements: Iterable<Element>): void {
    const candidates = new Set<Element>()
    const scopes = new Set(elements)
    for (const element of scopes) {
      if (!element.isConnected) continue
      let covered = false
      for (let parent = element.parentElement; parent; parent = parent.parentElement) {
        if (scopes.has(parent)) {
          covered = true
          break
        }
      }
      if (covered) continue
      const skipped = element.closest(HARD_SKIP_SELECTOR)
      if (
        skipped &&
        !(
          safeMatches(skipped, '.highlight, .snippet-clipboard-content') &&
          skipped.classList.contains('notranslate') &&
          !safeMatches(skipped, markdownCopyExitSelector) &&
          !skipped.parentElement?.closest(HARD_SKIP_SELECTOR)
        )
      )
        continue
      if (element.localName === 'clipboard-copy') candidates.add(element)
      for (const control of element.querySelectorAll(markdownCopySelector)) candidates.add(control)
    }
    for (const control of candidates) translateMarkdownCopyControl(control)
  }

  /** MarkdownViewer 把这两个原生控件插在正文中；只处理固定标签与读屏模板。 */
  function translateMarkdownClampControl(control: Element): void {
    const details = control.parentElement
    const middle = control.firstElementChild
    const label = middle?.firstElementChild
    const node = label?.firstChild
    const summary = control.localName === 'summary'
    const expected = summary ? 'Read more' : 'Collapse'
    const dynamicHiddenLines = summary && isTextNode(node) && /^\d[\d,]* lines hidden$/.test(normalizeText(records.peekText(node)))
    const valid =
      control.isConnected &&
      safeMatches(control, markdownClampSelector) &&
      control === (summary ? details?.firstElementChild : details?.lastElementChild) &&
      details?.closest('.markdown-body') &&
      !control.closest(HARD_SKIP_SELECTOR) &&
      control.children.length === 1 &&
      middle?.localName === 'span' &&
      middle.children.length === 2 &&
      middle.lastElementChild?.localName === 'svg' &&
      label?.localName === 'span' &&
      !label.closest(HARD_SKIP_SELECTOR) &&
      label.childNodes.length === 1 &&
      isTextNode(node) &&
      (normalizeText(records.peekText(node)) === expected || dynamicHiddenLines)
    const previous = markdownClampControls.get(control)
    if (previous && (!valid || previous !== node)) {
      bilingual.forget(previous)
      translatedValues.delete(previous)
      records.restoreText(previous)
      records.restoreAttributes(control, ['aria-label'])
      markdownClampControls.delete(control)
    }
    if (!valid || !isTextNode(node)) return
    markdownClampControls.set(control, node)
    const source = sourceOf(node)
    if (source !== CONTESTED) {
      const translated = translate(source)
      if (translated !== undefined) writeTranslation(node, source, translated)
    }
    const current = control.getAttribute('aria-label')
    if (current === null || (navigationWrites?.has(control) && records.ownAttribute(control, 'aria-label', current))) return
    const original = records.attributeSource(control, 'aria-label', current)
    if (original === null || original === CONTESTED) return
    const desired = applyAttributeRules(attributeRules, control, 'aria-label', original) ?? original
    if (desired !== current || desired !== original) records.writeAttribute(control, 'aria-label', current, original, desired)
  }

  function refreshMarkdownClampControls(elements: Iterable<Element>): void {
    const candidates = new Set<Element>()
    const scopes = new Set<Element>()
    const roots = new Set(elements)
    for (const element of roots) {
      let covered = false
      for (let parent = element.parentElement; parent; parent = parent.parentElement) {
        if (roots.has(parent)) {
          covered = true
          break
        }
      }
      if (covered) continue
      if (!element.isConnected || element.closest(HARD_SKIP_SELECTOR)) continue
      scopes.add(element.closest('details[data-clamped-content-rest]') ?? element)
    }
    for (const scope of scopes) {
      let covered = false
      for (let parent = scope.parentElement; parent; parent = parent.parentElement) {
        if (scopes.has(parent)) {
          covered = true
          break
        }
      }
      if (covered) continue
      for (const control of scope.querySelectorAll(markdownClampSelector)) candidates.add(control)
    }
    for (const control of candidates) translateMarkdownClampControl(control)
  }

  /** GitHub 的代码片段折叠标签位于 .notranslate 代码容器中；只放行带原生行数元数据的摘要标签。 */
  function translateCollapsedCodeHiddenLineLabel(summary: Element): void {
    const details = summary.parentElement
    const label = summary.lastElementChild
    const node = label?.firstChild
    const hiddenLines = details?.getAttribute('data-hidden-lines')
    const totalLines = details?.getAttribute('data-total-lines')
    const sourceText = isTextNode(node) ? normalizeText(records.peekText(node)) : ''
    const match = /^(\d[\d,]*) lines hidden$/.exec(sourceText)
    const count = match ? Number(match[1]!.replaceAll(',', '')) : NaN
    const valid =
      summary.isConnected &&
      safeMatches(summary, collapsedCodeHiddenLinesSelector) &&
      summary.localName === 'summary' &&
      details?.firstElementChild === summary &&
      /^\d+$/.test(hiddenLines ?? '') &&
      /^\d+$/.test(totalLines ?? '') &&
      count === Number(hiddenLines) &&
      count > 0 &&
      Number(totalLines) > count &&
      summary.children.length === 2 &&
      summary.firstElementChild?.localName === 'svg' &&
      summary.firstElementChild.getAttribute('aria-hidden') === 'true' &&
      label?.localName === 'span' &&
      label.childNodes.length === 1 &&
      isTextNode(node) &&
      !!details.closest('.snippet-clipboard-content') &&
      !!details.closest('.markdown-body, .comment-body') &&
      !details.closest('[translate="no"], [contenteditable=""], [contenteditable="true"], [data-gcn-ignore]')
    const previous = collapsedCodeHiddenLineLabels.get(summary)
    if (previous && (!valid || previous !== node)) {
      bilingual.forget(previous)
      translatedValues.delete(previous)
      records.restoreText(previous)
      collapsedCodeHiddenLineLabels.delete(summary)
    }
    if (!valid || !isTextNode(node)) return
    collapsedCodeHiddenLineLabels.set(summary, node)
    const source = sourceOf(node)
    if (source === CONTESTED) return
    const translated = translate(source)
    if (translated !== undefined) writeTranslation(node, source, translated)
  }

  function refreshCollapsedCodeHiddenLineLabels(elements: Iterable<Element>): void {
    const candidates = new Set<Element>()
    for (const element of elements) {
      if (!element.isConnected) continue
      if (element.classList.contains('markdown-body') || element.classList.contains('comment-body')) {
        for (const snippet of element.querySelectorAll('.snippet-clipboard-content')) {
          for (const details of snippet.querySelectorAll('details[data-collapsible-code-hidden]')) {
            const summary = details.firstElementChild
            if (summary) candidates.add(summary)
          }
        }
      } else if (element.classList.contains('snippet-clipboard-content')) {
        for (const details of element.querySelectorAll('details[data-collapsible-code-hidden]')) {
          const summary = details.firstElementChild
          if (summary) candidates.add(summary)
        }
      } else if (element.localName === 'details' && element.hasAttribute('data-collapsible-code-hidden')) {
        const summary = element.firstElementChild
        if (summary) candidates.add(summary)
      } else if (element.localName === 'summary' && element.parentElement?.localName === 'details') {
        candidates.add(element)
      } else if (element.localName === 'span' && element.parentElement?.localName === 'summary') {
        candidates.add(element.parentElement)
      }
    }
    for (const summary of collapsedCodeHiddenLineLabels.keys()) {
      if (!summary.isConnected || candidates.has(summary)) translateCollapsedCodeHiddenLineLabel(summary)
    }
    for (const summary of candidates) translateCollapsedCodeHiddenLineLabel(summary)
  }

  function refreshCollapsedCodeHiddenLineLabelsFromMutations(mutations: readonly MutationRecord[]): void {
    const candidates = new Set<Element>()
    const addCandidate = (node: Node): void => {
      if (node.nodeType !== ELEMENT_NODE) return
      const element = node as Element
      if (
        element.localName === 'details' ||
        element.localName === 'summary' ||
        element.localName === 'span' ||
        element.classList.contains('snippet-clipboard-content')
      )
        candidates.add(element)
    }
    for (const mutation of mutations) {
      addCandidate(mutation.target)
      for (const node of mutation.addedNodes) addCandidate(node)
    }
    refreshCollapsedCodeHiddenLineLabels(candidates)
  }

  /** 只放行 Copilot 原生代码块的固定操作；语言名、生成的 Markdown 和代码仍受保护。 */
  function translateCopilotCodeBlock(figure: Element): void {
    const texts = new Set<Text>()
    const attributes = new Set<Element>()
    const direct = (parent: Element | undefined, selector: string): Element | undefined =>
      parent && [...parent.children].find(child => safeMatches(child, selector))
    const header = direct(figure, 'div[class*="header__"]')
    const language = direct(header, 'span[class*="languageName__"]')
    const copy = direct(direct(figure, 'div[class*="copyContainer__"]'), 'div[class*="copyContent__"]')
    const code = direct(direct(figure, 'div[class*="codeContainer__"]'), 'pre')
    const valid =
      figure.isConnected &&
      pages.includes('copilot') &&
      figure.localName === 'figure' &&
      figure.className.includes('container__') &&
      language?.id &&
      figure.getAttribute('aria-labelledby') === language.id &&
      copy &&
      direct(code, 'code') &&
      !figure.closest(HARD_SKIP_SELECTOR)
    const previous = copilotCodeBlocks.get(figure)
    const fixedText = (element: Element, allowed: ReadonlySet<string>): void => {
      if (element.children.length > 0 || element.closest(HARD_SKIP_SELECTOR)) return
      const nodes = childTexts(element).filter(node => NON_SPACE_RE.test(records.peekText(node)))
      if (nodes.length !== 1) return
      const node = nodes[0]!
      const source = sourceOf(node)
      if (source === CONTESTED || !allowed.has(normalizeText(source))) return
      texts.add(node)
      const translated = translate(source)
      if (translated !== undefined) writeTranslation(node, source, translated)
    }
    const fixedAttributes = (element: Element, allowed: ReadonlySet<string>): void => {
      attributes.add(element)
      for (const name of codeBlockUiAttributes) {
        const current = element.getAttribute(name)
        if (current === null || (navigationWrites?.has(element) && records.ownAttribute(element, name, current))) continue
        const source = records.attributeSource(element, name, current)
        if (source === null || source === CONTESTED) continue
        const desired = allowed.has(normalizeText(source)) ? (translate(source) ?? source) : source
        if (desired !== current || desired !== source) records.writeAttribute(element, name, current, source, desired)
      }
    }
    const control = (button: Element, allowed: ReadonlySet<string>): void => {
      if (button.closest(HARD_SKIP_SELECTOR)) return
      fixedAttributes(button, allowed)
      fixedText(button, allowed)
      // Primer 的 label/description 提示与按钮是同级节点，ID 由 aria 属性显式关联。
      const ids = [button.getAttribute('aria-labelledby'), button.getAttribute('aria-describedby')].join(' ').split(/\s+/)
      for (const id of ids) {
        if (!id) continue
        const tooltip = doc.getElementById(id)
        if (
          tooltip?.localName === 'span' &&
          tooltip.parentElement === button.parentElement &&
          tooltip.getAttribute('data-component') === 'Tooltip' &&
          tooltip.getAttribute('aria-hidden') === 'true' &&
          !tooltip.closest(HARD_SKIP_SELECTOR)
        ) {
          fixedAttributes(tooltip, allowed)
          fixedText(tooltip, allowed)
        }
      }
    }
    if (valid && header && copy) {
      for (const button of header.children) {
        if (button.localName !== 'button') continue
        const action = button.getAttribute('data-telemetry-action')
        if (action === 'copilot.code_block.toggle_wrap') control(button, new Set(['Wrap', 'Unwrap']))
        else if (action === 'copilot.code_block.open_code_insights') control(button, new Set(['Code insights']))
      }
      const copyLabels = new Set(['Copy code', 'Copied!'])
      for (const button of copy.children) {
        if (button.localName === 'button' && button.className.includes('copyButton__')) control(button, copyLabels)
      }
      // CopyToClipboardIconButton 的只读播报节点；不匹配任意消息或生成内容。
      if ([...copy.children].some(child => child.localName === 'button' && child.className.includes('copyButton__'))) {
        for (const announcement of copy.children) {
          if (
            announcement.localName === 'span' &&
            announcement.className.includes('prc-VisuallyHidden-VisuallyHidden-') &&
            announcement.children.length === 1 &&
            announcement.firstElementChild?.localName === 'div' &&
            !announcement.closest(HARD_SKIP_SELECTOR)
          )
            fixedText(announcement.firstElementChild, new Set(['Copied!']))
        }
      }
    }
    if (previous) {
      for (const node of previous.texts) {
        if (texts.has(node)) continue
        bilingual.forget(node)
        translatedValues.delete(node)
        records.restoreText(node)
      }
      for (const element of previous.attributes) {
        if (!attributes.has(element)) records.restoreAttributes(element, codeBlockUiAttributes)
      }
    }
    if (valid) copilotCodeBlocks.set(figure, { texts, attributes })
    else copilotCodeBlocks.delete(figure)
  }

  function translateCopilotCodeBlocks(scope: Element): void {
    if (!pages.includes('copilot') || scope.closest(HARD_SKIP_SELECTOR)) return
    const containing = scope.closest('figure[aria-labelledby]')
    if (containing) translateCopilotCodeBlock(containing)
    for (const figure of scope.querySelectorAll('figure[aria-labelledby]')) translateCopilotCodeBlock(figure)
  }

  function isRunnerRegistrationPage(): boolean {
    return (
      (pages.includes('repo-settings') || pages.includes('enterprise') || pages.includes('org-settings')) &&
      /^\/[^/]+\/[^/]+\/settings\/actions\/runners\/new\/?$/.test(host.location.pathname)
    )
  }

  /** 注册步骤是复制行前独立的 span + br。只查该位置的区域词条，绝不遍历复制内容。 */
  function syncRunnerComment(control: Element): void {
    const br = control.parentElement?.previousElementSibling
    const label = br?.localName === 'br' ? br.previousElementSibling : null
    const node = label?.firstChild
    if (!label || !isTextNode(node) || node !== label.lastChild || safeMatches(label, EXIT_SELECTOR)) {
      syncNativeLabel(runnerComments, control, null)
      return
    }
    syncNativeLabel(
      runnerComments,
      control,
      node,
      source => matcher.contextual(source, pages).find(([selector]) => safeMatches(label, selector))?.[1]
    )
  }

  /** 软件包与自托管运行器只翻译固定复制反馈及运行器步骤说明，命令、for 和 value 始终不翻译。 */
  function translatePackageCopyControl(control: Element): void {
    if (control.isConnected && navigationWrites?.has(control)) return
    const code = control.closest('code')
    const feedback = control.nextElementSibling
    const commandId = control.getAttribute('for')
    const command =
      commandId?.startsWith('clipboard-copy-content-') || commandId === 'self-hosted-yaml' ? doc.getElementById(commandId) : null
    const runner =
      isRunnerRegistrationPage() &&
      code !== null &&
      safeMatches(code, 'code.f6.p-0.lh-default') &&
      ((commandId?.startsWith('clipboard-copy-content-') &&
        code.closest('.js-actions-runner-windows-instructions, .js-actions-runner-unix-instructions') !== null) ||
        (commandId === 'self-hosted-yaml' &&
          code.closest('.js-actions-runner-instructions') !== null &&
          command?.childNodes.length === 1 &&
          isTextNode(command.firstChild))) &&
      command?.localName === 'span' &&
      command.parentElement === control
    const packageCommand =
      pages.includes('packages') && /^\/[^/]+\/[^/]+\/pkgs\/[^/]+\/.+/.test(host.location.pathname) && control.hasAttribute('value')
    const valid =
      control.isConnected &&
      (packageCommand || runner) &&
      control.localName === 'clipboard-copy' &&
      control.classList.contains('CopyBlock') &&
      control.getAttribute('data-view-component') === 'true' &&
      control.getAttribute('role') === 'button' &&
      code !== null &&
      control.parentElement?.localName === 'span' &&
      control.parentElement.parentElement === code &&
      feedback?.localName === 'div' &&
      feedback.hasAttribute('data-clipboard-copy-feedback') &&
      feedback.getAttribute('aria-live') === 'polite' &&
      code.closest('.markdown-body, .comment-body, ' + EXIT_SELECTOR) === null &&
      (code.parentElement === null || closestSkipped(code.parentElement) === null)
    if (valid && runner) syncRunnerComment(control)
    else if (runnerComments.has(control)) syncNativeLabel(runnerComments, control, null)
    if (!valid) {
      if (packageCopyControls.delete(control)) records.restoreAttributes(control, packageCopyAttributeNames)
      packageCopySources.delete(control)
      return
    }
    for (const name of packageCopyAttributeNames) {
      const current = control.getAttribute(name)
      if (current === null || (navigationWrites?.has(control) && records.ownAttribute(control, name, current))) continue
      const raw = records.attributeSource(control, name, current)
      if (raw === CONTESTED || raw === null) continue
      // 复制组件会缓存译后的反馈并写回标签；只接受本实例生成的译文回流。
      const source = packageCopySources.get(control)?.get(raw) ?? raw
      const allowed = runner ? /^(?:Copy text|Copied!)$/ : /^(?:Copy|Copied!)$/
      const desired = allowed.test(normalizeText(source)) ? (translate(source) ?? source) : source
      if (desired !== current || desired !== source) {
        records.writeAttribute(control, name, current, source, desired)
        if (desired !== source) {
          let generated = packageCopySources.get(control)
          if (!generated) packageCopySources.set(control, (generated = new Map()))
          generated.set(desired, source)
        }
      }
    }
    packageCopyControls.add(control)
  }

  function translatePackageCopyControls(scope: Element): void {
    if (scope.localName === 'clipboard-copy') translatePackageCopyControl(scope)
    if ((!pages.includes('packages') && !isRunnerRegistrationPage()) || scope.closest('.markdown-body, .comment-body, ' + EXIT_SELECTOR))
      return
    for (const control of scope.getElementsByTagName('clipboard-copy')) translatePackageCopyControl(control)
  }

  function translateAttribute(element: Element, name: string, current: string | null): void {
    if (current === null) return
    if (navigationWrites?.has(element) && records.ownAttribute(element, name, current)) return
    const source = records.attributeSource(element, name, current)
    if (source === CONTESTED || source === null) return
    // 其他扩展按英文值选择元素的属性：保持原文（已翻译的还原），不记未翻译
    if (keepsOriginal(element, name, source)) {
      if (current !== source) records.writeAttribute(element, name, current, source, source)
      return
    }
    // 属性规则命中时不查词典、不记未翻译
    const translated = applyAttributeRules(attributeRules, element, name, source) ?? (name === 'href' ? undefined : translate(source))
    if (translated !== undefined || current !== source) {
      records.writeAttribute(element, name, current, source, translated ?? source)
    }
    if (translated === undefined && name !== 'href') noteAttributeMiss(element, name, source)
  }

  /**
   * 非按钮 input 的 value：只按属性规则改写（规则只作用于带 disabled 属性的 input，见 attribute-rules），
   * 不查词典、不记未翻译；没有规则命中（含不再禁用）时还原原文
   */
  function syncInputValue(element: Element): void {
    const current = element.getAttribute('value')
    const source = records.attributeSource(element, 'value', current)
    if (source === CONTESTED || source === null) return
    const desired = applyAttributeRules(attributeRules, element, 'value', source) ?? source
    if (desired !== current || desired !== source) records.writeAttribute(element, 'value', current, source, desired)
  }

  /** 非按钮 input 需要 syncInputValue：当前页面有 value 规则，或 value 是此前写入的 */
  function tracksInputValue(element: Element): boolean {
    return attributeRules.has('value') || records.translatedNames(element).includes('value')
  }

  /**
   * 镜像文字属性随元素文字同步（在文字处理之后调用）：
   * 属性原文与直接子文本的原文相同时才处理；写入属性原文的译文，与当前文字不一致时保持当前文字对应的值。
   * 不计入未翻译收集。
   */
  function syncMirror(element: Element): void {
    const texts = childTexts(element)
    const sources: string[] = []
    for (const node of texts) {
      const source = sourceOf(node)
      if (source === CONTESTED) return
      sources.push(source)
    }
    const textSource = normalizeText(sources.join(''))
    const shown = normalizeText(texts.map(node => (records.ownText(node) ? (translatedValues.get(node) ?? node.data) : node.data)).join(''))
    for (const name of MIRROR_ATTRIBUTES) {
      const current = element.getAttribute(name)
      if (current === null) continue
      const source = records.attributeSource(element, name, current)
      if (source === CONTESTED || source === null || normalizeText(source) !== textSource) continue
      const translated = translate(source)
      let desired: string | undefined
      if (translated !== undefined && normalizeText(translated) === shown) desired = translated
      else if (textSource === shown) desired = source
      if (desired !== undefined && (desired !== current || desired !== source)) {
        records.writeAttribute(element, name, current, source, desired)
      }
    }
  }

  /** 强制设置属性（时间元素的 lang / prefix / hour-cycle）；replace 由原值得出新值 */
  function forceAttribute(element: Element, name: string, replace: (source: string | null) => string): void {
    const current = element.getAttribute(name)
    const source = records.attributeSource(element, name, current)
    if (source === CONTESTED) return
    records.writeAttribute(element, name, current, source, replace(source))
  }

  /** relative-time 前缀：缺省为 "on"，中文下会显示成「on 2022年3月8日」，置空；其余（如 "Today at "）查词典 */
  function timePrefix(element: Element, source: string | null): string {
    if (source === null || !source.trim() || source.trim().toLowerCase() === 'on') return ''
    const translated = translate(source)
    if (translated === undefined) noteAttributeMiss(element, 'prefix', source)
    return translated ?? source
  }

  /** 后备文本只有在原生组件尚未建立 shadowRoot 时可见；仅记录本分支实际写入的日期。 */
  const timeFallbackNodes = new WeakMap<Element, readonly Text[]>()
  const timeFallbackRefs = new Set<WeakRef<Element>>()
  const timeFallbackRefOf = new WeakMap<Element, WeakRef<Element>>()

  function restoreTimeFallback(element: Element): void {
    const reference = timeFallbackRefOf.get(element)
    if (reference) timeFallbackRefs.delete(reference)
    timeFallbackRefOf.delete(element)
    const nodes = timeFallbackNodes.get(element)
    if (!nodes) return
    for (const node of nodes) {
      bilingual.forget(node)
      translatedValues.delete(node)
      records.restoreText(node)
    }
    timeFallbackNodes.delete(element)
  }

  /** 后备日期可按 UTC、本地或显式继承的时区显示，但不能覆盖与真实时刻无关的业务日期。 */
  function matchesTimeFallbackDate(time: number, year: number, month: number, day: number, timeZone: string | undefined): boolean {
    const value = new Date(time)
    if (
      (value.getUTCFullYear() === year && value.getUTCMonth() === month && value.getUTCDate() === day) ||
      (value.getFullYear() === year && value.getMonth() === month && value.getDate() === day)
    )
      return true
    if (!timeZone) return false
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(time)
      return (
        Number(parts.find(part => part.type === 'year')?.value) === year &&
        Number(parts.find(part => part.type === 'month')?.value) === month + 1 &&
        Number(parts.find(part => part.type === 'day')?.value) === day
      )
    } catch {
      return false
    }
  }

  function translateTimeFallback(element: Element): void {
    const datetime = element.getAttribute('datetime')
    const time = Date.parse(datetime ?? '')
    if ((element.shadowRoot && element.isConnected) || element.children.length > 0 || (datetime !== null && !Number.isFinite(time))) {
      restoreTimeFallback(element)
      return
    }
    const nodes = childTexts(element)
    const previous = timeFallbackNodes.get(element)
    if (previous && (previous.length !== nodes.length || previous.some((node, index) => node !== nodes[index]))) {
      restoreTimeFallback(element)
    }
    const sources = nodes.map(sourceOf)
    if (sources.includes(CONTESTED)) return
    const originals = sources as string[]
    const source = originals.join('')
    const normalized = normalizeText(source)
    const affixes = timeAffixes.get(element)
    const relative = datetime !== null && TIME_FALLBACK_RELATIVE_RE.test(normalized)
    const date = TIME_FALLBACK_DATE_RE.exec(affixes ? normalized.replace(TIME_FALLBACK_CLOCK_RE, '') : normalized)
    const month = date ? TIME_FALLBACK_MONTHS.indexOf(date[1]!.slice(0, 3)) : -1
    const parsed = date ? new Date(Date.UTC(Number(date[3]), month, Number(date[2]))) : null
    const timeZone = element.closest('[time-zone]')?.getAttribute('time-zone') || undefined
    if (
      !relative &&
      (!date ||
        parsed?.getUTCFullYear() !== Number(date[3]) ||
        parsed.getUTCMonth() !== month ||
        parsed.getUTCDate() !== Number(date[2]) ||
        (datetime !== null && !matchesTimeFallbackDate(time, Number(date[3]), month, Number(date[2]), timeZone)))
    ) {
      restoreTimeFallback(element)
      return
    }
    // 复用现有日期词条；不能把 Warning 等任意业务文字当作时间元素的后备内容翻译。
    // 缺少 datetime 的服务器分页项仍是语义明确的时间标签；保留它提供的完整日期，不凭空构造具体时刻。
    const translated =
      datetime !== null && features.timeFormat
        ? formatTime(features.timeFormat, time, { lang: timeLang, timeZone })
        : affixes
          ? (translate(normalized) ?? normalized)
          : translate(source)
    if (translated === undefined) {
      restoreTimeFallback(element)
      return
    }
    // 时间保持单语，与组件升级后的原生渲染一致；仍逐段记录原文，供关闭时间本地化时还原。
    nodes.forEach((node, index) => {
      const value = index === 0 ? (affixes?.before ?? '') + translated + (affixes?.after ?? '') : ''
      bilingual.forget(node)
      translatedValues.set(node, value)
      records.writeText(node, originals[index]!, fitting.fit(node, value))
    })
    if (!timeFallbackNodes.has(element)) {
      const reference = new WeakRef(element)
      timeFallbackRefs.add(reference)
      timeFallbackRefOf.set(element, reference)
    }
    timeFallbackNodes.set(element, nodes)
  }

  /** 每批只重判译过的后备时间，不扫描新增代码行；断连时先还原，避免稍后插入保护区时残留译文。 */
  function restoreTrackedTimeFallbacks(all = false): void {
    for (const reference of timeFallbackRefs) {
      const element = reference.deref()
      if (!element) timeFallbackRefs.delete(reference)
      else if (all || !element.isConnected || isSkippedElement(element)) restoreTime(element)
    }
  }

  /** 组件延迟升级后只保留原生可见渲染，隐藏的 light DOM 恢复页面自己的后备原文。 */
  function restoreUpgradedTimeFallback(event: Event): void {
    const target = event.composedPath()[0] as Node | undefined
    if (target?.nodeType !== ELEMENT_NODE) return
    const element = target as Element
    if (!TIME_TAGS.has(element.localName) || !element.shadowRoot) return
    restoreTimeFallback(element)
    if (awaitingTime.delete(element) && features.translateTime && element.shadowRoot.textContent?.trim()) {
      timeOrder.note(element)
      timeOrder.flush()
    }
  }

  /** 还原时间元素的 lang、prefix、hour-cycle 与改写过的 title */
  function restoreTime(element: Element): void {
    restoreTimeFallback(element)
    records.restoreAttributes(element, TIME_ATTRIBUTES)
    timeText.restore(element)
  }

  /** 元素按哪个 lang 渲染：自身或最近祖先的 lang（与元素一致，不分大小写） */
  function rendersInTimeLang(element: Element): boolean {
    return (element.closest('[lang]')?.getAttribute('lang') ?? '').toLowerCase() === timeLang.toLowerCase()
  }

  /** 翻译语言的默认小时制；取不到时为 undefined，不设 hour-cycle */
  function timeHourCycle(): string | undefined {
    if (!hourCycles.has(timeLang)) hourCycles.set(timeLang, defaultHourCycle(timeLang))
    return hourCycles.get(timeLang)
  }

  /** 元素按哪种小时制渲染：自身或最近祖先、<html> 的 hour-cycle，都没有（或不认可）时按浏览器默认（与元素的取法一致） */
  function hourCycleOf(element: Element): string {
    const value = element.closest('[hour-cycle]')?.getAttribute('hour-cycle') || doc.documentElement.getAttribute('hour-cycle')
    if (value && HOUR_CYCLES.has(value)) return value
    browserHourCycle ??= defaultHourCycle([]) ?? 'h23'
    return browserHourCycle
  }

  function processTime(element: Element): void {
    timeOrder.note(element)
    if (!features.translateTime) {
      restoreTime(element)
      return
    }
    const cycle = timeHourCycle()
    const langMatches = rendersInTimeLang(element)
    const unchanged = langMatches && (cycle === undefined || hourCycleOf(element) === cycle)
    // lang 或小时制将要变化（页面自设了别的中文 lang、切换了翻译语言、浏览器默认小时制与翻译语言不同等）：
    // 按原来的 lang、小时制生成或改写的 title 元素当作自定义值保留，先移除，元素按新的设置重新生成，渲染后在事件中补空格
    if (!unchanged) timeText.reset(element)
    forceAttribute(element, 'lang', () => timeLang)
    if (cycle !== undefined) forceAttribute(element, 'hour-cycle', () => cycle)
    if (element.localName === 'relative-time') {
      forceAttribute(element, 'prefix', source => timePrefix(element, source))
    }
    if (element.getAttribute('lang') !== timeLang) return
    // 原本就按 timeLang 与其小时制渲染时元素不会重新渲染：当前文字与 title 立即补空格
    if (unchanged) timeText.sync(element)
    // 只有小时制要变：元素重新渲染，但相对时间的文字不变，title 是页面自定义值时也不变，不会派发事件；
    // 文字先补空格（元素渲染时发现文字不同会写回并派发事件，事件中再补），title 留给渲染后的事件
    else if (langMatches) timeText.syncText(element)
    translateTimeFallback(element)
  }

  // ---------- 遍历 ----------

  /** 判断元素并处理其属性；返回 FILTER_REJECT 表示跳过子树 */
  function inspect(element: Element, mode: WalkMode): number {
    const localName = element.localName
    if (localName === 'div' && (element.classList.contains('markdown-body') || element.classList.contains('comment-body')))
      refreshCollapsedCodeHiddenLineLabels([element])
    if (localName === 'figure') translateCopilotCodeBlock(element)
    const attributes = element.attributes
    let ignored = tagMatches(ignore, element, localName)
    let found: string[] | undefined
    let mirrored = false
    for (let i = 0; i < attributes.length; i++) {
      const attribute = attributes[i]!
      const name = attribute.name
      if (!ignored && attributeMatches(ignore, element, name, attribute.value)) ignored = true
      if (TRANSLATABLE.has(name) || (name === 'href' && attributeRules.has(name))) (found ??= []).push(name, attribute.value)
      else if (MIRROR.has(name)) mirrored = true
    }
    const nativeMarkdownUi = ignored && isNativeMarkdownUi(element)
    if (nativeMarkdownUi) nativeMarkdownBlocks.add(element)
    if (
      ignored &&
      !isFixedUiCodeLabel(element) &&
      !isFixedActionsLabel(element) &&
      !isFixedNotificationFilterLabel(element) &&
      !isHostedRunnerHeading(element) &&
      !nativeMarkdownUi
    ) {
      if (mode === 'retranslate') restoreSubtree(element)
      applyRootRules(element)
      const placeholder = placeholderNode(element)
      if (placeholder) translatePlaceholder(placeholder)
      translateScanningTitle(element)
      translatePullCheckTitle(element)
      translateEditorPlaceholders(element)
      // 正文里的表单空字段照常翻译
      if (safeMatches(element, FORM_BODY_SELECTOR)) translateFormBlanks(element)
      if (element.classList.contains('markdown-body-short')) refreshHovercardFormBlanks([element])
      // 遍历走到的忽略区域根都是最外层的：命中标签区域时其中的默认标签照常翻译
      if (labelsEnabled && elementMatches(labelIndex, element)) translateLabelRoot(element)
      rejectedPending?.push(element)
      return FILTER_REJECT
    }
    if (TIME_TAGS.has(localName)) {
      processTime(element)
      return FILTER_REJECT
    }
    if (found) {
      for (let i = 0; i < found.length; i += 2) translateAttribute(element, found[i]!, found[i + 1]!)
    }
    if (localName === 'input') {
      translateAutoCheckValidity(element as HTMLInputElement)
      if (isButtonInput(element)) translateAttribute(element, 'value', element.getAttribute('value'))
      else if (tracksInputValue(element)) syncInputValue(element)
    }
    if (mirrored && mirrorPending && isMirrorElement(element)) mirrorPending.push(element)
    if (SKIP_TAGS.has(localName) && !isReleasedTag(element) && !isFixedUiCodeLabel(element)) {
      translatePackageCopyControls(element)
      return FILTER_REJECT
    }
    // 整句可能从链接槽位开始：先判定宿主，槽位内的译文才会继承整句的悬停方式。
    if (bilingualHere()) inline.rejudge(element)
    return FILTER_ACCEPT
  }

  /**
   * 遍历 root 及其中被跳过的重新进入区域；inSkipped 为 true 时 root 位于跳过区域内，只遍历后者。
   * 只在遍历中被拒的忽略区域里查找；遍历重新进入区域时再被拒的区域追加在后面，一并查找。
   */
  function walk(root: Element, mode: WalkMode, inSkipped = false): void {
    collecting(mode, () => {
      if (inSkipped) walkReentries(root, mode)
      else walkTree(root, mode)
    })
  }

  /**
   * 执行遍历：遍历到的镜像文字元素、被拒的忽略区域在结束后统一处理。
   * 已在遍历中时（遍历中重新遍历合并区域）并入外层，由外层统一处理
   */
  function collecting(mode: WalkMode, task: () => void): void {
    if (mirrorPending !== null) {
      task()
      return
    }
    const mirrors: Element[] = []
    const rejected: Element[] = []
    mirrorPending = mirrors
    rejectedPending = rejected
    try {
      task()
      for (let i = 0; i < rejected.length; i++) walkReentries(rejected[i]!, mode)
    } finally {
      mirrorPending = null
      rejectedPending = null
    }
    for (const element of mirrors) syncMirror(element)
  }

  /**
   * 遍历 scope 内的重新进入区域。scope 为被拒的忽略区域，或位于跳过区域内的变动根节点（自身不是重新进入区域）。
   * 容器自身或其在 scope 内的祖先是重新进入区域时跳过：其子元素随该区域遍历，或在该区域内被拒的区域里另行查找。
   */
  function walkReentries(scope: Element, mode: WalkMode): void {
    translateCopilotCodeBlocks(scope)
    refreshIssueKeywordTooltips([scope])
    refreshMarkdownCopyControls([scope])
    refreshMarkdownClampControls([scope])
    refreshDashboardReleaseReadMore([scope])
    refreshActionsAnnotationLabels([scope])
    refreshDiffReactionLabels([scope])
    refreshMarkdownUiLabels([scope])
    if (!scope.firstElementChild) return
    // 安全扫描的警报块在 .js-file-line-container 内，与代码行相邻；只找语义明确的 aside。
    if (pages.includes('security')) {
      const scanning = new Set<Element>()
      // 代码表格里的诊断 aside 只在非正文容器中重入；正文里仅查找有扫描时间线语义的块。
      if (!safeMatches(scope, SCANNING_HARD_SKIP_SELECTOR)) {
        for (const target of scope.getElementsByClassName(SCANNING_REENTRY_CLASS)) {
          scanning.add(target)
        }
        // 数据流弹窗省略警报 aside 的类名，但仍保留直接子诊断消息的语义类。
        for (const message of scope.getElementsByClassName('cs-message')) {
          if (message.parentElement) scanning.add(message.parentElement)
        }
      }
      for (const timeline of scope.querySelectorAll(SCANNING_TIMELINE_SELECTOR)) scanning.add(timeline)
      for (const target of scanning) {
        if (isReentry(target, true) && !hasReentryWithin(target.parentElement!, scope)) walkTree(target, mode)
      }
    }
    // scope 自身是纯代码容器、显式退出标记等时，其中的区域都不能重新进入
    if (safeMatches(scope, HARD_SKIP_SELECTOR)) return
    if (pages.includes('issues')) {
      for (const tooltip of scope.querySelectorAll('span[data-component="Tooltip"][popover]')) {
        if (isSubIssueNativeControl(tooltip)) walkTree(tooltip, mode)
      }
      for (const status of scope.querySelectorAll(SUB_ISSUE_STATUS_SELECTOR)) {
        if (isSubIssueNativeControl(status)) walkTree(status, mode)
      }
    }
    if (pages.includes('packages')) {
      for (const badge of scope.querySelectorAll('span.Label[data-view-component]')) {
        if (isPackageVersionBadge(badge)) walkTree(badge, mode)
      }
    }
    if (isCheckSummaryPage()) {
      for (const fragment of scope.querySelectorAll('h2.f3, .ml-0 > p, .ml-0 > h3')) {
        if (isPullCheckSummaryFragment(fragment)) walkTree(fragment, mode)
      }
    }
    const targets: Element[] = []
    const collect = (container: Element): void => {
      if (hasReentryWithin(container, scope)) return
      for (let child = container.firstElementChild; child; child = child.nextElementSibling) {
        if (isReentryHere(child)) targets.push(child)
      }
    }
    if (scope.classList.contains(REENTRY_CONTAINER_CLASS)) collect(scope)
    for (const container of scope.getElementsByClassName(REENTRY_CONTAINER_CLASS)) collect(container)
    for (const target of targets) walkTree(target, mode)
  }

  /** 遍历 root：位于合并区域内时先按区域处理（见 handleMerge） */
  function walkTree(root: Element, mode: WalkMode): void {
    const region = handleMerge(root, mode)
    if (region === null || !releasedRegions.has(region)) {
      walkSubtree(root, mode, region)
      return
    }
    // 所在区域本轮已重新遍历：根已随区域处理。根在区域内被拒的忽略区域里（其中的重新进入区域）时，
    // 该忽略区域可能已查找过，照常遍历（同一轮重复处理结果不变）
    if (ignoredBetween(root, region)) walkSubtree(root, mode, null)
  }

  /** root 与包含它的 region 之间（都不含）有无命中忽略规则的元素 */
  function ignoredBetween(root: Element, region: Element): boolean {
    if (root === region) return false
    for (let current = root.parentElement; current && current !== region; current = current.parentElement) {
      if (elementMatches(ignore, current)) return true
    }
    return false
  }

  /** 遍历 root 的子树；merged 为已整段处理的合并区域，其中的文字不再组成文本组 */
  function walkSubtree(root: Element, mode: WalkMode, merged: Element | null): void {
    if (inspect(root, mode) === FILTER_REJECT) return
    /** 当前所在的合并区域：其中的文字已整段处理，不再组成文本组 */
    let merging = merged
    let run: Text[] = []
    /** 当前文本组紧跟在同一父元素下的 kbd 之后 */
    let runAfterKbd = false
    /** 最近经过的元素：按文档顺序，它之后、下一个元素之前的文本与它相邻（中间只可能隔注释） */
    let lastElement = null as Element | null
    const flush = (next: Element | null): void => {
      if (run.length === 0) return
      const current = run
      run = []
      processRun(current, runAfterKbd || (isKbd(next) && next.parentNode === current[0]!.parentNode))
    }
    const filter = (node: Node): number => {
      if (node.nodeType === TEXT_NODE) return FILTER_ACCEPT
      const element = node as Element
      flush(element)
      lastElement = element
      const result = inspect(element, mode)
      if (
        result === FILTER_ACCEPT &&
        mergeIndex.selector &&
        !merging?.contains(element) &&
        elementMatches(mergeIndex, element) &&
        enterMerge(element)
      ) {
        merging = element
      }
      return result
    }
    const walker = doc.createTreeWalker(root, SHOW_ELEMENT | SHOW_TEXT, filter)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType !== TEXT_NODE || merging?.contains(node)) continue
      if (run.length > 0 && run[0]!.parentNode !== node.parentNode) flush(null)
      if (run.length === 0) runAfterKbd = isKbd(lastElement) && lastElement.parentNode === node.parentNode
      run.push(node as Text)
    }
    flush(null)
  }

  function walkDocument(mode: WalkMode): void {
    const root = doc.documentElement
    if (!root) return
    beginRound()
    for (const control of [...packageCopyControls]) translatePackageCopyControl(control)
    for (const control of [...markdownCopyControls]) translateMarkdownCopyControl(control)
    for (const control of [...markdownClampControls.keys()]) translateMarkdownClampControl(control)
    rejudgeContextualNodes()
    walk(root, mode)
    for (const figure of [...copilotCodeBlocks.keys()]) translateCopilotCodeBlock(figure)
    refreshAuditDetails([root])
    refreshProjectViews([root])
    refreshAutoCheckValidity()
    refreshDiscussionAdminIdentities([root])
    refreshActionsAnnotationLabels([])
    refreshDiffReactionLabels([])
    refreshHovercardFormBlanks([])
    refreshIssueKeywordTooltips([])
    refreshSearchResultHeadings([root])
    refreshRulesetRefFilters([root])
    refreshAdvisoryAuthorLabels([root])
    refreshDashboardReleaseReadMore([root])
    refreshMarkdownUiLabels([])
    endRound()
  }

  function restoreElement(element: Element): void {
    if (navigationWrites?.has(element)) return
    records.restoreAttributes(element)
    if (TIME_TAGS.has(element.localName)) {
      timeOrder.changed(element)
      timeText.restore(element)
    }
  }

  /** 不论忽略规则，还原子树内全部记录 */
  function restoreSubtree(root: Element): void {
    restoreElement(root)
    const walker = doc.createTreeWalker(root, SHOW_ELEMENT | SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === TEXT_NODE) {
        // 目标忽略规则可能因旧屏的 spinner 或属性变化而命中；只保留旧屏仍由本实例拥有的译文。
        if (preserveNavigationText(node as Text)) continue
        bilingual.forget(node as Text)
        translatedValues.delete(node as Text)
        records.restoreText(node as Text)
      } else restoreElement(node as Element)
    }
  }

  // ---------- 标题 ----------

  function syncTitle(): void {
    const title = titleElement(doc)
    if (!title) return
    const texts = childTexts(title)
    if (texts.length === 0) return
    const sources = texts.map(node => records.textSource(node))
    if (sources.includes(CONTESTED)) return
    const originals = sources as string[]
    const normalized = normalizeText(originals.join(''))
    const translated = features.translateTitle
      ? translateTitleText(normalized, segment => matcher.translate(segment, pages), host.location.pathname, host.location.hostname)
      : normalized
    const changed = translated !== normalized
    texts.forEach((node, i) => {
      records.writeText(node, originals[i]!, !changed ? originals[i]! : i === 0 ? translated : '')
    })
  }

  // ---------- 变动 ----------

  function processMutations(mutations: readonly MutationRecord[]): void {
    const roots = new Set<Element>()
    const seeds = new Set<Node>()
    const changed = new Map<Element, Set<string>>()
    /** 有子节点被移除的父节点：孤立标点的语境可能随之消失 */
    const removedFrom = new Set<Node>()
    /** 有子节点插入的父节点：紧贴包着标点的 span 插入的元素不产生种子，孤立标点的位置可能随之改变 */
    const addedTo = new Set<Node>()
    /** 子节点有增删的元素：依赖子节点的忽略规则（:has()）可能随之命中 */
    const reshaped = new Set<Element>()
    /** 文字被页面改写的文本节点所在的元素 */
    const rewritten = new Set<Element>()
    /** 按行内句重判的宿主（见 rejudgeHosts） */
    const hosts = new Set<Element>()
    const addSeed = (node: Node | null): void => {
      // 增删的节点紧邻 kbd：kbd 所在片段的组成变了，整句重算（见 seedAnchor）
      if (isRunNode(node) || isKbd(node)) seeds.add(node)
    }
    const addHost = (element: Element | null): void => {
      if (element !== null) hosts.add(element)
    }
    // 图表重绘有时只更新完整 title，原先的可见缩写节点也需要重新取日期。
    const seedChartDate = (target: Node): void => {
      const element = target.nodeType === ELEMENT_NODE ? (target as Element) : target.parentElement
      if (element?.localName !== 'title') return
      const label = element.parentElement
      if (label === null) return
      for (const text of childTexts(label)) if (chartDateTitle(text) === element) seeds.add(text)
    }
    for (const mutation of mutations) {
      if (mutation.type === 'childList') {
        seedChartDate(mutation.target)
        if (mutation.target.nodeType === ELEMENT_NODE) reshaped.add(mutation.target as Element)
        if (mutation.addedNodes.length > 0) addedTo.add(mutation.target)
        for (const node of mutation.addedNodes) {
          if (node.nodeType === ELEMENT_NODE) {
            roots.add(node as Element)
            // 插入元素会把原来的文本组拆开
            addSeed(node.previousSibling)
            addSeed(node.nextSibling)
          } else if (isTextNode(node)) {
            seeds.add(node)
          }
        }
        // 移除节点可能把两段文本合成一组
        if (mutation.removedNodes.length > 0) {
          addSeed(mutation.previousSibling)
          addSeed(mutation.nextSibling)
          removedFrom.add(mutation.target)
        }
      } else if (mutation.type === 'characterData') {
        const target = mutation.target
        if (!isTextNode(target) || records.ownText(target)) continue
        seedChartDate(target)
        seeds.add(target)
        if (target.parentElement) rewritten.add(target.parentElement)
      } else if (mutation.attributeName) {
        const element = mutation.target as Element
        const name = mutation.attributeName
        // disabled 只对需要 syncInputValue 的 input 有意义；其余元素（按钮等）频繁切换，不计入变动
        if (name === 'disabled' && !(isInputValueChange(element, name) && tracksInputValue(element))) continue
        if (records.ownAttribute(element, name, element.getAttribute(name))) continue
        const names = changed.get(element)
        if (names) names.add(name)
        else changed.set(element, new Set([name]))
      }
    }
    for (const element of reshaped) timeOrder.changed(element)
    for (const element of rewritten) timeOrder.changed(element)
    for (const element of changed.keys()) timeOrder.changed(element)
    // 增删节点、页面改动属性后，忽略规则的命中可能变化（文字改写不影响）
    if (reshaped.size > 0 || changed.size > 0) timePositions.invalidate()
    // 在处理前判断（处理时记下新的槽位标记）
    for (const element of reshaped) {
      // 子节点有增删的行内句宿主：槽位数可能变了
      addHost(inline.sentenceHost(element))
      // 子节点有增删的槽位：标记（数字 / 非数字）可能变了
      addHost(inline.slotHost(element))
    }
    // 文字被改写的槽位：同上
    for (const element of rewritten) addHost(inline.slotHost(element))
    beginRound()
    for (const parent of removedFrom) {
      inline.noteChildren(parent)
      fitting.touch(parent)
    }
    for (const parent of addedTo) inline.noteChildren(parent)
    for (const root of roots) fitting.touch(root)
    processRoots(roots)
    processSeeds(seeds, roots)
    rejudgeHosts(hosts, roots)
    processReshapedMerges(reshaped)
    processAttributeChanges(changed, roots)
    for (const element of reshaped) {
      if (!element.isConnected) continue
      restoreStructural(element)
      if (TIME_TAGS.has(element.localName) && !isSkippedElement(element)) processTime(element)
      // 诊断消息可能晚于 aside 的标题/按钮插入；:has() 此时才使整块具备重入资格。
      if (pages.includes('security') && element.localName === 'aside' && isReentry(element, true)) walkTree(element, 'translate')
    }
    refreshNativeMarkdownUi([...changed.keys(), ...reshaped, ...rewritten])
    refreshHostedRunnerHeadings([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    for (const element of changed.keys()) translateCopilotCodeBlocks(element)
    for (const element of reshaped) translateCopilotCodeBlocks(element)
    for (const figure of [...copilotCodeBlocks.keys()]) translateCopilotCodeBlock(figure)
    refreshAuditDetails([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshProjectViews([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshAutoCheckValidity()
    refreshDependabotCheckSummaries([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshDiscussionAdminIdentities([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshSubIssueNativeControls([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshMarkdownCopyControls([...roots, ...changed.keys(), ...reshaped])
    refreshMarkdownClampControls([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshCollapsedCodeHiddenLineLabelsFromMutations(mutations)
    refreshActionsAnnotationLabels([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshDiffReactionLabels([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshHovercardFormBlanks([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshIssueKeywordTooltips([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshSearchResultHeadings([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshRulesetRefFilters([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshAdvisoryAuthorLabels([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshDashboardReleaseReadMore([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    refreshMarkdownUiLabels([...roots, ...changed.keys(), ...reshaped, ...rewritten])
    endRound(removedFrom.size > 0 ? roots : undefined)
  }

  /**
   * 子节点有增删的合并区域（含区域内的后代元素）：增删的节点两侧可能没有文本，不会产生种子。
   * 按 handleMerge 整段重算，或重新遍历之前整段写入过、现在不能合并或未命中的区域
   */
  function processReshapedMerges(reshaped: ReadonlySet<Element>): void {
    if (!mergeIndex.selector) return
    for (const element of reshaped) {
      if (!element.isConnected || closestMerge(element) === null || insideSkipped(element)) continue
      const region = handleMerge(element, 'translate')
      if (region !== null) fitting.touch(region)
    }
  }

  /** 变动根节点所在位置，按父元素判断 */
  function parentState(parent: Element, roots: ReadonlySet<Element>): ParentState {
    if (isCovered(parent, roots)) return 'covered'
    if (!insideSkipped(parent)) return 'open'
    if (!parent.closest(HARD_SKIP_SELECTOR)) return 'search'
    return pages.includes('security') && !parent.closest(SCANNING_HARD_SKIP_SELECTOR) ? 'search' : 'closed'
  }

  function processRoots(roots: ReadonlySet<Element>): void {
    rejudgeContextualNodes()
    for (const tooltip of [...subIssueNativeControls]) {
      if (!tooltip.isConnected || !isSubIssueNativeControl(tooltip)) {
        restoreSubtree(tooltip)
        forgetWithin(tooltip)
        subIssueNativeControls.delete(tooltip)
      }
    }
    for (const control of [...packageCopyControls]) translatePackageCopyControl(control)
    for (const control of [...markdownCopyControls]) translateMarkdownCopyControl(control)
    for (const control of [...markdownClampControls.keys()]) translateMarkdownClampControl(control)
    restoreTrackedTimeFallbacks()
    for (const placeholder of [...editorPlaceholders]) translateEditorPlaceholder(placeholder)
    for (const fragment of [...pullCheckSummaryFragments]) {
      if (!fragment.isConnected || !isPullCheckSummaryFragment(fragment)) {
        restoreSubtree(fragment)
        forgetWithin(fragment)
        pullCheckSummaryFragments.delete(fragment)
      }
    }
    // 外链在摘要正文外，移入用户内容或失去原生检查容器时也必须恢复。
    for (const link of [...dependabotCheckLinks]) {
      if (
        !link.isConnected ||
        !isCheckSummaryPage() ||
        !link.closest('.js-selected-check-run') ||
        link.closest('.markdown-body, .comment-body, ' + HARD_SKIP_SELECTOR)
      ) {
        restoreSubtree(link)
        forgetWithin(link)
        dependabotCheckLinks.delete(link)
      }
    }
    // GitHub 可复用同一节点；移入正文或不再是固定徽标时还原原文。
    for (const badge of [...packageVersionBadges]) {
      if (!badge.isConnected || !isPackageVersionBadge(badge)) {
        restoreSubtree(badge)
        forgetWithin(badge)
        packageVersionBadges.delete(badge)
      }
    }
    // 只重判本实例译过的少量检查标题；不为代码区追加的每一行查找祖先或扫描子树。
    for (const heading of [...pullCheckTitleNodes.keys()]) {
      if (!heading.isConnected || !pages.includes('pulls')) pullCheckTitleNodes.delete(heading)
      else translatePullCheckTitle(heading)
    }
    // 同一批变动常向同一父元素插入大量节点（代码视图虚拟滚动的行、差异行）：按父元素缓存判断
    const states = new Map<Element, ParentState>()
    const stateOf = (parent: Element): ParentState => {
      let state = states.get(parent)
      if (state === undefined) states.set(parent, (state = parentState(parent, roots)))
      return state
    }
    /** 本批已按标签区域判断过的父元素 */
    const labelParents = new Set<Element>()
    /** 本批判断过的父元素是否在正文里 */
    const formParents = new Map<Element, boolean>()
    const inFormBody = (parent: Element): boolean => {
      let inside = formParents.get(parent)
      if (inside === undefined) formParents.set(parent, (inside = closestOf(parent, FORM_BODY_SELECTOR) !== null))
      return inside
    }
    for (const root of roots) {
      if (!root.isConnected) continue
      const parent = root.parentElement
      const state = parent ? stateOf(parent) : 'open'
      if (state === 'open') walk(root, 'translate')
      else if (state === 'closed') {
        translateEditorPlaceholders(root)
        translatePackageCopyControls(root)
      }
      // 插入跳过区域内的只遍历其中的重新进入区域（经典视图的模板克隆、React 门户、正文整体替换）；
      // 根节点自身是重新进入区域时照常遍历
      else if (state === 'search' && parent !== null) {
        walk(root, 'translate', !isReentryHere(root))
        translateScanningTitle(root)
        translatePullCheckTitle(root)
        // 经典评论框预览区：脚本用 innerHTML 换上的占位段落；赞助等级说明里换上的占位列表、列表项
        const region = placeholderRegionOf(root)
        if (region !== root) translateRegionPlaceholder(region)
        // 正文整体替换（React 重渲染正文的 HTML）：其中的表单空字段
        if (inFormBody(parent)) translateFormBlanks(root)
        // 标签区域里换上的元素（React 换掉令牌里的文字元素、标签页的标签链接里换上新令牌）：按所在的标签区域根判断
        if (!labelParents.has(parent)) {
          labelParents.add(parent)
          translateLabelsAt(parent)
        }
      }
    }
  }

  /** 文本组是否可能需要处理：含英文、区域词条或写入记录，或只有空白（全角标点旁的间距，见 fit.ts） */
  function runNeedsWork(run: readonly Text[]): boolean {
    return (
      run.some(
        node =>
          LATIN_RE.test(node.data) ||
          BILLING_LOCAL_MONTH_RE.test(node.data) ||
          records.hasText(node) ||
          (matcher.hasContextual(pages) && matcher.contextual(node.data, pages).length > 0)
      ) || SPACE_ONLY_RE.test(run.map(node => node.data).join(''))
    )
  }

  /** kbd 内的文字变化、kbd 旁增删节点：改由 kbd 所在片段中的文本定位（见 kbdNeighbor） */
  function seedAnchor(seed: Node): Node | null {
    if (isKbd(seed)) return kbdNeighbor(seed)
    const parent = seed.parentNode
    return isKbd(parent) ? kbdNeighbor(parent) : seed
  }

  function processSeeds(seeds: ReadonlySet<Node>, roots: ReadonlySet<Element>): void {
    const heads = new Set<Text>()
    for (const seed of seeds) {
      const node = seed.isConnected ? seedAnchor(seed) : null
      const parent = node?.parentNode
      if (!node || parent?.nodeType !== ELEMENT_NODE) continue
      const element = parent as Element
      const run = textRun(node)
      const head = run[0]
      if (!head || heads.has(head)) continue
      heads.add(head)
      // kbd 文字变化、kbd 旁增删节点时，片段中的文本可能只有空白，仍要整句重算；可能是行内句宿主时整句重算
      // （整句写入时不留记录的段，如原样写入的「.」、保持原文的空白，被改写后也要重算）
      const work = node !== seed || runNeedsWork(run) || inline.maybeSentence(element)
      // 不含字母、没有记录、不只有空白的文字变化：在合并区域内（整段可能因此命中）或有孤立标点时才处理
      if (!work && !mergeIndex.selector && !run.some(inline.isPunctNode)) continue
      if (roots.size > 0 && isCovered(element, roots)) continue
      if (insideSkipped(element)) {
        if (TIME_TAGS.has(element.localName) && !isSkippedElement(element)) processTime(element)
        translateScanningTitle(element)
        translatePullCheckTitle(element)
        translateEditorPlaceholder(element)
        // 文字在经典评论框预览区的段落里、赞助等级说明的列表项里时按所在区域判断
        translateRegionPlaceholder(placeholderRegionOf(element))
        // 文字在正文的表单空字段里时照常翻译
        translateFormBlank(element)
        // 文字在标签区域里时按所在的标签区域根判断
        translateLabelsAt(element)
        continue
      }
      fitting.touch(element)
      const region = handleMerge(element, 'translate')
      if (region !== null) {
        fitting.touch(region)
        continue
      }
      if (!work) {
        inline.notePunct(run)
        continue
      }
      processRun(run)
      if (isMirrorElement(element)) syncMirror(element)
    }
  }

  /**
   * 按行内句重判的宿主（子节点有增删、槽位的标记变了）：之前按整句写入、或按当前文字预判命中时整句重算；
   * 否则其中的文字没变，不处理（见 inline.rejudge）
   */
  function rejudgeHosts(hosts: ReadonlySet<Element>, roots: ReadonlySet<Element>): void {
    for (const element of hosts) {
      if (!element.isConnected || (roots.size > 0 && isCovered(element, roots)) || insideSkipped(element)) continue
      const region = handleMerge(element, 'translate')
      if (region !== null) {
        fitting.touch(region)
        continue
      }
      if (!inline.rejudge(element)) continue
      fitting.touch(element)
      if (isMirrorElement(element)) syncMirror(element)
    }
  }

  /** 变动的属性中需要处理的名称；时间元素只看 lang / prefix / hour-cycle */
  function relevantAttributes(element: Element, names: ReadonlySet<string>): readonly string[] {
    const localName = element.localName
    if (TIME_TAGS.has(localName)) return TIME_ATTRIBUTES.some(name => names.has(name)) ? TIME_ATTRIBUTES : []
    return [...names].filter(
      name =>
        TRANSLATABLE.has(name) ||
        (name === 'value' && localName === 'input' && isButtonInput(element)) ||
        (isInputValueChange(element, name) && tracksInputValue(element)) ||
        (MIRROR.has(name) && isMirrorElement(element))
    )
  }

  /**
   * 单个元素（属性变动、时间开关切换）的位置：位于跳过区域内且自身不是重新进入区域（inside）、
   * 自身命中忽略规则（root）、照常处理（open）。
   * 不能改为 insideSkipped(element)：时间元素自身就是跳过标签
   */
  function elementState(element: Element): 'inside' | 'root' | 'open' {
    const parent = element.parentElement
    if (parent !== null && insideSkipped(parent) && !isReentryHere(element)) return 'inside'
    return elementMatches(ignore, element) && !isNativeMarkdownUi(element) ? 'root' : 'open'
  }

  function isSkippedElement(element: Element): boolean {
    return elementState(element) !== 'open'
  }

  /** 忽略区域根元素自身的属性：只按属性规则改写（没有命中时保持原文），不查词典、不记未翻译 */
  function applyRootRules(element: Element): void {
    for (const name of attributeRules.keys()) {
      const current = element.getAttribute(name)
      if (current === null) continue
      if (navigationWrites?.has(element) && records.ownAttribute(element, name, current)) continue
      const source = records.attributeSource(element, name, current)
      if (source === CONTESTED || source === null) continue
      const desired = applyAttributeRules(attributeRules, element, name, source) ?? source
      if (desired !== current || desired !== source) records.writeAttribute(element, name, current, source, desired)
    }
  }

  /** 元素自身命中忽略规则，且不在其他跳过区域内（遍历时会走到它的位置） */
  function isOuterIgnoredRoot(element: Element): boolean {
    const parent = element.parentElement
    return elementMatches(ignore, element) && (parent === null || !insideSkipped(parent))
  }

  /**
   * 占位区域根（自身不是退出标记）里的占位文本节点，且是写过译文的节点或占位原文；否则 null。占位区域根包括：
   * 预览窗格（PLACEHOLDER_SELECTOR），节点是其中唯一的文本节点；经典评论框预览区（CLASSIC_PREVIEW_SELECTOR），
   * 节点是其中唯一段落里的文本节点（见 soleParagraph）；赞助等级说明（PLACEHOLDER_LIST_SELECTOR），
   * 节点是其中唯一列表项里的文本节点（见 soleListItem）；议题空描述里唯一的原生帮助 span（见 soleDescriptionHint）。
   * 先做不查选择器的判断：忽略区域里的变动种子都会走到这里
   */
  function placeholderNode(region: Element): Text | null {
    const templateHint = issueTemplateHintNode(region)
    if (templateHint) return templateHint
    const first = region.firstChild
    let node: Node | null | undefined
    let selector: string
    const meaningful = region.children.length === 0 ? childTexts(region).filter(text => NON_SPACE_RE.test(text.data)) : []
    if (first !== null && ((first === region.lastChild && isTextNode(first)) || meaningful.length === 1)) {
      // React 在占位值前插入空白文字与注释，例如 <span> <!-- -->Auto</span>。
      node = meaningful[0] ?? first
      selector = PLACEHOLDER_SELECTOR
    } else {
      const paragraph = soleParagraph(region)
      const description = soleDescriptionHint(region)
      node = (paragraph ?? soleListItem(region) ?? description)?.firstChild
      selector = paragraph ? CLASSIC_PREVIEW_SELECTOR : description ? ISSUE_DESCRIPTION_HINT_SELECTOR : PLACEHOLDER_LIST_SELECTOR
    }
    if (!isTextNode(node)) return null
    // 写过译文的节点按记录判断（解析器在译文后追加的文字由 sourceOf 识别），没有记录时看当前文字
    if (
      !records.hasText(node) &&
      !PLACEHOLDER_TEXTS.has(normalizeText(node.data)) &&
      !isAdvisoryDescriptionHint(node, node.data) &&
      !isIssueDescriptionHint(node, node.data)
    )
      return null
    return safeMatches(region, selector) && !safeMatches(region, EXIT_SELECTOR) ? node : null
  }

  /** 变动所在的占位区域根（自身命中忽略规则、不在其他跳过区域内）：其中的占位文字照常翻译 */
  function translateRegionPlaceholder(region: Element): void {
    const placeholder = placeholderNode(region)
    if (placeholder && isOuterIgnoredRoot(region)) translatePlaceholder(placeholder)
  }

  /** 占位区域里只有占位文字（PLACEHOLDER_TEXTS）时照常翻译；其余内容仍不处理，也不记未翻译 */
  function translatePlaceholder(node: Text): void {
    const source = sourceOf(node)
    if (source === CONTESTED) return
    if (isIssueTemplateContentHint(node, source)) {
      applyText(node, source, false)
      return
    }
    const region = node.parentElement?.parentElement
    const advisory = region && safeMatches(region, ADVISORY_DESCRIPTION_HINT_SELECTOR)
    const description = region && safeMatches(region, ISSUE_DESCRIPTION_HINT_SELECTOR) && soleDescriptionHint(region) === node.parentElement
    if (
      description
        ? !isIssueDescriptionHint(node, source)
        : advisory
          ? !isAdvisoryDescriptionHint(node, source)
          : !PLACEHOLDER_TEXTS.has(normalizeText(source))
    )
      return
    applyText(node, source, false)
    if (description) contextualNodes.add(node)
  }

  function isIssueDescriptionHint(node: Text, source: string): boolean {
    const hint = node.parentElement
    const region = hint?.parentElement
    return (
      pages.includes('issues') &&
      /^No description provided\.?$/.test(normalizeText(source)) &&
      !!region &&
      soleDescriptionHint(region) === hint &&
      safeMatches(region, ISSUE_DESCRIPTION_HINT_SELECTOR) &&
      !safeMatches(region, EXIT_SELECTOR)
    )
  }

  /** 模板编辑器空预览的原生提示；有用户 Markdown、其他节点或退出标记时不放行。 */
  function issueTemplateHintNode(region: Element): Text | null {
    if (
      !pages.includes('issues') ||
      !/^\/[^/]+\/[^/]+\/issues\/templates\/edit\/?$/.test(host.location.pathname) ||
      !safeMatches(region, 'form.js-template-form .preview-section > .comment-body.markdown-body') ||
      safeMatches(region, EXIT_SELECTOR)
    )
      return null
    const preview = region.firstElementChild
    const hint = preview?.firstElementChild
    if (
      !preview ||
      preview !== region.lastElementChild ||
      !safeMatches(preview, 'div.js-template-content-preview') ||
      !hint ||
      hint !== preview.lastElementChild ||
      !safeMatches(hint, 'span.color-fg-muted') ||
      preview.closest(EXIT_SELECTOR) ||
      hint.closest(EXIT_SELECTOR)
    )
      return null
    for (const [container, child] of [
      [region, preview],
      [preview, hint]
    ] as const) {
      for (const sibling of container.childNodes) {
        if (sibling !== child && !(isTextNode(sibling) && !NON_SPACE_RE.test(sibling.data))) return null
      }
    }
    const node = withSoleText(hint)?.firstChild
    return isTextNode(node) && normalizeText(records.peekText(node)) === 'No template content.' ? node : null
  }

  function isIssueTemplateContentHint(node: Text, source: string): boolean {
    const region = node.parentElement?.parentElement?.parentElement
    return normalizeText(source) === 'No template content.' && !!region && issueTemplateHintNode(region) === node
  }

  /** 新建公告表单的固定帮助段落；相同原文出现在作者正文或别的表单时不放行。 */
  function isAdvisoryDescriptionHint(node: Text, source: string): boolean {
    if (!pages.includes('security') || !/^\/[^/]+\/[^/]+\/security\/advisories\/new\/?$/.test(host.location.pathname)) return false
    const paragraph = node.parentElement
    const region = paragraph?.parentElement
    return (
      !!region &&
      soleParagraph(region) === paragraph &&
      !safeMatches(region, EXIT_SELECTOR) &&
      safeMatches(region, ADVISORY_DESCRIPTION_HINT_SELECTOR) &&
      ADVISORY_DESCRIPTION_HINTS[region.id] === normalizeText(source)
    )
  }

  // ---------- 表单空字段 ----------

  /**
   * 正文里的表单空字段（见 ignore 的 FORM_BLANK_TEXTS）照常翻译，不记未翻译。写过译文的节点按记录判断，
   * 没有记录时看当前文字；段落在跳过标签、退出标记、纯代码容器里时不处理（正文自身是忽略区域，不算）
   */
  function translateFormBlank(em: Element): void {
    const node = formBlankNode(em)
    if (node === null || (!records.hasText(node) && !FORM_BLANK_TEXTS.has(normalizeText(node.data)))) return
    const paragraph = em.parentElement!
    if (closestOf(paragraph, FORM_BODY_SELECTOR) === null || closestOf(paragraph, HARD_SKIP_SELECTOR) !== null) return
    const source = sourceOf(node)
    if (source === CONTESTED || !FORM_BLANK_TEXTS.has(normalizeText(source))) return
    applyText(node, source, false)
  }

  /** root 自身或其中的表单空字段 */
  function translateFormBlanks(root: Element): void {
    if (root.localName === 'em') translateFormBlank(root)
    else for (const em of root.getElementsByTagName('em')) translateFormBlank(em)
  }

  // ---------- 标签区域 ----------

  /** 创建弹窗同一容器也显示单个标签；至少有两个圆点时才能把文字当作多标签摘要拆分。 */
  function summaryPartOf(region: Element): 'name' | 'summary' {
    const picker = region.parentElement?.parentElement
    const dots = picker?.querySelector('[class*="labelDotsContainer__"], [class*="LabelDots-module_"][class*="_labelDotsContainer"]')
    return dots && dots.childElementCount > 1 ? 'summary' : 'name'
  }

  /**
   * 标签区域里逐层的包装元素：不是跳过标签、时间元素；命中忽略规则的只能是标签区域（标签页的标签链接里套着标签令牌），
   * 且不是退出标记
   */
  function isLabelWrapper(element: Element): boolean {
    const name = element.localName
    if (SKIP_TAGS.has(name) || TIME_TAGS.has(name)) return false
    if (!elementMatches(ignore, element)) return true
    return elementMatches(labelIndex, element) && !safeMatches(element, EXIT_SELECTOR)
  }

  /**
   * 标签区域里的那段文字：区域里只有一段文字（只有空白的文字、注释、只有图标的元素不计，见 isIconOnly），
   * 可以套在逐层只有一个元素的包装里（span.css-truncate-target、令牌的文字元素，见 isLabelWrapper）；否则 null
   */
  function labelTextOf(region: Element): Text | null {
    let element = region
    for (let depth = 0; depth < MAX_LABEL_DEPTH; depth++) {
      let only: ChildNode | null = null
      for (let child = element.firstChild; child; child = child.nextSibling) {
        if (isTextNode(child)) {
          if (!NON_SPACE_RE.test(child.data)) continue
        } else if (child.nodeType !== ELEMENT_NODE || isIconOnly(child as Element)) continue
        if (only !== null) return null
        only = child
      }
      if (only === null) return null
      if (isTextNode(only)) return only
      if (!isLabelWrapper(only as Element)) return null
      element = only as Element
    }
    return null
  }

  /** region 与区域根之间（含 region，不含根）的元素都能做包装（见 isLabelWrapper） */
  function labelPathOpen(region: Element, root: Element): boolean {
    for (let current: Element | null = region; current !== null && current !== root; current = current.parentElement) {
      if (!isLabelWrapper(current)) return false
    }
    return true
  }

  /** 搜索高亮可把一个名称拆成多个节点；整段查名称表，避免把自定义名称的一部分译出。 */
  function translateFilterSuggestion(root: Element): boolean {
    if (!safeMatches(root, LABEL_SUGGESTION_NAME_SELECTOR + ', ' + ISSUE_TYPE_SUGGESTION_NAME_SELECTOR)) return false
    for (const child of root.querySelectorAll('*')) {
      if (!['span', 'mark', 'b', 'strong', 'em'].includes(child.localName) || !isLabelWrapper(child)) {
        restoreSubtree(root)
        return true
      }
    }
    const nodes: Text[] = []
    const walker = doc.createTreeWalker(root, SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) nodes.push(node as Text)
    const sources = nodes.map(sourceOf)
    if (sources.includes(CONTESTED)) return true
    const originals = sources as string[]
    const source = originals.join('')
    const part = elementMatches(typeIndex, root) ? 'type' : 'name'
    // Type 限定符也包含条目种类；它们只在筛选建议中放行，不加入组织默认类型名称表。
    const translated =
      part === 'type' && ['Issue', 'Pull Request'].includes(normalizeText(source))
        ? translate(source)
        : matcher.translateLabel(source, part)
    nodes.forEach((node, index) => {
      if (translated === undefined) restoreSource(node, originals[index]!)
      else if (index === 0) writeTranslation(node, originals[index]!, translated, { hoverSource: source, host: root })
      else {
        contextualNodes.delete(node)
        bilingual.forget(node)
        translatedValues.set(node, '')
        records.writeText(node, originals[index]!, '')
      }
    })
    return true
  }

  /**
   * 标签区域根（最外层的忽略区域根，命中标签区域）：根自身是退出标记时不处理。根里只有一段文字（见 labelTextOf）时按根处理，
   * 否则按根里的各个标签区域处理（贡献页的 span.IssueLabel 里是标签链接与说明两段）；根里写过标签译文、现在不是
   * 标签文字的节点（区域变成多段：追加了文字、表情）写回原文
   */
  function translateLabelRoot(root: Element): void {
    if (safeMatches(root, EXIT_SELECTOR)) return
    if (translateFilterSuggestion(root)) return
    // 摘要与已选类型的原生悬浮提示和正文共用名称表，不查普通词条。
    const part = elementMatches(summaryIndex, root) ? summaryPartOf(root) : elementMatches(typeIndex, root) ? 'type' : undefined
    const current = part ? root.getAttribute('title') : null
    if (part && current !== null) {
      const source = records.attributeSource(root, 'title', current)
      if (source !== CONTESTED && source !== null) {
        const desired = matcher.translateLabel(source, part) ?? source
        if (desired !== current || desired !== source) records.writeAttribute(root, 'title', current, source, desired)
      }
    }
    const sole = labelTextOf(root)
    if (sole !== null) {
      translateLabelText(sole)
      return
    }
    const texts = new Set<Text>()
    if (root.firstElementChild !== null) {
      let regions: NodeListOf<Element> | undefined
      try {
        regions = root.querySelectorAll(LABEL_SELECTOR)
      } catch {
        regions = undefined
      }
      for (const region of regions ?? []) {
        const node = labelPathOpen(region, root) ? labelTextOf(region) : null
        if (node !== null) texts.add(node)
      }
    }
    const walker = doc.createTreeWalker(root, SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!texts.has(node as Text) && records.ownText(node as Text)) records.restoreText(node as Text)
    }
    for (const node of texts) translateLabelText(node)
  }

  /**
   * 标签区域里的文字按所在的最内层标签区域匹配：说明区域（LABEL_DESCRIPTION_SELECTORS）查说明表与标签正则，
   * 星标列表名称区域（LIST_NAME_SELECTORS）查预置名称表，议题类型名称区域（ISSUE_TYPE_NAME_SELECTORS）查默认类型名称表，
   * 其余（名称区域）查名称表。贡献页的经典标签根里，标签链接是名称区域、提示是说明区域
   */
  function labelPartOf(node: Text): LabelPart {
    let region = node.parentElement
    while (region !== null && !elementMatches(labelIndex, region)) region = region.parentElement
    if (region === null) return 'name'
    if (elementMatches(descriptionIndex, region)) return 'description'
    if (elementMatches(summaryIndex, region)) return summaryPartOf(region)
    if (elementMatches(typeIndex, region)) return 'type'
    return elementMatches(listIndex, region) ? 'list' : 'name'
  }

  /** 文字整段是名称表、说明表（含标签正则）、预置列表名表或默认类型名称表的原文 */
  function isLabelText(text: string): boolean {
    return (
      matcher.translateLabel(text, 'name') !== undefined ||
      matcher.translateLabel(text, 'summary') !== undefined ||
      matcher.translateLabel(text, 'description') !== undefined ||
      matcher.translateLabel(text, 'list') !== undefined ||
      matcher.translateLabel(text, 'type') !== undefined
    )
  }

  /**
   * 标签区域里的那段文字：整段命中所在区域（名称、说明或星标列表名，见 labelPartOf）的表或标签正则时写入译文；
   * 不命中时写回原文（写过译文、原文后来变了，或解析器在译文后追加了文字）。不记未翻译
   */
  function translateLabelText(node: Text): void {
    // 讨论自动补全里的作者、类别可与默认标签或状态同名。只读取原生说明确定类型，不改查询值。
    const discussionSuggestion = pages.includes('discussions')
      ? node.parentElement?.closest('#discussions-search-combobox-results [data-type="filter-item"]')
      : null
    const suggestionKind = discussionSuggestion
      ? /, autocomplete this (label|state|category)$/.exec(discussionSuggestion.getAttribute('aria-label') ?? '')?.[1]
      : undefined
    const stateTranslation =
      suggestionKind === 'state' || suggestionKind === 'category'
        ? matcher.contextual(records.peekText(node), pages).find(([selector]) => node.parentElement?.closest(selector))?.[1]
        : undefined
    // 公告数据库使用 IssueLabel 渲染官方状态，普通仓库中的同名自定义标签仍只查默认标签表。
    const advisoryStatus =
      /^\/advisories(?:\/|$)/.test(host.location.pathname) &&
      Boolean(node.parentElement?.closest('.IssueLabel')) &&
      ['Unreviewed', 'withdrawn'].includes(normalizeText(records.peekText(node)))
    // 没有记录时只看当前文字，名称、说明、列表名都不命中就不取原文（取原文有副作用，见 sourceOf），也不判断区域种类
    if (!records.hasText(node) && !advisoryStatus && stateTranslation === undefined && !isLabelText(node.data)) return
    const part = labelPartOf(node)
    let source = sourceOf(node)
    if (source === CONTESTED) {
      // 与页面脚本互相覆盖（当前不是自身写入）时不处理。解析器在译文后只追加了符号、标点时，记录已改为追加后的原文、
      // 显示保持译文加追加部分（见 records.ts）：按追加后的原文判断，不再是默认标签时写回原文，不留半译的标签
      if (!records.ownText(node)) return
      source = records.peekText(node)
    }
    const translated = discussionSuggestion
      ? suggestionKind === 'label'
        ? matcher.translateLabel(source, 'name')
        : stateTranslation
      : advisoryStatus && part === 'name'
        ? translate(source)
        : matcher.translateLabel(source, part)
    if (translated === undefined) restoreSource(node, source)
    else {
      writeTranslation(node, source, translated)
    }
  }

  /**
   * element 所在的标签区域根：element 自身或祖先中最外层的标签区域，且它是最外层的忽略区域根（不在其他跳过区域内）；
   * 否则 null。只沿标签区域向上找：嵌在其他忽略区域里的标签区域不处理（同遍历）
   */
  function labelRootOf(element: Element): Element | null {
    let root = closestOf(element, LABEL_SELECTOR)
    if (root === null) return null
    for (
      let outer = root.parentElement && closestOf(root.parentElement, LABEL_SELECTOR);
      outer;
      outer = outer.parentElement && closestOf(outer.parentElement, LABEL_SELECTOR)
    ) {
      root = outer
    }
    return isOuterIgnoredRoot(root) ? root : null
  }

  /** 变动所在的标签区域根（见 labelRootOf）：其中的默认标签照常翻译 */
  function translateLabelsAt(element: Element): void {
    if (!labelsEnabled) return
    const root = labelRootOf(element)
    if (root !== null) translateLabelRoot(root)
  }

  // ---------- 项目默认视图 ----------

  // 默认视图名位于用户内容忽略区域，只翻译原生导航标签中的预置名称与默认编号名称。
  const projectViewSelector = '#memex-root a[data-view-navigation-tab][role="tab"]'
  const projectViewNodes = new Map<Element, Text>()
  function refreshProjectViews(elements: Iterable<Element>): void {
    if (!pages.includes('projects') && projectViewNodes.size === 0) return
    const tabs = new Set(projectViewNodes.keys())
    for (const element of elements) {
      const tab = element.closest(projectViewSelector)
      if (tab) tabs.add(tab)
      for (const child of element.querySelectorAll(projectViewSelector)) tabs.add(child)
    }
    for (const tab of tabs) {
      const previous = projectViewNodes.get(tab)
      const label = tab.querySelector('[class*="viewNameText__"]')
      const node = label && labelTextOf(label)
      const source = node && sourceOf(node)
      const allowed =
        pages.includes('projects') &&
        tab.isConnected &&
        isOuterIgnoredRoot(tab) &&
        node &&
        source !== CONTESTED &&
        source !== null &&
        (['Table', 'Board', 'Roadmap'].includes(normalizeText(source)) || /^View \d+$/.test(normalizeText(source)))
      const translated = allowed ? translate(source) : undefined
      if (previous && (previous !== node || translated === undefined)) records.restoreText(previous)
      if (node && allowed && translated !== undefined) {
        writeTranslation(node, source, translated)
        projectViewNodes.set(tab, node)
        const current = tab.getAttribute('title')
        const title = records.attributeSource(tab, 'title', current)
        if (current !== null && typeof title === 'string' && normalizeText(title) === normalizeText(source)) {
          records.writeAttribute(tab, 'title', current, title, translated)
        }
      } else {
        records.restoreAttributes(tab, ['title'])
        projectViewNodes.delete(tab)
      }
    }
  }

  // ---------- 安全日志详情 ----------

  const auditDetailsTables = new Map<Element, Set<Text>>()
  const auditDetailsSelector = 'table.entry-details-table'
  const auditReviewEfforts = new Set(['high', 'auto', 'unset'])
  /** 同一个原文只在含义明确的字段中作为枚举翻译，权限串、名称和各类 ID 不参与。 */
  const auditDetailsEnums: ReadonlyMap<string, ReadonlySet<string>> = new Map([
    ...[
      'actor_is_bot',
      'organization_upgrade',
      'exempt_administrators',
      'runner_group_allow_public',
      'runner_group_restricted_to_workflows',
      'old_enabled',
      'required',
      'old_required',
      'exclude_cost_center_usage',
      'limited_availability',
      'updated_patterns',
      'updated_github_owned_allowed',
      'updated_verified_allowed',
      'updated_allowed_types',
      'updated_access_policy',
      'workflow_permission_can_approve_pr_value',
      'active',
      'public_project',
      'read_only',
      'remove_existing_unaffiliated_users'
    ].map(key => [key, new Set(['true', 'false'])] as const),
    ['programmatic_access_type', new Set(['personal access tokens (classic)'])],
    ['events', new Set(['installation_target, meta, security_advisory'])],
    ['new_project_base_role', new Set(['none', 'project_reader', 'project_writer', 'project_admin'])],
    ['old_project_base_role', new Set(['none', 'project_reader', 'project_writer', 'project_admin'])],
    ['reason', new Set(['repo_archived'])],
    ['content_type', new Set(['form'])],
    ['owner_type', new Set(['User'])],
    ['custom_pattern_scope', new Set(['repository', 'organization'])],
    ['source', new Set(['mixed'])],
    ['access_level', new Set(['public', 'internal', 'public_and_internal'])],
    ['type', new Set(['custom-pattern-backfill'])],
    ['query_suite', new Set(['default', 'extended'])],
    ['threat_model', new Set(['remote', 'remote_and_local'])],
    ['project_kind', new Set(['MemexProject'])],
    ['team_type', new Set(['enterprise'])],
    ...[
      'new_repo_base_role',
      'new_repo_permission',
      'old_permissions',
      'old_repo_base_role',
      'old_repo_permission',
      'old_permission',
      'permission'
    ].map(key => [key, new Set(['read', 'write', 'admin', 'maintain', 'triage', 'moderate', 'none', 'true', 'false'])] as const),
    ['actor_type', new Set(['user'])],
    ['ruleset_source_type', new Set(['Repository'])],
    ['ruleset_enforcement', new Set(['disabled', 'active', 'evaluate'])],
    ['repository_selection', new Set(['all', 'selected'])],
    ['new_policy', new Set(['all', 'selected'])],
    ['default_workflow_permissions_value', new Set(['read', 'write'])],
    ['visibility', new Set(['public', 'private', 'internal'])],
    ['previous_visibility', new Set(['public', 'private', 'internal'])],
    ['property_type', new Set(['repository'])],
    ['runner_group_name', new Set(['Default'])],
    ['enablement', new Set(['business'])],
    ['public_repo', new Set(['true', 'false'])],
    ['alert_enabled', new Set(['true', 'false'])],
    ['operation_type', new Set(['access', 'authentication', 'create', 'modify', 'remove', 'restore', 'transfer'])],
    ['status', new Set(['success'])],
    ['target_type', new Set(['Repo', 'CustomerResource', 'repository'])],
    ['budget_limit_type', new Set(['PreventFurtherUsage'])],
    ['pricing_target_type', new Set(['ProductPricing', 'BundlePricing'])],
    ['enforcement', new Set(['none'])],
    ['default_for_new_private_repos', new Set(['true', 'false'])],
    ['default_for_new_public_repos', new Set(['true', 'false'])],
    ['security_configuration_code_scanning', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_code_scanning_delegated_alert_dismissal', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_code_security_sku_enabled', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_dependabot_alerts', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_dependabot_delegated_alert_dismissal', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_dependabot_security_updates', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_dependency_graph', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_dependency_graph_autosubmit_action', new Set(['none', 'enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_enable_ghas', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_private_vulnerability_reporting', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_secret_protection_sku_enabled', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_secret_scanning', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_secret_scanning_delegated_alert_dismissal', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_secret_scanning_delegated_bypass', new Set(['none', 'enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_secret_scanning_extended_metadata', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_secret_scanning_generic_secrets', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    [
      'security_configuration_secret_scanning_generic_secrets_push_protection',
      new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])
    ],
    ['security_configuration_secret_scanning_non_provider_patterns', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_secret_scanning_push_protection', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])],
    ['security_configuration_secret_scanning_validity_checks', new Set(['enabled', 'disabled', 'not_set', 'true', 'false'])]
  ])

  function isAuditLogPage(): boolean {
    return (
      (pages.includes('settings') && /^\/settings\/security-log\/?$/.test(host.location.pathname)) ||
      (pages.includes('org-settings') &&
        /^\/(?:(?:organizations|enterprises)\/[^/]+\/settings|orgs\/[^/]+(?:\/settings)?)\/audit-log\/?$/.test(host.location.pathname))
    )
  }

  /** 整表仍属忽略区域，只给原生两列表格中的字段名和白名单值放行。 */
  function isAuditDetailsTable(table: Element): boolean {
    return (
      table.isConnected &&
      isAuditLogPage() &&
      safeMatches(table, auditDetailsSelector) &&
      !table.closest(HARD_SKIP_SELECTOR) &&
      isOuterIgnoredRoot(table)
    )
  }

  function auditDetailsText(cell: Element): Text | null {
    if (cell.closest(HARD_SKIP_SELECTOR)) return null
    const node = labelTextOf(cell)
    // 链接文字是名称或标识，即使恰好是 true/false 也不按枚举改写。
    return node?.parentElement?.closest('a') ? null : node
  }

  /** 直接查详情区域词条，避免通用短词条把用户名、事件代码或原始 JSON 改写。 */
  function auditDetailsTranslation(source: string, cell: Element): string | undefined {
    return matcher.contextual(source, pages).find(([selector]) => safeMatches(cell, selector))?.[1]
  }

  function translateAuditDetails(table: Element): void {
    const previous = auditDetailsTables.get(table)
    const written = new Set<Text>()
    if (isAuditDetailsTable(table)) {
      // current_value/previous_value 在不同事件中可承载用户数据，审查力度只在该事件中译出。
      const reviewEffortEvent = [...table.querySelectorAll('tr')].some(row => {
        if (row.closest('table') !== table || row.children.length !== 2) return false
        const key = auditDetailsText(row.children[0]!)
        const value = auditDetailsText(row.children[1]!)
        if (key === null || value === null) return false
        const keySource = sourceOf(key)
        const valueSource = sourceOf(value)
        return (
          keySource !== CONTESTED &&
          valueSource !== CONTESTED &&
          keySource.trim() === 'action' &&
          valueSource.trim() === 'copilot.code_review_effort_default_changed'
        )
      })
      const unaffiliatedEvent = [...table.querySelectorAll('tr')].some(row => {
        if (row.closest('table') !== table || row.children.length !== 2) return false
        const key = auditDetailsText(row.children[0]!)
        const value = auditDetailsText(row.children[1]!)
        if (key === null || value === null) return false
        const keySource = sourceOf(key)
        const valueSource = sourceOf(value)
        return (
          keySource !== CONTESTED &&
          valueSource !== CONTESTED &&
          keySource.trim() === 'action' &&
          valueSource.trim() === 'business.update_unaffiliated_users_policy'
        )
      })
      const repositoryCreationEvent = [...table.querySelectorAll('tr')].some(row => {
        if (row.closest('table') !== table || row.children.length !== 2) return false
        const key = auditDetailsText(row.children[0]!)
        const value = auditDetailsText(row.children[1]!)
        if (!key || !value) return false
        const keySource = sourceOf(key),
          valueSource = sourceOf(value)
        return (
          keySource !== CONTESTED &&
          valueSource !== CONTESTED &&
          keySource.trim() === 'action' &&
          valueSource.trim() === 'business.update_member_repository_creation_permission'
        )
      })
      // 议题类型的 enabled 字段是真枚举，其余事件里的同名字段可能是用户原始数据。
      const issueTypeEvent = [...table.querySelectorAll('tr')].some(row => {
        if (row.closest('table') !== table || row.children.length !== 2) return false
        const key = auditDetailsText(row.children[0]!)
        const value = auditDetailsText(row.children[1]!)
        if (!key || !value) return false
        const keySource = sourceOf(key),
          valueSource = sourceOf(value)
        return (
          keySource !== CONTESTED && valueSource !== CONTESTED && keySource.trim() === 'action' && /^issue_type\./.test(valueSource.trim())
        )
      })
      for (const row of table.querySelectorAll('tr')) {
        if (row.closest('table') !== table || row.children.length !== 2) continue
        const header = row.children[0]!
        const value = row.children[1]!
        if (header.localName !== 'th' || value.localName !== 'td') continue
        const keyNode = auditDetailsText(header)
        if (keyNode === null) continue
        const keySource = sourceOf(keyNode)
        if (keySource === CONTESTED) continue
        const keyTranslation = auditDetailsTranslation(keySource, header)
        if (keyTranslation !== undefined) {
          writeTranslation(keyNode, keySource, keyTranslation)
          written.add(keyNode)
        }

        const key = normalizeText(keySource)
        // 字段名先译出；只有议题类型事件才放行同名字段下的布尔值，避免改写原始数据。
        if (key === 'enabled' && !issueTypeEvent) continue
        // 安装、权限与配置事件的列表值是 strong 字段名、纯文本值与 br 组成的多文本单元格。
        // 只处理词典认可的直属字段和白名单值，未知权限及其他字段里的同名文本保持原文。
        if (key === 'permissions' || key === 'old_permissions' || key === 'config') {
          for (const label of value.querySelectorAll(':scope > strong')) {
            const labelNode = auditDetailsText(label)
            const fieldNode = label.nextSibling
            if (!labelNode || fieldNode?.nodeType !== 3) continue
            const labelSource = sourceOf(labelNode)
            const fieldSource = sourceOf(fieldNode as Text)
            if (labelSource === CONTESTED || fieldSource === CONTESTED) continue
            const labelTranslation = auditDetailsTranslation(labelSource, label)
            if (labelTranslation === undefined) continue
            writeTranslation(labelNode, labelSource, labelTranslation)
            written.add(labelNode)
            const fieldValue = normalizeText(fieldSource)
            const translateValue =
              key === 'permissions'
                ? ['read', 'write'].includes(fieldValue)
                : key === 'old_permissions'
                  ? ['true', 'false'].includes(fieldValue)
                  : normalizeText(labelSource) === 'content_type:' && fieldValue === 'form'
            if (translateValue) {
              const fieldTranslation = auditDetailsTranslation(fieldSource, value)
              if (fieldTranslation !== undefined) {
                writeTranslation(fieldNode as Text, fieldSource, fieldTranslation)
                written.add(fieldNode as Text)
              }
            }
          }
          continue
        }
        const node = auditDetailsText(value)
        if (node === null) continue
        // GitHub 用 <em>nil</em> 渲染空值；普通用户名或名称中的 nil 保留原文。
        const nilPlaceholder = node.parentElement?.localName === 'em' && node.parentElement.parentElement === value
        const domainState =
          key === 'state' &&
          [...table.querySelectorAll('tr')].some(row => {
            const keyText = row.children[0] && auditDetailsText(row.children[0])
            const valueText = row.children[1] && auditDetailsText(row.children[1])
            const keyValue = keyText && sourceOf(keyText)
            const valueValue = valueText && sourceOf(valueText)
            return (
              typeof keyValue === 'string' &&
              typeof valueValue === 'string' &&
              keyValue.trim() === 'action' &&
              /^pages_protected_domain\.(create|delete)$/.test(valueValue.trim())
            )
          })
        const enumeration = domainState
          ? new Set(['unverified'])
          : reviewEffortEvent && (key === 'current_value' || key === 'previous_value')
            ? auditReviewEfforts
            : unaffiliatedEvent && (key === 'new_value' || key === 'old_value')
              ? new Set(['stay_in_enterprise', 'remove_from_enterprise'])
              : repositoryCreationEvent && key === 'visibility'
                ? new Set(['public', 'private', 'internal', 'private_internal', 'public_internal', 'public_private', 'all', 'none'])
                : issueTypeEvent && key === 'enabled'
                  ? new Set(['true', 'false'])
                  : auditDetailsEnums.get(key)
        const source = sourceOf(node)
        if (source === CONTESTED) continue
        const normalized = normalizeText(source)
        // 审核日志详情表的布尔值、启用状态与空值占位符不依赖字段名，按值直接匹配。
        const universalEnum =
          normalized === 'true' ||
          normalized === 'false' ||
          normalized === 'none' ||
          normalized === 'nil' ||
          normalized === 'enabled' ||
          normalized === 'disabled'
        const securityConfigurationTimestamp =
          /^security_configuration_(?:created_at|updated_at)$/.test(key) && /^Created on [A-Z][a-z]+ \d{1,2}, \d{4}$/.test(normalized)
        if (!nilPlaceholder && enumeration === undefined && !universalEnum && key !== 'machine_type' && !securityConfigurationTimestamp)
          continue
        let translated: string | undefined
        if (universalEnum || enumeration?.has(normalized)) {
          translated = auditDetailsTranslation(source, value)
        } else if (securityConfigurationTimestamp) {
          translated = matcher.translate(normalized, pages)
        } else if (key === 'machine_type') {
          const spec = /^(\s*)(\d+) cores?, (\d+(?:\.\d+)?) GB RAM, (\d+(?:\.\d+)?) GB storage(\s*)$/.exec(source)
          const template = spec && auditDetailsTranslation('{} cores, {} GB RAM, {} GB storage', value)
          if (spec && template !== undefined && template !== null) {
            let index = 1
            translated = spec[1] + template.replace(/\{\}/g, () => spec[++index]!) + spec[5]
          }
        }
        if (translated !== undefined) {
          writeTranslation(node, source, translated)
          written.add(node)
        }
      }
    }
    // 字段被复用、行被移走或退出翻译区域时，恢复本实例先前写入的单元格。
    for (const node of previous ?? []) {
      if (written.has(node)) continue
      const source = sourceOf(node)
      if (source !== CONTESTED) restoreSource(node, source)
    }
    if (written.size > 0) auditDetailsTables.set(table, written)
    else auditDetailsTables.delete(table)
  }

  /** 动态展开与单元格更新按表重判；其他页面不扫描详情表。 */
  function refreshAuditDetails(elements: Iterable<Element>): void {
    if (!isAuditLogPage() && auditDetailsTables.size === 0) return
    const tables = new Set<Element>()
    for (const [table, nodes] of auditDetailsTables) {
      // 行在原生表之间移动时，先释放旧表记录，避免旧表清理覆盖新表本轮写入的译文。
      for (const node of nodes) {
        if (node.parentElement?.closest('table') === table) continue
        const source = sourceOf(node)
        if (source !== CONTESTED) restoreSource(node, source)
        nodes.delete(node)
      }
      if (!isAuditDetailsTable(table)) tables.add(table)
    }
    for (const element of elements) {
      if (!element.isConnected) continue
      const table = element.closest(auditDetailsSelector)
      if (table) tables.add(table)
      else for (const child of element.querySelectorAll(auditDetailsSelector)) tables.add(child)
    }
    for (const table of tables) translateAuditDetails(table)
  }

  // ---------- 先译后忽略 ----------

  /** 元素上有不是属性规则写入的译文属性 */
  function hasStrayAttributes(element: Element): boolean {
    for (const name of records.translatedNames(element)) {
      const source = records.attributeSource(element, name, element.getAttribute(name))
      if (typeof source !== 'string') return true
      if (applyAttributeRules(attributeRules, element, name, source) === undefined) return true
    }
    return false
  }

  /** 区域内有本引擎的写入：区域根上有不是属性规则写入的译文属性，或后代有写入的文字、属性 */
  function hasRecordsWithin(region: Element): boolean {
    if (hasStrayAttributes(region)) return true
    const walker = doc.createTreeWalker(region, SHOW_ELEMENT | SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const written = node.nodeType === TEXT_NODE ? records.ownText(node as Text) : records.translatedAttributes(node as Element) > 0
      if (written) return true
    }
    return false
  }

  /** 元素自身或祖先中最近的忽略区域（只看忽略规则）；元素位于其中的重新进入区域内时返回 null */
  function ignoredRegion(element: Element): Element | null {
    let region = ignore.selector ? closestOf(element, ignore.selector) : null
    while (region && isNativeMarkdownUi(region)) {
      region = region.parentElement && closestOf(region.parentElement, ignore.selector)
    }
    if (!region) return null
    const reentry = element.closest(REENTRY_SELECTOR)
    return reentry && reentry !== region && region.contains(reentry) && isReentryHere(reentry) ? null : region
  }

  /**
   * 先翻译、后变为忽略的区域（忽略规则依赖子节点或属性，如 :not(:has(…))）：其中有本引擎的写入时按全新遍历的结果还原，
   * 区域根照常按属性规则改写，区域内的重新进入区域照常翻译（本轮此前对其中宿主、合并区域的判断作废，重新判断），
   * 区域在标签区域里时其中的默认标签照常翻译（标签区域根的属性变了也走这里：还原的译文随即写回）；
   * 还原的文字可能是外面包着标点的 span 的语境，区域及其祖先下的孤立标点轮末重算（见 inline.ts）。
   * 位于合并区域内时所在区域随之重算（不能再整段合并；区域内没有写入时同样）
   */
  function restoreIfWritten(region: Element): void {
    if (isNativeMarkdownUi(region)) return
    if (hasRecordsWithin(region)) {
      restoreSubtree(region)
      inline.noteRewritten(region)
      forgetWithin(region)
      applyRootRules(region)
      walk(region, 'translate', true)
      translateScanningTitle(region)
      translatePullCheckTitle(region)
      translateLabelsAt(region)
      fitting.touch(region)
    }
    const parent = region.parentElement
    if (parent === null || closestMerge(parent) === null || insideSkipped(parent)) return
    const merged = handleMerge(parent, 'translate')
    if (merged !== null) fitting.touch(merged)
  }

  /** 区域内的文字已还原、随后重新遍历：区域内宿主、合并区域本轮的判断作废，重新遍历时重新判断 */
  function forgetWithin(region: Element): void {
    inline.forget(region)
    for (const merged of mergedRegions.keys()) if (region.contains(merged)) mergedRegions.delete(merged)
    for (const released of releasedRegions) if (region.contains(released)) releasedRegions.delete(released)
  }

  /** 位于忽略区域内的元素留有译文属性：所在区域是先译后忽略的 */
  function restoreIgnoredRegion(element: Element): void {
    if (!hasStrayAttributes(element)) return
    const region = ignoredRegion(element)
    if (region) restoreIfWritten(region)
  }

  /**
   * 子节点有增删的元素：依赖结构的忽略规则（:has() 等）可能随之命中它自身或祖先。
   * 取最外层命中的祖先检查（嵌套的组：内层加载完成后外层随之命中）。
   * 条件在兄弟或祖先上、命中的区域在变动元素之下时不在此检查，文档解析结束时统一检查一次（见 restoreParsed）
   */
  function restoreStructural(element: Element): void {
    if (!structuralSelector) return
    let outermost: Element | null = null
    for (
      let region = closestOf(element, structuralSelector);
      region;
      region = region.parentElement && closestOf(region.parentElement, structuralSelector)
    ) {
      outermost = region
    }
    if (outermost) restoreIfWritten(outermost)
  }

  /** 区域内新命中忽略规则的部分还原（整段合并的区域不能再合并时）；区域根自身命中时整个区域还原 */
  function restoreIgnoredWithin(region: Element): void {
    if (!ignore.selector) return
    if (elementMatches(ignore, region) && !isNativeMarkdownUi(region)) {
      restoreSubtree(region)
      return
    }
    let found: NodeListOf<Element>
    try {
      found = region.querySelectorAll(ignore.selector)
    } catch {
      return
    }
    for (const element of found) if (!isNativeMarkdownUi(element)) restoreSubtree(element)
  }

  /**
   * 文档解析结束：分块到达期间，依赖结构的忽略规则可能在区域译出之后才命中（条件元素后到）。
   * 全文档按依赖结构的忽略规则查一次，最外层命中且其中有写入的区域还原
   */
  function restoreParsed(): void {
    if (!active || !structuralSelector) return
    flushMutations()
    let regions: NodeListOf<Element>
    try {
      regions = doc.querySelectorAll(structuralSelector)
    } catch {
      return
    }
    beginRound()
    for (const region of regions) {
      const outer = region.parentElement && closestOf(region.parentElement, structuralSelector)
      if (outer === null && region.isConnected) restoreIfWritten(region)
    }
    endRound()
  }

  function processAttributeChanges(changed: ReadonlyMap<Element, ReadonlySet<string>>, roots: ReadonlySet<Element>): void {
    for (const [element, names] of changed) {
      if (!element.isConnected) continue
      // 搜索复用同一行时先撤销旧名称译文，再按新的建议种类判断，避免作者等动态名称残留译文。
      if ((pages.includes('issues') || pages.includes('pulls')) && names.has('aria-label') && safeMatches(element, 'li[role="option"]')) {
        for (const label of element.querySelectorAll(FILTER_SUGGESTION_NAME)) {
          restoreSubtree(label)
          if (!insideSkipped(element)) walkTree(label, 'translate')
        }
      }
      // 讨论搜索复用建议节点时，标签与作者可同名；类型改变后先还原旧标签，再按新结构判断。
      if (
        pages.includes('discussions') &&
        names.has('aria-label') &&
        safeMatches(element, '#discussions-search-combobox-results [data-type="filter-item"]')
      ) {
        for (const label of element.querySelectorAll('.ActionListItem-label')) {
          restoreIfWritten(label)
          walkTree(label, 'translate')
        }
      }
      if (pages.includes('projects') && names.has('aria-label') && safeMatches(element, '#filter-bar-component-results [role="option"]')) {
        for (const label of element.querySelectorAll('[data-component="ActionList.Item.Label"]')) {
          restoreIfWritten(label)
          walkTree(label, 'translate')
        }
      }
      if (element.localName === 'clipboard-copy') translatePackageCopyControl(element)
      // 退出标记变化：元素因此进入忽略区域时还原其中的译文（离开忽略区域不补译）。
      // 元素在同一批里被移动、插入（自身或祖先是变动根节点）时同样要还原：遍历变动根节点时命中忽略规则只拒绝、不还原
      if (EXIT_ATTRIBUTES.some(name => names.has(name))) {
        const region = ignoredRegion(element)
        if (region) restoreIfWritten(region)
        // 标题仍属于受保护区域，退出标记移除时只按其完整标准名称重新判断。
        translateScanningTitle(element)
        translatePullCheckTitle(element)
      }
      if (names.has('href') || names.has('data-action')) translatePullCheckTitle(element)
      if (
        TIME_TAGS.has(element.localName) &&
        !element.shadowRoot &&
        TIME_FALLBACK_ATTRIBUTES.some(name => names.has(name)) &&
        !isSkippedElement(element)
      ) {
        processTime(element)
      }
      if (roots.size > 0 && isCovered(element, roots)) continue
      const relevant = relevantAttributes(element, names)
      if (relevant.length === 0) continue
      const state = elementState(element)
      if (state === 'root') {
        restoreIfWritten(element)
        applyRootRules(element)
        if (labelsEnabled && elementMatches(labelIndex, element)) translateLabelRoot(element)
        continue
      }
      if (state === 'inside') {
        restoreIgnoredRegion(element)
        continue
      }
      if (TIME_TAGS.has(element.localName)) {
        processTime(element)
        continue
      }
      for (const name of relevant) {
        if (isInputValueChange(element, name)) syncInputValue(element)
        else if (!MIRROR.has(name)) translateAttribute(element, name, element.getAttribute(name))
      }
      if (relevant.some(name => MIRROR.has(name))) syncMirror(element)
    }
  }

  function onMutations(mutations: MutationRecord[]): void {
    batches++
    if (!active) return
    // 页面类型变化时已全量重译，本批变动无需再处理
    if (checkLocation() || !active) return
    processMutations(mutations)
    syncTitle()
  }

  /** 立即处理尚未回调的变动 */
  function flushMutations(): void {
    const pending = observer?.takeRecords() ?? []
    if (pending.length > 0) onMutations(pending)
  }

  // ---------- 状态切换 ----------

  /** 只记下已经写入的旧屏节点，不查词典、不修改 DOM */
  function retainNavigationWrites(): void {
    navigationWrites ??= new WeakSet()
    const walker = doc.createTreeWalker(doc, SHOW_ELEMENT | SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === TEXT_NODE ? records.ownText(node as Text) : records.translatedAttributes(node as Element) > 0) {
        navigationWrites.add(node)
      }
    }
  }

  function preserveNavigationText(node: Text): boolean {
    if (!navigationWrites?.has(node)) return false
    if (records.ownText(node)) return true
    // 页面改写了同一个 Text 后，它已是目标屏内容，之后的拼接也应立即重算。
    navigationWrites.delete(node)
    return false
  }

  function retranslate(): void {
    // 语言、词条或双语设置的显式变化仍立即生效，不被导航期间的旧屏保护拦住。
    const retained = navigationWrites
    navigationWrites = null
    try {
      bilingual.reset()
      walkDocument('retranslate')
      syncTitle()
    } finally {
      navigationWrites = retained
    }
  }

  function checkLocation(): boolean {
    if (!active) return false
    const href = host.location.href
    if (href === lastHref) return false
    lastHref = href
    untranslated.startVisit()
    updateCollectHere()
    options.onLocationChange?.(href)
    if (!active) return false
    const next = resolvePages()
    const key = next.join('|')
    if (key === pagesKey) {
      // 同一词典内切换子页时，站点后备标题和应保留的名称也可能变化。
      if (!navigating) syncTitle()
      return false
    }
    pages = next
    pagesKey = key
    compileIgnore()
    if (navigating) {
      retainNavigationWrites()
      pendingPageRefresh = true
      return false
    }
    pendingPageRefresh = false
    retranslate()
    return true
  }

  function processAllTime(): void {
    if (!features.translateTime) {
      // 恢复普通行内句（有些句子包含多个时间和链接），只重判之前实际调整过的宿主。
      beginRound()
      const parents = timeOrder.reset()
      for (const parent of parents) if (parent.isConnected && !insideSkipped(parent)) inline.rejudge(parent)
      endRound()
    }
    for (const element of doc.querySelectorAll(TIME_SELECTOR)) {
      if (!features.translateTime) restoreTime(element)
      else if (!isSkippedElement(element)) processTime(element)
    }
    timeOrder.flush()
  }

  function prepareDetachedTimes(roots: readonly Element[]): void {
    if (!active || !features.translateTime) return
    for (const root of roots) {
      const times = [...(TIME_TAGS.has(root.localName) ? [root] : []), ...root.querySelectorAll(TIME_SELECTOR)]
      for (const element of times) {
        if (element.isConnected || element.hasAttribute('datetime') || isSkippedElement(element)) continue
        processTime(element)
      }
    }
  }

  /** 关闭收集时丢弃待取出的增量，已见过的节点重新计数 */
  function clearUntranslated(): void {
    untranslated.clear()
    textMisses = new WeakMap()
    attributeMisses = new WeakMap()
  }

  function countTranslated(): number {
    const root = doc.documentElement
    if (!root) return 0
    let count = records.translatedAttributes(root)
    const walker = doc.createTreeWalker(root, SHOW_ELEMENT | SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      // 文本组置空的节点不计数：一组只算一次
      if (node.nodeType === TEXT_NODE) count += records.ownText(node as Text) && (node as Text).data !== '' ? 1 : 0
      else count += records.translatedAttributes(node as Element)
    }
    return count
  }

  return {
    get active() {
      return active
    },
    get pages() {
      return active ? pages : resolvePages()
    },
    get features() {
      return features
    },
    get batches() {
      return batches
    },

    start() {
      if (active) return
      active = true
      lastHref = host.location.href
      untranslated.startVisit()
      updateCollectHere()
      pages = resolvePages()
      pagesKey = pages.join('|')
      compileIgnore()
      timeText.attach()
      doc.addEventListener(TIME_UPDATED_EVENT, restoreUpgradedTimeFallback, true)
      doc.addEventListener('auto-check-start', onAutoCheckValidity, true)
      doc.addEventListener('auto-check-error', onAutoCheckValidity, true)
      bilingual.attach()
      walkDocument('translate')
      syncTitle()
      observer = new host.MutationObserver(onMutations)
      observer.observe(doc, OBSERVE_OPTIONS)
      if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', restoreParsed)
      doc.defaultView?.addEventListener('click', onPickedClick)
    },

    stop() {
      if (!active) return
      active = false
      navigating = false
      pendingPageRefresh = false
      navigationWrites = null
      observer?.disconnect()
      observer = null
      timeOrder.reset()
      doc.removeEventListener('DOMContentLoaded', restoreParsed)
      doc.defaultView?.removeEventListener('click', onPickedClick)
      timeText.detach()
      doc.removeEventListener(TIME_UPDATED_EVENT, restoreUpgradedTimeFallback, true)
      doc.removeEventListener('auto-check-start', onAutoCheckValidity, true)
      doc.removeEventListener('auto-check-error', onAutoCheckValidity, true)
      autoCheckValiditySession++
      for (const [input, { source, translated }] of autoCheckValidity) {
        if (input.validationMessage === translated) input.setCustomValidity(source)
      }
      autoCheckValidity.clear()
      bilingual.detach()
      restoreTrackedTimeFallbacks(true)
      timeFallbackRefs.clear()
      const root = doc.documentElement
      if (root) restoreSubtree(root)
      for (const node of contextualNodes) records.restoreText(node)
      for (const node of discussionAdminNodes) records.restoreText(node)
      for (const tooltip of subIssueNativeControls) restoreSubtree(tooltip)
      for (const nodes of auditDetailsTables.values()) for (const node of nodes) records.restoreText(node)
      for (const [tab, node] of projectViewNodes) {
        records.restoreText(node)
        records.restoreAttributes(tab, ['title'])
      }
      for (const placeholder of editorPlaceholders) restoreSubtree(placeholder)
      for (const link of dependabotCheckLinks) restoreSubtree(link)
      for (const control of packageCopyControls) {
        records.restoreAttributes(control, packageCopyAttributeNames)
        packageCopySources.delete(control)
      }
      for (const control of markdownCopyControls) {
        records.restoreAttributes(control, packageCopyAttributeNames)
        markdownCopySources.delete(control)
      }
      for (const keyword of issueKeywordTooltips) records.restoreAttributes(keyword, ['aria-label'])
      for (const [control, node] of markdownClampControls) {
        records.restoreText(node)
        records.restoreAttributes(control, ['aria-label'])
      }
      for (const node of collapsedCodeHiddenLineLabels.values()) records.restoreText(node)
      for (const node of runnerComments.values()) records.restoreText(node)
      for (const node of actionsAnnotationLabels.values()) records.restoreText(node)
      for (const node of hovercardFormBlanks.values()) records.restoreText(node)
      for (const node of diffReactionLabels.values()) records.restoreText(node)
      for (const node of searchResultHeadings.values()) records.restoreText(node)
      for (const node of rulesetRefFilters.values()) records.restoreText(node)
      for (const node of advisoryAuthorLabels.values()) records.restoreText(node)
      for (const node of markdownUiLabels.values()) records.restoreText(node)
      for (const button of diffReactionButtons.values()) records.restoreAttributes(button, ['aria-label'])
      for (const state of copilotCodeBlocks.values()) {
        for (const node of state.texts) {
          bilingual.forget(node)
          records.restoreText(node)
        }
        for (const element of state.attributes) records.restoreAttributes(element, codeBlockUiAttributes)
      }
      records.clear()
      contextualNodes.clear()
      discussionAdminNodes.clear()
      subIssueNativeControls.clear()
      auditDetailsTables.clear()
      projectViewNodes.clear()
      pullCheckTitleNodes.clear()
      pullCheckSummaryFragments.clear()
      dependabotCheckLinks.clear()
      packageVersionBadges.clear()
      nativeMarkdownBlocks.clear()
      editorPlaceholders.clear()
      packageCopyControls.clear()
      runnerComments.clear()
      markdownCopyControls.clear()
      issueKeywordTooltips.clear()
      markdownClampControls.clear()
      collapsedCodeHiddenLineLabels.clear()
      actionsAnnotationLabels.clear()
      hovercardFormBlanks.clear()
      diffReactionLabels.clear()
      diffReactionButtons.clear()
      searchResultHeadings.clear()
      rulesetRefFilters.clear()
      advisoryAuthorLabels.clear()
      dashboardReleaseReadMoreLabels.clear()
      markdownUiLabels.clear()
      copilotCodeBlocks.clear()
      translatedValues = new WeakMap()
      inline.reset()
      fitting.reset()
      mergedOnce = new WeakSet()
    },

    setMatcher(next) {
      matcher = next
      if (!active) return
      compileIgnore()
      retranslate()
    },

    setLocale(next, lang) {
      matcher = next
      timeLang = lang
      if (!active) return
      compileIgnore()
      // 重译时时间元素随遍历换成新的 lang
      retranslate()
    },

    setFeatures(next) {
      const previous = features
      features = { ...features, ...next }
      if (!active) return
      if (
        previous.bilingual !== features.bilingual ||
        previous.bilingualStyle !== features.bilingualStyle ||
        previous.bilingualScopes.join('|') !== features.bilingualScopes.join('|')
      ) {
        retranslate()
      }
      const timeFormatChanged = features.translateTime && previous.timeFormat !== features.timeFormat
      if (previous.translateTime !== features.translateTime || timeFormatChanged) processAllTime()
      if (previous.translateTitle !== features.translateTitle) syncTitle()
      if (previous.collectUntranslated === features.collectUntranslated) return
      if (!features.collectUntranslated) {
        clearUntranslated()
        return
      }
      // 开启时补收当前页面已有文本
      walkDocument('translate')
    },

    checkLocation,

    beginNavigation() {
      if (!active) return
      navigating = true
      // 这些片段按精确路由放行；同页面类型内切换路径也要保留其旧屏译文。
      navigationWrites ??= new WeakSet()
      for (const node of contextualNodes) if (records.ownText(node)) navigationWrites.add(node)
      for (const labels of [
        runnerComments,
        actionsAnnotationLabels,
        diffReactionLabels,
        hovercardFormBlanks,
        searchResultHeadings,
        dashboardReleaseReadMoreLabels,
        markdownUiLabels,
        rulesetRefFilters,
        advisoryAuthorLabels
      ]) {
        for (const node of labels.values()) if (records.ownText(node)) navigationWrites.add(node)
      }
      for (const button of diffReactionButtons.values()) if (records.translatedAttributes(button) > 0) navigationWrites.add(button)
      for (const keyword of issueKeywordTooltips) if (records.translatedAttributes(keyword) > 0) navigationWrites.add(keyword)
      for (const control of packageCopyControls) if (records.translatedAttributes(control) > 0) navigationWrites.add(control)
    },

    endNavigation() {
      if (!active) return
      navigating = false
      navigationWrites = null
      // 重定向、后退或失败回滚后的最终地址可能与等待期间不同。
      const refreshed = checkLocation()
      if (!active) return
      if (pendingPageRefresh && !refreshed) retranslate()
      pendingPageRefresh = false
      flushMutations()
      // 同一页面类型内跨路由不会触发全量重译；换屏结束后仍要重判这些按路径放行的片段。
      beginRound()
      rejudgeContextualNodes()
      refreshActionsAnnotationLabels([])
      refreshDiffReactionLabels([])
      refreshHovercardFormBlanks([])
      refreshIssueKeywordTooltips([])
      refreshSearchResultHeadings([])
      refreshRulesetRefFilters([])
      refreshAdvisoryAuthorLabels([])
      refreshDashboardReleaseReadMore([])
      refreshMarkdownUiLabels([])
      for (const control of [...packageCopyControls]) translatePackageCopyControl(control)
      endRound()
      syncTitle()
    },

    flush: flushMutations,

    prepareDetachedTimes,

    translatedCount() {
      return active ? countTranslated() : 0
    },

    drainUntranslated() {
      return untranslated.drain()
    }
  }
}

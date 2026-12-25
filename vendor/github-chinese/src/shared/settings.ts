import { storage } from 'wxt/utils/storage'
import { sanitizeAccelerateSettings, type AccelerateSettings, type ReleaseAcceleratePosition } from './accelerate-categories'
import { DEFAULT_AUTO_LOAD_SCOPES, sanitizeAutoLoadScopes, type AutoLoadScope } from './auto-load'
import { DEFAULT_BILINGUAL_SCOPES, isBilingualStyle, sanitizeBilingualScopes, type BilingualScope, type BilingualStyle } from './bilingual'
import {
  DEFAULT_FRESHNESS_RANGES,
  DEFAULT_FRESHNESS_SCOPES,
  sanitizeFreshnessRanges,
  sanitizeFreshnessScopes,
  type FreshnessRanges,
  type FreshnessScope
} from './freshness'
import { isPageLocalePreference, isUiLanguagePreference, type PageLocalePreference, type UiLanguagePreference } from './locale'
import { DEFAULT_NEW_TAB_SCOPES, sanitizeNewTabScopes, type NewTabScope } from './new-tab'
import { DEFAULT_CUSTOM_TIME_FORMAT, isTimeFormatMode, sanitizeTimeFormat, type TimeFormatMode } from './time-format'
import { DEFAULT_UPDATE_INTERVAL, isUpdateInterval, type UpdateInterval } from './update-settings'

/** 扩展界面外观：auto 跟随浏览器 */
export type ThemePreference = 'auto' | 'light' | 'dark'

export const THEME_PREFERENCES: readonly ThemePreference[] = ['auto', 'light', 'dark']

export function isThemePreference(value: unknown): value is ThemePreference {
  return (THEME_PREFERENCES as readonly unknown[]).includes(value)
}

export interface Settings extends AccelerateSettings {
  /** 总开关 */
  readonly enabled: boolean
  /** 汉化：翻译页面的界面文字（时间本地化、翻译标题随之）；关闭时其他功能照常（见 isTranslationOn） */
  readonly translation: boolean
  /** 双语对照：页面界面文字同时显示译文与原文，不影响属性、标签页标题与时间本地化 */
  readonly bilingual: boolean
  /** 双语对照的展示方式（见 shared/bilingual） */
  readonly bilingualStyle: BilingualStyle
  /** 双语对照的页面范围（见 shared/bilingual） */
  readonly bilingualScopes: readonly BilingualScope[]
  /** 时间本地化：<relative-time> 等元素改用中文格式 */
  readonly translateTime: boolean
  /** 时间格式：default 为元素按翻译语言渲染；custom 按 customTimeFormat 显示具体时刻（见 shared/time-format） */
  readonly timeFormat: TimeFormatMode
  /** 自定义时间格式的写法（如 YYYY-MM-DD HH:mm）；为空时按默认 */
  readonly customTimeFormat: string
  /** 翻译标签页标题 */
  readonly translateTitle: boolean
  /**
   * 汉化付款表单：翻译 github.com 页面里的信用卡表单（www.zuora.com 的托管页），随汉化开关启停；
   * 还须有托管页的主机权限（安装时申请，可在浏览器里撤销，见 shared/payment-form）
   */
  readonly paymentForm: boolean
  /**
   * 排除路径。以 / 开头；* 匹配单段，** 匹配任意多段；
   * 命中路径本身及其下级路径。例：/settings、/*\/*\/wiki
   */
  readonly excludedPaths: readonly string[]
  /** 页面翻译语言（简体 / 繁体）；auto 按浏览器语言 */
  readonly language: PageLocalePreference
  /** 扩展界面语言；auto 按浏览器界面语言 */
  readonly uiLanguage: UiLanguagePreference
  /** 扩展界面外观；auto 跟随浏览器 */
  readonly theme: ThemePreference
  /**
   * 下载加速：Release 附件、源码包、Raw 文件、Gist 的链接与克隆地址旁加各分类的加速选项（见 core/accelerate-options）；
   * 选了替换原链接的分类时原链接也改走该分类（见 replaceCategory）
   */
  readonly accelerate: boolean
  /** 图片加速：GitHub 的图片加载失败时经加速源取回（见 core/image-accelerate） */
  readonly accelerateImages: boolean
  /** 故障转移：探测各加速源，分类中用可用的最快的（不可用的分类按自动隐藏开关处理）；图片取不到时依次换用其他加速源 */
  readonly failover: boolean
  /** 发行版附件加速选项的位置 */
  readonly releaseAcceleratePosition: ReleaseAcceleratePosition
  /** 搜索净化：搜索结果中命中屏蔽规则的直接隐藏（规则见 searchBlockRulesItem，处理见 core/search-purify） */
  readonly purifySearch: boolean
  /** 搜索下拉面板优化：显示搜索限定符助手，并将最近与存储库建议改为紧凑胶囊布局 */
  readonly searchDropdownOptimization: boolean
  /** 内置屏蔽规则（见 shared/search-block-builtin）：与自定义的屏蔽规则一起用 */
  readonly purifyBuiltin: boolean
  /** 自动加载：「加载更多」按钮、分页列表的下一页在接近页面底部时自动加载（范围见 autoLoadScopes，处理见 core/auto-load） */
  readonly autoLoad: boolean
  /** 自动加载的范围（见 shared/auto-load） */
  readonly autoLoadScopes: readonly AutoLoadScope[]
  /** 图片预览：单击正文中的图片在页面内预览（见 core/image-preview） */
  readonly imagePreview: boolean
  /** 下载文件夹：目录页「…」菜单加下载文件夹（见 core/folder-download） */
  readonly folderDownload: boolean
  /** 下载次数：发行版附件行显示下载次数，取自 GitHub REST API（见 core/release-downloads） */
  readonly downloadCount: boolean
  /** 新标签页打开：总开关（范围见 newTabScopes、newTabPaths，处理见 core/new-tab） */
  readonly newTab: boolean
  /** 新标签页打开的范围（见 shared/new-tab） */
  readonly newTabScopes: readonly NewTabScope[]
  /** 新标签页打开的自定义页面：这些页面上的链接都在新标签页打开，写法同排除路径 */
  readonly newTabPaths: readonly string[]
  /** 中文版自述：存储库首页、目录页的自述文件有中文版时换成中文版（见 core/chinese-readme） */
  readonly chineseReadme: boolean
  /** 更新时间着色：文件列表、最近提交与搜索结果的时间按距今远近改颜色（见 core/freshness） */
  readonly freshness: boolean
  /** 更新时间着色的范围（见 shared/freshness） */
  readonly freshnessScopes: readonly FreshnessScope[]
  /** 更新时间着色的时段：各时段的天数，与在 GitHub 浅色、深色主题下的文字颜色、背景色，空为默认（见 shared/freshness） */
  readonly freshnessRanges: FreshnessRanges
  /** 更新时间着色加背景色 */
  readonly freshnessBackground: boolean
  /** 自动检查新版本：打开弹出页、设置页时按 updateInterval 检查（见 shared/update-check） */
  readonly updateCheck: boolean
  /** 自动检查新版本的频率 */
  readonly updateInterval: UpdateInterval
}

/**
 * 自定义词条：原文 → 译文，优先于内置词条与正则。
 * 内置属性规则命中的属性、内置行内句整句命中的句子不再查词典，自定义词条对它们不生效
 */
export type CustomEntries = Readonly<Record<string, string>>

export const DEFAULT_SETTINGS: Settings = {
  enabled: true,
  translation: true,
  bilingual: false,
  bilingualStyle: 'inline',
  bilingualScopes: DEFAULT_BILINGUAL_SCOPES,
  translateTime: true,
  timeFormat: 'default',
  customTimeFormat: DEFAULT_CUSTOM_TIME_FORMAT,
  translateTitle: true,
  paymentForm: true,
  excludedPaths: [],
  language: 'auto',
  uiLanguage: 'auto',
  theme: 'auto',
  accelerate: false,
  accelerateImages: false,
  failover: false,
  purifySearch: true,
  searchDropdownOptimization: true,
  purifyBuiltin: true,
  autoLoad: false,
  autoLoadScopes: DEFAULT_AUTO_LOAD_SCOPES,
  imagePreview: false,
  folderDownload: true,
  downloadCount: false,
  newTab: false,
  newTabScopes: DEFAULT_NEW_TAB_SCOPES,
  newTabPaths: [],
  chineseReadme: false,
  freshness: false,
  freshnessScopes: DEFAULT_FRESHNESS_SCOPES,
  freshnessRanges: DEFAULT_FRESHNESS_RANGES,
  freshnessBackground: false,
  updateCheck: true,
  updateInterval: DEFAULT_UPDATE_INTERVAL,
  categories: [],
  categoryOrder: [],
  sourceOrder: [],
  removedCategories: [],
  customSources: [],
  removedSources: [],
  replaceCategory: '',
  releaseAcceleratePosition: 'below-name'
}

/**
 * 已删除的设置项，写入时固定为下列值（读取时忽略）。
 * collectUntranslated：旧版本的「收集未翻译」开关。设置随浏览器账号同步，未更新的旧版本读不到时按开启处理
 */
export const LEGACY_SETTING_VALUES = { collectUntranslated: false } as const

export const settingsItem = storage.defineItem<Partial<Settings>>('sync:settings', {
  fallback: DEFAULT_SETTINGS
})

export const customEntriesItem = storage.defineItem<CustomEntries>('local:customEntries', {
  fallback: {}
})

/** 搜索净化的屏蔽规则：每项一条（写法见 shared/search-block）。可能较多，不放进同步的设置 */
export const searchBlockRulesItem = storage.defineItem<readonly string[]>('local:searchBlockRules', {
  fallback: []
})

/**
 * 导入的企业版站点中尚未授权的（主机名）：授权要在用户点击时申请（读取文件后已不在点击中），
 * 由设置页的企业版设置列出、点击授权（见 entrypoints/options/useEnterpriseSites）
 */
export const pendingSitesItem = storage.defineItem<readonly string[]>('local:pendingEnterpriseSites', {
  fallback: []
})

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string')
}

/**
 * 合并存储值与默认值，丢弃类型不符的字段与未知字段；加速源设置见 sanitizeAccelerateSettings。
 * 旧版本的首选加速源为自动选择（accelerateSource: 'auto'）时开启故障转移（自动选择要探测）
 */
export function mergeSettings(stored: unknown, previousScopes?: unknown): Settings {
  if (typeof stored !== 'object' || stored === null) return DEFAULT_SETTINGS
  const value = stored as Record<string, unknown>
  const pickBoolean = (key: keyof Settings, fallback: boolean): boolean =>
    typeof value[key] === 'boolean' ? (value[key] as boolean) : fallback
  const merged: Settings = {
    enabled: pickBoolean('enabled', DEFAULT_SETTINGS.enabled),
    translation: pickBoolean('translation', DEFAULT_SETTINGS.translation),
    bilingual: pickBoolean('bilingual', DEFAULT_SETTINGS.bilingual),
    bilingualStyle: isBilingualStyle(value.bilingualStyle) ? value.bilingualStyle : DEFAULT_SETTINGS.bilingualStyle,
    bilingualScopes: sanitizeBilingualScopes(value.bilingualScopes),
    translateTime: pickBoolean('translateTime', DEFAULT_SETTINGS.translateTime),
    timeFormat: isTimeFormatMode(value.timeFormat) ? value.timeFormat : DEFAULT_SETTINGS.timeFormat,
    customTimeFormat: sanitizeTimeFormat(value.customTimeFormat),
    translateTitle: pickBoolean('translateTitle', DEFAULT_SETTINGS.translateTitle),
    paymentForm: pickBoolean('paymentForm', DEFAULT_SETTINGS.paymentForm),
    excludedPaths: isStringArray(value.excludedPaths) ? value.excludedPaths : DEFAULT_SETTINGS.excludedPaths,
    language: isPageLocalePreference(value.language) ? value.language : DEFAULT_SETTINGS.language,
    uiLanguage: isUiLanguagePreference(value.uiLanguage) ? value.uiLanguage : DEFAULT_SETTINGS.uiLanguage,
    theme: isThemePreference(value.theme) ? value.theme : DEFAULT_SETTINGS.theme,
    accelerate: pickBoolean('accelerate', DEFAULT_SETTINGS.accelerate),
    accelerateImages: pickBoolean('accelerateImages', DEFAULT_SETTINGS.accelerateImages),
    failover: pickBoolean('failover', DEFAULT_SETTINGS.failover) || value.accelerateSource === 'auto',
    purifySearch: pickBoolean('purifySearch', DEFAULT_SETTINGS.purifySearch),
    searchDropdownOptimization: pickBoolean('searchDropdownOptimization', DEFAULT_SETTINGS.searchDropdownOptimization),
    purifyBuiltin: pickBoolean('purifyBuiltin', DEFAULT_SETTINGS.purifyBuiltin),
    autoLoad: pickBoolean('autoLoad', DEFAULT_SETTINGS.autoLoad),
    autoLoadScopes: sanitizeAutoLoadScopes(value.autoLoadScopes),
    imagePreview: pickBoolean('imagePreview', DEFAULT_SETTINGS.imagePreview),
    folderDownload: pickBoolean('folderDownload', DEFAULT_SETTINGS.folderDownload),
    downloadCount: pickBoolean('downloadCount', DEFAULT_SETTINGS.downloadCount),
    newTab: pickBoolean('newTab', DEFAULT_SETTINGS.newTab),
    newTabScopes: sanitizeNewTabScopes(value.newTabScopes),
    newTabPaths: isStringArray(value.newTabPaths) ? value.newTabPaths : DEFAULT_SETTINGS.newTabPaths,
    chineseReadme: pickBoolean('chineseReadme', DEFAULT_SETTINGS.chineseReadme),
    freshness: pickBoolean('freshness', DEFAULT_SETTINGS.freshness),
    freshnessScopes: sanitizeFreshnessScopes(Object.hasOwn(value, 'freshnessScopes') ? value.freshnessScopes : previousScopes),
    // 1.6 的 freshnessDays、freshnessColors 换算成时段设置，之后保存时不再写入
    freshnessRanges: sanitizeFreshnessRanges(value.freshnessRanges, { days: value.freshnessDays, colors: value.freshnessColors }),
    freshnessBackground: pickBoolean('freshnessBackground', DEFAULT_SETTINGS.freshnessBackground),
    updateCheck: pickBoolean('updateCheck', DEFAULT_SETTINGS.updateCheck),
    updateInterval: isUpdateInterval(value.updateInterval) ? value.updateInterval : DEFAULT_SETTINGS.updateInterval,
    ...sanitizeAccelerateSettings(value)
  }
  return merged
}

/** 过滤非字符串、空键空值 */
export function sanitizeCustomEntries(stored: unknown): CustomEntries {
  if (typeof stored !== 'object' || stored === null || Array.isArray(stored)) return {}
  const entries = Object.entries(stored as Record<string, unknown>).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string' && entry[0].trim() !== '' && entry[1].trim() !== ''
  )
  return Object.fromEntries(entries)
}

// 旧版会整项覆盖 settings，单独同步一份范围，供缺少该字段的旧版写入后恢复。
const scopesKey = 'sync:freshnessScopes'

export async function getSettings(): Promise<Settings> {
  const [stored, scopes] = await storage.getItems([settingsItem, scopesKey] as const)
  return mergeSettings(stored?.value, scopes?.value)
}

/** 要写入的部分设置；按当前设置计算时传函数（如增删列表项，读改写不丢失之前的修改） */
export type SettingsPatch = Partial<Settings> | ((current: Settings) => Partial<Settings>)

/** 合并写入；已删除的设置项一并写入固定值（见 LEGACY_SETTING_VALUES） */
async function writeSettings(patch: SettingsPatch): Promise<Settings> {
  const current = await getSettings()
  const next = { ...current, ...(typeof patch === 'function' ? patch(current) : patch) }
  await storage.setItems([
    { item: settingsItem, value: { ...next, ...LEGACY_SETTING_VALUES } },
    { key: scopesKey, value: next.freshnessScopes }
  ])
  return next
}

// 扩展设置页与弹出页同源。将读取、计算补丁和写入都放在锁内。
let pending: Promise<unknown> = Promise.resolve()
export function updateSettings(patch: SettingsPatch): Promise<Settings> {
  if (globalThis.navigator?.locks) return navigator.locks.request('gcn:settings', () => writeSettings(patch))
  // 不支持 Web Locks 的环境仍串行处理本页面内的写入。
  const task = pending.then(() => writeSettings(patch))
  pending = task.catch(() => undefined)
  return task
}

/** 设置变化时回调合并后的新设置与变化前的设置 */
export function watchSettings(callback: (settings: Settings, previous: Settings) => void): () => void {
  let lastScopes: readonly FreshnessScope[] | undefined
  let revision = 0
  const stop = settingsItem.watch((value, previous) => {
    const version = ++revision
    const notify = (fallback: unknown): void => {
      if (version !== revision) return
      const before = mergeSettings(previous, fallback)
      const next = mergeSettings(value, before.freshnessScopes)
      lastScopes = next.freshnessScopes
      callback(next, before)
    }
    // 新打开的页面也可能连续收到旧版设置，此时前后两份都没有范围。
    if (!lastScopes && !previous.freshnessScopes && !value.freshnessScopes) {
      void storage.getItem(scopesKey).then(notify, () => notify(undefined))
    } else notify(lastScopes)
  })
  return () => {
    revision++
    stop()
  }
}

export async function getCustomEntries(): Promise<CustomEntries> {
  return sanitizeCustomEntries(await customEntriesItem.getValue())
}

export function watchCustomEntries(callback: (entries: CustomEntries) => void): () => void {
  return customEntriesItem.watch(value => callback(sanitizeCustomEntries(value)))
}

/** 与不带 u 标志的正则 i 一致：单个码元转大写，不把非 ASCII 字符折成 ASCII。 */
function canonicalPathChar(char: string): string {
  const upper = char.toUpperCase()
  return upper.length === 1 && (char.charCodeAt(0) < 0x80 || upper.charCodeAt(0) >= 0x80) ? upper : char
}

const PATH_LINE_BREAK_RE = /[\n\r\u2028\u2029]/

/** 通配符按状态表匹配；每个规则字符与路径码元至多比较一次，不枚举星号的分配方式。 */
function matchesPathGlob(pathname: string, pattern: string): boolean {
  let end = pattern.length
  while (pattern[end - 1] === '/') end -= 1
  const chars = pathname.split('').map(canonicalPathChar)
  let current = new Uint8Array(chars.length + 1)
  let next = new Uint8Array(chars.length + 1)
  current[0] = 1
  for (let at = 0; at < end; at += 1) {
    next.fill(0)
    const char = pattern[at]!
    if (char === '*') {
      const acrossSegments = pattern[at + 1] === '*'
      if (acrossSegments) at += 1
      next[0] = current[0]!
      for (let index = 1; index <= chars.length; index += 1) {
        const allowed = acrossSegments ? !PATH_LINE_BREAK_RE.test(chars[index - 1]!) : chars[index - 1] !== '/'
        next[index] = current[index] || (next[index - 1] && allowed) ? 1 : 0
      }
    } else {
      const literal = canonicalPathChar(char)
      for (let index = 1; index <= chars.length; index += 1) {
        next[index] = current[index - 1] && chars[index - 1] === literal ? 1 : 0
      }
    }
    const previous = current
    current = next
    next = previous
  }
  if (current[chars.length]) return true
  // 规则同时匹配下级路径；与原先 /.* 的行为一致，下级部分不含换行符。
  let descendant = true
  for (let index = chars.length - 1; index >= 0; index -= 1) {
    if (PATH_LINE_BREAK_RE.test(chars[index]!)) descendant = false
    if (descendant && chars[index] === '/' && current[index]) return true
  }
  return false
}

/** 路径是否命中路径规则（排除路径、新标签页打开的自定义页面）：以 / 开头，* 匹配单段，** 匹配任意多段，含下级路径 */
export function matchesPathPattern(pathname: string, patterns: readonly string[]): boolean {
  return patterns
    .map(pattern => pattern.trim())
    .filter(pattern => pattern.startsWith('/'))
    .some(pattern => matchesPathGlob(pathname, pattern))
}

/** 路径是否被排除规则命中 */
export function isPathExcluded(pathname: string, patterns: readonly string[]): boolean {
  return matchesPathPattern(pathname, patterns)
}

/** 在翻译页面：总开关与汉化都开启（排除路径另由内容脚本的控制器判断） */
export function isTranslationOn(settings: Pick<Settings, 'enabled' | 'translation'>): boolean {
  return settings.enabled && settings.translation
}

/** 值为布尔的设置项 */
export type BooleanSettingKey = {
  [K in keyof Settings]: Settings[K] extends boolean ? K : never
}[keyof Settings]

/** 写入自定义词条（先过滤无效项），返回实际写入的值 */
export async function setCustomEntries(entries: CustomEntries): Promise<CustomEntries> {
  const next = sanitizeCustomEntries(entries)
  await customEntriesItem.setValue(next)
  return next
}

/** 过滤非字符串与空行，去掉首尾空白 */
export function sanitizeSearchBlockRules(stored: unknown): readonly string[] {
  if (!Array.isArray(stored)) return []
  return stored
    .filter((item): item is string => typeof item === 'string')
    .map(item => item.trim())
    .filter(item => item !== '')
}

export async function getSearchBlockRules(): Promise<readonly string[]> {
  return sanitizeSearchBlockRules(await searchBlockRulesItem.getValue())
}

export function watchSearchBlockRules(callback: (rules: readonly string[]) => void): () => void {
  return searchBlockRulesItem.watch(value => callback(sanitizeSearchBlockRules(value)))
}

/** 写入屏蔽规则（先过滤无效项），返回实际写入的值 */
export async function setSearchBlockRules(rules: readonly string[]): Promise<readonly string[]> {
  const next = sanitizeSearchBlockRules(rules)
  await searchBlockRulesItem.setValue(next)
  return next
}

/** 规范化一条排除规则：去掉首尾空白；不以 / 开头时为 undefined */
export function normalizeExcludedPath(value: string): string | undefined {
  const path = value.trim()
  return path.startsWith('/') ? path : undefined
}

/** 根路径 / 作为规则会命中全部页面，不能单独排除 */
export function canExcludePath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') !== ''
}

/** 把页面路径加入排除规则；已命中或不可排除时原样返回 */
export function addExcludedPath(patterns: readonly string[], pathname: string): readonly string[] {
  if (!canExcludePath(pathname) || isPathExcluded(pathname, patterns)) return patterns
  return [...patterns, pathname.replace(/\/+$/, '')]
}

/** 移除所有命中页面路径的排除规则 */
export function removeExcludedPath(patterns: readonly string[], pathname: string): readonly string[] {
  return patterns.filter(pattern => !isPathExcluded(pathname, [pattern]))
}

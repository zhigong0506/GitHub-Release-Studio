import type { ReleaseCountsResult, ReleaseRef } from '../shared/github-api'
import { isPrivatePage } from './private-page'

/**
 * 发行版附件的下载次数：发行版列表、单个发行版页面的附件行，在右侧元数据列中、文件大小之前显示，
 * 与 GitHub 自带下载次数的位置一致。
 * 次数由后台向 GitHub REST API 请求（见 shared/github-api：设置了个人访问令牌时带上，令牌不进内容脚本）。
 * 每个发行版请求一次，同时只发一个（限额用尽时不白发其余的），结果在页面内缓存 CACHE_TTL_MS；
 * 限额用尽时到重置时间之前不再请求，其间每隔 LIMIT_RECHECK_MS 问一次后台（填了令牌后不用等到重置）。
 * 只处理 github.com 上的公开存储库（企业版的 API 地址、访问方式各不相同）。
 * 行里已有 GitHub 自带的次数（有写入权限时显示，2026-06 起）时不加
 */
export interface ReleaseDownloadsDeps {
  /** 是否开启（总开关与本功能的开关） */
  readonly active: () => boolean
  /** 数字格式的语言（扩展界面语言，如 zh-CN） */
  readonly lang: () => string
  /** 读屏与提示的文字；count 为按语言分组的完整次数 */
  readonly label: (count: string) => string
  /** 请后台取一个发行版各附件的下载次数 */
  readonly request: (release: ReleaseRef) => Promise<ReleaseCountsResult>
  /** 当前时间（毫秒时间戳）；不给时用 Date.now */
  readonly now?: () => number
}

export interface ReleaseDownloads {
  /** 设置、界面语言变化后：关闭时移除，开启时补上并按新语言重写 */
  refresh(): void
  /** 停止：移除显示，不再请求（进行中的请求结果丢弃） */
  stop(): void
}

/** 加的元素：附件行的下载次数（值为次数） */
// Modified for Release Studio: do not remove counters owned by another extension.
export const COUNT_ATTRIBUTE = 'data-grs-downloads'
/** 结果的有效期：过期后再遇到该发行版的附件时重新请求 */
export const CACHE_TTL_MS = 10 * 60 * 1000
/** 限额用尽期间再问后台的间隔 */
export const LIMIT_RECHECK_MS = 60 * 1000
/** DOM 变动后扫描的防抖间隔：收束连续变动，避免每次变动都做全页查询 */
export const SCAN_DELAY_MS = 200

const SITE_HOST = 'github.com'
const STYLE_ID = 'grs-downloads-style'
/** 附件的下载地址：/<所有者>/<存储库>/releases/download/<标签>/<文件名>（标签可含 /，文件名是最后一段） */
const DOWNLOAD_PATH_RE = /^\/([^/]+)\/([^/]+)\/releases\/download\/(.+)\/([^/]+)$/
/** 附件行：左侧图标与附件名，右侧摘要、大小、时间 */
const ASSET_LINK_SELECTOR = '.Box-row a[href*="/releases/download/"]'
const ROW_SELECTOR = '.Box-row'
const RIGHT_SELECTOR = ':scope > .flex-justify-end'
/** GitHub 自带的次数里的图标 */
const NATIVE_ICON_SELECTOR = '.octicon-download'
/** Octicons 的 download（16px） */
const ICON_PATHS = [
  'M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z',
  'M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z'
]
const SVG_NS = 'http://www.w3.org/2000/svg'

/** 沿用 GitHub 附件元数据列的布局与间距 */
const STYLE = `
[${COUNT_ATTRIBUTE}] {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  margin-left: 8px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
@media (min-width: 544px) {
  [${COUNT_ATTRIBUTE}] {
    margin-left: 16px;
  }
}
[${COUNT_ATTRIBUTE}] > svg {
  flex: none;
  fill: currentColor;
}
`

/** 页面上的附件行 */
interface AssetRow {
  /** 附件行 */
  readonly row: Element
  /** 放次数的元素：右侧元数据列；旧结构没有该列时回退到附件名 */
  readonly holder: Element
  /** 放在该元素之前：文件大小（下载次数在 GitHub 原生布局中位于大小之前） */
  readonly before?: Element
  /** 附件的文件名（已解码） */
  readonly file: string
}

/** 缓存的结果：文件名 → 次数；请求中为 undefined，失败为 null */
interface CacheEntry {
  readonly at: number
  readonly counts: ReadonlyMap<string, number> | null | undefined
}

/** 页面的主机名；没有地址时为空串 */
function hostOf(doc: Document): string {
  try {
    return new URL(doc.URL).hostname
  } catch {
    return ''
  }
}

function safeDecode(text: string): string | undefined {
  try {
    return decodeURIComponent(text)
  } catch {
    return undefined
  }
}

/** 链接指向的附件：发行版与文件名；不是 github.com 的附件下载地址时为 undefined */
function parseAsset(anchor: HTMLAnchorElement): { readonly release: ReleaseRef; readonly file: string } | undefined {
  let url: URL
  try {
    url = new URL(anchor.href)
  } catch {
    return undefined
  }
  if (url.hostname !== SITE_HOST) return undefined
  const match = DOWNLOAD_PATH_RE.exec(url.pathname)
  if (!match) return undefined
  const [owner, repo, tag, file] = match.slice(1).map(part => safeDecode(part!))
  return owner && repo && tag && file ? { release: { owner, repo, tag }, file } : undefined
}

function directChildWithin(parent: Element, element: Element): Element {
  let child = element
  while (child.parentElement && child.parentElement !== parent) child = child.parentElement
  return child
}

/** 放在 GitHub 附件行右侧元数据列的文件大小前；旧结构回退至链接后 */
function placeOf(row: Element, anchor: HTMLAnchorElement): { readonly holder: Element; readonly before?: Element } | undefined {
  const metadata = row.querySelector(RIGHT_SELECTOR)
  if (metadata) {
    const date = metadata.querySelector('relative-time')
    const dateHolder = date && directChildWithin(metadata, date)
    const size = dateHolder?.previousElementSibling
    return { holder: metadata, ...(size ? { before: size } : dateHolder ? { before: dateHolder } : {}) }
  }
  return anchor.parentElement ? { holder: anchor.parentElement } : undefined
}

/** 行里有 GitHub 自带的次数：不是本模块加的下载图标 */
function hasNativeCount(row: Element): boolean {
  for (const icon of row.querySelectorAll(NATIVE_ICON_SELECTOR)) {
    if (!icon.closest(`[${COUNT_ATTRIBUTE}]`)) return true
  }
  return false
}

/** 缓存键：所有者、存储库不分大小写，标签区分 */
function releaseKey(release: ReleaseRef): string {
  return `${release.owner.toLowerCase()}/${release.repo.toLowerCase()}\n${release.tag}`
}

function createIcon(doc: Document): SVGSVGElement {
  const svg = doc.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('class', 'octicon octicon-download')
  svg.setAttribute('viewBox', '0 0 16 16')
  svg.setAttribute('width', '16')
  svg.setAttribute('height', '16')
  svg.setAttribute('aria-hidden', 'true')
  for (const d of ICON_PATHS) {
    const path = doc.createElementNS(SVG_NS, 'path')
    path.setAttribute('d', d)
    svg.append(path)
  }
  return svg
}

export function createReleaseDownloads(doc: Document, deps: ReleaseDownloadsDeps): ReleaseDownloads {
  const now = deps.now ?? (() => Date.now())
  const cache = new Map<string, CacheEntry>()
  /** 有请求在进行：同时只发一个 */
  let inFlight = false
  /** 限额用尽：到此时间（毫秒时间戳）之前不请求 */
  let blockedUntil = 0
  /** 页面上有没有加过：没有时关闭状态下的变动不用查找移除 */
  let rendered = false
  /** 防抖定时器：收束连续 DOM 变动，避免每帧都做全页查询 */
  let debounceTimer: ReturnType<typeof setTimeout> | undefined
  let stopped = false

  function enabled(): boolean {
    return deps.active() && hostOf(doc) === SITE_HOST && !isPrivatePage(doc)
  }

  function ensureStyle(): void {
    if (doc.getElementById(STYLE_ID)) return
    const style = doc.createElement('style')
    style.id = STYLE_ID
    style.textContent = STYLE
    ;(doc.head ?? doc.documentElement).append(style)
  }

  function removeAll(): void {
    if (!rendered) return
    rendered = false
    for (const element of doc.querySelectorAll(`[${COUNT_ATTRIBUTE}]`)) element.remove()
    doc.getElementById(STYLE_ID)?.remove()
  }

  /**
   * 页面上的附件行，按发行版分组；同一行只取第一个附件链接。
   * 有 GitHub 自带次数的行不计入，其中已加的次数移除（整组都有时不请求）
   */
  function collectRows(): Map<string, { readonly release: ReleaseRef; readonly rows: AssetRow[] }> {
    const groups = new Map<string, { readonly release: ReleaseRef; readonly rows: AssetRow[] }>()
    const seen = new Set<Element>()
    for (const anchor of doc.querySelectorAll<HTMLAnchorElement>(ASSET_LINK_SELECTOR)) {
      const row = anchor.closest(ROW_SELECTOR)
      if (!row || seen.has(row) || anchor.closest('.markdown-body, .comment-body, [contenteditable="true"]')) continue
      const asset = parseAsset(anchor)
      const place = placeOf(row, anchor)
      if (!asset || !place) continue
      seen.add(row)
      if (hasNativeCount(row)) {
        for (const element of row.querySelectorAll(`[${COUNT_ATTRIBUTE}]`)) element.remove()
        continue
      }
      const key = releaseKey(asset.release)
      const group = groups.get(key) ?? { release: asset.release, rows: [] }
      group.rows.push({ row, ...place, file: asset.file })
      groups.set(key, group)
    }
    return groups
  }

  function render(rows: readonly AssetRow[], counts: ReadonlyMap<string, number>): void {
    const lang = deps.lang()
    const short = new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 })
    const full = new Intl.NumberFormat(lang)
    for (const { row, holder, before, file } of rows) {
      const count = counts.get(file)
      if (count === undefined) continue
      const value = `${count}|${lang}`
      // 同一行只留一个（页面快照恢复等带回的多余的移除）
      const owned = [...row.querySelectorAll(`[${COUNT_ATTRIBUTE}]`)]
      const existing = owned.find(element => element.parentElement === holder && element.getAttribute(COUNT_ATTRIBUTE) === value)
      for (const element of owned) if (element !== existing) element.remove()
      if (existing) {
        // 页面布局更新后仍保持在文件大小之前
        if (before && existing.nextElementSibling !== before) before.before(existing)
        else if (!before && existing !== holder.lastElementChild) holder.append(existing)
        continue
      }
      ensureStyle()
      rendered = true
      const element = doc.createElement('span')
      element.setAttribute(COUNT_ATTRIBUTE, value)
      element.setAttribute('translate', 'no')
      element.setAttribute('data-turbo-temporary', '')
      // 与文件大小、时间使用相同的 GitHub 元数据样式
      element.className = 'color-fg-muted text-right flex-shrink-0 flex-grow-0 ml-2 tmp-ml-2 ml-sm-3 tmp-ml-sm-3'
      const label = deps.label(full.format(count))
      element.title = label
      const text = doc.createElement('span')
      text.setAttribute('aria-hidden', 'true')
      text.textContent = short.format(count)
      const hidden = doc.createElement('span')
      hidden.className = 'sr-only'
      hidden.textContent = label
      element.append(createIcon(doc), text, hidden)
      if (before) before.before(element)
      else holder.append(element)
    }
  }

  /** 限额用尽到 until 为止：其间不请求，但最多隔 LIMIT_RECHECK_MS 再问后台 */
  function block(until: number): void {
    blockedUntil = Math.max(blockedUntil, Math.min(until, now() + LIMIT_RECHECK_MS))
  }

  function apply(key: string, result: ReleaseCountsResult): void {
    if (result.kind === 'ok') {
      cache.set(key, { at: now(), counts: result.counts })
      // 本次成功但限额已用完：之后的先不请求
      if (result.limitedUntil !== undefined) block(result.limitedUntil)
      return
    }
    if (result.kind === 'limited') {
      // 限额恢复后可再请求：不记为失败
      cache.delete(key)
      block(result.until)
      return
    }
    cache.set(key, { at: now(), counts: null })
  }

  function request(key: string, release: ReleaseRef): void {
    inFlight = true
    cache.set(key, { at: now(), counts: undefined })
    deps
      .request(release)
      .catch((): ReleaseCountsResult => ({ kind: 'failed' }))
      .then(result => {
        inFlight = false
        if (stopped) return
        apply(key, result)
        // 显示结果，接着请求下一个发行版
        schedule(true)
      })
      .catch(() => undefined)
  }

  function scan(): void {
    debounceTimer = undefined
    if (stopped) return
    if (!enabled()) {
      removeAll()
      return
    }
    for (const [key, { release, rows }] of collectRows()) {
      const entry = cache.get(key)
      if (entry && now() - entry.at < CACHE_TTL_MS) {
        if (entry.counts) render(rows, entry.counts)
        continue
      }
      if (inFlight || now() < blockedUntil) continue
      request(key, release)
    }
  }

  /** 请求完成后立即扫描；MutationObserver 触发时防抖，收束连续变动 */
  function schedule(immediate = false): void {
    if (stopped) return
    if (immediate) {
      if (debounceTimer !== undefined) {
        clearTimeout(debounceTimer)
        debounceTimer = undefined
      }
      queueMicrotask(scan)
      return
    }
    if (debounceTimer !== undefined) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(scan, SCAN_DELAY_MS)
  }

  const observer = new MutationObserver(() => schedule())
  observer.observe(doc.documentElement, { childList: true, subtree: true })
  scan()

  return {
    refresh() {
      // 界面语言可能变了：按缓存重写（有效期内不再请求）
      if (debounceTimer !== undefined) {
        clearTimeout(debounceTimer)
        debounceTimer = undefined
      }
      removeAll()
      scan()
    },
    stop() {
      stopped = true
      if (debounceTimer !== undefined) {
        clearTimeout(debounceTimer)
        debounceTimer = undefined
      }
      observer.disconnect()
      removeAll()
    }
  }
}

import type { BilingualStyle } from '../shared/bilingual'
import { EXIT_ATTRIBUTES, EXIT_SELECTORS } from './ignore'
import type { RecordStore } from './records'

/** 句子含链接、用户名或快捷键时，可用完整原文提供悬停对照。 */
export interface BilingualTextOptions {
  hoverSource?: string
  getHoverSource?: () => string
  host?: Element
  forceHover?: boolean
}

interface BilingualDisplayOptions {
  doc: Document
  records: RecordStore
  enabled: () => boolean
  style: () => BilingualStyle
}

interface HoverEntry {
  source: string | (() => string)
  whole: boolean
  forceRoot: boolean
  context?: string
}

interface FocusDescription {
  target: Element
  original: string | null
  written: string
}

const ENGLISH_RE = /[A-Za-z]/
const EXIT_SELECTOR = EXIT_SELECTORS.join(',')
const COMPACT_SELECTOR =
  'button,summary,nav,select,option,optgroup,input,.btn,.Button,.css-truncate,.css-truncate-target,' +
  '.Truncate,.Truncate-text,[class*="Truncate-text"],[role="button"],[role="tab"],[role="menuitem"],' +
  '[role="option"],[role="menuitemcheckbox"],[role="menuitemradio"],[role="switch"],[role="checkbox"],' +
  '[role="radio"],[role="combobox"],[role="navigation"],[role="listbox"],[role="menu"],[role="tablist"]'
const GAP = 8
let nextTooltipId = 0

const TOOLTIP_CSS = `
:host {
  all: initial; position: fixed; display: block; z-index: 2147483647;
  width: max-content; max-width: min(360px, calc(100vw - 16px));
  max-height: calc(100vh - 16px); color-scheme: light dark;
}
[role="tooltip"] {
  box-sizing: border-box; max-width: inherit; max-height: inherit; overflow: auto;
  padding: 8px 10px; border: 1px solid var(--borderColor-default, #d1d9e0); border-radius: 6px;
  background: var(--bgColor-default, #ffffff); color: var(--fgColor-default, #1f2328);
  box-shadow: 0 3px 12px #0003; font: 12px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  white-space: pre-wrap; overflow-wrap: anywhere; text-align: start;
}
@media (prefers-color-scheme: dark) {
  [role="tooltip"] {
    border-color: var(--borderColor-default, #3d444d);
    background: var(--bgColor-default, #0d1117); color: var(--fgColor-default, #f0f6fc);
  }
}`

/** 对照展示只生成期望文本；记录原文与真正写入仍由翻译引擎负责。 */
export function createBilingualDisplay({ doc, records, enabled, style }: BilingualDisplayOptions) {
  let entries = new WeakMap<Element, Map<Text, HoverEntry>>()
  let nodeHosts = new WeakMap<Text, Element>()
  let attached = false
  let tooltip: HTMLElement | undefined
  let content: HTMLElement | undefined
  let activeHost: Element | undefined
  let focusDescription: FocusDescription | undefined
  let observer: MutationObserver | undefined
  let closeTimer: ReturnType<typeof setTimeout> | undefined

  function cancelClose(): void {
    if (closeTimer === undefined) return
    clearTimeout(closeTimer)
    closeTimer = undefined
  }

  function scheduleClose(): void {
    cancelClose()
    if (!activeHost) return
    // 键盘焦点仍在查看原文时，鼠标移开不应提前撤销提示或描述。
    if (focusDescription?.target.contains(doc.activeElement)) return
    closeTimer = setTimeout(hide, 180)
  }

  function restoreDescription(): void {
    if (!focusDescription) return
    const { target, original, written } = focusDescription
    const current = target.getAttribute('aria-describedby')
    if (current === written) {
      if (original === null) target.removeAttribute('aria-describedby')
      else target.setAttribute('aria-describedby', original)
    } else if (current !== null && tooltip) {
      // 页面在提示显示期间更新了描述：只移除自身 token，不覆盖新的描述。
      const remaining = current.split(/\s+/).filter(value => value && value !== tooltip?.id)
      if (remaining.length > 0) target.setAttribute('aria-describedby', remaining.join(' '))
      else target.removeAttribute('aria-describedby')
    }
    focusDescription = undefined
  }

  function hide(): void {
    cancelClose()
    observer?.disconnect()
    restoreDescription()
    tooltip?.remove()
    tooltip = undefined
    content = undefined
    activeHost = undefined
  }

  function sourceSnapshot(host: Element): string {
    const walker = doc.createTreeWalker(host, NodeFilter.SHOW_TEXT)
    const sources: string[] = []
    for (let node = walker.nextNode(); node; node = walker.nextNode()) sources.push(records.peekText(node as Text))
    return sources.join('')
  }

  function sourceOf(host: Element): string | undefined {
    if (!enabled() || !host.isConnected || host.closest(EXIT_SELECTOR)) return undefined
    const group = entries.get(host)
    if (!group) return undefined
    const context = [...group.values()].some(entry => entry.whole && typeof entry.source === 'string') ? sourceSnapshot(host) : undefined
    const valid: [Text, HoverEntry][] = []
    for (const [node, entry] of group) {
      if (
        !node.isConnected ||
        !host.contains(node) ||
        !records.ownText(node) ||
        (entry.whole && typeof entry.source === 'string' && entry.context !== context)
      ) {
        group.delete(node)
        nodeHosts.delete(node)
      } else valid.push([node, entry])
    }
    if (group.size === 0) entries.delete(host)
    valid.sort(([left], [right]) => {
      if (left === right) return 0
      return left.compareDocumentPosition(right) & 4 ? -1 : 1
    })
    const wholeSources = new Set<string>()
    const sources: string[] = []
    for (const [, entry] of valid) {
      const source = typeof entry.source === 'function' ? entry.source() : entry.source
      if (!source.trim() || !ENGLISH_RE.test(source)) continue
      if (entry.whole) {
        if (wholeSources.has(source)) continue
        wholeSources.add(source)
      }
      sources.push(source)
    }
    return sources.join('').trim() || undefined
  }

  function position(): void {
    if (!tooltip || !activeHost) return
    const view = doc.defaultView
    const width = doc.documentElement.clientWidth || view?.innerWidth || 1024
    const height = doc.documentElement.clientHeight || view?.innerHeight || 768
    tooltip.style.maxWidth = `${Math.max(0, Math.min(360, width - GAP * 2))}px`
    tooltip.style.maxHeight = `${Math.max(0, height - GAP * 2)}px`
    const anchor = activeHost.getBoundingClientRect()
    const box = tooltip.getBoundingClientRect()
    const left = Math.max(GAP, Math.min(anchor.left, width - box.width - GAP))
    const preferredTop = anchor.bottom + GAP
    const top = preferredTop + box.height <= height - GAP ? preferredTop : anchor.top - box.height - GAP
    tooltip.style.left = `${left}px`
    tooltip.style.top = `${Math.max(GAP, Math.min(top, height - box.height - GAP))}px`
    tooltip.style.visibility = 'visible'
  }

  function refresh(): void {
    if (!activeHost) return
    const source = sourceOf(activeHost)
    if (!source || !tooltip || !content) {
      hide()
      return
    }
    if (content.textContent !== source) {
      content.textContent = source
      tooltip.setAttribute('aria-label', source)
    }
    position()
  }

  function show(host: Element, focusTarget?: Element): void {
    cancelClose()
    const source = sourceOf(host)
    if (!source || !doc.documentElement) {
      hide()
      return
    }
    if (activeHost !== host) hide()
    if (!tooltip) {
      tooltip = doc.createElement('div')
      do tooltip.id = `gcn-bilingual-tooltip-${++nextTooltipId}`
      while (doc.getElementById(tooltip.id))
      tooltip.setAttribute('data-gcn-bilingual-tooltip', '')
      tooltip.setAttribute('data-gcn-ignore', '')
      tooltip.setAttribute('translate', 'no')
      tooltip.setAttribute('lang', 'en')
      tooltip.style.visibility = 'hidden'
      const shadow = tooltip.attachShadow({ mode: 'open' })
      const css = doc.createElement('style')
      css.textContent = TOOLTIP_CSS
      content = doc.createElement('div')
      content.setAttribute('role', 'tooltip')
      shadow.append(css, content)
      doc.documentElement.append(tooltip)
    }
    activeHost = host
    if (focusTarget && focusDescription?.target !== focusTarget) {
      restoreDescription()
      const original = focusTarget.getAttribute('aria-describedby')
      const written = original ? `${original} ${tooltip.id}` : tooltip.id
      focusTarget.setAttribute('aria-describedby', written)
      focusDescription = { target: focusTarget, original, written }
    }
    refresh()
    if (!tooltip) return
    // 只在提示可见时观察页面；页面或 React 覆写后立即撤销过时的原文。
    observer ??= new MutationObserver(refresh)
    observer.observe(doc.documentElement, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: [...EXIT_ATTRIBUTES, 'class']
    })
  }

  function elementOf(target: EventTarget | null): Element | undefined {
    const node = target as Node | null
    return node?.nodeType === 1 ? (node as Element) : node?.parentElement || undefined
  }

  function hostOf(target: EventTarget | null, descendants = false): Element | undefined {
    const element = elementOf(target)
    for (let parent = element; parent; parent = parent.parentElement || undefined) {
      if (sourceOf(parent)) return parent
    }
    // 按钮可把译文放在子 span 中；焦点事件来自按钮本身，仍应能读取原文。
    if (descendants && element) {
      for (const child of element.querySelectorAll('*')) {
        if (sourceOf(child)) return child
      }
    }
    return undefined
  }

  function isTooltip(target: EventTarget | null): boolean {
    const element = elementOf(target)
    return !!element && !!tooltip && (element === tooltip || tooltip.contains(element) || element.getRootNode() === tooltip.shadowRoot)
  }

  function onPointerOver(event: Event): void {
    if ((event as PointerEvent).pointerType === 'touch') return
    cancelClose()
    if (isTooltip(event.target)) return
    const host = hostOf(event.target)
    if (host) show(host)
    else scheduleClose()
  }

  function onPointerOut(event: Event): void {
    const related = (event as PointerEvent).relatedTarget
    const element = elementOf(related)
    if ((element && activeHost?.contains(element)) || isTooltip(related)) cancelClose()
    else scheduleClose()
  }

  function onFocusIn(event: Event): void {
    const host = hostOf(event.target, true)
    const target = elementOf(event.target)
    if (host && target) show(host, target)
    else hide()
  }

  function onKeyDown(event: Event): void {
    if ((event as KeyboardEvent).key === 'Escape') hide()
  }

  function forget(node: Text): void {
    const host = nodeHosts.get(node)
    if (!host) return
    const group = entries.get(host)
    group?.delete(node)
    if (group?.size === 0) entries.delete(host)
    nodeHosts.delete(node)
    if (activeHost === host) refresh()
  }

  function reset(): void {
    hide()
    entries = new WeakMap()
    nodeHosts = new WeakMap()
  }

  function forcedAncestor(node: Text): { host: Element; entry: HoverEntry } | undefined {
    for (let host = node.parentElement; host; host = host.parentElement) {
      if (!entries.has(host) || !sourceOf(host)) continue
      const group = entries.get(host)
      if (!group) continue
      for (const [root, entry] of group) {
        if (root !== node && entry.forceRoot && records.ownText(root)) return { host, entry }
      }
    }
    return undefined
  }

  return {
    format(node: Text, source: string, translated: string, options: BilingualTextOptions = {}): string {
      const original = source.trim()
      const translation = translated.trim()
      if (!enabled() || original === translation || !translation) {
        forget(node)
        return translated
      }
      const inherited = forcedAncestor(node)
      const hoverSource = inherited?.entry.source ?? options.getHoverSource ?? options.hoverSource ?? source
      const currentSource = typeof hoverSource === 'function' ? hoverSource() : hoverSource
      if (!ENGLISH_RE.test(currentSource)) {
        forget(node)
        return translated
      }
      const host = inherited?.host ?? options.host ?? node.parentElement
      const mode = style()
      const hover =
        mode === 'hover' ||
        !!inherited ||
        options.forceHover ||
        original.length > 40 ||
        original.length + translation.length > 64 ||
        !!host?.closest(COMPACT_SELECTOR)
      if (hover) {
        if (!host || !host.contains(node)) {
          forget(node)
          return translated
        }
        if (nodeHosts.get(node) !== host) forget(node)
        const group = entries.get(host) ?? new Map<Text, HoverEntry>()
        const whole =
          !!inherited || options.hoverSource !== undefined || options.getHoverSource !== undefined || options.forceHover === true
        group.set(node, {
          source: hoverSource,
          whole,
          forceRoot: !inherited && options.forceHover === true,
          context: whole && typeof hoverSource === 'string' ? sourceSnapshot(host) : undefined
        })
        entries.set(host, group)
        nodeHosts.set(node, host)
        return translated
      }
      forget(node)
      const leading = source.match(/^\s*/)?.[0] ?? ''
      const trailing = source.match(/\s*$/)?.[0] ?? ''
      return `${leading}${mode === 'brackets' ? `${translation}（${original}）` : `${original} ${translation}`}${trailing}`
    },
    forget,
    reset,
    attach(): void {
      if (attached) return
      attached = true
      doc.addEventListener('pointerover', onPointerOver, true)
      doc.addEventListener('pointerout', onPointerOut, true)
      doc.addEventListener('focusin', onFocusIn, true)
      doc.addEventListener('focusout', hide, true)
      doc.addEventListener('blur', hide, true)
      doc.addEventListener('keydown', onKeyDown, true)
      doc.addEventListener('scroll', hide, true)
      doc.defaultView?.addEventListener('resize', hide)
      doc.defaultView?.addEventListener('blur', hide)
    },
    detach(): void {
      if (attached) {
        attached = false
        doc.removeEventListener('pointerover', onPointerOver, true)
        doc.removeEventListener('pointerout', onPointerOut, true)
        doc.removeEventListener('focusin', onFocusIn, true)
        doc.removeEventListener('focusout', hide, true)
        doc.removeEventListener('blur', hide, true)
        doc.removeEventListener('keydown', onKeyDown, true)
        doc.removeEventListener('scroll', hide, true)
        doc.defaultView?.removeEventListener('resize', hide)
        doc.defaultView?.removeEventListener('blur', hide)
      }
      reset()
    }
  }
}

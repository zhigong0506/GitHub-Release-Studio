/** 时间句只改原有文字，保留作者、日期链接、按钮及 React 持有的所有节点。 */
import { ELEMENT_NODE, isTextNode, TIME_TAGS } from './dom'
import { sentenceOf, type Sentence } from './inline'
import { MAX_SENTENCE_KEY, sentenceKey, SLOT, splitTemplate } from './inline-key'
import { normalizeText, withLeading, withTrailing } from './matcher'
import { CONTESTED, type RecordStore } from './records'
import type { TimeAffixes } from './time-text'

interface TimeOrderHost {
  readonly records: RecordStore
  source(node: Text): string | typeof CONTESTED
  enabled(): boolean
  skipped(element: Element): boolean
  timeAllowed(element: Element): boolean
  translate(key: string): string | undefined
  inline(key: string): string | undefined
  write(node: Text, source: string, translated: string, parent: Element): void
  release(node: Text, written: string): void
  /** 时间两侧没有可写的 Text 时，借用时间的显示文字。日期无效时保留原来的动词。 */
  decorate(time: Element, value?: TimeAffixes): boolean
}

interface Phrase {
  readonly values: Map<Text, string>
  readonly decorated: Set<Element>
}

const WRAPPERS = new Set(['a', 'span', 'strong', 'div'])
const PLAIN_SPAN =
  ':is(span,strong):not([role],[tabindex],[data-component],[aria-hidden="true"],[class*="actorLogin"],[data-testid*="author"])'
const MAX_DEPTH = 4

/** 仅穿过单独呈现时间的包装层，绝不在整行、作者按钮等子树里搜索日期。 */
function timeIn(slot: Element): Element | undefined {
  let element = slot
  for (let depth = 0; depth < MAX_DEPTH; depth++) {
    if (TIME_TAGS.has(element.localName)) return element
    if (!WRAPPERS.has(element.localName) || element.childElementCount !== 1) return
    for (const child of element.childNodes) if (isTextNode(child) && /\S/.test(child.data)) return
    element = element.firstElementChild!
  }
  return undefined
}

export function createTimeOrder(host: TimeOrderHost) {
  const pending = new Set<Element>()
  const active = new Map<Element, Phrase>()
  const known = new WeakSet<Element>()
  const original = (group: readonly Text[]): string => group.map(node => host.records.peekText(node)).join('')

  function note(time: Element): void {
    if (!host.enabled() || !time.isConnected) return
    let parent = time.parentElement
    for (let depth = 0; parent && depth < MAX_DEPTH; depth++, parent = parent.parentElement) {
      known.add(parent)
      pending.add(parent)
      if (parent.childElementCount !== 1 || !WRAPPERS.has(parent.localName)) break
    }
  }

  function eligible(time: Element): boolean {
    const format = time.getAttribute('format')
    return format !== 'duration' && format !== 'elapsed' && host.timeAllowed(time)
  }

  function plainTexts(slot: Element | undefined): Text[] | undefined {
    if (!slot || slot.firstElementChild || !slot.matches(PLAIN_SPAN) || host.skipped(slot)) return
    return [...slot.childNodes].filter(isTextNode)
  }

  /** <span>Last edited</span> by <作者> <时间>：只将动作 span 并入原文字组，不碰作者。 */
  function attribution(sentence: Sentence): Sentence {
    const { groups, slots, marks } = sentence
    if (slots.length !== 3 || original(groups[1]!).trim() !== 'by') return sentence
    const action = plainTexts(slots[0])
    if (!action?.length) return sentence
    return {
      groups: [[...groups[0]!, ...action, ...groups[1]!], ...groups.slice(2)],
      slots: slots.slice(1),
      marks: marks.slice(1)
    }
  }

  function write(phrase: Phrase, group: readonly Text[], value: string, parent: Element): void {
    group.forEach((node, index) => {
      const source = host.source(node)
      if (source === CONTESTED) return
      const text = index === 0 ? value : ''
      host.write(node, source, text, parent)
      phrase.values.set(node, text)
    })
  }

  /** 优先使用完整句型，处理多日期、作者、提交号等。普通行内句只补其无法写入的末尾动作。 */
  function whole(parent: Element, sentence: Sentence, phrase: Phrase): boolean {
    const { groups, marks, slots } = attribution(sentence)
    const texts = groups.map(original)
    const key = sentenceKey(texts, marks)
    if (key.length > MAX_SENTENCE_KEY) return false
    const last = slots.length - 1
    const time = timeIn(slots[last]!)
    const explicit = host.translate(key)
    const inline = explicit ? undefined : host.inline(key)
    // 普通行内句已有文本承载所有译文时，无须重复接管（例如 Fixed <日期> via commit ...）。
    if (inline && splitTemplate(inline, slots.length)?.every((part, i) => !part.trim() || groups[i]!.length)) return true
    if (!time || !eligible(time)) return false
    const translated = explicit ?? inline
    if (!translated) return false
    const parts = splitTemplate(translated, slots.length)
    if (!parts || !/[于於]\s*$/.test(parts[last]!)) return false
    if (!explicit && (!parts.at(-1)?.trim() || /[用位关關][于於]\s*$/.test(parts[last]!))) return false
    for (let i = 0; i < slots.length; i++) {
      if (parts[i]!.trim() && !groups[i]!.length && !(explicit && i === last)) return false
      if (i !== last && /[于於]\s*$/.test(parts[i]!)) {
        const other = timeIn(slots[i]!)
        if (!other || !eligible(other)) return false
      }
    }
    if (groups.some(group => group.some(node => host.source(node) === CONTESTED))) return true
    const before = groups[last]!.length ? '' : parts[last]!
    const after = groups.at(-1)!.length ? '' : parts.at(-1)!
    if (before || after) {
      if (!host.decorate(time, { before, after })) return true
      phrase.decorated.add(time)
    }
    groups.forEach((group, i) => {
      if (!texts[i]!.trim() && !parts[i]!.trim()) return
      let value = parts[i]!
      if (i === 0) value = withLeading(texts[i]!, value.trimStart())
      if (i === slots.length) value = withTrailing(texts[i]!, value.trimEnd())
      write(phrase, group, value, parent)
    })
    return true
  }

  /** 列表常把动作放进独立 span，左右还夹有头像、筛选器、分隔符、检查状态等。只动紧邻日期的一组字。 */
  function adjacent(parent: Element, { groups, slots }: Sentence, phrase: Phrase): void {
    slots.forEach((slot, index) => {
      const time = timeIn(slot)
      if (!time || !eligible(time)) return
      let group = groups[index]!
      if (!original(group).trim()) {
        const previous = plainTexts(slots[index - 1])
        if (!previous) return
        group = previous
      }
      const text = original(group)
      const action = normalizeText(text)
      if (!action || action.length >= MAX_SENTENCE_KEY) return
      const translated = host.translate(action + SLOT)
      const parts = translated && splitTemplate(translated, 1)
      if (!parts || !parts[1] || group.some(node => host.source(node) === CONTESTED)) return
      if (!host.decorate(time, { before: '', after: parts[1] })) return
      phrase.decorated.add(time)
      const space = group === groups[index] || !original(groups[index]!) ? parts[0]! : parts[0]!.trimEnd()
      write(phrase, group, withLeading(text, space), parent)
    })
  }

  function refresh(parent: Element): Phrase | undefined {
    if (!parent.isConnected || !host.enabled() || parent.matches('button,[role="button"]')) return
    const sentence = sentenceOf(parent)
    if (!sentence || !sentence.slots.some(timeIn) || host.skipped(parent)) return
    const phrase: Phrase = { values: new Map(), decorated: new Set() }
    // PR 合并说明的句号在独立 span 中，留给原来的标点逻辑。
    const last = sentence.slots.at(-1)!
    if (
      last.localName === 'span' &&
      last.textContent?.trim().match(/^[.。]$/) &&
      sentence.slots.length > 1 &&
      !original(sentence.groups.at(-1)!).trim()
    ) {
      const { groups, slots, marks } = sentence
      if (whole(parent, { groups: groups.slice(0, -1), slots: slots.slice(0, -1), marks: marks.slice(0, -1) }, phrase))
        return phrase.values.size ? phrase : undefined
    }
    if (!whole(parent, sentence, phrase)) adjacent(parent, sentence, phrase)
    return phrase.values.size ? phrase : undefined
  }

  return {
    note,
    changed(node: Node) {
      let element = node.nodeType === ELEMENT_NODE ? (node as Element) : node.parentElement
      for (let depth = 0; element && depth <= MAX_DEPTH; depth++, element = element.parentElement) {
        if (known.has(element)) pending.add(element)
      }
    },
    flush(moved?: (parent: Element) => boolean) {
      // 一批移除只检查一次已使用的宿主，不遍历整棵被移除的子树。
      if (moved) for (const parent of active.keys()) if (!parent.isConnected || moved(parent)) pending.add(parent)
      if (!pending.size) return
      const stale = new Set<Element>()
      const used = new Set<Element>()
      for (const parent of pending) {
        const previous = active.get(parent)
        const phrase = refresh(parent)
        if (previous) {
          for (const [node, written] of previous.values) if (!phrase?.values.has(node)) host.release(node, written)
          for (const time of previous.decorated) stale.add(time)
        }
        if (phrase) {
          active.set(parent, phrase)
          for (const time of phrase.decorated) used.add(time)
        } else active.delete(parent)
      }
      pending.clear()
      for (const time of stale) if (!used.has(time)) host.decorate(time)
    },
    reset() {
      const parents = [...active.keys()]
      for (const parent of parents) pending.add(parent)
      this.flush()
      return parents
    }
  }
}

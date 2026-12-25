import { childTexts } from './dom'

const SVG_NS = 'http://www.w3.org/2000/svg'
const AXIS_SELECTOR = 'svg.highcharts-root .highcharts-xaxis-labels'
const DATE_RE =
  /^(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)(?: (?:\d{1,2}(?:,? \d{4})?|\d{4}))?$/
const ELLIPSIS_RE = /(…|\.{3})$/

/** 只识别 Highcharts 横轴日期缩写使用的 title + 单一可见 Text 结构。 */
export function chartDateTitle(node: Text): Element | null {
  const label = node.parentElement
  if (label?.namespaceURI !== SVG_NS || label.localName !== 'text' || !label.closest(AXIS_SELECTOR)) return null
  if (childTexts(label).length !== 1 || label.children.length !== 1) return null
  const title = label.firstElementChild
  return title?.localName === 'title' && title.childElementCount === 0 ? title : null
}

/** 不是通用前缀翻译：用户自定义系列、字段与分类即使有 title 也不推断。 */
export function isChartDate(source: string): boolean {
  return DATE_RE.test(source)
}

/** 保持 Highcharts 的原有截断预算；不扩大 SVG 标签或增删其节点。 */
export function fitChartDate(node: Text, source: string, translated: string): string {
  const ellipsis = ELLIPSIS_RE.exec(source)?.[1] ?? '…'
  const label = node.parentElement
  const doc = node.ownerDocument
  const view = doc.defaultView
  if (!label || !view) return translated + ellipsis
  try {
    const context = doc.createElement('canvas').getContext('2d')
    if (!context) return translated + ellipsis
    const style = view.getComputedStyle(label)
    context.font = [style.fontStyle, style.fontWeight, style.fontSize, style.fontFamily].join(' ')
    const spacing = Number.parseFloat(style.letterSpacing) || 0
    const measure = (text: string): number => context.measureText(text).width + Math.max(0, text.length - 1) * spacing
    const width = measure(source)
    if (!(width > 0)) return translated + ellipsis
    const chars = [...translated]
    // 省略号本身也计入宽度；至少保留原生省略号，完整日期仍可在 title 查看。
    while (chars.length > 0 && measure(chars.join('') + ellipsis) > width) chars.pop()
    return chars.join('') + ellipsis
  } catch {
    // 没有 Canvas 的宿主仍可翻译；常规浏览器不会进入这里。
    return translated + ellipsis
  }
}

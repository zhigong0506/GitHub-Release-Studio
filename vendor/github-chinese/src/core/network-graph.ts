/** GitHub 网络图在主世界绘制 canvas；只接管图表自身的月份与所有者表头，不接管用户文字。 */
import type { PageLocale } from '../shared/locale'

export const NETWORK_GRAPH_REFRESH_EVENT = 'gcn:network-graph-refresh'
const QUERY_CN = 'gcn:network-graph-zh-CN'
const QUERY_TW = 'gcn:network-graph-zh-TW'
const QUERY_TIME = 'gcn:network-graph-time'
const BRIDGE_KEY = Symbol.for('github-chinese.network-graph')
const NETWORK_PATH = /^[/][^/]+[/][^/]+[/]network[/]?$/

interface GraphLocale {
  readonly locale: PageLocale
  readonly translateTime: boolean
}

interface GraphChrome {
  readonly ctx: CanvasRenderingContext2D
  readonly headerHeight: number
  months: string[]
  draw(): void
  drawTimeline(ctx: CanvasRenderingContext2D): unknown
  drawUsers(ctx: CanvasRenderingContext2D): unknown
}

interface Network {
  readonly chrome?: GraphChrome
  init(...args: unknown[]): unknown
}

interface GraphElement extends HTMLElement {
  readonly network?: Network
}

/** 跨世界只派发不带 detail 的可取消事件，兼容 Firefox；设置仍由隔离世界持有。 */
export function createNetworkGraphLocaleSource(win: Window, state: () => GraphLocale | undefined): { refresh(): void; stop(): void } {
  let stopped = false
  const onCN = (event: Event): void => {
    if (!stopped && state()?.locale === 'zh-CN') event.preventDefault()
  }
  const onTW = (event: Event): void => {
    if (!stopped && state()?.locale === 'zh-TW') event.preventDefault()
  }
  const onTime = (event: Event): void => {
    if (!stopped && state()?.translateTime) event.preventDefault()
  }
  win.addEventListener(QUERY_CN, onCN)
  win.addEventListener(QUERY_TW, onTW)
  win.addEventListener(QUERY_TIME, onTime)
  const refresh = (): void => {
    win.dispatchEvent(new Event(NETWORK_GRAPH_REFRESH_EVENT))
  }
  return {
    refresh,
    stop() {
      stopped = true
      win.removeEventListener(QUERY_CN, onCN)
      win.removeEventListener(QUERY_TW, onTW)
      win.removeEventListener(QUERY_TIME, onTime)
      refresh()
    }
  }
}

/** 只包装网络图实例的方法；不修改 CanvasRenderingContext2D 原型或其他画布。 */
export function installNetworkGraphBridge(win: Window): () => void {
  const registry = win as unknown as Record<symbol, { uninstall(): void } | undefined>
  registry[BRIDGE_KEY]?.uninstall()
  let removed = false
  const records = new Map<GraphElement, { network: Network; stop(): void; attach(): void }>()
  const query = (name: string): boolean => !win.dispatchEvent(new Event(name, { cancelable: true }))
  const state = (): GraphLocale | undefined => {
    // 仓库网络页才接管；包括自托管企业站点，路径与原图组件两者都必须匹配。
    if (!NETWORK_PATH.test(win.location.pathname)) return
    const locale = query(QUERY_TW) ? 'zh-TW' : query(QUERY_CN) ? 'zh-CN' : undefined
    return locale ? { locale, translateTime: query(QUERY_TIME) } : undefined
  }

  function watch(element: GraphElement, network: Network): void {
    const initDescriptor = Object.getOwnPropertyDescriptor(network, 'init')
    const originalInit = network.init
    let chrome: GraphChrome | undefined
    let undoChrome: (() => void) | undefined

    function attach(): void {
      const next = network.chrome
      if (next === chrome) return
      undoChrome?.()
      chrome = next
      if (!next || !Array.isArray(next.months) || typeof next.drawTimeline !== 'function' || typeof next.drawUsers !== 'function') return
      const timelineDescriptor = Object.getOwnPropertyDescriptor(next, 'drawTimeline')
      const usersDescriptor = Object.getOwnPropertyDescriptor(next, 'drawUsers')
      const originalTimeline = next.drawTimeline
      const originalUsers = next.drawUsers
      function timeline(this: GraphChrome, ctx: CanvasRenderingContext2D): unknown {
        const current = state()
        const months = this.months
        // 使用图表自己的测量、居中和绘制流程；退出调用就恢复原月份表。
        if (current?.translateTime && months.length === 12) this.months = months.map((_, index) => `${index + 1}月`)
        try {
          return originalTimeline.call(this, ctx)
        } finally {
          this.months = months
        }
      }
      function users(this: GraphChrome, ctx: CanvasRenderingContext2D): unknown {
        const current = state()
        if (!current) return originalUsers.call(this, ctx)
        const fillDescriptor = Object.getOwnPropertyDescriptor(ctx, 'fillText')
        const originalFill = ctx.fillText
        const headerY = this.headerHeight / 2 + 3
        // GitHub 表头是固定坐标、三个参数；用户名有第四个 maxWidth 参数，即使叫 Owners 也不改。
        function fill(this: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth?: number): void {
          const translated =
            text === 'Owners' && x === 40 && y === headerY && maxWidth === undefined
              ? current!.locale === 'zh-TW'
                ? '擁有者'
                : '所有者'
              : text
          if (maxWidth === undefined) originalFill.call(this, translated, x, y)
          else originalFill.call(this, translated, x, y, maxWidth)
        }
        ctx.fillText = fill
        try {
          return originalUsers.call(this, ctx)
        } finally {
          if (ctx.fillText === fill) restore(ctx, 'fillText', fillDescriptor)
        }
      }
      next.drawTimeline = timeline
      next.drawUsers = users
      undoChrome = () => {
        if (next.drawTimeline === timeline) restore(next, 'drawTimeline', timelineDescriptor)
        if (next.drawUsers === users) restore(next, 'drawUsers', usersDescriptor)
      }
      drawSafely(next)
    }

    function init(this: Network, ...args: unknown[]): unknown {
      const result = originalInit.apply(this, args)
      // 元数据加载后同一任务内重绘，避免等下一次鼠标移动或窗口缩放才出现译文。
      attach()
      return result
    }
    if (typeof originalInit === 'function') network.init = init
    records.set(element, {
      network,
      attach,
      stop() {
        undoChrome?.()
        if (network.init === init) restore(network, 'init', initDescriptor)
      }
    })
    attach()
  }

  function scan(redraw = false): void {
    if (removed) return
    // 绝大多数页面没有网络图；翻译器写入 DOM 时不为它们遍历文档。
    if (records.size === 0 && !NETWORK_PATH.test(win.location.pathname)) return
    for (const [element, record] of records) {
      if (!element.isConnected || element.network !== record.network) {
        record.stop()
        records.delete(element)
      }
    }
    for (const element of win.document.querySelectorAll<GraphElement>('network-graph')) {
      const network = element.network
      if (!network) continue
      const record = records.get(element)
      if (!record) watch(element, network)
      else {
        record.attach()
        if (redraw) drawSafely(network.chrome)
      }
    }
  }

  const refresh = (): void => scan(true)
  const observer = new MutationObserver(() => scan())
  observer.observe(win.document, { childList: true, subtree: true })
  const events = [NETWORK_GRAPH_REFRESH_EVENT, 'turbo:load', 'turbo:render', 'turbo:frame-load', 'soft-nav:success', 'popstate', 'pageshow']
  for (const event of events) win.addEventListener(event, refresh)
  // 自定义元素可能在 DOM 已存在后才升级，升级本身不产生 DOM 变动。
  void win.customElements.whenDefined('network-graph').then(() => scan(true))
  scan()
  const uninstall = (): void => {
    if (removed) return
    removed = true
    observer.disconnect()
    for (const event of events) win.removeEventListener(event, refresh)
    for (const [element, record] of records) {
      record.stop()
      if (element.isConnected) drawSafely(record.network.chrome)
    }
    records.clear()
    if (registry[BRIDGE_KEY]?.uninstall === uninstall) delete registry[BRIDGE_KEY]
  }
  registry[BRIDGE_KEY] = { uninstall }
  return uninstall
}

function restore(target: object, key: string, descriptor: PropertyDescriptor | undefined): void {
  if (descriptor) Object.defineProperty(target, key, descriptor)
  else Reflect.deleteProperty(target, key)
}

/** 元数据尚未完整或 GitHub 绘图实现变动时，扩展主动重绘失败不能打断页面。 */
function drawSafely(chrome: GraphChrome | undefined): void {
  try {
    chrome?.draw()
  } catch {
    // 页面之后正常绘制时仍可重试。
  }
}

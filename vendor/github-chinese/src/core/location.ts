/**
 * 软导航检测：GitHub 用 Turbo 与 React 路由改地址而不刷新页面。
 * 监听导航事件、Navigation API（可用时）与 DOM 变动，地址变化时回调。
 */

/** document 上派发的软导航事件 */
export const DOCUMENT_NAVIGATION_EVENTS: readonly string[] = [
  'turbo:load',
  'turbo:render',
  'turbo:frame-render',
  'turbo:frame-load',
  'turbo:restored',
  'soft-nav:end',
  'soft-nav:success',
  'pjax:end'
]

/** 已确认开始的访问；不监听可取消的 before-visit，也不把预取或普通表单请求当作导航 */
export const DOCUMENT_NAVIGATION_START_EVENTS: readonly string[] = ['turbo:visit', 'soft-nav:start', 'pjax:send']

/** 失败的访问也要结束渲染等待，避免后续地址变化一直沿用等待状态 */
export const DOCUMENT_NAVIGATION_ERROR_EVENTS: readonly string[] = [
  'soft-nav:error',
  'turbo:fetch-request-error',
  'turbo:fetch-error',
  'turbo:frame-missing',
  'pjax:error'
]

/** window 上的导航事件 */
export const WINDOW_NAVIGATION_EVENTS: readonly string[] = ['popstate', 'pageshow', 'hashchange']

export interface NavigationHost {
  readonly document: Document
  readonly location: Location
  readonly MutationObserver: typeof MutationObserver
  requestAnimationFrame?(callback: FrameRequestCallback): number
  cancelAnimationFrame?(handle: number): void
  addEventListener(type: string, listener: () => void, options?: boolean | AddEventListenerOptions): void
  removeEventListener(type: string, listener: () => void, options?: boolean | EventListenerOptions): void
}

export interface NavigationWatcher {
  readonly running: boolean
  start(): void
  stop(): void
  /** 立即比较地址，变化时回调 */
  check(): void
}

interface NavigationApi {
  addEventListener(type: string, listener: (event: Event) => void): void
  removeEventListener(type: string, listener: (event: Event) => void): void
}

interface NavigationLifecycle {
  onStart?(): void
  onRender?(): void
}

export function createNavigationWatcher(
  host: NavigationHost,
  onChange: (href: string) => void,
  lifecycle: NavigationLifecycle = {}
): NavigationWatcher {
  let running = false
  let lastHref = ''
  let observer: MutationObserver | null = null
  let navigating = false
  /** Navigation API 先于 popstate；没有显式导航事件的 React 恢复挂起到绘制前 */
  let traversal: object | null = null
  let traversalTimer: ReturnType<typeof setTimeout> | null = null
  let traversalFrame: number | null = null
  const navigation = (host as { readonly navigation?: NavigationApi }).navigation

  const check = (): void => {
    if (!running) return
    const href = host.location.href
    if (href === lastHref) return
    lastHref = href
    onChange(href)
  }
  const clearTraversal = (): void => {
    traversal = null
    if (traversalTimer !== null) clearTimeout(traversalTimer)
    traversalTimer = null
    if (traversalFrame !== null) host.cancelAnimationFrame?.(traversalFrame)
    traversalFrame = null
  }
  const begin = (): void => {
    if (!running) return
    clearTraversal()
    if (navigating) return
    navigating = true
    lifecycle.onStart?.()
  }
  const render = (event?: Event): void => {
    if (!running) return
    check()
    // 后台 turbo-frame（通知、悬停卡片等）不能提前结束仍在等待换屏的页面导航。
    const target = event?.target as Element | null | undefined
    const frame = target?.nodeType === 1 ? target.closest('turbo-frame') : null
    if (frame !== null && frame.id !== 'repo-content-turbo-frame' && frame.id !== 'user-profile-frame') return
    navigating = false
    clearTraversal()
    // URL 可先于 DOM 更新；同 URL 的重新渲染也不能跳过。
    lifecycle.onRender?.()
  }
  const traverse = (): void => {
    if (host.location.href.split('#')[0] !== lastHref.split('#')[0] && !navigating) {
      traversal = {}
      navigating = true
      lifecycle.onStart?.()
    }
    check()
  }
  const popstate = (): void => {
    traverse()
    const pending = traversal
    if (pending === null || traversalFrame !== null || traversalTimer !== null) return
    const finish = (): void => {
      traversalFrame = null
      traversalTimer = null
      // Turbo 的 popstate 处理同步开始恢复访问；收到显式开始事件后改等实际渲染。
      // 无显式生命周期的 React 恢复在本帧绘制前收口，让当前 DOM 及时按新范围重译。
      if (running && traversal === pending) render()
    }
    const requestFrame = host.requestAnimationFrame?.bind(host)
    if (requestFrame) {
      traversalFrame = requestFrame(finish)
      // 后台标签页可能暂停 RAF；避免永远保留旧作用域的导航保护。
      traversalTimer = setTimeout(finish, 1000)
    } else {
      // 不支持 RAF 的宿主保留任务队列兜底。
      traversalTimer = setTimeout(finish, 0)
    }
  }
  const entryChange = (event: Event): void => {
    if ((event as Event & { navigationType?: string }).navigationType === 'traverse') traverse()
    else check()
  }

  return {
    get running() {
      return running
    },

    start() {
      if (running) return
      running = true
      lastHref = host.location.href
      for (const type of DOCUMENT_NAVIGATION_START_EVENTS) host.document.addEventListener(type, begin, true)
      for (const type of [...DOCUMENT_NAVIGATION_EVENTS, ...DOCUMENT_NAVIGATION_ERROR_EVENTS]) host.document.addEventListener(type, render)
      host.addEventListener('popstate', popstate, true)
      host.addEventListener('pageshow', render)
      host.addEventListener('hashchange', check)
      navigation?.addEventListener('currententrychange', entryChange)
      observer = new host.MutationObserver(check)
      observer.observe(host.document, { childList: true, subtree: true })
    },

    stop() {
      if (!running) return
      running = false
      navigating = false
      clearTraversal()
      for (const type of DOCUMENT_NAVIGATION_START_EVENTS) host.document.removeEventListener(type, begin, true)
      for (const type of [...DOCUMENT_NAVIGATION_EVENTS, ...DOCUMENT_NAVIGATION_ERROR_EVENTS])
        host.document.removeEventListener(type, render)
      host.removeEventListener('popstate', popstate, true)
      host.removeEventListener('pageshow', render)
      host.removeEventListener('hashchange', check)
      navigation?.removeEventListener('currententrychange', entryChange)
      observer?.disconnect()
      observer = null
    },

    check
  }
}

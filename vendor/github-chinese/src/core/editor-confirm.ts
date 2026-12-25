/** GitHub 文件编辑器使用原生 confirm；只翻译它固定的放弃更改提示。 */
import type { PageLocale } from '../shared/locale'

const QUERY_CN = 'gcn:editor-confirm-zh-CN'
const QUERY_TW = 'gcn:editor-confirm-zh-TW'
const BRIDGE_KEY = Symbol.for('github-chinese.editor-confirm')
const EDITOR_PATH = /^[/][^/]+[/][^/]+[/](?:new|edit)[/][^/]+(?:[/].*)?$/
const DISCARD_MESSAGE = 'You have unsaved changes. Do you want to discard them?'
const DISCARD_TRANSLATIONS: Readonly<Record<PageLocale, string>> = {
  'zh-CN': '有未保存的更改。是否放弃？',
  'zh-TW': '有未儲存的變更。要捨棄嗎？'
}

/** 同步询问隔离世界的实时设置，不向主世界复制设置或通过 detail 传对象。 */
export function createEditorConfirmLocaleSource(win: Window, locale: () => PageLocale | undefined): { stop(): void } {
  let stopped = false
  const onCN = (event: Event): void => {
    if (!stopped && locale() === 'zh-CN') event.preventDefault()
  }
  const onTW = (event: Event): void => {
    if (!stopped && locale() === 'zh-TW') event.preventDefault()
  }
  win.addEventListener(QUERY_CN, onCN)
  win.addEventListener(QUERY_TW, onTW)
  return {
    stop() {
      if (stopped) return
      stopped = true
      win.removeEventListener(QUERY_CN, onCN)
      win.removeEventListener(QUERY_TW, onTW)
    }
  }
}

/** 不处理任意对话框或 beforeunload；每次调用时同步检查路径和翻译状态。 */
export function installEditorConfirmBridge(win: Window): () => void {
  const registry = win as unknown as Record<symbol, { uninstall(): void } | undefined>
  registry[BRIDGE_KEY]?.uninstall()
  const descriptor = Object.getOwnPropertyDescriptor(win, 'confirm')
  const original = win.confirm
  if (typeof original !== 'function') return () => undefined
  let removed = false
  const query = (name: string): boolean => !win.dispatchEvent(new Event(name, { cancelable: true }))
  function confirm(this: Window, ...args: Parameters<Window['confirm']>): boolean {
    if (!removed && args[0] === DISCARD_MESSAGE && win.location.hostname === 'github.com' && EDITOR_PATH.test(win.location.pathname)) {
      const locale = query(QUERY_TW) ? 'zh-TW' : query(QUERY_CN) ? 'zh-CN' : undefined
      if (locale) args[0] = DISCARD_TRANSLATIONS[locale]
    }
    return original.apply(this, args)
  }
  try {
    Object.defineProperty(win, 'confirm', {
      configurable: descriptor?.configurable ?? true,
      enumerable: descriptor?.enumerable ?? true,
      writable: descriptor && 'writable' in descriptor ? descriptor.writable : true,
      value: confirm
    })
  } catch {
    // 页面锁定了原生属性时保持原行为，不影响其余主世界桥接。
    return () => undefined
  }
  const uninstall = (): void => {
    if (removed) return
    removed = true
    if (win.confirm === confirm) {
      if (descriptor) Object.defineProperty(win, 'confirm', descriptor)
      else Reflect.deleteProperty(win, 'confirm')
    }
    if (registry[BRIDGE_KEY]?.uninstall === uninstall) Reflect.deleteProperty(registry, BRIDGE_KEY)
  }
  registry[BRIDGE_KEY] = { uninstall }
  return uninstall
}

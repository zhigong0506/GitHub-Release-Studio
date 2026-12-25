import type { UiLanguage } from '../shared/locale'

const PREFERENCE_KEY = 'gcn-search-qualifier-hide-language-less'
const ROOT = 'data-gcn-search-qualifier-assistant'
const FILTER = 'data-gcn-search-qualifier-hide-language-less'
const QUICK_SEARCH_PILLS = 'data-gcn-quick-search-pills'
const STYLE_ID = 'gcn-search-qualifier-assistant-style'
const QUICK_SEARCH_INPUT =
  '[role="dialog"] input#query-builder-test, dialog input#query-builder-test, input#query-builder-test, [role="dialog"] input#qbsearch-input, dialog input#qbsearch-input, input#qbsearch-input, [role="dialog"] input[data-target="qbsearch-input.input"], input[data-target="qbsearch-input.input"], form[action="/search"] input[role="combobox"], [role="dialog"] input[role="combobox"][aria-label^="Search or jump to"], [role="dialog"] input[role="combobox"][aria-label^="搜索或跳转到"], [role="dialog"] input[role="combobox"][aria-label^="搜尋或跳至"], [role="dialog"] input[role="combobox"]'
const RESULTS = '[data-testid="results-list"]'
const LANGUAGE = '[class*="languageCircleWrapper"]'
type SearchInput = HTMLInputElement | HTMLTextAreaElement
type Insert = string | (() => string)
type Item = { label: string; key: string; insert: Insert }
type Group = { label: string; items: Item[] }
type SavedDisplay = { value: string; priority: string }

export interface SearchQualifierAssistantOptions {
  active: () => boolean
  locale: () => UiLanguage
}
export interface SearchQualifierAssistant {
  refresh(): void
  stop(): void
}

function ago(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0')
}
function groups(locale: UiLanguage): Group[] {
  const tw = locale === 'zh-TW'
  const en = locale === 'en'
  return [
    {
      label: tw ? '搜尋範圍' : en ? 'Search scope' : '搜索范围',
      items: [
        ['in:readme', 'in:readme'],
        ['in:name', 'in:name'],
        ['in:description', 'in:description'],
        ['in:topics', 'in:topics']
      ].map(([label, insert]) => ({ label: label!, key: 'in', insert: insert! }))
    },
    {
      label: tw ? '語言' : en ? 'Language' : '语言',
      items: [
        { label: 'language:', key: 'language', insert: 'language:' },
        ...[
          ['Python', 'python'],
          ['JavaScript', 'javascript'],
          ['TypeScript', 'typescript'],
          ['Go', 'go'],
          ['Rust', 'rust'],
          ['Java', 'java'],
          ['C++', 'c++']
        ].map(([label, value]) => ({ label: label!, key: 'language', insert: 'language:' + value! }))
      ]
    },
    {
      label: tw ? '品質' : en ? 'Quality' : '质量',
      items: [
        { label: 'stars:', key: 'stars', insert: 'stars:' },
        ...['100', '1000', '10000'].map(n => ({ label: '★>' + n, key: 'stars', insert: 'stars:>' + n })),
        { label: 'forks:', key: 'forks', insert: 'forks:' },
        { label: 'fork>100', key: 'forks', insert: 'forks:>100' }
      ]
    },
    {
      label: tw ? '推送時間' : en ? 'Push date' : '推送时间',
      items: [
        { label: 'pushed:', key: 'pushed', insert: 'pushed:' },
        { label: tw ? '近一週' : en ? 'Past week' : '近一周', key: 'pushed', insert: () => 'pushed:>' + ago(7) },
        { label: tw ? '近一個月' : en ? 'Past month' : '近一月', key: 'pushed', insert: () => 'pushed:>' + ago(30) },
        { label: tw ? '近三個月' : en ? 'Past 3 months' : '近三月', key: 'pushed', insert: () => 'pushed:>' + ago(90) },
        { label: en ? 'Past 6 months' : '近半年', key: 'pushed', insert: () => 'pushed:>' + ago(180) },
        { label: en ? 'Past year' : '近一年', key: 'pushed', insert: () => 'pushed:>' + ago(365) },
        { label: en ? 'This year' : '今年', key: 'pushed', insert: () => 'pushed:>=' + new Date().getFullYear() + '-01-01' }
      ]
    },
    {
      label: tw ? '狀態' : en ? 'Status' : '状态',
      items: [
        { label: 'archived:false', key: 'archived', insert: 'archived:false' },
        { label: 'is:public', key: 'is', insert: 'is:public' }
      ]
    },
    {
      label: tw ? '歸屬' : en ? 'Owner' : '归属',
      items: ['user', 'org', 'repo', 'topic'].map(key => ({ label: key + ':', key, insert: key + ':' }))
    },
    {
      label: en ? 'Sort' : '排序',
      items: [
        { label: 'sort:stars', key: 'sort', insert: 'sort:stars' },
        { label: 'sort:updated', key: 'sort', insert: 'sort:updated' }
      ]
    }
  ]
}

export function replaceSearchQualifier(query: string, key: string, insertion: string): string {
  const rest = (query.match(/\S+/g) ?? []).filter(token => token.length > 0 && !token.toLowerCase().startsWith(key + ':')).join(' ')
  return rest ? rest + ' ' + insertion : insertion
}

const WORDS = {
  'zh-CN': {
    title: '搜索限定符',
    hide: '隐藏没有编程语言的存储库',
    current: '当前搜索框：',
    empty: '(空)',
    clear: '清空',
    clearTitle: '清空当前搜索框',
    search: '立即搜索',
    searchTitle: '在当前搜索框内容上直接搜索',
    insert: '插入 {value}，光标移至末尾',
    missing: '找不到 GitHub 搜索输入框。请先打开顶部搜索框。'
  },
  'zh-TW': {
    title: '搜尋限定符',
    hide: '隱藏沒有程式語言的儲存庫',
    current: '目前搜尋框：',
    empty: '(空白)',
    clear: '清除',
    clearTitle: '清除目前搜尋框',
    search: '立即搜尋',
    searchTitle: '直接搜尋目前搜尋框內容',
    insert: '插入 {value}，游標移至末尾',
    missing: '找不到 GitHub 搜尋輸入框。請先開啟頂部搜尋框。'
  },
  en: {
    title: 'Search qualifiers',
    hide: 'Hide repositories without a programming language',
    current: 'Current search:',
    empty: '(empty)',
    clear: 'Clear',
    clearTitle: 'Clear the current search',
    search: 'Search now',
    searchTitle: 'Search the current query',
    insert: 'Insert {value} and move the cursor to the end',
    missing: 'Could not find the GitHub search box. Open the search box first.'
  }
} as const
const STYLE = [
  '[data-gcn-search-qualifier-assistant]{display:block;list-style:none;margin:0;padding:0;border-top:1px solid var(--borderColor-muted,#d8dee4);background:var(--bgColor-default,#fff);color:var(--fgColor-default,#1f2328);font:12px/1.5 var(--fontStack-sans,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif);text-align:left}',
  '[data-gcn-search-qualifier-assistant] *,[data-gcn-search-qualifier-assistant] *:before,[data-gcn-search-qualifier-assistant] *:after{box-sizing:border-box}',
  '[data-gcn-search-qualifier-assistant] button,[data-gcn-search-qualifier-assistant] input{font:inherit;color:inherit}',
  '[data-gcn-qualifier-details] summary{padding:8px 12px;color:var(--fgColor-default,#1f2328);font-weight:600;cursor:pointer;user-select:none}',
  '[data-gcn-qualifier-content]{max-height:min(38vh,320px);overflow:auto;padding:0 12px 10px}',
  '[data-gcn-qualifier-filter]{display:flex;align-items:flex-start;gap:8px;padding:6px 0;color:var(--fgColor-muted,#59636e);cursor:pointer}',
  '[data-gcn-qualifier-filter] input{margin:3px 0 0;accent-color:var(--focusColor-rest,#0969da)}',
  '[data-gcn-qualifier-preview]{margin:0 0 8px;padding:6px 8px;border:1px solid var(--borderColor-muted,#d8dee4);border-radius:6px;background:var(--bgColor-muted,#f6f8fa)}',
  '[data-gcn-qualifier-preview] span{display:block;margin-bottom:3px;color:var(--fgColor-muted,#59636e);font-size:11px}',
  '[data-gcn-qualifier-preview] code{display:block;overflow-wrap:anywhere;color:var(--fgColor-default,#1f2328);font:12px/1.45 var(--fontStack-monospace,ui-monospace,SFMono-Regular,monospace)}',
  '[data-gcn-qualifier-groups]{display:grid;gap:8px}',
  '[data-gcn-qualifier-group]+[data-gcn-qualifier-group]{margin-top:10px}',
  '[data-gcn-qualifier-group] h3{margin:0 0 5px;color:var(--fgColor-muted,#59636e);font-size:12px;font-weight:600}',
  '[data-gcn-qualifier-chips]{display:flex;flex-wrap:wrap;gap:5px}',
  '[data-gcn-qualifier-chip]{min-height:26px;padding:3px 8px;border:1px solid var(--borderColor-default,#d1d9e0);border-radius:6px;background:var(--bgColor-default,#fff);cursor:pointer;font-size:12px}',
  '[data-gcn-qualifier-chip]:hover{border-color:var(--borderColor-accent-emphasis,#0969da);background:var(--bgColor-accent-muted,#ddf4ff)}',
  '[data-gcn-qualifier-status]{min-height:0;padding:0;color:var(--fgColor-danger,#cf222e)}',
  '[data-gcn-qualifier-footer]{display:flex;justify-content:flex-end;gap:6px;padding-top:8px}',
  '[data-gcn-qualifier-footer] button{min-height:30px;padding:4px 10px;border:1px solid var(--borderColor-default,#d1d9e0);border-radius:6px;background:var(--bgColor-default,#fff);cursor:pointer}',
  '[data-gcn-qualifier-footer] [data-gcn-qualifier-search]{border-color:var(--button-primary-bgColor-rest,#1f883d);background:var(--button-primary-bgColor-rest,#1f883d);color:var(--button-primary-fgColor-rest,#fff)!important}',
  '[role="dialog"] [role="listbox"] ul[role="group"][data-gcn-quick-search-pills]{display:flex!important;flex-flow:row wrap!important;align-items:center;gap:6px!important;list-style:none!important;padding:4px 12px!important}',
  '[role="dialog"] [role="listbox"] ul[role="group"][data-gcn-quick-search-pills]>li[data-component="ActionList.Item"]{display:flex!important;flex:0 1 auto!important;width:auto!important;max-width:100%!important;margin:0!important}',
  '[role="dialog"] [role="listbox"] ul[role="group"][data-gcn-quick-search-pills]>li[data-component="ActionList.Item"]>[data-testid="quick-search-suggestion"], [role="dialog"] [role="listbox"] ul[role="group"][data-gcn-quick-search-pills]>li[data-component="ActionList.Item"][data-testid="quick-search-suggestion"][role="option"]{display:inline-flex!important;align-items:center;flex:0 1 auto!important;width:auto!important;min-width:0;max-width:100%!important;min-height:28px;padding:4px 10px!important;overflow:hidden;border:1px solid var(--borderColor-default,#d1d9e0)!important;border-radius:9999px!important;background:var(--bgColor-default,#fff)!important;color:var(--fgColor-default,#1f2328)!important;line-height:1.35;white-space:nowrap;text-overflow:ellipsis}',
  '[role="dialog"] [role="listbox"] ul[role="group"][data-gcn-quick-search-pills]>li[data-component="ActionList.Item"]>[data-testid="quick-search-suggestion"]:hover,[role="dialog"] [role="listbox"] ul[role="group"][data-gcn-quick-search-pills]>li[data-component="ActionList.Item"]>[data-testid="quick-search-suggestion"][aria-selected="true"]{border-color:var(--borderColor-accent-emphasis,#0969da)!important;background:var(--bgColor-accent-muted,#ddf4ff)!important}',
  '[role="dialog"] [role="listbox"] ul[role="group"][data-gcn-quick-search-pills]>li[data-component="ActionList.Item"]>[data-testid="quick-search-suggestion"]:focus-visible{outline:2px solid var(--focus-outlineColor,#0969da);outline-offset:1px}',
  'body[data-gcn-search-qualifier-hide-language-less="true"] [data-testid="results-list"]>div:not(:has([class*="languageCircleWrapper"])){display:none!important}'
].join('\n')

export function createSearchQualifierAssistant(doc: Document, options: SearchQualifierAssistantOptions): SearchQualifierAssistant {
  const view = doc.defaultView
  const hidden = new Map<HTMLElement, SavedDisplay>()
  let root: HTMLElement | undefined, mountedList: HTMLElement | undefined
  let preview: HTMLElement | undefined, status: HTMLElement | undefined, checkbox: HTMLInputElement | undefined
  let renderedLocale: UiLanguage | undefined,
    stopped = false,
    supportsHas = false
  try {
    supportsHas = !!view?.CSS?.supports('selector(:has(*))')
  } catch {
    /* Older engines use the observer fallback. */
  }
  const words = () => WORDS[options.locale()]
  function onSearchPage(): boolean {
    return view?.location.hostname.toLowerCase() === 'github.com' && /^\/search(?:\/|$)/.test(view.location.pathname)
  }
  function isQuickSearchInput(el: Element): boolean {
    if (!el.matches(QUICK_SEARCH_INPUT)) return false
    if (
      el.matches(
        '[role="dialog"] input[role="combobox"][aria-label^="Search or jump to"], [role="dialog"] input[role="combobox"][aria-label^="搜索或跳转到"], [role="dialog"] input[role="combobox"][aria-label^="搜尋或跳至"], [role="dialog"] input#query-builder-test, [role="dialog"] input#qbsearch-input, form[action="/search"] input[role="combobox"]'
      )
    )
      return true
    const dialog = el.closest('dialog,[role="dialog"]')
    return (
      !!dialog &&
      !dialog.querySelector('[data-testid="user-status-emoji-input"]') &&
      !!dialog.querySelector('[data-testid="quick-search-suggestion"]')
    )
  }
  function onRepoSearch(): boolean {
    const type = new URLSearchParams(view?.location.search ?? '').get('type')
    return type === null || type === 'repositories'
  }
  function queryFromUrl(): string {
    return new URLSearchParams(view?.location.search ?? '').get('q') ?? ''
  }
  function preference(): boolean {
    try {
      return view?.localStorage.getItem(PREFERENCE_KEY) === 'true'
    } catch {
      return false
    }
  }
  function savePreference(value: boolean): void {
    try {
      if (value) view?.localStorage.setItem(PREFERENCE_KEY, 'true')
      else view?.localStorage.removeItem(PREFERENCE_KEY)
    } catch {
      /* Continue without persistence. */
    }
  }
  function visible(el: HTMLElement): boolean {
    if (!el.isConnected || !view) return false
    for (let node: Element | null = el; node; node = node.parentElement) {
      const css = view.getComputedStyle(node)
      if (css.display === 'none' || css.visibility === 'hidden') return false
    }
    return el.getClientRects().length > 0
  }
  function inputValue(el: Element): SearchInput | undefined {
    if (el instanceof HTMLInputElement && el.type !== 'hidden') return el
    if (el instanceof HTMLTextAreaElement) return el
    return undefined
  }
  function findInput(): SearchInput | undefined {
    for (const el of doc.querySelectorAll(QUICK_SEARCH_INPUT)) {
      if (!isQuickSearchInput(el)) continue
      const input = inputValue(el)
      if (input && visible(input)) return input
    }
    return undefined
  }
  function findQuickSearchList(): HTMLElement | undefined {
    for (const input of doc.querySelectorAll(QUICK_SEARCH_INPUT)) {
      if (!isQuickSearchInput(input)) continue
      const searchInput = inputValue(input)
      if (!searchInput || !visible(searchInput)) continue
      const dialog = input.closest('dialog,[role="dialog"]')
      if (!dialog) continue
      for (const list of dialog.querySelectorAll('[role="listbox"]')) if (list instanceof HTMLElement && visible(list)) return list
    }
    return undefined
  }
  function markCompactSuggestionGroups(listbox?: HTMLElement): void {
    if (!listbox) {
      for (const group of doc.querySelectorAll<HTMLUListElement>('ul[role="group"][data-gcn-quick-search-pills]'))
        group.removeAttribute(QUICK_SEARCH_PILLS)
      return
    }
    const groups = listbox.querySelectorAll<HTMLUListElement>('ul[role="group"]')
    for (const group of groups) {
      const options = [
          ...group.querySelectorAll<HTMLElement>(
            ':scope > li[data-testid="quick-search-suggestion"][role="option"], :scope > li > [data-testid="quick-search-suggestion"][role="option"]'
          )
        ],
        label = (group.getAttribute('aria-label') ?? '').trim().toLowerCase()
      // GitHub changed suggestion IDs; group labels remain semantic and stable across result types.
      const kind = /^(recent|最近|最近使用)$/.test(label)
        ? 'recent'
        : /^(repositories|存储库|儲存庫)$/.test(label)
          ? 'repositories'
          : options.some(option => option.id.includes('-option-recent-'))
            ? 'recent'
            : options.some(option => option.id.includes('-option-repo-'))
              ? 'repositories'
              : undefined
      if (kind) {
        if (group.getAttribute(QUICK_SEARCH_PILLS) !== kind) group.setAttribute(QUICK_SEARCH_PILLS, kind)
      } else if (group.hasAttribute(QUICK_SEARCH_PILLS)) group.removeAttribute(QUICK_SEARCH_PILLS)
    }
  }
  function query(): string {
    return findInput()?.value ?? queryFromUrl()
  }
  function setValue(input: SearchInput, value: string): void {
    const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set
    if (setter) setter.call(input, value)
    else input.value = value
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new Event('change', { bubbles: true }))
  }
  function updatePreview(): void {
    if (!preview) return
    const caption = preview.querySelector('[data-gcn-qualifier-preview-label]'),
      code = preview.querySelector('code'),
      currentLabel = words().current,
      currentQuery = query() || words().empty
    if (caption && caption.textContent !== currentLabel) caption.textContent = currentLabel
    if (code && code.textContent !== currentQuery) code.textContent = currentQuery
  }
  function restore(el: HTMLElement, old: SavedDisplay): void {
    hidden.delete(el)
    if (old.value) el.style.setProperty('display', old.value, old.priority)
    else el.style.removeProperty('display')
  }
  function restoreAll(): void {
    for (const [el, old] of hidden) restore(el, old)
  }
  function refreshFilter(): void {
    const enabled = options.active() && onSearchPage() && onRepoSearch() && preference()
    if (enabled && supportsHas) doc.body?.setAttribute(FILTER, 'true')
    else doc.body?.removeAttribute(FILTER)
    if (!enabled || supportsHas) {
      restoreAll()
      return
    }
    for (const el of hidden.keys()) if (!el.isConnected) hidden.delete(el)
    for (const list of doc.querySelectorAll(RESULTS))
      for (const candidate of list.children) {
        if (!(candidate instanceof HTMLElement)) continue
        const shouldHide = !candidate.querySelector(LANGUAGE),
          old = hidden.get(candidate)
        if (shouldHide && !old) {
          hidden.set(candidate, {
            value: candidate.style.getPropertyValue('display'),
            priority: candidate.style.getPropertyPriority('display')
          })
          candidate.style.setProperty('display', 'none', 'important')
        } else if (!shouldHide && old) restore(candidate, old)
      }
  }
  function makeRoot(listbox: HTMLElement): void {
    root = doc.createElement('div')
    root.setAttribute(ROOT, '')
    root.setAttribute('role', 'group')
    root.setAttribute('aria-label', words().title)
    root.setAttribute('data-gcn-ignore', '')
    const details = doc.createElement('details')
    details.dataset.gcnQualifierDetails = ''
    details.addEventListener('toggle', updatePreview)
    const summary = doc.createElement('summary')
    summary.textContent = words().title
    summary.setAttribute('aria-label', words().title)
    summary.addEventListener('mousedown', event => event.preventDefault())
    details.append(summary)
    const content = doc.createElement('div')
    content.dataset.gcnQualifierContent = ''
    details.append(content)
    root.append(details)
    const filter = doc.createElement('label')
    filter.dataset.gcnQualifierFilter = ''
    checkbox = doc.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = preference()
    checkbox.addEventListener('change', () => {
      savePreference(checkbox!.checked)
      refreshFilter()
    })
    const filterText = doc.createElement('span')
    filterText.textContent = words().hide
    filter.append(checkbox, filterText)
    content.append(filter)
    preview = doc.createElement('div')
    preview.dataset.gcnQualifierPreview = ''
    const caption = doc.createElement('span')
    caption.dataset.gcnQualifierPreviewLabel = ''
    caption.textContent = words().current
    const code = doc.createElement('code')
    code.textContent = query() || words().empty
    preview.append(caption, code)
    content.append(preview)
    const list = doc.createElement('div')
    list.dataset.gcnQualifierGroups = ''
    for (const group of groups(options.locale())) {
      const section = doc.createElement('section')
      section.dataset.gcnQualifierGroup = ''
      const heading = doc.createElement('h3')
      heading.textContent = group.label
      section.append(heading)
      const chips = doc.createElement('div')
      chips.dataset.gcnQualifierChips = ''
      for (const item of group.items) {
        const chip = doc.createElement('button')
        chip.type = 'button'
        chip.dataset.gcnQualifierChip = ''
        chip.textContent = item.label
        chip.title = words().insert.replace('{value}', typeof item.insert === 'string' ? item.insert : item.label)
        chip.addEventListener('mousedown', event => event.preventDefault())
        chip.addEventListener('click', event => insertItem(event, item))
        chips.append(chip)
      }
      section.append(chips)
      list.append(section)
    }
    content.append(list)
    status = doc.createElement('div')
    status.dataset.gcnQualifierStatus = ''
    status.setAttribute('role', 'status')
    content.append(status)
    const footer = doc.createElement('div')
    footer.dataset.gcnQualifierFooter = ''
    const clear = doc.createElement('button')
    clear.type = 'button'
    clear.textContent = words().clear
    clear.title = words().clearTitle
    clear.addEventListener('mousedown', event => event.preventDefault())
    clear.addEventListener('click', clearQuery)
    const search = doc.createElement('button')
    search.type = 'button'
    search.dataset.gcnQualifierSearch = ''
    search.textContent = words().search
    search.title = words().searchTitle
    search.addEventListener('mousedown', event => event.preventDefault())
    search.addEventListener('click', submitSearch)
    footer.append(clear, search)
    content.append(footer)
    mountedList = listbox
    listbox.after(root)
    if (!doc.getElementById(STYLE_ID)) {
      const style = doc.createElement('style')
      style.id = STYLE_ID
      style.textContent = STYLE
      ;(doc.head ?? doc.documentElement).append(style)
    }
    renderedLocale = options.locale()
  }
  function showStatus(message: string): void {
    if (status) status.textContent = message
  }
  function submitInput(input: SearchInput): void {
    if (input.form && typeof input.form.requestSubmit === 'function') {
      input.form.requestSubmit()
      return
    }
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true })
    )
  }
  function insertItem(event: MouseEvent, item: Item): void {
    event.preventDefault()
    event.stopPropagation()
    const input = findInput()
    if (!input) {
      showStatus(words().missing)
      return
    }
    const value = typeof item.insert === 'string' ? item.insert : item.insert(),
      next = replaceSearchQualifier(input.value, item.key, value)
    setValue(input, next)
    input.focus()
    try {
      input.setSelectionRange(next.length, next.length)
    } catch {
      /* Native query controls may not expose a caret. */
    }
    updatePreview()
    showStatus('')
    if (event.ctrlKey || event.metaKey) submitInput(input)
  }
  function clearQuery(event: MouseEvent): void {
    event.preventDefault()
    event.stopPropagation()
    const input = findInput()
    if (!input) {
      showStatus(words().missing)
      return
    }
    setValue(input, '')
    input.focus()
    updatePreview()
    showStatus('')
  }
  function submitSearch(event: MouseEvent): void {
    event.preventDefault()
    event.stopPropagation()
    const input = findInput()
    if (!input) {
      showStatus(words().missing)
      return
    }
    input.focus()
    submitInput(input)
  }
  function clearRoot(): void {
    root?.remove()
    root = undefined
    mountedList = undefined
    preview = undefined
    status = undefined
    checkbox = undefined
    renderedLocale = undefined
  }
  function refresh(): void {
    if (stopped) return
    if (!options.active() || view?.location.hostname.toLowerCase() !== 'github.com') {
      markCompactSuggestionGroups()
      clearRoot()
      doc.getElementById(STYLE_ID)?.remove()
      doc.body?.removeAttribute(FILTER)
      restoreAll()
      return
    }
    const listbox = findQuickSearchList()
    markCompactSuggestionGroups(listbox)
    if (!listbox) {
      clearRoot()
    } else if (!root?.isConnected || renderedLocale !== options.locale()) {
      clearRoot()
      makeRoot(listbox)
    } else if (mountedList !== listbox || root.previousElementSibling !== listbox) {
      mountedList = listbox
      listbox.after(root)
    }
    refreshFilter()
    updatePreview()
  }
  const observer = new MutationObserver(() => {
    if (!stopped) refresh()
  })
  const inputListener = (event: Event) => {
    if (event.target instanceof Element && isQuickSearchInput(event.target)) {
      refresh()
    }
  }
  const focusListener = (event: FocusEvent) => {
    if (event.target instanceof Element && isQuickSearchInput(event.target)) refresh()
  }
  doc.addEventListener('input', inputListener)
  doc.addEventListener('focusin', focusListener)
  if (doc.documentElement) observer.observe(doc.documentElement, { childList: true, subtree: true })
  refresh()
  return {
    refresh,
    stop() {
      stopped = true
      observer.disconnect()
      doc.removeEventListener('input', inputListener)
      doc.removeEventListener('focusin', focusListener)
      markCompactSuggestionGroups()
      clearRoot()
      doc.getElementById(STYLE_ID)?.remove()
      doc.body?.removeAttribute(FILTER)
      restoreAll()
    }
  }
}

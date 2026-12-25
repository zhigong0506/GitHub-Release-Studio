/**
 * Dependabot 菜单的稳定边界。下列多语言字符串仅用于识别 GitHub 控件当前的 aria-label，
 * 不作为任一语言的翻译来源；各词典独立维护属性译文。
 */
const FILTER_SUGGESTION_NAMES = [
  ['Relationship, Filter, Filter by the dependency relationship', '关系，筛选器，按依赖关系筛选', '關係，篩選器，依相依關係篩選'],
  [
    'EPSS percentage, Filter, Filter by the likelihood that a vulnerability will be exploited',
    'EPSS 百分比，筛选器，按漏洞被利用的可能性筛选',
    'EPSS 百分比，篩選器，依漏洞遭利用的可能性篩選'
  ],
  ['Assignee, Filter, The assignee of the item', '受理人，筛选器，项的受理人', '負責人，篩選器，項目的負責人'],
  ['Topic, Filter, Filter by repository topic', '主题，筛选器，按存储库主题筛选', '主題，篩選器，依儲存庫主題篩選'],
  [
    'Vulnerability scope, Filter, Filter by the repository visibility associated with the vulnerability',
    '漏洞范围，筛选器，按与漏洞关联的存储库可见性筛选',
    '漏洞範圍，篩選器，依與漏洞相關聯的儲存庫可見度篩選'
  ],
  ['Exclude', '排除', '排除']
] as const

export const DEPENDABOT_FILTER_SUGGESTION_SELECTOR =
  'li[role="option"][data-telemetry-action="shared.filter.select_suggestion"][data-component="ActionList.Item"]:is(' +
  FILTER_SUGGESTION_NAMES.flatMap(versions =>
    versions.map(label => `[aria-label="${label}"]${versions[0] === 'Exclude' ? ':has(.octicon-no-entry)' : ''}`)
  ).join(', ') +
  ')'

/** 软件包菜单也会保留完整搜索 query，必须同时核对关闭原因的机器 ID。 */
const RESOLUTION_IDS = ['fix-started', 'no-bandwidth', 'tolerable-risk', 'inaccurate', 'not-used', 'fixed', 'auto-dismissed'] as const

export const DEPENDABOT_RESOLUTION_LABEL_SELECTOR =
  ':is(' +
  '[data-component="SelectPanel"] [role="option"][data-component="ActionList.Item"] [data-component="ActionList.Item.Label"],' +
  'li[role="option"][data-component="ActionList.Item"]:is(' +
  RESOLUTION_IDS.map(id => `[data-id="${id}"][query$="resolution:${id}"]`).join(', ') +
  ') [data-component="ActionList.Item.Label"]' +
  ')'

/** 软件包菜单中的同名 fixed 不能命中全局 Fixed 状态词条。 */
export const DEPENDABOT_FIXED_PACKAGE_LABEL_SELECTOR =
  'li[role="option"][data-component="ActionList.Item"][data-id="fixed"][query$="package:fixed"] [data-component="ActionList.Item.Label"]'

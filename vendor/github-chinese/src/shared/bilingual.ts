import type { PageKey } from '../core/types'
import { sanitizeScopes, toggleScope } from './scope-list'

/** 双语对照的展示方式：并排、括号与悬停显示原文 */
export const BILINGUAL_STYLES = ['inline', 'brackets', 'hover'] as const

export type BilingualStyle = (typeof BILINGUAL_STYLES)[number]

export function isBilingualStyle(value: unknown): value is BilingualStyle {
  return (BILINGUAL_STYLES as readonly unknown[]).includes(value)
}

/** 双语对照按所在页面生效；子页面单独归类，不叠加所属存储库的范围 */
export const BILINGUAL_SCOPES = ['repository', 'issues', 'pulls', 'security', 'settings', 'profile', 'search', 'other'] as const

export type BilingualScope = (typeof BILINGUAL_SCOPES)[number]

/** 默认在所有页面生效（双语对照总开关仍默认关闭） */
export const DEFAULT_BILINGUAL_SCOPES: readonly BilingualScope[] = BILINGUAL_SCOPES

/** 读取存储中的范围：不是数组时用默认值；丢弃未知项，去重，按 BILINGUAL_SCOPES 的顺序 */
export function sanitizeBilingualScopes(value: unknown): readonly BilingualScope[] {
  return sanitizeScopes(BILINGUAL_SCOPES, value, DEFAULT_BILINGUAL_SCOPES)
}

/** 开关一个范围，返回新的范围列表（按 BILINGUAL_SCOPES 的顺序） */
export function toggleBilingualScope(scopes: readonly BilingualScope[], scope: BilingualScope, on: boolean): readonly BilingualScope[] {
  return toggleScope(BILINGUAL_SCOPES, scopes, scope, on)
}

/** 从具体页面到通用页面依次匹配，避免议题、拉取请求等子页面被存储库范围覆盖 */
const SCOPE_PAGES: readonly (readonly [BilingualScope, readonly PageKey[]])[] = [
  ['issues', ['issues']],
  ['pulls', ['pulls']],
  ['security', ['security']],
  ['settings', ['settings', 'repo-settings', 'org-settings', 'org-apps', 'org-policies']],
  ['profile', ['profile', 'organization']],
  ['search', ['search']],
  ['repository', ['repository', 'code', 'commits', 'actions', 'projects', 'releases', 'packages', 'wiki', 'discussions', 'insights']]
]

/** 页面所属的双语对照范围（未单独列出的页面归「其他页面」） */
export function bilingualScopeOf(pages: readonly PageKey[]): BilingualScope {
  return SCOPE_PAGES.find(([, keys]) => keys.some(key => pages.includes(key)))?.[0] ?? 'other'
}

import type { PageDictionary } from '../../core/types'
import { mergeDictionaries } from './helpers'
import billing from './sponsors/billing'
import dashboard from './sponsors/dashboard'
import explore from './sponsors/explore'
import marketing from './sponsors/marketing'
import profile from './sponsors/profile'

/**
 * GitHub 赞助（GitHub Sponsors）：营销页、探索页与筛选、赞助帐户、批量赞助、组织依赖、赞助页与目标、等级与结账、
 * 赞助仪表板、申请赞助与候补名单。
 * 组织赞助页（/orgs/<name>/sponsoring）同时加载 organization 与 sponsors 词典。
 */
export default mergeDictionaries(profile, explore, dashboard, marketing, billing) satisfies PageDictionary

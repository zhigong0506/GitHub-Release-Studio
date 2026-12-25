import type { PageDictionary } from '../../core/types'
import dialogs from './common/dialogs'
import globalNav from './common/global-nav'
import marketing from './common/marketing'
import marketingHome from './common/marketing-home'
import pages from './common/pages'
import regions from './common/regions'
import search from './common/search'
import securityPages from './common/security-pages'
import enterpriseIndustries from './common/enterprise-industries'
import customerTrustPages from './common/customer-trust-pages'
import customerTerms from './common/customer-terms'
import customerTermsGeneral from './common/customer-terms-general'
import customerTermsEnterprise from './common/customer-terms-enterprise'
import customerTermsAi from './common/customer-terms-ai'
import companyPages from './common/company-pages'
import communityPages from './common/community-pages'
import resourcesPages from './common/resources-pages'
import resourcesArticles from './common/resources-articles'
import devopsToolsComparison from './common/devops-tools-comparison'
import useCaseSolutions from './common/use-case-solutions'
import securityPricingFollowup from './common/security-pricing-followup'
import marketingQuotesFollowup from './common/marketing-quotes-followup'
import securitySalesFollowup from './common/security-sales-followup'
import resourcesCustomerFollowup from './common/resources-customer-followup'
import site from './common/site'
import { copilotAppCommon } from './copilot/app'
import { mergeDictionaries } from './helpers'

/**
 * 站点框架：营销头部与页脚、登录后全局导航栏与菜单、全局搜索与命令面板、
 * 键盘快捷方式等全局对话框、会话提醒与 Cookie 横幅、错误页；
 * 以及 GitHub 自有页面正文（高级支持、企业试用、联系销售、结账、安全产品介绍）与国家/地区、州/省列表。
 * 本文件的 regexp、inline 全站生效。
 */
export default mergeDictionaries(
  marketing,
  globalNav,
  search,
  dialogs,
  site,
  pages,
  securityPages,
  enterpriseIndustries,
  customerTrustPages,
  customerTerms,
  customerTermsGeneral,
  customerTermsEnterprise,
  customerTermsAi,
  companyPages,
  communityPages,
  resourcesPages,
  resourcesArticles,
  devopsToolsComparison,
  useCaseSolutions,
  securityPricingFollowup,
  marketingQuotesFollowup,
  securitySalesFollowup,
  resourcesCustomerFollowup,
  regions,
  copilotAppCommon,
  marketingHome
) satisfies PageDictionary

import type { PageDictionary } from '../../core/types'
import { mergeDictionaries } from './helpers'
import access from './enterprise/access'
import audit from './enterprise/audit'
import authentication from './enterprise/authentication'
import billing from './enterprise/billing'
import compliance from './enterprise/compliance'
import firewall from './enterprise/firewall'
import members from './enterprise/members'
import metrics from './enterprise/metrics'
import pages from './enterprise/pages'
import policies from './enterprise/policies'
import profile from './enterprise/profile'
import requests from './enterprise/requests'
import roles from './enterprise/roles'
import security from './enterprise/security'
import securityPolicies from './enterprise/security-policies'
import settings from './enterprise/settings'
import support from './enterprise/support'
import teams from './enterprise/teams'

/** 企业帐户、成员、策略、安全报告、计费和管理设置。 */
export default mergeDictionaries(
  pages,
  members,
  teams,
  roles,
  policies,
  securityPolicies,
  firewall,
  access,
  security,
  requests,
  billing,
  compliance,
  metrics,
  profile,
  authentication,
  audit,
  settings,
  support
) satisfies PageDictionary

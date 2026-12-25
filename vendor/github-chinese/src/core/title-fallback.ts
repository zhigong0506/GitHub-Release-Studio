import { pathSegments, repositoryName } from './page'

// 仅用于 GitHub 没有给出页面名的标题。键为明确的页面路径，值沿用该页词典中的英文界面名。
const ENTERPRISE_TITLES = new Map([
  ['', 'Enterprise overview'],
  ['organizations', 'Organizations'],
  ['organizations/new', 'Create a new organization'],
  ['organization_invitations/new', 'Invite organization'],
  ['pending_organizations', 'Pending organizations'],
  ['admins', 'Administrators'],
  ['people', 'Members'],
  ['outside_collaborators', 'Outside collaborators'],
  ['failed_invitations', 'Failed invitations'],
  ['owner_invitation', 'Enterprise invitation'],
  ['billing_manager_invitation', 'Enterprise invitation'],
  ['member_invitation', 'Enterprise invitation'],
  ['new_team', 'Create Enterprise team'],
  ['teams', 'Enterprise teams'],
  ['enterprise_role_assignments/new', 'Assign enterprise role'],
  ['enterprise_roles/new', 'Create a new custom enterprise role'],
  ['org_roles/new', 'Create a new custom enterprise owned org role'],
  ['insights/copilot/impact', 'Copilot impact metrics'],
  ['insights/copilot', 'Copilot IDE usage'],
  ['insights/copilot/code-generation', 'IDE code generation'],
  ['actions/metrics/usage', 'Actions usage metrics'],
  ['actions/metrics/performance', 'Actions performance metrics'],
  ['security/overview', 'Overview'],
  ['security/coverage', 'Coverage'],
  ['security/risk', 'Risk'],
  ['security/alerts/malware', 'Malware alerts'],
  ['security/alerts/dependabot', 'Dependabot alerts'],
  ['security/alerts/code-scanning', 'Code Scanning'],
  ['security/alerts/secret-scanning', 'Secret Scanning'],
  ['security/metrics/codeql', 'Code Scanning Pull Requests'],
  ['security/metrics/enablement', 'Enablement Trends'],
  ['security/metrics/secret-scanning', 'Secret Scanning'],
  ['security/dismissal-requests/code-scanning', 'Code Scanning Alert Dismissal Requests'],
  ['security/dismissal-requests/dependabot', 'Dependabot Alert Dismissal Requests'],
  ['security/dismissal-requests/secret-scanning', 'Secret Scanning Alert Dismissal Requests'],
  ['security/bypass-requests/secret-scanning', 'Secret Scanning Push Protection Bypass Requests'],
  ['security/bypass-requests/license-compliance', 'License Compliance Alert Requests'],
  ['security/bypass-requests/package-firewall', 'Package Firewall bypass requests'],
  ['billing', 'Billing Overview'],
  ['billing/usage', 'Billing Usage'],
  ['billing/ai_usage', 'AI usage'],
  ['billing/cost_centers', 'Cost Centers'],
  ['billing/cost_centers/new', 'New Cost Center'],
  ['billing/budgets', 'Budgets'],
  ['billing/payment_information', 'Payment Information'],
  ['billing/payment_history', 'Payment History'],
  ['billing/contacts', 'Billing contacts'],
  ['billing/marketplace_apps', 'Marketplace apps'],
  ['billing/sponsorships', 'Sponsorships'],
  ['licensing', 'Licensing'],
  ['licensing/ghec', 'Licensing'],
  ['settings', 'Enterprise settings'],
  ['settings/member_privileges', 'Member privileges'],
  ['settings/actions/runners/new', 'Runners'],
  ['settings/codespaces', 'GitHub Codespaces'],
  ['settings/security_analysis_policies', 'Advanced Security policies'],
  ['settings/security_analysis_policies/security_features', 'Advanced Security'],
  ['settings/code_quality_policies', 'Code Quality'],
  ['settings/advanced_security/custom_patterns/new', 'New custom pattern'],
  ['settings/advanced_security/license_policy', 'License compliance'],
  ['settings/advanced_security/license_policy/default', 'License compliance'],
  ['settings/policies/package_firewall', 'Package Firewall'],
  ['settings/personal-access-tokens', 'Personal access token policies'],
  ['settings/personal-access-tokens/classic', 'Personal access token policies'],
  ['settings/sponsors', 'Sponsors'],
  ['settings/compliance', 'Compliance'],
  ['settings/profile', 'General'],
  ['settings/security', 'Authentication security'],
  ['settings/ip_allowlist_entries', 'New IP allow list entry'],
  ['settings/ssh_certificate_authorities/new', 'New SSH certificate authority'],
  ['settings/saml_provider', 'Authentication security'],
  ['settings/security_analysis', 'GitHub Advanced Security'],
  ['settings/security_analysis/configurations/new', 'New configuration'],
  ['settings/domains', 'Verified & approved domains'],
  ['settings/audit-log', 'Audit log'],
  ['settings/audit-log/streams', 'Audit log'],
  ['settings/audit-log/event_settings', 'Audit log'],
  ['settings/hooks/new', 'Add new hook'],
  ['settings/network_configurations', 'Hosted compute networking'],
  ['settings/network_configurations/azure_private_network/new', 'New Private Network'],
  ['settings/apps', 'GitHub Apps'],
  ['settings/apps/new', 'New GitHub App'],
  ['settings/installations', 'Installed GitHub Apps'],
  ['settings/preview_announcement', 'Preview announcement'],
  ['settings/support', 'Support']
])

const ORGANIZATION_TITLES = new Map([
  ['organization_onboarding/advanced_security', 'Advanced Security onboarding'],
  ['settings/org_role_assignments/new', 'Assign role'],
  ['settings/copilot/coding_agent', 'Copilot coding agent'],
  ['settings/security_products', 'Security configurations'],
  ['settings/security_products/configurations/setup/new', 'Set up a security configuration'],
  ['settings/security_products/configurations/new', 'New security configuration']
])

/** 管理页面沿用站点宣传语时，未知路径不推测标题。 */
export function fallbackTitle(pathname: string): string | undefined {
  const [kind, account, ...rest] = pathSegments(pathname)
  if (!account) return undefined
  const path = rest.join('/')
  if (kind === 'search' && account === 'advanced' && !path) return 'Advanced search'
  if (kind === 'apps') {
    if (!path) return 'GitHub App'
    if (path === 'installations/select_target' || path === 'installations/new') return 'Select Account'
  }
  if (kind === 'enterprises' || kind === 'organizations' || kind === 'orgs') {
    if (/^settings\/permissions\/integrations\/[^/]+\/managers$/.test(path)) return 'App managers'
    if (kind !== 'enterprises') {
      if (/^invitations\/[^/]+\/edit$/.test(path)) return 'Edit invitation'
      return ORGANIZATION_TITLES.get(path)
    }
    if (/^teams\/[^/]+$/.test(path)) return 'Team members'
    if (/^teams\/[^/]+\/organizations$/.test(path)) return 'Team organizations'
    if (/^teams\/[^/]+\/roles$/.test(path)) return 'Team roles'
    if (/^teams\/[^/]+\/edit$/.test(path)) return 'Team settings'
    if (/^people\/[^/]+\/organizations$/.test(path)) return 'Organizations'
    if (/^people\/[^/]+\/teams$/.test(path)) return 'Teams'
    if (/^people\/[^/]+\/enterprise_installations$/.test(path)) return 'Enterprise installations'
    if (/^settings\/policies\/(?:actions|code|repositories)\/(?:new|\d+)$/.test(path)) return 'Ruleset'
    if (/^settings\/apps\/[^/]+\/installations$/.test(path)) return 'Installations'
    if (/^settings\/apps\/(?!new$)[^/]+(?:\/(?:client_secrets|key_pairs|advanced))?$/.test(path)) return 'GitHub App settings'
    if (/^domains\/\d+\/verification_steps$/.test(path)) return 'Verified & approved domains'
    return ENTERPRISE_TITLES.get(path)
  }
  if (repositoryName(pathname)) {
    if (path === 'invite_member') return 'Invite collaborator'
    if (path === 'wiki') return 'Wiki pages'
    if (path === 'graphs/traffic') return 'Traffic'
    if (path === 'network/dependencies') return 'Dependencies'
    if (path === 'compare') return 'Compare changes'
  }
  return undefined
}

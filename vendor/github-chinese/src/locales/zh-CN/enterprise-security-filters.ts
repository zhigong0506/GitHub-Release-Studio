import type { PageDictionary } from '../../core/types'
import { alertFilterDescriptions, epssHints } from './enterprise/security'
import { alertValueLabels } from '../shared/enterprise-alert-filters'

const groupLabels = {
  'code scanning alerts': '代码扫描警报',
  'code scanning default setup': '代码扫描默认设置',
  'code scanning pull request alerts': '拉取请求代码扫描警报',
  'code scanning ai scan for pull requests': '拉取请求 AI 扫描',
  'Repository Visibility': '存储库可见性',
  'secret scanning alerts': '机密扫描警报',
  'secret scanning push protection': '机密扫描推送保护',
  'code scanning': '代码扫描',
  'secret scanning': '机密扫描'
}

// 自动补全的限定符与说明分开匹配，避免把同名的软件包、团队或仓库当成提示。
const qualifierLabels: Readonly<Record<string, string>> = {
  'resolution:': '解决方式：',
  'severity:': '严重性：',
  'package:': '软件包：',
  'ecosystem:': '生态系统：',
  'has:': '包含：',
  'scope:': '依赖项范围：',
  'relationship:': '依赖关系：',
  'reachability:': '可达性：',
  'assignee:': '受理人：',
  'epss_percentage:': 'EPSS 百分比：',
  'vulnerability_scope:': '漏洞范围：',
  'org:': '组织：',
  'artifact-registry-url:': '构件注册表网址：',
  'artifact-registry:': '构件注册表：',
  'runtime-risk:': '运行时风险：',
  'repo:': '存储库：',
  'team:': '团队：',
  'topic:': '主题：',
  'sort:': '排序：'
}
const legacySuggestion = ':is(.js-navigation-item, [role="option"])[data-value$=":"]'
const alertQualifiers: Readonly<Record<string, string>> = { ...qualifierLabels, 'is:': '状态：' }
const valueLabels = alertValueLabels(alertQualifiers, alertFilterDescriptions)

const exclusionNames: Readonly<Record<string, string>> = {
  repo: '存储库',
  team: '团队',
  severity: '严重性',
  scope: '依赖项范围',
  package: '软件包',
  ecosystem: '生态系统',
  relationship: '依赖关系',
  'artifact-registry-url': '构件注册表网址',
  'artifact-registry': '构件注册表'
}

export default {
  regexp: [
    [/^Property: (.{1,100})$/, '属性：$1'],
    [/^(-?)props\.([^:\s]{1,100}):$/, (_, exclude: string, name: string) => `${exclude ? '排除属性' : '属性'} ${name}：`],
    [/^Custom property: (.{1,100})$/, '自定义属性：$1'],
    [
      /^(Include|Exclude) by (.{1,100}) property$/,
      (_, action: string, name: string) => `按 ${name} 属性${action === 'Include' ? '包含' : '排除'}`
    ],
    [
      /^Exclude (repo|team|severity|scope|package|ecosystem|relationship|artifact-registry-url|artifact-registry)$/,
      (_, name: string) => '排除' + exclusionNames[name]
    ]
  ],
  // 比较符可能将 EPSS 说明分成多个相邻文本节点，整句匹配时也要能查到。
  scoped: epssHints,
  attributeRules: [
    [
      legacySuggestion,
      'aria-label',
      /^(-?)props\.([^:\s]{1,100}):(?: (?:Custom property: .{1,100}|(?:Include|Exclude) by .{1,100} property))?$/,
      (_, exclude: string, name: string) => `${exclude ? '排除属性' : '属性'} ${name}：`
    ],
    [
      '.js-navigation-item[role="option"][data-value]',
      'aria-label',
      /^([a-z_-]+:[a-z_-]+)(?: undefined)?$/,
      (_, value) => (Object.hasOwn(valueLabels, value) ? valueLabels[value] : undefined)
    ],
    [
      legacySuggestion,
      'aria-label',
      /^([a-z_-]+:)(?: (.+))?$/,
      (_, key, description) => {
        if (!Object.hasOwn(alertQualifiers, key)) return undefined
        if (!description) return alertQualifiers[key]
        return Object.hasOwn(alertFilterDescriptions, description)
          ? alertQualifiers[key]! + alertFilterDescriptions[description]!
          : undefined
      }
    ]
  ],
  contextual: [
    ['.js-navigation-item[role="option"][data-value] > .text-bold', valueLabels],
    [legacySuggestion + ', .js-navigation-item:has(.autocomplete-text-qualifier)', alertQualifiers],
    [
      ':is([role="option"], .js-navigation-item, [data-value]) .autocomplete-text-qualifier, ' +
        legacySuggestion +
        ' > .text-bold + .color-fg-muted',
      alertFilterDescriptions
    ],
    [
      'h1, h2, h3, h4, [role="heading"], [data-component="ActionList.GroupHeading"], .QueryBuilder-sectionTitle, .ActionList-sectionDivider-title, [class*="ActionList-GroupHeading"]',
      groupLabels
    ],
    // 覆盖范围、风险及警报页的筛选建议。只改菜单文字，保留可编辑的查询表达式和数据属性。
    [
      ':is([role="listbox"], [data-target="query-builder.resultsList"]) [role="option"], [data-telemetry-action="shared.filter.select_suggestion"]',
      {
        ...groupLabels,
        ...qualifierLabels,
        true: '是',
        'Show Archived Repos': '显示已存档的存储库',
        'archived:': '存档状态：',
        'Filter by archived repositories': '按存储库存档状态筛选',
        'code-scanning-alerts:': '代码扫描警报：',
        'Filter by code scanning alerts enablement': '按代码扫描警报的启用状态筛选',
        'code-scanning-default-setup:': '代码扫描默认设置：',
        'Filter by code scanning default setup enablement': '按代码扫描默认设置的启用状态筛选',
        'code-scanning-pull-request-alerts:': '拉取请求代码扫描警报：',
        'Filter by code scanning pull request alerts enablement': '按拉取请求代码扫描警报的启用状态筛选',
        'code-scanning-ai-scan-pr-scan:': '拉取请求 AI 扫描：',
        'Filter by code scanning ai scan for pull requests enablement': '按拉取请求 AI 扫描的启用状态筛选',
        'dependabot-alerts:': 'Dependabot 警报：',
        'Filter by Dependabot alerts enablement': '按 Dependabot 警报的启用状态筛选',
        'dependabot-security-updates:': 'Dependabot 安全更新：',
        'Filter by Dependabot security updates enablement': '按 Dependabot 安全更新的启用状态筛选',
        'is:': '可见性：',
        'Include by repository visibility': '按存储库可见性包含',
        '-is:': '排除可见性：',
        'Exclude by repository visibility': '按存储库可见性排除',
        'Include by repository name': '按存储库名称包含',
        '-repo:': '排除存储库：',
        'Exclude by repository name': '按存储库名称排除',
        'owner:': '所有者：',
        'Include by owner name': '按所有者名称包含',
        '-owner:': '排除所有者：',
        'Exclude by owner name': '按所有者名称排除',
        'secret-scanning-alerts:': '机密扫描警报：',
        'Filter by secret scanning alerts enablement': '按机密扫描警报的启用状态筛选',
        'secret-scanning-push-protection:': '机密扫描推送保护：',
        'Filter by secret scanning push protection enablement': '按机密扫描推送保护的启用状态筛选',
        'Include by team name': '按团队名称包含',
        '-team:': '排除团队：',
        'Exclude by team name': '按团队名称排除',
        'Include by repository topic': '按存储库主题包含',
        '-topic:': '排除主题：',
        'Exclude by repository topic': '按存储库主题排除',
        false: '否',
        'Show Active Repos': '显示活跃的存储库',
        'Feature is enabled': '功能已启用',
        'not-enabled': '未启用',
        'Feature is not enabled': '功能未启用',
        eligible: '符合条件',
        'Feature is eligible to be enabled': '符合启用此功能的条件',
        'not-eligible': '不符合条件',
        'Feature is not eligible to be enabled': '不符合启用此功能的条件',
        public: '公共',
        private: '私有',
        internal: '内部',
        'last-updated': '上次更新',
        repos: '存储库',
        'Include by code scanning enablement state or number of alerts': '按代码扫描启用状态或警报数量包含',
        'Include by Dependabot enablement state or number of alerts': '按 Dependabot 启用状态或警报数量包含',
        'Include by secret scanning enablement state or number of alerts': '按机密扫描启用状态或警报数量包含',
        'has-severity:': '具有严重性：',
        'Include if repo has an alert with a particular severity': '包含有特定严重性警报的存储库',
        '-has-severity:': '排除严重性：',
        'Exclude if repo has an alert with a particular severity': '排除有特定严重性警报的存储库',
        'Specific number of alerts': '指定警报数量',
        'Number of alerts greater than N': '警报数量大于 N',
        'Number of alerts greater than or equal to N': '警报数量大于或等于 N',
        'Number of alerts less than N': '警报数量小于 N',
        'Number of alerts less than or equal to N': '警报数量小于或等于 N',
        'The feature is enabled': '此功能已启用',
        'The feature is not enabled': '此功能未启用',
        informational: '信息'
      }
    ]
  ]
} satisfies PageDictionary

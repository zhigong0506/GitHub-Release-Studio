import type { PageDictionary } from '../../../core/types'

/** 原生安全设置搜索建议；只改显示和读屏文字，查询语法及机器值保持原文。 */
const fields: Readonly<Record<string, string>> = {
  'severity:': '严重性：',
  'package:': '软件包：',
  'ecosystem:': '生态系统：',
  'scope:': '范围：',
  'manifest:': '清单：',
  'cwe:': 'CWE：',
  'cve_id:': 'CVE ID：',
  'ghsa_id:': 'GHSA ID：',
  'epss:': 'EPSS：',
  'malware:': '恶意软件：',
  'classification:': '分类：'
}
const descriptions: Readonly<Record<string, string>> = {
  'critical, high, moderate, low': '严重、高、中、低',
  'package-name': '软件包名称',
  'ecosystem-name': '生态系统名称',
  'runtime, development': '运行时、开发',
  'manifest-name': '清单名称',
  'cwe-number': 'CWE 编号',
  'cve-id': 'CVE ID',
  'ghsa-id': 'GHSA ID',
  'CVE exploitation likelihood. >n, <n, >=n, <=n, where n is a number from 0.0 to 1.0':
    'CVE 被利用的可能性。>n、<n、>=n、<=n，其中 n 为 0.0 到 1.0 之间的数字',
  'CVE exploitation likelihood. `>n`, `<n`, `>=n`, `<=n`, where n is a number from 0.0 to 1.0':
    'CVE 被利用的可能性。`>n`、`<n`、`>=n`、`<=n`，其中 n 为 0.0 到 1.0 之间的数字',
  'package, version': '软件包、版本',
  'malware, vulnerability': '恶意软件、漏洞'
}
const values: Readonly<Record<string, string>> = {
  critical: '严重',
  high: '高',
  moderate: '中',
  low: '低',
  runtime: '运行时',
  development: '开发',
  package: '软件包',
  version: '版本',
  malware: '恶意软件',
  vulnerability: '漏洞'
}
const weaknesses: Readonly<Record<string, string>> = {
  'J2EE Misconfiguration: Data Transmission Without Encryption': 'J2EE 配置错误：未加密的数据传输',
  'J2EE Misconfiguration: Insufficient Session-ID Length': 'J2EE 配置错误：会话 ID 长度不足',
  'J2EE Misconfiguration: Missing Custom Error Page': 'J2EE 配置错误：缺少自定义错误页面',
  'J2EE Misconfiguration: Entity Bean Declared Remote': 'J2EE 配置错误：将实体 Bean 声明为远程',
  'J2EE Misconfiguration: Weak Access Permissions for EJB Methods': 'J2EE 配置错误：EJB 方法的访问权限过弱',
  'ASP.NET Misconfiguration: Creating Debug Binary': 'ASP.NET 配置错误：创建调试二进制文件',
  'ASP.NET Misconfiguration: Missing Custom Error Page': 'ASP.NET 配置错误：缺少自定义错误页面',
  'ASP.NET Misconfiguration: Password in Configuration File': 'ASP.NET 配置错误：配置文件中包含密码',
  'Compiler Removal of Code to Clear Buffers': '编译器移除了清空缓冲区的代码',
  'External Control of System or Configuration Setting': '系统或配置设置受外部控制'
}
const patternFields: Readonly<Record<string, string>> = {
  'is:': '状态：',
  'sort:': '排序：',
  'push-protection:': '推送保护：'
}
const patternDescriptions: Readonly<Record<string, string>> = {
  'published | unpublished': '已发布 | 未发布',
  'created-desc, created-asc, updated-desc, name': '创建时间降序、创建时间升序、更新时间降序、名称',
  'include-all, enabled, disabled': '包括全部、已启用、已禁用'
}
const patternValues: Readonly<Record<string, string>> = {
  'is:published': '状态：已发布',
  'is:unpublished': '状态：未发布',
  'sort:created-desc': '排序：创建时间降序',
  'sort:created-asc': '排序：创建时间升序',
  'sort:updated-desc': '排序：更新时间降序',
  'sort:name': '排序：名称',
  'push-protection:include-all': '推送保护：包括全部',
  'push-protection:enabled': '推送保护：已启用',
  'push-protection:disabled': '推送保护：已禁用'
}
const patternOption = '[role="option"][data-action*="custom-patterns-filter#"][data-value]'
const ruleOptions = '#rule-criteria-input-combobox-results [role="option"]'
const known = (map: Readonly<Record<string, string>>, text: string) => (Object.hasOwn(map, text) ? map[text] : undefined)

export default {
  contextual: [
    [patternOption + ' > .text-bold', { ...patternFields, ...patternValues }],
    [patternOption + ' > .autocomplete-text-qualifier', patternDescriptions],
    [ruleOptions + '[data-type="filter-result"] .ActionListItem-label', fields],
    [ruleOptions + '[data-type="filter-result"] .ActionListItem-description', descriptions],
    ...['severity', 'scope', 'malware', 'classification'].map(
      field =>
        [
          ruleOptions +
            '[data-type="filter-item"]:is([aria-label$=", autocomplete this ' +
            field +
            '"], [aria-label^="自动补全' +
            fields[field + ':'] +
            '"]) .ActionListItem-label',
          Object.fromEntries(
            Object.entries(values).filter(([name]) =>
              (
                ({
                  severity: ['critical', 'high', 'moderate', 'low'],
                  scope: ['runtime', 'development'],
                  malware: ['package', 'version'],
                  classification: ['malware', 'vulnerability']
                })[field] ?? []
              ).includes(name)
            )
          )
        ] as const
    ),
    [ruleOptions + '[data-type="filter-item"] .ActionListItem-description', weaknesses],
    ['query-builder:has(#rule-criteria-input-combobox) .QueryBuilder-sectionTitle', { 'EPSS values': 'EPSS 值', Classifications: '分类' }]
  ],
  attributeRules: [
    [
      patternOption,
      'aria-label',
      /^(.+?)(?: undefined)?$/,
      (_, text: string) => {
        const exact = known(patternValues, text) ?? known(patternFields, text)
        if (exact) return exact
        const split = /^(\S+:) (.+)$/.exec(text)
        const field = split && known(patternFields, split[1]!)
        const description = split && known(patternDescriptions, split[2]!)
        return field && description ? field + description : undefined
      }
    ],
    [
      ruleOptions + '[data-type="filter-result"]',
      'aria-label',
      /^([^,]+), (.+), filter$/,
      (_, field: string, description: string) => {
        const name = known(fields, field + ':'),
          detail = known(descriptions, description)
        return name && detail ? name + detail : undefined
      }
    ],
    [
      ruleOptions + '[data-type="filter-item"]',
      'aria-label',
      /^(.+), autocomplete this (severity|scope|malware|classification|epss)$/,
      (_, value: string, field: string) => {
        const name = known(values, value) ?? (field === 'epss' && ['>=', '>', '<', '<='].includes(value) ? value : undefined)
        return name && (field === 'epss' ? '自动补全 EPSS：' : '自动补全' + fields[field + ':']) + name
      }
    ],
    [
      ruleOptions + '[data-type="filter-item"]',
      'aria-label',
      /^(CWE-\d+), (.+), autocomplete this cwe$/,
      (_, id: string, name: string) => {
        const translated = known(weaknesses, name)
        return translated ? id + '，' + translated + '，自动补全 CWE' : undefined
      }
    ]
  ]
} satisfies PageDictionary

// 仅枚举 GitHub 内置查询值；软件包、团队、组织等动态名称不进入此表。
const valueGroups = {
  'resolution:': 'fix-started, no-bandwidth, tolerable-risk, inaccurate, not-used, fixed, auto-dismissed',
  'severity:': 'critical, high, moderate, low',
  'sort:': 'most-important, newest, oldest, severity, manifest-path, package-name, epss-percentage',
  'is:': 'open, closed',
  'has:': 'patch, deployment',
  'scope:': 'runtime, development',
  'relationship:': 'direct, transitive',
  'vulnerability_scope:': 'open_source, innersource',
  'reachability:': 'reachable, potentially-reachable, unreachable, unavailable'
}

/** 说明行中的枚举与取值菜单保持相同顺序和译名，保留括号内的原始查询值。 */
export function alertValueLabels(qualifiers: Readonly<Record<string, string>>, descriptions: Readonly<Record<string, string>>) {
  return Object.fromEntries(
    Object.entries(valueGroups).flatMap(([key, description]) => {
      const labels = descriptions[description]!.split('、')
      return description.split(', ').map((value, index) => [key + value, qualifiers[key]! + labels[index]!])
    })
  )
}

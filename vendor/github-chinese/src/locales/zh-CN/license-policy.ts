import type { PageDictionary } from '../../core/types'
import { LICENSE_NAMES } from './code/licenses'
import { atTime, TIME_SOURCE } from './helpers'
import { catalog } from './license-policy/catalog'

// 允许列表将添加日期和完整许可证名放在同一文本节点，选择器则单独展示名称。
const licenseNames: Readonly<Record<string, string>> = { ...LICENSE_NAMES, ...catalog }

function addedLicense(date: string, separator: string, name: string): string | undefined {
  if (!Object.hasOwn(licenseNames, name)) return undefined
  return `${atTime(date, '添加')} ${separator} ${licenseNames[name]}`
}

const groups: Readonly<Record<string, string>> = {
  Permissive: '宽松型',
  Copyleft: '著佐权',
  'Non-commercial': '非商业用途',
  'Public domain': '公有领域',
  'Copyleft limited': '有限著佐权',
  'Free restricted': '受限免费使用',
  Unknown: '未知',
  'Source available': '源码可用',
  'Proprietary free': '免费专有软件',
  'Safe for most': '多数情况下安全',
  'High risk': '高风险',
  'Review recommended': '建议审查'
}

/** 企业许可证合规策略、允许列表和许可证选择器。 */
export default {
  scoped: {
    'No licenses match your filter': '没有匹配筛选条件的许可证',
    'License Policy': '许可证策略',
    'This policy is a composite of your enterprise policy and amendments granted to your repository. Only amendments specific to your repository can be managed on this page.':
      '此策略由企业策略和授予此存储库的修订组成。此页面只能管理针对该存储库的修订。',
    'Dependencies with these licenses can be used without review.': '使用这些许可证的依赖项无需审查即可使用。',
    'Allowed packages': '允许的软件包',
    'These packages can be used without review.': '这些软件包无需审查即可使用。',
    'No changes to revert.': '没有可撤销的更改。',
    'No changes made.': '未进行任何更改。',
    'License policy changes have been saved.': '已保存许可证策略更改。',
    'Search or filter licenses': '搜索或筛选许可证',
    'Search or filter': '搜索或筛选',
    ...groups,
    Governance: '治理',
    'License compliance will only apply to repositories with GitHub Advanced Security and license policy enforcement enabled across all organizations in this enterprise.':
      '许可证合规性检查仅适用于此企业所有组织中同时启用了 GitHub 高级安全和许可证策略强制执行的存储库。',
    'Learn more about license policies': '详细了解许可证策略',
    'Define which licenses and packages can be used in your enterprise without review.': '指定企业中无需审查即可使用的许可证和软件包。',
    'Default policy': '默认策略',
    'Assign who can manage the license policy for your enterprise.': '指定谁可以管理企业的许可证策略。',
    'Enterprise license manager': '企业许可证管理员',
    'Grants access to all organizations. Grants the ability to manage license compliance policies and requests for an enterprise and all its organizations':
      '授予所有组织的访问权限，以及管理企业和所有下属组织的许可证合规策略与请求的权限',
    'Branch rulesets are used to enable and enforce license compliance results before pull requests can be merged.':
      '分支规则集用于启用许可证合规性检查，并要求检查通过后才能合并拉取请求。',
    'Code rulesets': '代码规则集',
    'Use branch rulesets to scan and block pull requests from merging non-compliance licenses':
      '使用分支规则集扫描并阻止合并包含不合规许可证的拉取请求',
    'Edit license policy': '编辑许可证策略',
    'This license policy will apply to repositories targeted by a branch protection ruleset with the "Require license compliance results before merging" rule.':
      '此许可证策略适用于分支保护规则集中“合并前必须通过许可证合规性检查”规则所涵盖的存储库。',
    'Learn more about license policies.': '详细了解许可证策略。',
    Licenses: '许可证',
    'Allowed licenses': '允许的许可证',
    'Dependencies with these licenses can be used in all repositories in your enterprise without review.':
      '企业的所有存储库均可使用采用这些许可证的依赖项，无需审查。',
    'Licenses on this list can be used in all repositories without review': '所有存储库均可免审使用此列表中的许可证',
    'Add licenses to this list using SPDX identifiers': '使用 SPDX 标识符向此列表添加许可证',
    'Add licenses': '添加许可证',
    'Select from list': '从列表中选择',
    'Manual input': '手动输入',
    'Select licenses to allow': '选择要允许的许可证',
    'Add licenses manually': '手动添加许可证',
    'Enter valid SPDX license identifiers': '输入有效的 SPDX 许可证标识符',
    'Separate each license identifier on its own line': '每行输入一个许可证标识符',
    'View failed licenses': '查看添加失败的许可证',
    'Invalid SPDX identifiers. Correct each identifier to add licenses to the policy.':
      'SPDX 标识符无效。请更正各标识符以将许可证添加到策略中。',
    'These packages can be used in all repositories in your enterprise without review.': '企业中的所有存储库均可使用这些软件包，无需审查。',
    'Allowed packages will appear here': '允许的软件包将显示在此处',
    'Allow packages when you want to permit use of a package without adding its license to the policy':
      '可单独允许使用软件包而不将其许可证添加到策略中',
    'Add private package': '添加私有软件包',
    'Matching packages with no detected license will be allowed': '允许使用匹配且未检测到许可证的软件包',
    'Only applies to packages with no detected license': '仅适用于未检测到许可证的软件包',
    'Select ecosystem': '选择生态系统',
    'Match a package name or group of packages using up to one * character.': '使用至多一个 * 字符匹配软件包名称或一组软件包。',
    'Example:': '示例：',
    'Please select an ecosystem': '请选择生态系统',
    'Search licenses': '搜索许可证',
    'Items will be filtered as you type': '输入时会自动筛选列表项',
    'License policy': '许可证策略',
    'License policy navigation': '许可证策略导航',
    'Allowed licenses management': '管理允许的许可证',
    'Package exceptions management': '管理软件包例外',
    'Package exceptions list': '软件包例外列表',
    'Select all list items: Package exceptions list': '全选软件包例外列表中的项目',
    'Feature Release Label: Preview': '功能发布标签：预览',
    'License policy navigation navigation': '许可证策略导航',
    'Allowed licenses list': '允许的许可证列表',
    'Select all list items: Allowed licenses list': '全选允许的许可证列表中的项目',
    'Policy name': '策略名称',
    'Revert changes': '撤销更改'
  },
  // SPDX 标识符用于搜索和手动输入，部分标识符与说明同名。
  ignore: [
    '[role="treeitem"]:not([aria-level="1"]):not([aria-expanded]):not(:has([role="group"])) [data-component="ActionList.Item.Label"]',
    '[role="option"][data-component="ActionList.Item"]:has([data-component="ActionList.Description"]) [data-component="ActionList.Item.Label"]'
  ],
  contextual: [
    [
      ':is([role="treeitem"], [role="option"]) [data-component="ActionList.Description"], [data-testid="list-row"] [data-testid="list-row-description"], [data-component="ListItem.Description"]',
      licenseNames
    ]
  ],
  inline: [
    [/^Added \{\} ([•·]) (.+)$/, (_, separator: string, name: string) => addedLicense('{}', separator, name)],
    [/^Added \{\} ([•·]) \{\}$/, '于 {}添加 $1 {}'],
    [
      new RegExp(`^Added (${TIME_SOURCE}) ([•·]) \\{\\}$`),
      (_, date: string, separator: string) => `${atTime(date, '添加')} ${separator} {}`
    ],
    [/^\{#\} licenses? selected$/, '{#} 个许可证已选中'],
    [/^\{#\} licenses? found$/, '{#} 个匹配的许可证'],
    [/^\{#\} packages? found$/, '{#} 个匹配的软件包'],
    [/^\{#\} licenses? · \{#\} packages?$/, '{#} 个许可证 · {#} 个软件包'],
    [/^\{#\} licenses? failed to be added through manual input\.$/, '{#} 个手动输入的许可证添加失败。']
  ],
  regexp: [
    [
      new RegExp(`^Added (${TIME_SOURCE}) ([•·]) (.+)$`),
      (_, date: string, separator: string, name: string) => addedLicense(date, separator, name)
    ],
    [
      /^(Selected\. )?([A-Za-z0-9.+-]+)\. More information available below\.$/,
      (_, selected: string, id: string) => `${selected ? '已选择。' : ''}${id}。下方有更多信息。`
    ],
    [/^Select: ([A-Za-z0-9.+-]+)$/, '选择：$1'],
    [/^(\d[\d,]*) licenses? · (\d[\d,]*) packages?$/, '$1 个许可证 · $2 个软件包'],
    [/^(\d[\d,]*) licenses?$/, '$1 个许可证'],
    [/^(\d[\d,]*) packages?$/, '$1 个软件包'],
    [/^(\d[\d,]*) licenses? selected$/, '已选择 $1 个许可证'],
    [/^(\d[\d,]*) licenses? failed to be added through manual input\.$/, '手动输入的许可证中有 $1 个添加失败。'],
    [/^Pattern must contain at least (\d[\d,]*) non-\* characters?$/, '模式必须至少包含 $1 个非 * 字符'],
    [/^unsaved changes?$/, '项未保存的更改'],
    [/^(\d[\d,]*) unsaved changes?$/, '$1 项未保存的更改'],
    [/^of (\d[\d,]*) selected$/, '项已选，共 $1 项'],
    [/^(\d[\d,]*) of (\d[\d,]*) selected$/, '已选择 $1 项，共 $2 项'],
    [/^(\d[\d,]*) list items? of (\d[\d,]*) selected$/, '已选择 $1 个列表项，共 $2 项'],
    [/^(\d[\d,]*) packages? found$/, '找到 $1 个软件包'],
    [/^(\d[\d,]*) licenses? found$/, '找到 $1 个许可证'],
    [
      /^(Permissive|Copyleft|Non-commercial|Public domain|Copyleft limited|Free restricted|Unknown|Source available|Proprietary free), (Safe for most|High risk|Review recommended)\. (\d[\d,]*) selected\.$/,
      (_, category: string, risk: string, count: string) => `${groups[category]}，${groups[risk]}。已选择 ${count} 个许可证。`
    ]
  ]
} satisfies PageDictionary

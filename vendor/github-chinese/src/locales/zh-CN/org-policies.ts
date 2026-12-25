import type { PageDictionary } from '../../core/types'
import { mergeDictionaries } from './helpers'
import reposFilter from './organization/repos-filter'

/** 策略页自有的词条：目标存储库的筛选提示与匹配计数 */
const policies = {
  static: {
    'Add a filter using the input to match repositories.': '在输入框中添加筛选器以匹配存储库。',
    'No filter added. Add a filter using the input to match repositories.': '未添加筛选器。在输入框中添加筛选器以匹配存储库。',
    'Use a different query.': '请尝试其他查询。',
    'additional GitHub Advanced Security': '额外的 GitHub 高级安全',
    required: '必需',
    'Edit selected repositories': '编辑所选存储库',
    'Anyone with write access': '任何拥有写入权限的人',
    'Create configuration': '创建配置',
    'Enabled with advanced setup allowed': '已启用并允许使用高级设置',
    Labeled: '带标签的运行器',
    'Default setup will use standard GitHub runners torun scans.': '默认设置将使用标准 GitHub 运行器运行扫描。',
    'Default setup will use standard GitHub runners to run scans.': '默认设置将使用标准 GitHub 运行器运行扫描。',
    'Default setup will use the labeled GitHub or self-hosted runners defined below.':
      '默认设置将使用下方指定的带标签 GitHub 运行器或自托管运行器。',
    "Override and enable this feature on runnerslabeled 'dependency-submission'.":
      '在带有“dependency-submission”标签的运行器上覆盖并启用此功能。',
    "Override and enable this feature on runners labeled 'dependency-submission'.":
      '在带有“dependency-submission”标签的运行器上覆盖并启用此功能。',
    'Override existing repository settings and enablethis feature.': '覆盖现有存储库设置并启用此功能。',
    'Override existing repository settings and enable this feature.': '覆盖现有存储库设置并启用此功能。',
    'Override existing repository settings and disablethis feature.': '覆盖现有存储库设置并禁用此功能。',
    'Override existing repository settings and disable this feature.': '覆盖现有存储库设置并禁用此功能。',
    'Do not override existing repository settings forthis feature.': '不覆盖此功能的现有存储库设置。',
    'Do not override existing repository settings for this feature.': '不覆盖此功能的现有存储库设置。',
    'Override existing repository settings and enabledefault setup.': '覆盖现有存储库设置并启用默认设置。',
    'Override existing repository settings and enable default setup.': '覆盖现有存储库设置并启用默认设置。',
    'Override existing repository settings and enabledefault setup, unless advanced setup is alreadyenabled. Allow the repository to switch fromdefault to advanced setup.':
      '覆盖现有存储库设置并启用默认设置，除非已启用高级设置。允许存储库从默认设置切换为高级设置。',
    'Override existing repository settings and enable default setup, unless advanced setup is already enabled. Allow the repository to switch from default to advanced setup.':
      '覆盖现有存储库设置并启用默认设置，除非已启用高级设置。允许存储库从默认设置切换为高级设置。',
    'Override existing repository settings and disabledefault setup. This will not affect advanced setup.':
      '覆盖现有存储库设置并禁用默认设置。这不会影响高级设置。',
    'Override existing repository settings and disable default setup. This will not affect advanced setup.':
      '覆盖现有存储库设置并禁用默认设置。这不会影响高级设置。'
  },
  scoped: {
    'additional Secret Protection': '额外的机密保护',
    'additional Code Security': '额外的代码安全',
    'Default setup': '默认设置',
    'existing repositories': '个现有存储库'
  },
  regexp: [
    [/^Select up to (\d[\d,]*) repositor(?:y|ies)\.$/, '最多选择 $1 个存储库。'],
    [/^(\d[\d,]*) additional (?:Secret Protection|机密保护|機密保護) (?:licenses?|个许可证|個授權(?:條款)?) (?:required|必需|必要|需要)$/, '还需要 $1 个机密保护许可证'],
    [/^(\d[\d,]*) additional (?:Code Security|代码安全|程式碼安全性) (?:licenses?|个许可证|個授權(?:條款)?) (?:required|必需|必要|需要)$/, '还需要 $1 个代码安全许可证'],
    [/^•\s*([\d,]+) available$/, '• $1 个可用'],
    [/^([\d,]+) existing repositories$/, '$1 个现有存储库'],
    [/^This will replace (.+) as the default configuration for newly created public repositories\.$/, '这将取代 $1，作为新建公共存储库的默认配置。'],
    [/^These settings will apply to\s*(\d+) existing repositories and all new repositories going forward\.$/, '这些设置将应用于$1 个现有存储库以及之后新增的所有存储库。'],
    [/^These settings will apply to\s*(\d+) existing repositories and all new private and internal repositories going forward\.$/, '这些设置将应用于$1 个现有存储库以及之后新增的所有私有和内部存储库。'],
    // 目标存储库计数：0 repositories matching（数量、名词、matching 是相邻文本节点，整体匹配）
    [/^([\d,]+) repositor(?:y|ies) matching$/, '$1 个匹配的存储库'],
    [/^([\d,]+) repositor(?:y|ies)$/, '$1 个存储库']
  ],
  inline: [
    // 数字占据首个元素时，前面没有可写入译文的文本节点。
    [/^\{#\}additional Secret Protection licenses? required$/, '{#} 个机密保护许可证待补充'],
    [/^\{#\}additional Code Security licenses? required$/, '{#} 个代码安全许可证待补充'],
    [/^\{#\}additional\{\}licenses? required$/, '{#} 个{}许可证待补充'],
    ['These settings will apply to{} existing repositories and all new repositories going forward.', '这些设置将应用于{} 个现有存储库以及之后新增的所有存储库。'],
    ['These settings will apply to {} existing repositories and all new repositories going forward.', '这些设置将应用于 {} 个现有存储库以及之后新增的所有存储库。'],
    ['These settings will apply to{} existing repositories and all new private and internal repositories going forward.', '这些设置将应用于{} 个现有存储库以及之后新增的所有私有和内部存储库。'],
    ['These settings will apply to {} existing repositories and all new private and internal repositories going forward.', '这些设置将应用于 {} 个现有存储库以及之后新增的所有私有和内部存储库。']
  ]
} satisfies PageDictionary

/**
 * 组织设置中带目标存储库筛选框的页：存储库策略（settings/policies/*）、规则集与规则洞察（settings/rules/*）、
 * 安全配置（settings/security_products）、代码质量（settings/code-quality）、操作策略（settings/actions/rules/*），叠加在 org-settings 之上。
 * 目标存储库的筛选框与存储库列表的筛选框是同一组件，沿用 organization/repos-filter；
 * 只在本页面类型生效，避免宽泛的筛选规则影响其他组织设置页。
 */
export default mergeDictionaries(reposFilter, policies) satisfies PageDictionary

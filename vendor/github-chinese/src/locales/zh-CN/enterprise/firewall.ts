import type { PageDictionary } from '../../../core/types'

/** 软件包防火墙、注册表配置和允许或阻止的软件包。 */
export default {
  scoped: {
    'Request a Package Firewall bypass': '请求绕过软件包防火墙',
    'Delete from allowed packages': '从允许的软件包中删除',
    'from allowed packages means that future installations of this package may be blocked by other firewall rules.':
      '从允许的软件包中删除后，其他防火墙规则可能会阻止将来安装此软件包。',
    'Delete from blocked packages': '从已阻止的软件包中删除',
    'from blocked packages means that future installations of this package may be allowed by other firewall rules.':
      '从已阻止的软件包中删除后，其他防火墙规则可能会允许将来安装此软件包。',
    'Add blocked package': '添加要阻止的软件包',
    'Package Firewall': '软件包防火墙',
    'Allowed packages': '允许的软件包',
    'Package firewall': '软件包防火墙',
    'Control which packages can be installed across your enterprise. Configure blocking rules, then fine-tune with package overrides.':
      '控制企业中可安装的软件包。先配置阻止规则，再针对特定软件包调整规则。',
    Targets: '目标',
    'Configure your package managers to use the firewall. Turning on policies alone does not route package installs through it.':
      '请配置软件包管理器以使用防火墙。仅启用策略不会让安装请求经过防火墙。',
    'Registry access': '注册表访问权限',
    'Learn how to configure registry access for supported ecosystems': '了解如何为受支持的生态系统配置注册表访问权限',
    'Configuration guide': '配置指南',
    Overrides: '替代规则',
    'Define which packages can override firewall settings.': '指定哪些软件包可以覆盖防火墙设置。',
    'Package overrides': '软件包替代规则',
    'Advisories and malware': '安全公告和恶意软件',
    'Prevent dangerous packages from being installed.': '防止安装危险软件包。',
    'Block known malware': '阻止已知恶意软件',
    'Prevent installation of packages flagged as malware by GitHub Advisory Database. Recommended for all enterprises.':
      '阻止安装 GitHub 公告数据库标记为恶意软件的软件包。建议所有企业启用。',
    'Severity threshold': '严重性阈值',
    'Block packages affected by advisories at or above the selected severity level.': '阻止受严重性达到或超过所选级别的公告影响的软件包。',
    'Critical only': '仅严重',
    'Low or higher': '低及以上',
    'Supply chain verification': '供应链验证',
    'Require packages to meet supply chain integrity checks.': '要求软件包通过供应链完整性检查。',
    'Block attestation downgrades': '阻止证明降级',
    'Block package versions that drop SLSA provenance attestations when previous versions had them. This is a strong signal of supply chain compromise.':
      '如果旧版本附有 SLSA 来源证明，则阻止安装不再提供此证明的新版本。这通常意味着供应链可能已遭入侵。',
    'Block newly introduced install scripts': '阻止新增安装脚本的软件包',
    "Block package versions that introduce preinstall, install, or postinstall lifecycle scripts when previous versions didn't have them. Install scripts execute arbitrary code and are a primary vector for supply chain attacks.":
      '如果之前的版本没有 preinstall、install 或 postinstall 生命周期脚本，则阻止安装新增这些脚本的版本。安装脚本可以执行任意代码，是供应链攻击的主要途径。',
    'Minimum package age': '软件包发布后最短等待时间',
    'Require packages be published for a specific number of days before they can be installed. This gives the community time to discover issues in new releases.':
      '要求软件包发布满指定天数后才能安装，让社区有时间发现新版本中的问题。',
    'Edit minimum package age': '编辑软件包发布后最短等待时间',
    'Registry ecosystem': '注册表生态系统',
    'Set up the package firewall as your private npm registry for this enterprise with a':
      '将软件包防火墙设为此企业的私有 npm 注册表时请使用',
    '. Keep the variable references in the configuration unchanged. Securely store tokens with':
      '。请保持配置中的变量引用不变。要安全地存储令牌，请使用',
    'npm config': 'npm 配置',
    'Cl / containers': '持续集成 / 容器',
    'CI / containers': '持续集成 / 容器',
    'using the provided configuration snippet.': '，使用提供的配置片段。',
    'Copy .npmrc configuration': '复制 .npmrc 配置',
    'Update npm configuration using the provided command snippet.': '使用提供的命令片段更新 npm 配置。',
    'Copy npm config configuration': '复制 npm config 配置',
    'Review your CI job or container and make GITHUB_TOKEN available.': '检查 CI 作业或容器，确保 GITHUB_TOKEN 可用。',
    'and the shell environment using the provided snippets.': '和 Shell 环境，请使用提供的代码片段。',
    'Shell environment': 'Shell 环境',
    'Copy Shell environment configuration': '复制 Shell 环境配置',
    'Packages that can bypass any blocking firewall rules.': '可绕过防火墙所有阻止规则的软件包。',
    'Allowed packages can install in your enterprise': '允许的软件包可以在企业中安装',
    'Use this list to allow trusted packages.': '使用此列表允许安装受信任的软件包。',
    'Add package': '添加软件包',
    'Add allowed package': '添加允许的软件包',
    'Use * as a wildcard to match multiple packages.': '使用通配符 * 匹配多个软件包。',
    'Examples:': '示例：',
    'Version (optional)': '版本（可选）',
    'Leave empty to match all versions. Versions are matched literally, except * acts as a wildcard. Semver ranges are not supported.':
      '留空可匹配所有版本。除通配符 * 外，版本将按字面值匹配。不支持语义化版本范围。',
    'Package name is required': '必须填写软件包名称',
    'Blocked packages': '已阻止的软件包',
    'Packages that are always rejected, even if they would otherwise be allowed.': '始终拒绝安装这些软件包，即使其他规则允许安装。',
    'Blocked packages cannot be installed in your enterprise': '无法在企业中安装已阻止的软件包',
    'Use this list to block dangerous packages.': '使用此列表阻止危险软件包。'
  },
  inline: [
    [
      'Removing {} from allowed packages means that future installations of this package may be blocked by other firewall rules.',
      '从允许的软件包中删除 {} 后，其他防火墙规则可能会阻止将来安装此软件包。'
    ],
    [
      'Removing {} from blocked packages means that future installations of this package may be allowed by other firewall rules.',
      '从已阻止的软件包中删除 {} 后，其他防火墙规则可能会允许将来安装此软件包。'
    ]
  ],
  regexp: [
    [/^Delete (.+?) from blocked packages$/, '从已阻止的软件包中删除 $1'],
    [/^Delete (.+?) from allowed packages$/, '从允许的软件包中删除 $1'],

    [/^Ecosystems: (.+)$/, '生态系统：$1'],
    [/^Set to (\d+) to disable the cooldown\. Maximum is (\d[\d,]*) days?\.$/, '设为 $1 可禁用等待期。最长为 $2 天。']
  ]
} satisfies PageDictionary

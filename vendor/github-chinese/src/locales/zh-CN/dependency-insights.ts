import type { PageDictionary } from '../../core/types'

/** 组织与个人的依赖项分析。 */
export default {
  scoped: {
    'Loading licenses...': '正在加载许可证...',
    'Loading licenses…': '正在加载许可证…',
    Licenses: '许可证',
    'Dependency Insights': '依赖项分析',
    Low: '低',
    Moderate: '中',
    High: '高',
    Critical: '严重',
    'Dependency insights': '依赖项分析',
    'All results': '所有结果',
    'Open Security Advisories': '未解决的安全公告',
    'Search dependencies': '搜索依赖项',
    'Could not find packages in any of the selected organizations': '在所选组织中均未找到软件包',
    "Please make sure you have committed lockfiles (e.g. gemfile.lock, package-lock.json, etc.) in your repositories so we're able to understand and display your dependencies.":
      '请确保已将锁定文件（如 gemfile.lock、package-lock.json 等）提交到存储库，以便我们识别并显示依赖项。',
    'Filter by license': '按许可证筛选',
    'Filter license': '筛选许可证',
    'Most dependents': '依赖方最多',
    'Least dependents': '依赖方最少',
    'Most security advisories': '安全公告最多',
    'Least security advisories': '安全公告最少',
    'Loading licenses..': '正在加载许可证..'
  },
  regexp: [
    [/^Unknown (\d+(?:\.\d+)?%)$/, '未知 $1'],
    [
      /^Filter to (Low|Moderate|High|Critical) severity vulnerabilities$/,
      (_, severity: string) =>
        `筛选严重性为${({ Low: '低', Moderate: '中', High: '高', Critical: '严重' } as Record<string, string>)[severity]}的漏洞`
    ],
    [/^Search for (.{1,300})$/, '搜索：$1'],
    [/^(\d[\d,]*) dependenc(?:y|ies)$/, '$1 个依赖项']
  ]
} satisfies PageDictionary

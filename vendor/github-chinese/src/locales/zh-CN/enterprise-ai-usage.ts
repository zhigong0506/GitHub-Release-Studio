import type { PageDictionary } from '../../core/types'

/** 只有按用户、组织或成本中心筛选的 AI 用量页才会用任意帐户名作为用量标题。 */
export default {
  scoped: {
    'none usage': '未分配成本中心的用量'
  },
  regexp: [
    [/^(@?[\w.-]+)['’]s usage$/, '$1 的用量'],
    [/^([\w.-]+) usage$/, '$1 的用量']
  ]
} satisfies PageDictionary

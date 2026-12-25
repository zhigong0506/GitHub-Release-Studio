import type { PageDictionary } from '../../../core/types'
import { lookupTable } from '../../../core/table'
import access, { ROLES } from '../repo-settings/access'

const description = lookupTable(access.scoped)

/** 团队存储库权限使用与存储库访问页相同的原生角色选择器；自定义角色名称保持原文。 */
export default {
  scoped: {
    'Managed by': '管理方',
    'Repositories with access': '有访问权限的存储库',
    'Choose role': '选择角色',
    'Manage roles': '管理角色'
  },
  contextual: [['select-panel[id^="permission-select-team-"] [data-menu-button-text]', ROLES]],
  regexp: [
    [/^([\w.-]+) Team$/, '$1 团队'],

    [/^\. Added to ([\w.-]+) by an enterprise administrator\.$/, '。由企业管理员添加到 $1。'],
    [/^Role: (Read|Triage|Moderate|Write|Maintain|Admin)$/, (_, role: string) => '角色：' + ROLES[role]],
    [
      /^(.+) now has (read|triage|moderate|write|maintain|admin) permissions to ([\w.-]+\/[\w.-]+)$/,
      (_, team: string, role: string, repo: string) => `已授予 ${team} 对 ${repo} 的${ROLES[role]}权限`
    ],
    [
      /^Can read(?: and clone|, clone, and push to) this repository\..+$/,
      (source: string) =>
        description(
          source
            .replace(/repository\.(?=\S)/g, 'repository. ')
            .replace(/also(?=manage|moderate)/g, 'also ')
            .replace(/pullrequests/g, 'pull requests')
            .replace(/andsome/g, 'and some')
            .replace(/andrepository/g, 'and repository')
            .replace(/addingcollaborators/g, 'adding collaborators')
        )
    ]
  ],
  inline: [['. Added to {} by an enterprise administrator.', '。由企业管理员添加到 {}。']]
} satisfies PageDictionary

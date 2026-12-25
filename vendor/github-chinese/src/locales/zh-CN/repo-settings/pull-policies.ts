import type { PageDictionary } from '../../../core/types'

/** 拉取请求自动加入策略。 */
const actions: Readonly<Record<string, string>> = {
  'Fix failing checks': '修复失败的检查',
  'Resolve merge conflicts': '解决合并冲突',
  'Respond to reviewers': '回应审查者',
  'Respond to Copilot code reviews': '回应 Copilot 代码审查',
  'Address security review comments': '处理安全审查评论'
}

export default {
  regexp: [
    [/^For a pull request from (\S+) into (\S+), the base branch is \2\.$/, '从 $1 合并到 $2 的拉取请求，其基础分支为 $2。'],
    [/^(\d+) pull request polic(?:y|ies)$/, '$1 条拉取请求策略'],
    [/^Policy menu for (.+)$/, '$1 的策略菜单'],
    [/^Initial actions ?(?:\(required\)|（必填）)$/, '初始操作（必填）'],
    [
      /^Delete (Fix failing checks|Resolve merge conflicts|Respond to reviewers|Respond to Copilot code reviews|Address security review comments)$/,
      (_, action: string) => '删除' + actions[action]
    ]
  ],
  scoped: {
    'Base branches': '基础分支',
    'Base branch targeting criteria': '基础分支目标条件',
    'All base branches': '所有基础分支',
    'Enrollment policies apply only to repositories selected for Copilot cloud agent. Your account does not have an eligible Copilot license. You can still manage enrollment policies for eligible pull request authors.':
      '自动加入策略仅适用于为 Copilot 云端智能体选择的存储库。你的帐户没有符合条件的 Copilot 许可证。仍可为符合条件的拉取请求作者管理自动加入策略。',
    'Enrollment policies apply only to repositories selected for Copilot cloud agent.':
      '自动加入策略仅适用于为 Copilot 云端智能体选择的存储库。',
    'Repositories that match the matching pattern will be targeted by this policy.': '此策略将应用于符合匹配模式的存储库。',
    'Enable Organization Policy': '启用组织策略',
    'Apply this policy to matching pull requests in the selected repositories.': '将此策略应用于所选存储库中匹配的拉取请求。',
    'You have unsaved changes. Are you sure you want to leave this page?': '你有未保存的更改。确定要离开此页面吗？',

    'New pull request policy': '新建拉取请求策略',
    '/ New pull request policy': '/ 新建拉取请求策略',
    'Policy status': '策略状态',
    'Delete policy?': '删除策略？',
    'Are you sure you want to delete this policy? This action cannot be undone.': '确定要删除此策略吗？此操作无法撤销。',
    'Your account does not have an eligible Copilot license. You can still manage enrollment policies for eligible pull request authors.':
      '你的账户没有符合条件的 Copilot 许可证。仍可为符合条件的拉取请求作者管理自动加入策略。',
    'Automatically enroll pull requests in Copilot Agent Merge': '自动将拉取请求加入 Copilot 智能体合并',
    'Start Agent merge with the selected actions on eligible pull requests.': '对符合条件的拉取请求启动智能体合并，执行选定操作。',
    'Include drafts': '包括草稿',
    'Enroll draft pull requests before they are marked ready for review.': '在草稿拉取请求标记为可供审查前将其加入。',
    'Initial actions': '初始操作',
    'Fix failing checks': '修复失败的检查',
    'Resolve merge conflicts': '解决合并冲突',
    'Respond to reviewers': '回应审查者',
    'Respond to Copilot code reviews': '回应 Copilot 代码审查',
    'Respond to Copilot codereviews': '回应 Copilot 代码审查',
    'Address security review comments': '处理安全审查评论',
    'Address security reviewcomments': '处理安全审查评论',
    'Apply this policy to matching pull requests': '将此策略应用于匹配的拉取请求',
    'Do not apply this policy to pull requests': '不将此策略应用于拉取请求'
  }
} satisfies PageDictionary

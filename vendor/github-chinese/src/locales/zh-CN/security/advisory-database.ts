import type { PageDictionary } from '../../../core/types'

/** GitHub 公告数据库的搜索帮助、受影响存储库列表与改进建议表单。 */
export default {
  static: {
    'Need help? Check out the': '需要帮助？请查看',
    'See the advisories that affect your repositories with': '使用以下条件查看影响你存储库的公告',
    "See the advisories you've received credit for with": '使用以下条件查看向你致谢的公告',
    'See the advisories you’ve received credit for with': '使用以下条件查看向你致谢的公告',
    'Search by repository or organization.': '按存储库或组织搜索。',
    'Search by repository or organization…': '按存储库或组织搜索…',
    'Search by repository or organization...': '按存储库或组织搜索...',
    'No open alerts for this advisory': '此公告没有未解决的警报',
    'No closed alerts for this advisory': '此公告没有已关闭的警报',
    'Filter by organization or owner': '按组织或所有者筛选',
    'Filter organizations': '筛选组织',
    'Dependabot alerts are not supported on this advisory because it does not have a package from a supported ecosystem with an affected and fixed version.':
      '此公告不支持 Dependabot 警报，因为未列出受支持生态系统中的软件包及其受影响版本和已修复版本。',
    'Learn more about GitHub language support': '了解 GitHub 语言支持',
    'to the GitHub Advisory Database': '到 GitHub 公告数据库',
    'Suggest a package': '建议软件包',
    'Submitting improvements to this security advisory will create a pull request for the GitHub curation team to review and track.':
      '为此安全公告提交改进建议会创建拉取请求，供 GitHub 整理团队审查和跟踪。',
    'Remember, contributions to this advisory should follow our': '请记住，为此公告作出的贡献应遵循我们的',
    'Improvement suggestions will be submitted as a pull request to be reviewed by the GitHub Security Curators team.':
      '改进建议将以拉取请求形式提交，由 GitHub 安全整理团队审查。',
    'Separate multiple references on different lines. Each must match the pattern of a URL starting with `http`.':
      '请将多条参考资料分行填写。每条均须为以 `http` 开头的 URL。',
    'Source Code Location': '源代码位置',
    'The entered vector string contains an error and cannot populate a score.': '输入的向量字符串包含错误，无法填入评分。',
    'Suggest improvements': '提出改进建议',
    'Suggestions are submitted as a pull request to be reviewed by the GitHub Security Curators team.':
      '建议会以拉取请求形式提交，由 GitHub 安全整理团队审查。',
    'Reason for change': '更改原因',
    'Reason for change *': '更改原因 *',
    'Add references': '添加参考资料',
    'Provide some supporting evidence for this change, e.g. reference link, code commit, or broader context.':
      '请提供支持此更改的证据，例如参考链接、代码提交或更完整的背景信息。',
    'Submit improvements': '提交改进建议',
    'Reset form': '重置表单',
    'Contribution Guidelines': '贡献指南',
    'Leave a description': '填写描述',
    'Unreviewed advisories have not been assessed by GitHub for quality and do not connect to the Dependabot service.':
      '未审查公告尚未经 GitHub 评估质量，也不与 Dependabot 服务关联。',
    'Dependabot alerts are not supported on some or all of the ecosystems on this advisory.':
      '此公告的部分或全部生态系统不支持 Dependabot 警报。',
    'This advisory has been edited. See History.': '此公告已编辑。请查看历史记录。',
    'This advisory has been edited.': '此公告已编辑。',
    'See History.': '查看历史记录。',
    'Improvements are not currently accepted on this advisory because this package is malware and has no patched versions. If there is something to change, please open an issue at':
      '此公告目前不接受改进建议，因为此软件包是恶意软件且没有已修补版本。如需更改，请在以下位置创建议题',
    'Separate multiple references on different lines. Each must match the pattern of a URL starting with':
      '请将多条参考资料分行填写。每条均须为 URL，开头为'
  },
  scoped: {
    Type: '类型',
    withdrawn: '已撤回'
  },
  attributeRules: [['.Box-row .Label.Label--secondary', 'title', /^Label: withdrawn$/, '标签：已撤回']],
  timeInline: [
    [/^Published \{\} to the GitHub Advisory Database • Updated \{\}$/, '于 {}发布到 GitHub 公告数据库 • 于 {}更新']
  ],
  inline: [
    ['Published {} to the GitHub Advisory Database • Updated {}', '于 {} 发布到 GitHub 公告数据库 • 更新于 {}'],
    [
      'Separate multiple references on different lines. Each must match the pattern of a URL starting with {}.',
      '请将多条参考资料分行填写。每条均须为以 {} 开头的 URL。'
    ]
  ]
} satisfies PageDictionary

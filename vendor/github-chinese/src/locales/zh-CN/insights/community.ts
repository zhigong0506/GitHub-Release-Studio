import type { PageDictionary } from '../../../core/types'
import { formatDate } from '../helpers'

/** 社区图的数字月日只在横轴区域匹配；省略「日」以免末尾刻度超出 SVG 裁切边界。 */
const MONTH_DAYS = Object.fromEntries(
  [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31].flatMap((days, index) =>
    Array.from({ length: days }, (_, dayIndex) => {
      const month = index + 1
      const day = dayIndex + 1
      return [String(month), String(month).padStart(2, '0')].flatMap(m =>
        [String(day), String(day).padStart(2, '0')].map(d => [`${m}/${d}`, formatDate(undefined, month, day).replace(/日$/, '')])
      )
    }).flat()
  )
)

/** 社区标准（/community）、社区洞察图（/graphs/community）、洞察功能升级提示 */
export default {
  static: {
    'Community standards': '社区标准',
    'Community Standards': '社区标准',
    'Here’s how this project compares to': '以下是此项目对照',
    "Here's how this project compares to": '以下是此项目对照',
    'recommended community standards': '推荐的社区标准',
    Checklist: '检查清单',
    License: '许可证',
    'Issue templates': '议题模板',
    'Pull request template': '拉取请求模板',
    'Repository admins accept content reports': '存储库管理员接受内容报告',
    'Additional community file': '其他社区文件',
    "Describe your project's accessibility commitment, supported environments, known limitations, and how people can report barriers.":
      '说明项目的辅助功能承诺、支持的环境、已知限制，以及用户报告障碍的方式。',
    'Describe your project’s accessibility commitment, supported environments, known limitations, and how people can report barriers.':
      '说明项目的辅助功能承诺、支持的环境、已知限制，以及用户报告障碍的方式。',
    'Writing an accessibility statement': '编写辅助功能声明',
    'View an ACCESSIBILITY.md example': '查看 ACCESSIBILITY.md 示例',
    'Add accessibility file': '添加辅助功能文件',
    'What is': '什么是',
    'the community profile': '社区资料',
    Added: '已添加',
    'Not added yet': '尚未添加',
    // 检查清单各项的帮助链接
    'Add a description to your repository so people understand the goals of your project.': '为存储库添加描述以便大家了解项目的目标。',
    'Writing a README': '编写自述文件',
    'What is a code of conduct?': '什么是行为准则？',
    'Writing contributing guidelines': '编写贡献指南',
    'Choosing a license': '选择许可证',

    // 私有存储库的洞察功能
    'Upgrade to GitHub Pro or make this repository public to enable this feature.':
      '升级到 GitHub 专业版或将此存储库设为公共以启用此功能。',
    'Contact an administrator to upgrade to GitHub Team or make this repository public to enable this feature.':
      '请联系管理员升级到 GitHub 团队版或将此存储库设为公共以启用此功能。',
    'We want to know how these insights are helping you and where they could be improved.':
      '我们想了解这些洞察对你有何帮助以及哪些地方可以改进。',

    // 社区洞察图（启用讨论的存储库）
    'Enable Discussions to unlock Community Insights!': '启用讨论以解锁社区洞察！',
    'Discussions is the central space for your community to share announcements, ask questions, and host conversations.':
      '讨论是社区发布公告、提问和交流的中心空间。',
    'Community insights': '社区洞察',
    'Count of total contribution activity to Discussions, Issues, and PRs': '讨论、议题和 PR 中的贡献活动总数',
    'We tried our best, but the graph wouldn’t load. Try reloading the page.': '图表无法加载，请尝试重新加载页面。',
    "We tried our best, but the graph wouldn't load. Try reloading the page.": '图表无法加载，请尝试重新加载页面。',
    'Discussions page views': '讨论页面浏览量',
    'Total page views to Discussions segmented by logged in vs anonymous users.': '按已登录用户与匿名用户区分的讨论页面总浏览量。',
    'Not enough data yet.': '数据尚不足。',
    'It usually takes about a week to populate this chart.': '通常需要约一周时间才能生成此图表。',
    'Read more about insights': '了解洞察',
    'Discussions daily contributors': '讨论每日贡献者',
    'Count of unique users who have reacted, upvoted, marked an answer, commented, or posted in the selected period.':
      '所选时间段内做出反应、投票、标记答案、评论或发帖的独立用户数。',
    'Discussions new contributors': '讨论新贡献者',
    'Count of unique new users to Discussions who have reacted, upvoted, marked an answer, commented, or posted in the selected period.':
      '所选时间段内首次在讨论中做出反应、投票、标记答案、评论或发帖的独立用户数。'
  },
  contextual: [
    [
      'svg.highcharts-root .highcharts-legend-item, svg.highcharts-root .highcharts-tooltip, #community-insights-contributions svg.viz .legend-text',
      { discussions: '讨论', issues: '议题', 'pull requests': '拉取请求' }
    ],
    [
      '#community-insights-contributions svg.viz .tick-labels-x, #discussion-page-views svg.viz .tick-labels-x, #discussions-daily-contributors svg.viz .tick-labels-x, #discussions-new-contributors svg.viz .tick-labels-x',
      MONTH_DAYS
    ]
  ],
  scoped: {
    'Code of conduct': '行为准则',
    README: '自述文件',
    Contributing: '贡献指南',
    'Security policy': '安全策略',
    Propose: '提议',
    Stargazers: '标星者',
    Watchers: '关注者',
    'You know': '你认识的',
    Quantity: '数量',
    Timeline: '时间线',
    'logged in': '已登录',
    anonymous: '匿名'
  },
  regexp: [
    [/^([\d,]+) issues? created$/, '已创建 $1 个议题'],
    [/^([\d,]+) pull requests? created$/, '已创建 $1 个拉取请求'],
    [/^([\d,]+) anonymous visits$/, '$1 次匿名访问'],
    [/^([\d,]+) logged in visits$/, '$1 次已登录访问']
  ]
} satisfies PageDictionary

import type { PageDictionary } from '../../../core/types'

const HOME = 'react-app[app-name="landing-pages"][initial-path="/home"]'

/** /home 营销首页；动画标题只合并每一行，保留原生节点、行边界和动画属性。 */
export default {
  static: {
    'Change is constant. GitHub keeps you ahead.': '变化始终在发生，GitHub 助你保持领先。',
    'GitHub Universe ‘26 Recap': 'GitHub Universe 2026 回顾',
    'Software still starts with you': '软件创作依然始于你',
    'Software still starts': '软件创作依然',
    'with you': '始于你',
    'Product walkthrough': '产品演示',
    'Product walkthrough chapters': '产品演示章节',
    'Direct the fix': '指导修复',
    'Check the results': '检查结果',
    'Approve and merge': '批准并合并',
    'See it shipped': '查看交付成果',
    'Copilot reviews proposed code changes.': 'Copilot 审查拟议的代码更改。',
    'Copilot works directly on a requested fix.': 'Copilot 直接处理所要求的修复。',
    'Copilot checks the completed work.': 'Copilot 检查已完成的工作。',
    'Copilot prepares the changes for approval and merge.': 'Copilot 准备好更改，以供批准和合并。',
    'Copilot ships the completed work.': 'Copilot 交付已完成的工作。',
    'Previous chapter': '上一章',
    'Next chapter': '下一章',
    'Replay from beginning': '从头播放',
    'GitHub activity': 'GitHub 动态',
    'Pause activity': '暂停动态',
    'Resume activity': '继续动态',
    'developers building on GitHub': '位开发者在 GitHub 上构建项目',
    'repositories created every minute': '个存储库每分钟被创建',
    'pull requests merged each month': '个拉取请求每月被合并',
    'Let Copilot handle the models': '让 Copilot 来处理模型选择',
    'Copilot Fusion selects or combines models to balance quality, speed, and cost for the task.':
      'Copilot Fusion 选择或组合模型，为任务平衡质量、速度与成本。',
    'GitHub Platform': 'GitHub 平台',
    'More ways to use GitHub': '使用 GitHub 的更多方式',
    'See plans and pricing': '查看方案与定价',
    'Explore Actions': '探索 GitHub 操作',
    'Explore Code Quality': '探索代码质量',
    'Start Enterprise free trial': '开始免费试用企业版',
    'Vulnerability detection and response': '漏洞检测与响应',
    "Whatever you're building, you can build it on GitHub": '无论构建什么，都能在 GitHub 上实现',
    'What our customers say': '听听客户怎么说',
    'Previous testimonial': '上一条客户评价',
    'Next testimonial': '下一条客户评价',
    'Testimonial navigation': '客户评价导航',
    "GitHub is one of the de facto tools that engineers want to use, and because of that, we don't have long, expensive onboarding periods or productivity gaps.":
      'GitHub 是工程师普遍愿意使用的工具之一，因此我们无需经历漫长而昂贵的入职培训，也不会出现生产力断档。',
    'CTO, Coinbase': 'Coinbase 首席技术官',
    'With the time savings Copilot unlocks, our developers are empowered to spend more time on the tasks they enjoy the most — creative-problem solving, innovative projects and experimentation.':
      'Copilot 节省下来的时间，让开发者能够更多地投入自己最喜欢的工作：创造性地解决问题、创新项目和实验。',
    'Head of AI Accelerator, Mercedes-Benz': 'Mercedes-Benz AI 加速器负责人',
    'GitHub has been critical to evolving our software development lifecycle. We now average about 4,000 commits daily, a speed that just wouldn’t have been possible otherwise.':
      'GitHub 对改进我们的软件开发生命周期至关重要。如今我们平均每天提交约 4,000 次，没有它就不可能达到这样的速度。',
    'Distinguished Engineer, Home Depot': 'Home Depot 杰出工程师',
    'GitHub helps us build better solutions, faster. And in the end, it’s our clients who benefit.':
      'GitHub 帮助我们更快地构建更好的解决方案，而最终受益的是我们的客户。',
    'Application architect, Accenture': 'Accenture 应用架构师',
    'With GitHub Copilot, our developers stay in the flow state and keep momentum instead of clawing through code libraries or documentation.':
      '借助 GitHub Copilot，开发者能够保持心流状态和工作节奏，无需费力翻找代码库或文档。',
    'Engineering Director, Duolingo': 'Duolingo 工程总监',
    'public and open source repositories': '个公共与开源存储库',
    'of the Fortune 100 uses GitHub': '的财富 100 强企业使用 GitHub',
    'Companies using GitHub': '使用 GitHub 的企业',
    'Mercado Libre cuts coding time by 50%with GitHub Copilot': 'Mercado Libre 借助 GitHub Copilot 将编码时间缩短 50%',
    'Mercado Libre cuts coding time by 50% with GitHub Copilot': 'Mercado Libre 借助 GitHub Copilot 将编码时间缩短 50%',
    'Featured repositories': '精选存储库',
    'Built with GitHub': '使用 GitHub 构建',
    'BUILT WITH GITHUB': '使用 GitHub 构建',
    "Join the world's largest developer community": '加入全球最大的开发者社区',
    'Every project adds something new to the community. Explore what developers are building across GitHub, then create an account and contribute your own.':
      '每个项目都为社区带来新意。探索开发者在 GitHub 上构建的项目，然后创建帐户，贡献你自己的作品。',
    'GitHub Copilot desktop interface': 'GitHub Copilot 桌面界面',
    'A pull request with a merge stack': '包含合并堆栈的拉取请求',
    'GitHub Copilot working with repository context': 'GitHub Copilot 使用存储库上下文工作',
    'A successful GitHub Actions workflow': '成功运行的 GitHub 操作工作流',
    'A code quality autofix suggestion': '代码质量自动修复建议',
    'A code injection security alert': '代码注入安全警报',
    'A leaked password security alert': '密码泄露安全警报',
    'A GitHub Codespaces environment selector': 'GitHub 代码空间环境选择器'
  },
  mergeText: [HOME + ' h1[class*="Intro__header_title__"] > .line'],
  contextual: [
    [
      HOME + ' [class*="DataMarquee__event_label_text__"]',
      {
        'repo forked': '创建了分支副本',
        'repo starred': '添加了星标',
        push: '推送',
        'pull request': '拉取请求',
        'branch merged': '合并了分支',
        from: '来自',
        by: '操作人'
      }
    ]
  ],
  attributeRules: [
    [HOME + ' button', 'aria-label', /^Go to testimonial (\d+)$/, '转到第 $1 条客户评价'],
    [HOME + ' [aria-label]', 'aria-label', /^Testimonial (\d+) of (\d+)$/, '客户评价 $1 / $2']
  ],
  regexp: [[/^([\d,]+) new stars? this week$/, '本周新增 $1 个星标']],
  ignore: [
    HOME + ' [class*="RepositoryName__"]',
    HOME + ' [class*="RepositoryDescription__"]',
    HOME + ' span[class*="DataMarquee__event_label__"] > span[class*="DataMarquee__event_label_text__"] > span:last-child'
  ]
} satisfies PageDictionary

import type { PageDictionary } from '../../../core/types'

/** 营销页客户引言与创业合作伙伴目录；人名保留原文，非营利案例的机构名仅在署名区译出。 */
export default {
  static: {
    'GitHub for Startups partners': 'GitHub 初创公司计划合作伙伴'
  },
  contextual: [
    [
      'react-app[initial-path="/features/codespaces"] figure[class*="Testimonial-module"]',
      {
        'What used to be a 15-step process is just one step: open Codespaces and you’re off and running.':
          '过去需要 15 个步骤的流程，如今只需一步：打开代码空间，即可开始工作。',
        'Developer Lead, Synergy': 'Synergy 开发负责人'
      }
    ],
    [
      'react-app[initial-path="/features/actions"] figure[class*="Testimonial-module"]',
      {
        'Actions is an exciting development and unlocks so much potential beyond CI/CD.':
          'GitHub 操作是一项令人振奋的进展，释放了远超 CI/CD 的巨大潜力。',
        'It promises to streamline our workflows for a variety of tasks, from deploying our websites to querying the GitHub API for custom status reports to standard CI builds.':
          '它有望简化我们处理各种任务的工作流，从部署网站、查询 GitHub API 以生成自定义状态报告，到执行标准 CI 构建。',
        'SciPy maintainer': 'SciPy 维护者'
      }
    ],
    [
      'react-app[initial-path="/team"] figure[class*="Testimonial-module"]',
      {
        'As a team, we’re way more confident that we’re in tune. We can all see our work, feedback, and roadmap going through GitHub.':
          '作为一个团队，我们更加确信大家步调一致。通过 GitHub，所有人都能看到我们的工作、反馈和路线图。',
        'Head of Engineering Peak Money': 'Peak Money 工程负责人'
      }
    ],
    [
      'react-app[initial-path="/solutions/industry/nonprofits"] figure[class*="Testimonial-module"], main figure[data-testid="Testimonial"][class*="Testimonial-module"]',
      {
        'GitHub provides us with a platform to amplify the critical needs of forcibly displaced persons and attract support from donors, volunteers, and partners, while also tapping into skills and resources of an incredible developer community.':
          'GitHub 为我们提供了一个平台，让更多人了解被迫流离失所者的迫切需求，吸引捐助者、志愿者和合作伙伴的支持，同时利用优秀开发者社区的技能与资源。'
      }
    ],
    [
      'react-app[initial-path="/solutions/industry/nonprofits"] figure[class*="Testimonial-module"] figcaption, main figure[data-testid="Testimonial"][class*="Testimonial-module"] figcaption',
      {
        // GitHub 原文将 UNHCR 拼作 UNCHR；译名说明机构含义，保留正确的英文标识。
        'USA for UNCHR': '联合国难民署美国协会 USA for UNHCR'
      }
    ],
    [
      'react-app[initial-path="/solutions/industry/healthcare"] figure[class*="Testimonial-module"], main figure[data-testid="Testimonial"][class*="Testimonial-module"]',
      {
        'Healthcare organizations want a service that provides a world-class experience for patients and improves people’s lives. GitHub helps us meet and exceed those expectations.':
          '医疗机构希望提供能为患者带来世界一流体验、改善人们生活的服务。GitHub 帮助我们满足并超越这些期望。',
        'Program director at the Philips Software Center of Excellence': 'Philips 软件卓越中心项目总监'
      }
    ],
    [
      'react-app[initial-path="/solutions/industry/financial-services"] figure[class*="Testimonial-module"], main figure[data-testid="Testimonial"][class*="Testimonial-module"]',
      {
        'We used to have other tools as well, but GitHub offers us with an all-in-one solution that provides developers a single source of truth for security notifications and code management.':
          '我们过去也使用其他工具，但 GitHub 提供的一体化解决方案，让开发者能够在同一处获取权威的安全通知和代码管理信息。',
        'Head of Agile Engineering Support // Raiffeisen Bank': 'Raiffeisen Bank 敏捷工程支持负责人'
      }
    ],
    [
      'react-app[initial-path="/solutions/industry/manufacturing"] figure[class*="Testimonial-module"], main figure[data-testid="Testimonial"][class*="Testimonial-module"]',
      {
        'You don’t have to go out to a separate project management tool. You don’t have to go to a spreadsheet, or a Microsoft project, or into Jira. It’s all on GitHub. It’s made us more productive.':
          '无需另外打开项目管理工具，也无需切换到电子表格、Microsoft Project 或 Jira。一切都在 GitHub 上完成，让我们的工作效率更高。',
        '3M IT manager of operations and quality': '3M 运营与质量 IT 经理'
      }
    ],
    [
      'react-app[initial-path="/solutions/industry/government"] figure[class*="Testimonial-module"], main figure[data-testid="Testimonial"][class*="Testimonial-module"]',
      {
        'We reduced our deployment time significantly. To deliver quickly, using GitHub and Azure DevOps for our DevSecOps process, CI/CD, infrastructure, code, and automation was the key.':
          '我们大幅缩短了部署时间。将 GitHub 和 Azure DevOps 用于 DevSecOps 流程、CI/CD、基础设施、代码和自动化，是实现快速交付的关键。',
        'Lead DevOps Engineer/Solutions Architect // California Department of Technology':
          'California Department of Technology 首席 DevOps 工程师／解决方案架构师'
      }
    ],
    [
      'react-app[initial-path="/why-github"] figure[class*="Testimonial-module"]',
      {
        'Between Copilot, Codespaces, Issues, Actions, and Dependabot, GitHub is at the center of our development universe. It has enabled us to increase the velocity of our development and has shortened our time-to-market.':
          '从 Copilot、代码空间、议题、操作到 Dependabot，GitHub 是我们整个开发体系的核心。它加快了我们的开发速度，缩短了产品上市时间。',
        'Global Engine developer lead, Amplifon': 'Amplifon Global Engine 开发负责人'
      }
    ],
    [
      'react-app[initial-path="/partners"] figure[class*="Testimonial-module"], main figure[data-testid="Testimonial"][class*="Testimonial-module"]',
      {
        'GitHub’s partner program gave us resources to reach new markets and build stronger solutions. Their AI leadership transformed how we build software. Being named Partner of the Year is a testament to this collaboration—and we’re just getting started.':
          'GitHub 合作伙伴计划为我们提供了开拓新市场、打造更强大解决方案所需的资源。他们在 AI 领域的领先优势改变了我们构建软件的方式。获评年度合作伙伴印证了这次合作的成果，而我们才刚刚起步。',
        'GitHub’s partner program gave us resources to reach new markets and build stronger solutions.':
          'GitHub 合作伙伴计划为我们提供了开拓新市场、打造更强大解决方案所需的资源。',
        'Their AI leadership transformed how we build software. Being named Partner of the Year is a testament to this collaboration—and we’re just getting started.':
          '他们在 AI 领域的领先优势改变了我们构建软件的方式。获评年度合作伙伴印证了这次合作的成果，而我们才刚刚起步。',
        'Global Managing Director & CTO at Xebia': 'Xebia 全球董事总经理兼首席技术官'
      }
    ],
    [
      'react-app[app-name="landing-pages"][initial-path="/enterprise/startups/partners"]',
      {
        'GitHub for Startups partners': 'GitHub 初创公司计划合作伙伴',
        'GitHub for Startups works with leading startup ecosystem leaders to help early-stage startups go from seed funding to unicorn status.':
          'GitHub 初创公司计划与初创生态系统的领先机构合作，帮助早期初创公司从种子轮融资成长为独角兽企业。',
        'Get referred to GitHub for Startups': '获取 GitHub 初创公司计划推荐资格',
        'Check whether your investor, accelerator, or incubator participates in GitHub for Startups. If they do, ask them for a referral to the program—we’ll handle everything from there.':
          '查看你的投资者、加速器或孵化器是否参与 GitHub 初创公司计划。如果参与，可请他们推荐你加入计划，后续事宜将由我们处理。',
        "Don't see your partner?": '没有找到你的合作伙伴？',
        'Invite them to apply': '邀请他们申请加入'
      }
    ],
    [
      'react-app[app-name="landing-pages"][initial-path="/enterprise/startups/partners"] table :is(th, td:nth-child(2))',
      {
        Partner: '合作伙伴',
        Type: '类型',
        'Venture Capital': '风险投资',
        'Accelerator/Incubator': '加速器／孵化器',
        'Startup Ecosystem Partner': '初创生态系统合作伙伴',
        'Venture Capital, Startup Ecosystem Partner': '风险投资、初创生态系统合作伙伴',
        'Venture Capital, Accelerator/Incubator': '风险投资、加速器／孵化器',
        'Accelerator/Incubator, Venture Capital': '加速器／孵化器、风险投资',
        Incubator: '孵化器',
        Ecosystem: '生态系统'
      }
    ],
    [
      'react-app[app-name="landing-pages"][initial-path="/pricing"] [data-testid="PricingOptions__price"]',
      {
        '$0 USD': '0 美元',
        '$4 USD': '4 美元',
        '$21 USD': '21 美元',
        '$4 USD per user/month': '每位用户每月 4 美元',
        '$21 USD per user/month': '每位用户每月 21 美元',
        'per user/month': '每位用户每月'
      }
    ]
  ],
  ignore: ['react-app[app-name="landing-pages"][initial-path="/enterprise/startups/partners"] table td:first-child']
} satisfies PageDictionary

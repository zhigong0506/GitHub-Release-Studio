import type { PageDictionary } from '../../../core/types'

/** /features/codespaces：云开发环境介绍、上手入口与常见问题。 */
export default {
  scoped: {
    'Cloud Development Environment': '云开发环境',
    'GitHub Codespaces gets you up and coding faster with fully configured, secure cloud development environments native to GitHub.':
      'GitHub 代码空间提供配置完备、安全且原生集成于 GitHub 的云开发环境，让你更快开始编码。',
    'Get started for free': '免费开始使用',
    'Contact Sales': '联系销售',
    'Code from any device': '在任意设备上编码',
    'Want to code on an iPad? Go for it. Spin up Codespaces from any device with internet access. Don’t worry if your device is powerful enough—Codespaces lives in the cloud.':
      '想在 iPad 上编码？尽管试试。任何能联网的设备都能启动代码空间。无需担心设备性能，代码空间运行在云端。',
    'Onboard at the speed of thought': '即刻上手',
    'No more building your dev environment while you onboard. Codespaces launches instantly from any repository on GitHub with pre-configured, secure environments.':
      '加入项目时，无需再花时间搭建开发环境。你可以从 GitHub 上的任意存储库即时启动预先配置好的安全代码空间。',
    'Fix bugs right from a pull request': '直接从拉取请求修复缺陷',
    'Got a pull request detailing a bug or security issue? Open Codespaces right from the pull request without waiting for your dev environment to load.':
      '收到描述缺陷或安全问题的拉取请求？直接从拉取请求打开代码空间，无需等待本地开发环境加载。',
    'Everything you need to code': '满足编码所需的一切',
    'Secure by design': '安全融入设计',
    'Created with security in mind, Codespaces provides a secure development environment through its built-in capabilities and native integration with GitHub.':
      '代码空间从设计之初就重视安全，通过内置功能和与 GitHub 的原生集成，提供安全的开发环境。',
    'Collaborate where you code': '在编码环境中协作',
    'Codespaces provides a shared development environment and removes the need for complex, time consuming setups.':
      '代码空间提供共享的开发环境，免去复杂耗时的配置过程。',
    'Your space, your way': '你的空间，由你做主',
    'Codespaces is a home away from home for your code that feels just like your usual machine.':
      '代码空间为代码提供另一个熟悉的家，使用体验就像你平时的电脑。',
    'Onboard faster': '更快上手',
    'Quickly spin up a codespace with only an IDE or browser and a GitHub account. With a few configuration files, you can give your developers an instant, fully configured, and secure development environment so they can start coding immediately.':
      '只需 IDE 或浏览器以及 GitHub 账户，即可快速启动代码空间。通过少量配置文件，就能为开发者即时提供配置完备且安全的开发环境，让他们立即开始编码。',
    'Start coding in seconds with Codespaces': '使用代码空间几秒内开始编码',
    'How does Codespaces work?': '代码空间如何工作？',
    "A codespace is a development environment that's hosted in the cloud. Customize your project for GitHub Codespaces by configuring dev container files to your repository (often known as configuration-as-code), which creates a repeatable codespace configuration for all users of your project.":
      '代码空间是托管在云端的开发环境。在存储库中配置开发容器文件，即可为项目定制 GitHub 代码空间。这种方式通常称为“配置即代码”，可为项目的所有用户提供可重复使用的代码空间配置。',
    'GitHub Codespaces run on a various VM-based compute options hosted by GitHub.com, which you can configure from 2 core machines up to 32 core machines. Connect to your codespaces from the browser or locally using an IDE like Visual Studio Code or IntelliJ.':
      'GitHub 代码空间运行在 GitHub.com 托管的多种虚拟机计算配置上，可选择 2 核到 32 核的机器。你可以通过浏览器连接代码空间，也可以在本地使用 Visual Studio Code 或 IntelliJ 等 IDE 连接。',
    'How do I use Codespaces?': '如何使用代码空间？',
    'There are a number of entry points to spin up a Codespaces environment, including:': '你可以通过多个入口启动代码空间环境，包括：',
    'A template.': '使用模板。',
    'Your repository for new feature work': '从你的存储库开始开发新功能',
    'An open pull request to explore work-in-progress': '通过打开的拉取请求探索进行中的工作',
    "A commit in the repository's history to investigate a bug at a specific point in time":
      '从存储库历史记录中的某次提交开始，调查特定时间点的缺陷',
    'In beta, can you also use your JetBrains IDE or JupyterLab': '在测试版中，也可以使用 JetBrains IDE 或 JupyterLab',
    'Learn more about how to use Codespaces in our documentation.': '在我们的文档中详细了解代码空间的使用方法。',
    'Is Codespaces available for individual developers?': '个人开发者可以使用代码空间吗？',
    "Codespaces is available for developers in every organization, and under the control of the organization who pays for the user's codespace. All personal (individual) GitHub.com accounts include a quota of free usage each month, which organizations can enable (see the next question) for their private and internal repositories. GitHub will provide users in the free plan 120 core hours or 60 hours of run time on a 2 core codespace, plus 15 GB of storage each month. See how it's balanced on the billing page.":
      '各组织的开发者都可以使用代码空间，由支付代码空间费用的组织管理。所有 GitHub.com 个人账户每月都享有免费用量额度，组织可以为其私有和内部存储库启用此额度（参见下一个问题）。免费计划用户每月可获得 120 核心小时，即 2 核代码空间运行 60 小时，以及 15 GB 存储空间。可在计费页面查看用量计算方式。',
    'Is Codespaces available for teams and companies?': '团队和公司可以使用代码空间吗？',
    'Codespaces is available for teams and companies, but needs to be enabled first in an organization’s settings. Teams and companies can select which repositories and users have access to Codespaces for added security and permissioning control. Learn how to enable Codespaces in an organization in our docs.':
      '团队和公司可以使用代码空间，但需要先在组织设置中启用。团队和公司可以选择允许哪些存储库和用户使用代码空间，以加强安全性和权限控制。请在我们的文档中了解如何为组织启用代码空间。',
    'How much does Codespaces cost?': '代码空间如何收费？',
    'Codespaces is free for individual use up to 60 hours a month and comes with simple, pay-as-you-go pricing after that. It’s also available for organizations with pay-as-you-go pricing and has pricing controls so any company or team can determine how much they want to spend a month. Learn more about Codespaces pricing for organizations here.':
      '个人每月可免费使用代码空间最多 60 小时，超出后按用量付费。组织也可按用量付费，并通过费用控制功能设置公司或团队的每月支出。请在此详细了解组织的代码空间定价。',
    'Can I self-host Codespaces?': '可以自行托管代码空间吗？',
    'Codespaces cannot be self-hosted.': '代码空间不支持自行托管。',
    'How do I access Codespaces with LinkedIn Learning?': '如何通过 LinkedIn Learning 使用代码空间？',
    'You can use Codespaces directly through LinkedIn Learning. LinkedIn Learning offers 50+ courses across six of the most popular coding languages, as well as data science and machine learning. These courses are integrated with Codespaces, so you can get hands-on practice anytime, from any machine via LinkedIn. These courses will be unlocked on LinkedIn Learning for free through Feb. 2023. Learn more about LinkedIn Learning and GitHub Codespaces here.':
      '你可以直接通过 LinkedIn Learning 使用代码空间。LinkedIn Learning 提供 50 多门课程，涵盖六种热门编程语言，以及数据科学和机器学习。这些课程集成了代码空间，方便你随时通过任意电脑在 LinkedIn 上动手实践。这些课程在 LinkedIn Learning 上免费开放至 2023 年 2 月。请在此详细了解 LinkedIn Learning 和 GitHub 代码空间。',
    'How do I enable Codespaces on GitHub?': '如何在 GitHub 上启用代码空间？',
    'Codespaces is on by default for developers with a GitHub free account. If you belong to an organization, there may be a policy that prevents cloning—but if you can clone a repository, you will be able to start using Codespaces. Organizations will also need to pay for, enable, and manage their Codespaces instances.':
      'GitHub 免费账户的开发者默认已启用代码空间。如果你属于某个组织，组织策略可能禁止克隆；只要能够克隆存储库，就可以开始使用代码空间。组织还需要为其代码空间实例付费、启用并进行管理。',
    'Is Codespaces available for students?': '学生可以使用代码空间吗？',
    'Codespaces is available for free to students as part of the GitHub Student Developer Pack. Learn more about how to sign up and start using Codespaces and other GitHub products with':
      '学生可通过 GitHub 学生开发人员包免费使用代码空间。关于注册和使用代码空间及其他 GitHub 产品的详细信息，请参阅',
    'GitHub Education for students': '面向学生的 GitHub 教育',
    'Is Codespaces available for open source maintainers?': '开源维护者可以使用代码空间吗？',
    'Codespaces provides both maintainers and contributors with generous free monthly usage.':
      '代码空间为维护者和贡献者提供充足的每月免费用量。'
  }
} satisfies PageDictionary

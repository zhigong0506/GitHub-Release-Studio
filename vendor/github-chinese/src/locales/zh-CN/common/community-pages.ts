import type { PageDictionary } from '../../../core/types'

const SOCIAL = 'main:has(> react-app[app-name="landing-pages"][initial-path="/social-impact"])'
const DIVERSITY = 'main:has(> react-app[app-name="landing-pages"][initial-path="/about/diversity"])'
const FAQ = 'main:has(> react-app[app-name="landing-pages"][initial-path="/frequently-asked-questions"])'
const README = 'body.readme-project main'
const SITEMAP = 'main > .container-xl.p-responsive.tmp-py-6'

/** GitHub 社区与公司介绍页面：正文仅在各自页面根节点中翻译。 */
export default {
  scoped: {
    'Meet the people behind the projects you love': '认识你喜爱的项目背后的开发者',
    'GitHub Social Impact | The Social Impact team uses GitHub’s product, brand and employees to empower nonprofits and the greater social sector to make a positive & lasting contribution to the world.':
      'GitHub 社会影响力 | GitHub 社会影响力团队运用 GitHub 的产品、品牌和员工力量，帮助非营利组织及更广泛的社会领域为世界带来积极而持久的贡献。',
    'Global Diversity, Inclusion, and Belonging at GitHub': 'GitHub 的全球多元化、包容与归属感',
    'GitHub’s Frequently Asked Questions': 'GitHub 常见问题',
    'GitHub Sitemap': 'GitHub 网站地图'
  },
  contextual: [
    [
      README,
      {
        'The ReadME Project': 'The ReadME Project',
        'ReadME Project menu': 'ReadME Project 菜单',
        'Featured stories': '精选故事',
        'Featured Article': '精选文章',
        'Coding accessibility: Software by the blind, for the blind': '无障碍编程：盲人开发、服务盲人的软件',
        'The NVDA screen reader has helped empower a new generation of blind and low-vision developers':
          'NVDA 屏幕阅读器帮助新一代失明及低视力开发者发挥所长',
        'Coding accessibility: Disability as catalyst for creativity': '无障碍编程：让障碍成为创造力的催化剂',
        'Faced with accessibility barriers, developer Paul Chiou turns obstacles into innovative solutions.':
          '面对无障碍障碍，开发者 Paul Chiou 将挑战转化为创新解决方案。',
        'Champion accessibility to unleash untapped potential': '推动无障碍并释放未充分发挥的潜力',
        'Dr. Annalu Waller on the intricate, interdependent network of support that shapes our lives.':
          'Annalu Waller 博士谈塑造我们生活的复杂、相互依存的支持网络。',
        'Coding accessibility: How Della found her voice with open source AAC': '无障碍编程：Della 如何借助开源辅助沟通技术找到自己的声音',
        'When proprietary apps failed, Della’s brother built an app that incorporated her needs and feedback into the design.':
          '专有应用无法满足需求后，Della 的哥哥打造了一款将她的需求和反馈纳入设计的应用。',
        'Coding accessibility: Building autonomy with AI': '无障碍编程：借助 AI 实现自主生活',
        'After bringing Braille to the digital world and creating the first screen reader for the web, Dr. Asakawa is now working on an AI-enabled suitcase to help blind people navigate the world independently.':
          '将盲文带入数字世界并打造首款 Web 屏幕阅读器后，浅川智惠子博士如今正在研发一款 AI 行李箱，帮助盲人独立探索世界。',
        'Open ReadME Project Menu': '打开 ReadME Project 菜单',
        'Browse by story type': '按故事类型浏览',
        'Featured Articles': '精选文章',
        'Developer Stories': '开发者故事',
        Guides: '指南',
        'The ReadMe Podcast': 'The ReadME 播客',
        'Explore Topics': '探索主题',
        'See all topics': '查看所有主题',
        'Application Security': '应用程序安全',
        'Career Development': '职业发展',
        'DevOps & Automation': '开发运维与自动化',
        Maintainer: '维护者',
        Programming: '编程',
        'Nominate a developer': '提名开发者',
        'Support the community': '支持社区',
        'Stories by topic': '按主题浏览故事',
        'The ReadME Project amplifies the voices of the developer community by telling stories about:':
          'The ReadME Project 通过讲述以下主题的故事，放大开发者社区的声音：',
        and: '以及',
        'more topics': '更多主题',
        'Community stories': '社区故事',
        'THE README PODCAST // EPISODE 31': 'THE README 播客 // 第 31 集',
        'Bridging code and community': '连接代码与社区',
        'Navigating open source in a regulated environment, the crucial role of non-code contributions to open source success, and lessons from scaling projects like Kubernetes.':
          '探讨在受监管环境中开展开源协作、非代码贡献对开源成功的关键作用，以及扩展 Kubernetes 等项目的经验。',
        'THE README PODCAST // EPISODE 33': 'THE README 播客 // 第 33 集',
        'Powering public goods': '为公共产品注入动力',
        'Exploring developer happiness through the vibrant Laravel community and the impact of digital public goods on open source, AI models, Wikipedia, and more.':
          '透过活跃的 Laravel 社区探索开发者的幸福感，并了解数字公共产品对开源、AI 模型、维基百科等领域的影响。',
        'Harness the power of generative AI for software development': '借助生成式 AI 的力量进行软件开发',
        'Tools like GitHub Copilot and ChatGPT can change the way you build software.':
          'GitHub Copilot 和 ChatGPT 等工具可以改变你构建软件的方式。',
        'Finish your projects': '完成你的项目',
        'Don’t let fear, or that last 10%, hold you back.': '别让恐惧或最后那 10% 的工作阻碍你。',
        'Get your first software developer job': '获得第一份软件开发工作',
        'Tips, tricks, and general advice for how to get in the door in tech.': '关于如何进入科技行业的技巧、窍门和建议。',
        "We all have the potential to become who we're meant to be, even when societal and socioeconomic challenges get in our way.":
          '即使社会和经济挑战挡在前方，我们依然有潜力成为理想中的自己。',
        Accessibility: '无障碍',
        'See all The ReadMe Podcast': '查看 The ReadME 播客的全部内容',
        'stories from The ReadMe Podcast': 'The ReadME 播客故事',
        'THE README PODCAST // EPISODE 32': 'THE README 播客 // 第 32 集',
        '(De)coding conventions': '（解）码规范',
        'The evolution of TypeScript and the future of coding conventions, AI’s role in improving accessibility, and practical advice on encouraging non-code contributions.':
          '探讨 TypeScript 的演进与编码规范的未来、AI 在改善无障碍体验方面的作用，以及鼓励非代码贡献的实用建议。',
        'THE README PODCAST // EPISODE 30': 'THE README 播客 // 第 30 集',
        'Kelsey Hightower—Present': 'Kelsey Hightower——《Present》',
        'Kelsey shares his origin story, insights on the future of Kubernetes, and advice on making complicated technology easier to understand.':
          'Kelsey 分享了他的成长经历、对 Kubernetes 未来的见解，以及让复杂技术更容易理解的建议。',
        'See all Featured Articles': '查看所有精选文章',
        'stories from Featured Articles': '精选文章故事',
        'Is Laravel the happiest developer community on the planet?': 'Laravel 是全球最快乐的开发者社区吗？',
        'How the PHP framework maintains a perpetual honeymoon period.': '了解这个 PHP 框架如何维持长久的新鲜感。',
        'See all Developer Stories': '查看所有开发者故事',
        'stories from Developer Stories': '开发者故事',
        'Realizing potential with AI': '借助 AI 发挥潜力',
        'Anton uses AI to write code and tackle more projects.': 'Anton 使用 AI 编写代码、处理更多项目。',
        'From fixing computers on farms to democratizing DevOps': '从农场电脑维修到推动开发运维普及',
        'Kyler discusses her path from rural tech repair jobs to revolutionizing tech education.':
          'Kyler 分享了她从乡村技术维修工作走向革新科技教育的历程。',
        'Advancing inclusion with progressive enhancement': '通过渐进增强推动包容性',
        'Aaron’s journey towards progressive enhancement and inclusive design.': 'Aaron 探索渐进增强与包容性设计的历程。',
        'Putting the African open source community on the map': '让非洲开源社区走向世界',
        'Ruth’s dream is to show people that Africans aren’t just consumers of open source: They’re creators as well.':
          'Ruth 希望让人们看到，非洲人不只是开源软件的使用者，也是创造者。',
        'See all Guides': '查看所有指南',
        'A beginner’s guide to running and managing custom CodeQL queries': '运行和管理自定义 CodeQL 查询的入门指南',
        'Transform your code into a structured database that you can use to surface security vulnerabilities and discover new insights.':
          '将代码转换为结构化数据库，以便发现安全漏洞并获取新的洞察。',
        'Scaling standards and community in your organization': '在组织中推广标准并发展社区',
        'Learn how to implement open source community ideas to spread best practices.': '了解如何借鉴开源社区理念，推广最佳实践。',
        'Treat accessibility issues as bugs, not feature requests': '将无障碍问题视为错误，而非功能请求',
        'Follow Drupal’s lead: Prioritize and systematically squash accessibility bugs.':
          '借鉴 Drupal 的做法：优先处理并系统性地修复无障碍错误。',
        'Provisioning self-hosted GitHub Actions runners on demand': '按需配置自托管 GitHub Actions 运行器',
        'How Philips optimized their CI/CD process using GitHub Actions and self-hosted runners.':
          '了解 Philips 如何使用 GitHub Actions 和自托管运行器优化 CI/CD 流程。',
        'About The': '关于',
        'Coding is usually seen as a solitary activity, but it’s actually the world’s largest community effort led by open source maintainers, contributors, and teams. These unsung heroes put in long hours to build software, fix issues, field questions, and manage communities.':
          '编程通常被视为个人活动，但它实际上是由开源维护者、贡献者和团队共同推动的全球最大规模社区协作。这些幕后英雄投入大量时间构建软件、修复问题、回答疑问并管理社区。',
        'The ReadME Project is part of GitHub’s ongoing effort to amplify the voices of the developer community. It’s an evolving space to engage with the community and explore the stories, challenges, technology, and culture that surround the world of open source.':
          'The ReadME Project 是 GitHub 持续放大开发者社区声音的一部分。这个不断发展的空间让大家参与社区交流，探索围绕开源世界的故事、挑战、技术和文化。',
        'Follow us:': '关注我们：',
        'Nominate inspiring developers and projects you think we should feature in The ReadME Project.':
          '提名你认为值得在 The ReadME Project 展示的优秀开发者和项目。',
        'Recognize developers working behind the scenes and help open source projects get the resources they need.':
          '肯定幕后开发者的付出，并帮助开源项目获得所需资源。',
        'Sign up for the newsletter': '订阅通讯',
        'Sharpen your open source skills with tips, tools, and insights. Delivered monthly.': '通过技巧、工具和洞察提升开源技能。每月送达。'
      }
    ],
    [
      SOCIAL,
      {
        'Social Impact': '社会影响力',
        'Focus Areas': '重点领域',
        Skilling: '技能培养',
        Accessibility: '无障碍',
        'Environmental sustainability': '环境可持续性',
        'Humanitarian response': '人道主义援助',
        Developers: '开发者',
        Employees: '员工',
        Insights: '洞察',
        'GitHub for Nonprofits': 'GitHub 非营利组织计划',
        More: '更多',
        'Get exclusive discounts for verified nonprofits': '经认证的非营利组织可享专属折扣',
        'GitHub Social Impact': 'GitHub 社会影响力',
        'Driving positive and lasting contributions': '推动积极而持久的贡献',
        'GitHub’s Social Impact team empowers current and future developers, nonprofits, and non-governmental organizations to drive positive and lasting contributions to the world with GitHub products, brand, resources, and employees.':
          'GitHub 社会影响力团队运用 GitHub 的产品、品牌、资源和员工力量，帮助现在和未来的开发者、非营利组织及非政府组织为世界带来积极而持久的贡献。',
        'GitHub: a corporate and community leader': 'GitHub：企业与社区的领导者',
        'GitHub takes responsibility for addressing local and global challenges.': 'GitHub 积极承担责任，应对本地和全球挑战。',
        'We use our products for good and build partnerships between businesses and social impact organizations.':
          '我们以产品推动公益，并促成企业与社会影响力组织建立合作关系。',
        'We help employees support causes that reflect their values.': '我们帮助员工支持符合自身价值观的公益事业。',
        "Every day, developers and nonprofits are using technology to tackle some of the world's most pressing challenges.":
          '每天都有开发者和非营利组织运用技术应对世界上一些最紧迫的挑战。',
        'Our role is to help make that work possible by connecting people with the tools, resources, and opportunities they need to create meaningful impact. When more builders can turn ideas into action, we unlock progress that reaches far beyond technology itself.':
          '我们的职责是为人们连接所需的工具、资源和机会，让这项工作成为可能并产生切实影响。当更多建设者能够将想法付诸行动时，我们就能推动超越技术本身的进步。',
        'Head of Social Impact': '社会影响力负责人',
        'Qualifying nonprofits, 501(c)(3) or equivalent': '符合条件的非营利组织（501(c)(3) 或同等资格）',
        'get exclusive access to a free GitHub Team plan or 25% off the GitHub Enterprise Cloud plan.':
          '可专享免费的 GitHub Team 方案，或以 75 折购买 GitHub Enterprise Cloud 方案。',
        'Email GitHub Social Impact': '给 GitHub 社会影响力团队发送电子邮件',
        'Latest insights': '最新洞察',
        '1 May 2026': '2026 年 5 月 1 日',
        '15 April 2026': '2026 年 4 月 15 日',
        '26 June 2026': '2026 年 6 月 26 日',
        'April 2026': '2026 年 4 月',
        'June 2026': '2026 年 6 月',
        'GitHub and UNDP team up to advance development priorities in Ghana with open source':
          'GitHub 与联合国开发计划署携手通过开源推动加纳的发展重点',
        'Read more': '阅读更多',
        'Coding for a cause: How to turn your next workshop into a force for good': '为公益而编程：如何让下一场工作坊成为向善的力量',
        'Developer policy update: Intermediary liability, copyright, and transparency': '开发者政策更新：中介责任、版权与透明度'
      }
    ],
    [
      DIVERSITY,
      {
        'Diversity, inclusion & belonging': '多元化、包容与归属感',
        'Global diversity, inclusion, and belonging at GitHub': 'GitHub 的全球多元化、包容与归属感',
        'Everyone should have the opportunity to learn, contribute, and grow through software development. We’re working to make that possible for developers everywhere.':
          '每个人都应有机会通过软件开发学习、贡献和成长。我们正努力让世界各地的开发者都能实现这一点。',
        'See open roles': '查看职位空缺',
        'See people and culture': '了解员工与文化',
        'Developers building together on GitHub': '名开发者在 GitHub 上共同构建',
        'Organizations building together on GitHub': '个组织在 GitHub 上共同构建',
        'Students reached through GitHub Education': '名学生通过 GitHub Education 获得支持',
        'Global community': '全球社区',
        'An on-ramp for every developer': '为每位开发者铺设成长之路',
        'We prioritize global accessibility—through localization, outreach, and community building—so the next generation of developers can find their way in.':
          '我们通过本地化、外展和社区建设优先推动全球无障碍，让下一代开发者找到进入行业的道路。',
        Education: '教育',
        'On-ramp the next generation': '为下一代铺路',
        'The MLH Fellowship, powered by GitHub, pairs students with open source projects and mentors across 32+ regions—and GitHub Education has reached 2.5M+ students worldwide.':
          '由 GitHub 支持的 MLH Fellowship 将学生与 32 个以上地区的开源项目及导师配对；GitHub Education 已惠及全球超过 250 万名学生。',
        'Explore GitHub Education': '探索 GitHub Education',
        'Inclusive language': '包容性语言',
        'We helped lead the industry shift from “master” to “main,” and GitHub for mobile now ships in five languages so more developers can build in their own.':
          '我们推动业界从“master”转向“main”，GitHub 移动应用如今也提供五种语言，让更多开发者能够使用自己的语言构建项目。',
        'Read about the update': '阅读更新说明',
        Representation: '多元代表性',
        'Amplify new voices': '让更多声音被听见',
        'GitHub Sponsors funds the maintainers we all depend on, while The ReadME Project and GitHub Stars give a diverse range of developers a global stage.':
          'GitHub Sponsors 为我们赖以依靠的维护者提供资助；The ReadME Project 和 GitHub Stars 则为不同背景的开发者提供全球舞台。',
        'See ReadME': '查看 ReadME',
        'People & culture': '员工与文化',
        'Teams that reflect the world': '打造映照世界多样性的团队',
        'We want our teams to mirror the global developer community, so we invest in diverse perspectives, backgrounds, and life experiences—backed by continuous learning, allyship training, and close partnership with our Communities of Belonging.':
          '我们希望团队能够体现全球开发者社区的多样性，因此重视不同观点、背景和人生经历，并通过持续学习、盟友培训以及与归属感社区的紧密合作提供支持。',
        'Learn more about people & culture': '进一步了解员工与文化',
        Hiring: '招聘',
        'Apply data to hiring': '运用数据改进招聘',
        'We set and track ambitious hiring, retention, and promotion goals for underrepresented communities.':
          '我们为代表性不足的群体设定并跟踪积极的招聘、留任和晋升目标。',
        'Learn more': '了解更多',
        Accountability: '责任与问责',
        'Hold ourselves accountable': '主动承担责任',
        'Our annual Diversity Report brings transparency to representation across technical roles and leadership.':
          '年度多元化报告公开技术岗位和领导层的代表性情况。',
        'Read the report': '阅读报告',
        Support: '支持',
        'Support for Hubbers': '为 GitHub 员工提供支持',
        'Competitive benefits include mental-health services, a wellness stipend, an annual learning budget, and back-up care.':
          '完善的福利包括心理健康服务、健康津贴、年度学习预算和备用照护服务。',
        'Social impact': '社会影响力',
        'Technology as a force for good': '让科技成为向善的力量',
        'GitHub Social Impact empowers developers, nonprofits, and NGOs to drive positive, lasting change—with GitHub products, brand, resources, and people.':
          'GitHub 社会影响力团队运用 GitHub 的产品、品牌、资源和人才，帮助开发者、非营利组织及非政府组织推动积极而持久的改变。',
        'Learn more about Social Impact': '进一步了解社会影响力',
        'Four key focus areas': '四个重点领域',
        'Skilling, accessibility, sustainability, and humanitarian response—where we can make the most lasting contributions.':
          '技能培养、无障碍、可持续发展和人道主义援助——我们可以在这些领域做出最持久的贡献。',
        'See focus areas': '查看重点领域',
        'Verified nonprofits get a free GitHub Team plan or 25% off GitHub Enterprise Cloud to accelerate their missions.':
          '经认证的非营利组织可免费使用 GitHub Team，或以 75 折购买 GitHub Enterprise Cloud，加快实现使命。',
        'See GitHub for Nonprofits': '查看 GitHub 非营利组织计划',
        'GitHub Gives': 'GitHub 公益捐赠',
        Philanthropy: '慈善事业',
        'We match employee donations up to $15,000 a year and give $25 per volunteer hour to the nonprofits they choose.':
          '我们每年为员工捐款提供最高 15,000 美元的配捐，并按每小时 25 美元向员工选择的非营利组织捐赠志愿服务款项。',
        'Explore Social Impact': '探索社会影响力',
        'Build what’s next—with all of us': '与我们携手构建未来',
        'GitHub is as global as the developer community it serves. Come help us make software development open to everyone.':
          'GitHub 与服务的开发者社区一样遍布全球。加入我们，让每个人都能参与软件开发。',
        'See career opportunities': '查看职业机会',
        'Advocating for developers everywhere': '为世界各地的开发者发声',
        'Privacy & security': '隐私与安全',
        'Protect privacy and security': '保护隐私与安全',
        'We defend developers’ ability to collaborate and protect the privacy and security of people everywhere, especially at-risk populations.':
          '我们维护开发者协作的权利，保护世界各地人们的隐私与安全，尤其关注面临风险的群体。',
        'See the developer policy': '查看开发者政策',
        Opportunity: '发展机会',
        'Champion developer opportunity': '推动开发者机会平等',
        'We’ve supported DACA and joined amicus briefs so international students can stay, learn, and build in their communities.':
          '我们支持 DACA 并参与法庭之友意见书，帮助国际学生留在社区中学习、生活和建设。',
        'Civic engagement': '公民参与',
        'Promote civic engagement': '促进公民参与',
        'We back civic participation—including paid time off for Hubbers to vote and serve as election workers.':
          '我们支持公民参与，包括为 GitHub 员工提供带薪假期，让他们投票或担任选务工作人员。'
      }
    ],
    [
      FAQ,
      {
        'Everything you want to know about GitHub': '关于 GitHub 你想了解的一切',
        'Contact us': '联系我们',
        'Answers to common questions about GitHub': 'GitHub 常见问题解答',
        'Frequently Asked Questions': '常见问题',
        'Frequently asked questions': '常见问题',
        'What is GitHub and how does it work?': '什么是 GitHub？它如何运作？',
        'GitHub is the home for all developers—a platform where you can share code, contribute to open source projects, or even automate your workflow with tools like GitHub Actions and Packages. If you’re just getting started with GitHub, you may know us best as a place for version control and collaboration.':
          'GitHub 是所有开发者的家园——你可以在这里分享代码、参与开源项目，甚至使用 GitHub Actions 和 Packages 等工具自动化工作流。如果你刚开始使用 GitHub，可能最熟悉它的版本控制与协作功能。',
        'How do I see GitHub’s availability?': '如何查看 GitHub 的服务状态？',
        'Check our real-time status report': '查看实时状态报告',
        'Why is GitHub so popular?': 'GitHub 为什么如此受欢迎？',
        'GitHub is built by developers for developers, and we’re proud to be home to the world’s largest open source community. With 50 million developers and millions more open source projects, GitHub has become the go-to place to collaborate and build software together.':
          'GitHub 由开发者为开发者打造，我们很自豪能成为全球最大的开源社区的家园。GitHub 拥有 5,000 万名开发者和数百万个开源项目，已成为大家协作并共同构建软件的首选平台。',
        'See how we got here': '了解 GitHub 的发展历程',
        'Who is GitHub for?': '谁适合使用 GitHub？',
        'You! And it’s not just developers who build on GitHub—Fortune 500 companies, small teams, project managers, and college professors all use GitHub to do their best work, in one place.':
          '就是你！在 GitHub 上构建项目的不只有开发者——财富 500 强企业、小型团队、项目经理和大学教授都在同一平台上使用 GitHub 做好自己的工作。',
        'Meet our community': '认识我们的社区',
        'Do people use GitHub only for code?': '人们使用 GitHub 只为了管理代码吗？',
        'Nope. Like we mentioned above, different people and teams use GitHub for different projects. While we got our start as a version control platform, GitHub is now used to manage teams, share resumes, find new projects, track work, and host discussions, just to name a few.':
          '不只如此。正如前面所说，不同的人和团队会使用 GitHub 开展不同项目。GitHub 最初是一个版本控制平台，如今也用于管理团队、分享简历、寻找新项目、跟踪工作和开展讨论等。',
        'Explore what people are building on GitHub': '探索大家在 GitHub 上构建的项目',
        'Why should I use GitHub?': '我为什么应该使用 GitHub？',
        'GitHub isn’t just a place to share code. It’s a chance to do something bigger. On GitHub, you can shape the future of software, work with the best developers in the world, and grow your skills and help others.':
          'GitHub 不只是分享代码的地方，也是参与更大事业的机会。在 GitHub 上，你可以塑造软件的未来，与世界顶尖开发者合作，提升技能并帮助他人。',
        'See how the world uses GitHub': '了解世界如何使用 GitHub',
        'Are Git and GitHub the same?': 'Git 和 GitHub 是同一个东西吗？',
        'Git is a version control system (VCS). GitHub is the platform where Git repositories can be hosted and teams can work on them together.':
          'Git 是一种版本控制系统 (VCS)。GitHub 则是托管 Git 仓库、供团队协同工作的协作平台。',
        'Check out the Git Handbook': '查看 Git 手册',
        'Do I need Git in order to use GitHub?': '使用 GitHub 必须安装 Git 吗？',
        'Nope. GitHub repositories can be accessed from both Git and Subversion (SVN) clients.':
          '不需要。GitHub 仓库既可通过 Git 客户端访问，也可通过 Subversion (SVN) 客户端访问。',
        'Learn more about support for Subversion clients': '进一步了解对 Subversion 客户端的支持',
        'Is GitHub safe?': 'GitHub 安全吗？',
        'Millions of teams trust GitHub to keep their work safe. While security incidents can happen, our GitHub Security Team goes beyond industry standards to keep you and your code secure.':
          '数百万个团队信任 GitHub 来保护他们的工作。虽然安全事件仍有可能发生，但 GitHub 安全团队会超越行业标准，保护你和你的代码安全。',
        'Stay up to date on our security process': '了解我们的安全流程最新动态',
        'Is GitHub free?': 'GitHub 免费吗？',
        'All GitHub users and teams get free, unlimited access to public and private repositories. But if you’re looking for more collaboration features, security controls, and deployment options, we also offer paid plans: GitHub Team at $4 USD per user/month and Enterprise $21 USD per user/month.':
          '所有 GitHub 用户和团队都可以免费且无限制地访问公共和私有仓库。如果你需要更多协作功能、安全控制和部署选项，我们也提供付费方案：GitHub Team 每位用户每月 4 美元，Enterprise 每位用户每月 21 美元。',
        'Compare all GitHub plans and pricing': '比较 GitHub 的所有方案和价格',
        'Is GitHub owned by Microsoft?': 'GitHub 属于 Microsoft 吗？',
        'Yes. Microsoft acquired GitHub in 2018.': '是的。Microsoft 于 2018 年收购了 GitHub。',
        'You can read more about it in': '你可以在这里阅读更多相关信息',
        'our announcement here': '我们的公告',
        'How do I start using GitHub?': '如何开始使用 GitHub？',
        'We saved the best for last. All you need is a GitHub account and internet access.':
          '我们把最简单的留到了最后。你只需要一个 GitHub 帐户和互联网连接。',
        'Get started with the "Hello World" guide': '从“Hello World”指南开始'
      }
    ],
    [
      SITEMAP,
      {
        Sitemap: '网站地图',
        'Explore GitHub': '探索 GitHub',
        'Create GitHub Account': '创建 GitHub 帐户',
        'GitHub Login': '登录 GitHub',
        'GitHub Pricing': 'GitHub 定价',
        'What is Git?': '什么是 Git？',
        'GitHub Teams': 'GitHub 团队版',
        'Slack Integration': 'Slack 集成',
        'CI/CD workflows - GitHub Actions': 'CI/CD 工作流 - GitHub Actions',
        'GitHub Apps': 'GitHub 应用',
        'GitHub for Enterprise': 'GitHub 企业版',
        'Enterprise Premium Support': '企业高级支持',
        'Enterprise Startups': '企业初创计划',
        'GitHub Platform': 'GitHub 平台',
        'Developer API': '开发者 API',
        Partners: '合作伙伴',
        'GitHub CLI': 'GitHub CLI',
        'GitHub Desktop': 'GitHub Desktop',
        'GitHub Mobile': 'GitHub 移动版',
        Features: '功能',
        'Code Review': '代码审查',
        'Code Search': '代码搜索',
        'Copilot Business': 'Copilot Business',
        'Copilot Extensions': 'Copilot 扩展',
        'Copilot Plans': 'Copilot 方案',
        'Copilot Tutorials': 'Copilot 教程',
        'Actions - workflows': 'Actions - 工作流',
        'Secure your code': '保护代码安全',
        'Software supply chain': '软件供应链',
        Hosting: '托管',
        'GitHub Sponsors': 'GitHub Sponsors',
        'The ReadME Project': 'The ReadME Project',
        Repositories: '仓库',
        Collections: '集合',
        Topics: '主题',
        'Trending Repositories': '热门仓库',
        Resources: '资源',
        Articles: '文章',
        'AI Articles': 'AI 文章',
        'DevOps Articles': '开发运维文章',
        'Security Articles': '安全文章',
        'Software Development Articles': '软件开发文章',
        Whitepapers: '白皮书',
        Solutions: '解决方案',
        'Executive Insights': '高管洞察',
        'Industry Solutions': '行业解决方案',
        'Financial Solutions': '金融解决方案',
        'Government Solutions': '政府解决方案',
        'Healthcare Solutions': '医疗健康解决方案',
        'Manufacturing Solutions': '制造业解决方案',
        'Nonprofit Solutions': '非营利组织解决方案',
        'Use Cases': '使用场景',
        'CI CD Use Cases': 'CI/CD 使用场景',
        'DevOps Use Cases': '开发运维使用场景',
        'DevSecOps Use Cases': '开发安全运维使用场景',
        'Additional Resources': '其他资源',
        Support: '支持',
        Docs: '文档',
        'CodeQL Documentation': 'CodeQL 文档',
        Advisories: '安全公告',
        'Community Discussions': '社区讨论',
        Skills: '技能',
        Status: '状态',
        'Contact GitHub': '联系 GitHub',
        'GitHub About': '关于 GitHub',
        Blog: '博客',
        Careers: '职业机会',
        Press: '新闻',
        'Social Impact': '社会影响力',
        'Diversity, Inclusion, and Belonging': '多元化、包容与归属感',
        Shop: '商店',
        'Customer Stories': '客户案例',
        Education: '教育',
        'GitHub Roadmap': 'GitHub 路线图',
        FAQs: '常见问题',
        Learn: '学习',
        'Compare GitHub to DevOps Tools': '比较 GitHub 与开发运维工具',
        'Learning Pathways': '学习路径',
        'The State of the Octoverse': 'Octoverse 状态报告'
      }
    ]
  ]
} satisfies PageDictionary

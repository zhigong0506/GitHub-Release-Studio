import type { PageDictionary } from '../../../core/types'

/** 客户条款更新记录、企业云和企业服务器条款；仅限各自官方条款页面。 */
export default {
  scoped: {
    'GitHub Enterprise Cloud Product Specific Terms': 'GitHub 企业云产品专项条款',
    'GitHub Enterprise Server Product Specific Terms': 'GitHub 企业服务器产品专项条款'
  },
  contextual: [
    [
      'main react-app[app-name="landing-pages"][initial-path="/customer-terms/github-enterprise-cloud-product-specific-terms"]',
      {
        'Customer Terms': '客户条款',
        'GitHub Enterprise Cloud': 'GitHub 企业云',
        'GitHub Enterprise Cloud Product Specific Terms': 'GitHub 企业云产品专项条款',
        'The Agreement consists of these Product Specific Terms for GitHub Enterprise Cloud, combined with your main agreement with us – the GitHub Customer Agreement’s General Terms, or the GitHub Corporate Terms of Service or similar legacy agreement, plus any additional terms GitHub or its Affiliates present when an order is placed. This combined document is the “Agreement.”':
          '本协议由 GitHub 企业云的这些产品专项条款、你与我们签订的主协议（GitHub 客户协议的通用条款、GitHub 企业服务条款或类似的旧版协议），以及 GitHub 或其关联公司在下订单时提供的任何附加条款共同组成。这些文件统称为“协议”',
        'If you purchase GitHub under a Microsoft agreement, this document does not apply to you. Your use of GitHub Enterprise Cloud is instead governed by your Microsoft Product Terms, including the Microsoft Product Terms for GitHub Offerings.':
          '如果你通过 Microsoft 协议购买 GitHub，则本文件不适用于你。你对 GitHub 企业云的使用应受 Microsoft 产品条款的约束，其中包括 GitHub 产品的 Microsoft 产品条款。',
        '1. Accounts.': '1. 账户。',
        'Customer controls and is responsible for any Organization created on Customer’s behalf and all Content created or made available in its Organization(s). GitHub is not responsible for any public display or misuse of user-generated content.':
          '客户控制以其名义创建的任何组织以及在其组织中创建或提供的所有内容，并对其负责。GitHub 不对用户生成内容的任何公开展示或滥用负责。',
        'A. Account responsibility.': 'A. 账户责任。',
        'Customer is responsible for access to its Private Repositories and maintaining the security of its account login credentials.':
          '客户负责其私有存储库的访问权限，并负责维护其账户登录凭据的安全。',
        'B. Account security.': 'B. 账户安全。',
        'Customer’s End Users must comply with the Acceptable Use Policies.': '客户的最终用户必须遵守可接受使用政策。',
        'C. Use policies.': 'C. 使用政策。',
        'GitHub may suspend use of Online Services without terminating this Agreement during any period of Customer’s material breach.':
          '在客户严重违约期间，GitHub 可以暂停客户对在线服务的使用，而无需终止本协议。',
        'D. Suspension.': 'D. 暂停服务。',
        'GitHub does not access Customer Content unless required for support matters or security purposes.':
          '除非支持服务或安全目的需要，否则 GitHub 不会访问客户内容。',
        'E. Access.': 'E. 访问。',
        'GitHub has a Digital Millennium Copyright Act (DMCA) Takedown Policy which applies to claims of copyright infringement.':
          'GitHub 制定了《数字千年版权法》（DMCA）下架政策，适用于版权侵权索赔。',
        'F. DMCA.': 'F. DMCA。',
        '2. Content.': '2. 内容。',
        'Customer owns Content it creates and will fully comply with any third-party licenses relating to Content that Customer posts.':
          '客户拥有其创建的内容，并应完全遵守与其发布内容相关的任何第三方许可证。',
        'A. Ownership of Content.': 'A. 内容所有权。',
        'Customer grants to External End Users a nonexclusive, worldwide license to use Customer Content of its Public Repositories, as permitted by the functionality of the Products. The license is granted for as long as the Customer Content is available in the Online Services. If separate license terms apply to Customer Content, Customer will ensure that they grant at least these permissions to External End Users.':
          '客户授予外部最终用户一项非独占、全球性的许可，允许其在产品功能允许的范围内使用客户公共存储库中的客户内容。只要客户内容仍可通过在线服务获取，此许可即保持有效。如果客户内容适用单独的许可条款，客户应确保这些条款至少向外部最终用户授予上述权限。',
        'B. License grant to External End Users.': 'B. 向外部最终用户授予许可。',
        'Unless Customer Content comes with a separate license granting GitHub the rights it needs to run the Online Services, Customer grants to GitHub the right to use Customer Content and make incidental copies as necessary to provide the Online Services or support, or for security reasons. These rights apply to both Public and Private Repositories.':
          '除非客户内容附带单独的许可证，并已向 GitHub 授予运行在线服务所需的权利，否则客户授予 GitHub 使用客户内容以及在提供在线服务、支持或出于安全原因而有必要时制作附带副本的权利。这些权利同时适用于公共存储库和私有存储库。',
        'C. License grant to GitHub.': 'C. 向 GitHub 授予许可。',
        'Unless otherwise specifically agreed (for example in a contributor license agreement), whenever Customer adds Content to a repository, it licenses such Content under the same terms as the license for that repository.':
          '除非另有明确约定（例如在贡献者许可协议中），客户每次向存储库添加内容时，即按照该存储库许可证的相同条款许可该内容。',
        'D. Contributions Under Repository License.': 'D. 按存储库许可证贡献内容。',
        '3. Other Products and Features.': '3. 其他产品与功能。',
        'Customer’s use of other products and features may be subject to the GitHub Terms for Additional Products and Features or other Product Specific Terms.':
          '客户对其他产品和功能的使用可能受 GitHub 附加产品与功能条款或其他产品专项条款的约束。',
        '4. Non-GitHub Products.': '4. 非 GitHub 产品。',
        'GitHub may make non-GitHub products available through the Online Services. If Customer uses any non-GitHub products with the Online Services, Customer may not do so in any way that would subject GitHub’s intellectual property to obligations beyond those expressly included in the Agreement. GitHub assumes no responsibility or liability for any non-GitHub products. Customer’s use of non-GitHub products is governed by any applicable terms between Customer and the publisher of the non-GitHub products.':
          'GitHub 可以通过在线服务提供非 GitHub 产品。如果客户将任何非 GitHub 产品与在线服务一同使用，则不得以任何方式使 GitHub 的知识产权承担本协议明确规定之外的义务。GitHub 不对任何非 GitHub 产品承担任何责任。客户对非 GitHub 产品的使用受客户与相应产品发布者之间任何适用条款的约束。',
        '5. Support and SLA.': '5. 支持与服务级别协议。',
        'The Online Services includes Support and SLA.': '在线服务包含支持服务和服务级别协议。',
        '6. Data Protection.': '6. 数据保护。',
        'The terms of the Data Protection Agreement and the GitHub Privacy Statement apply to the Online Service. Any person, entity, or service collecting data from the Online Service must comply with the GitHub Privacy Statement.':
          '数据保护协议和 GitHub 隐私声明的条款适用于在线服务。任何从在线服务收集数据的个人、实体或服务都必须遵守 GitHub 隐私声明。',
        '7. Enterprise Managed Users.': '7. 企业托管用户。',
        'If you use GitHub Enterprise Cloud with the “Enterprise Managed Users” feature, the portions of these terms that relate to Public Repositories do not apply to you.':
          '如果你使用带有“企业托管用户”功能的 GitHub 企业云，则本条款中与公共存储库相关的部分不适用于你。',
        '8. Definitions.': '8. 定义。',
        '“Acceptable Use Policies” means the GitHub Acceptable Use Policies available at gh.io/aup.':
          '“可接受使用政策”指 gh.io/aup 上提供的 GitHub 可接受使用政策。',
        '“Content” means text, data, software, images and any other materials that are displayed or otherwise made available through the Online Services.':
          '“内容”指通过在线服务展示或以其他方式提供的文本、数据、软件、图像和任何其他材料。',
        '“Customer Content” means Content that Customer creates, owns, or to which Customer holds the rights.':
          '“客户内容”指客户创建、拥有或对其持有权利的内容。',
        '“Data Protection Agreement” means the GitHub Data Protection Agreement available at gh.io/dpa.':
          '“数据保护协议”指 gh.io/dpa 上提供的 GitHub 数据保护协议。',
        '“Digital Millennium Copyright Act (DMCA) Takedown Policy” means GitHub’s process for handling notices of copyright infringement, available on github.com/site-policy.':
          '“《数字千年版权法》（DMCA）下架政策”指 GitHub 处理版权侵权通知的流程，详见 github.com/site-policy。',
        '“End User” means any person or machine account that Customer permits to use a Product or access Customer Content.':
          '“最终用户”指客户允许其使用产品或访问客户内容的任何个人或机器账户。',
        '“Enterprise Managed Users” means the product functionality in GitHub Enterprise where the Customer manages the lifecycle and authentication of Customer’s End Users.':
          '“企业托管用户”指 GitHub 企业版中的一种产品功能，客户可以借此管理其最终用户的生命周期和身份验证。',
        '“External End User” means an individual, not including Customer’s End Users, who visits or uses the Online Services.':
          '“外部最终用户”指访问或使用在线服务的个人，但不包括客户的最终用户。',
        '“General Terms” means Customer’s accepted GitHub General Terms or Microsoft equivalent, such as the Microsoft Business and Services Agreement.':
          '“通用条款”指客户已接受的 GitHub 通用条款或 Microsoft 的同等协议，例如 Microsoft 商业和服务协议。',
        '“GitHub Terms for Additional Products and Features” means the terms for other products and features available at github.com/additional-products-and-features-terms.':
          '“GitHub 附加产品与功能条款”指 github.com/additional-products-and-features-terms 上提供的其他产品与功能的条款。',
        '“Microsoft Product Terms for GitHub Offerings” means the terms available at aka.ms/GHterms.':
          '“GitHub 产品的 Microsoft 产品条款”指 aka.ms/GHterms 上提供的条款。',
        '“Online Service” means the GitHub-hosted service to which Customer subscribes under this Agreement.':
          '“在线服务”指客户根据本协议订阅的 GitHub 托管服务。',
        '“Organization” means a shared workspace that may be associated with a single entity/Customer or with one or more End Users where multiple End Users can collaborate across many projects at once. An End User can be a member of more than one Organization.':
          '“组织”指一个共享工作区，可以关联单个实体或客户，也可以关联一个或多个最终用户，供多个最终用户同时在多个项目中协作。最终用户可以加入多个组织。',
        '“Previews” means Products provided for preview, evaluation, demonstration or trial purposes, or pre-release versions of the Products.':
          '“预览版”指用于预览、评估、演示或试用目的的产品，或产品的预发布版本。',
        '“Privacy Statement” means the document describing GitHub’s processing of Customer’s personal data, available at gh.io/privacy.':
          '“隐私声明”指描述 GitHub 如何处理客户个人数据的文件，详见 gh.io/privacy。',
        '“Private Repository” means a repository which allows a Customer or an End User to control access to Content.':
          '“私有存储库”指允许客户或最终用户控制内容访问权限的存储库。',
        '“Product” means all Software, Online Services and Additional products that GitHub offers, including Previews, updates, patches, bug fixes and support provided by GitHub.':
          '“产品”指 GitHub 提供的所有软件、在线服务和附加产品，包括 GitHub 提供的预览版、更新、补丁、错误修复和支持服务。',
        '“Product Specific Terms” means the terms for specific Products available at gh.io/terms.':
          '“产品专项条款”指 gh.io/terms 上提供的特定产品条款。',
        '“Public Repository” means a repository where Content is visible to all End Users, including External End Users.':
          '“公共存储库”指内容对所有最终用户（包括外部最终用户）可见的存储库。',
        '“SLA” means GitHub Online Services SLA, available at github.com/customer-terms, which specifies the minimum service level for the Online Services.':
          '“服务级别协议”（SLA）指 github.com/customer-terms 上提供的 GitHub 在线服务级别协议，其中规定了在线服务的最低服务水平。',
        '“Support” means GitHub’s support programs described at gh.io/about-support.':
          '“支持”指 gh.io/about-support 所述的 GitHub 支持计划。',
        'Version: October 2024': '版本：2024 年 10 月'
      }
    ],
    [
      'main react-app[app-name="landing-pages"][initial-path="/customer-terms/github-enterprise-server-product-specific-terms"]',
      {
        'Customer Terms': '客户条款',
        'GitHub Enterprise Server': 'GitHub 企业服务器',
        'GitHub Enterprise Server Product Specific Terms': 'GitHub 企业服务器产品专项条款',
        'The Agreement consists of these GitHub Enterprise Server Product Specific Terms (which may be updated), the General Terms that Customer accepted, and any additional terms GitHub or its Affiliates present when an order is placed.':
          '本协议由这些 GitHub 企业服务器产品专项条款（可能会更新）、客户接受的通用条款，以及 GitHub 或其关联公司在下订单时提供的任何附加条款共同组成。',
        '1. License specifics.': '1. 许可详情。',
        'The Software is deemed delivered when the License Key is made available for download.': '当许可密钥可供下载时，即视为软件已交付。',
        'License Key.': '许可密钥。',
        'GitHub will make Updates and Releases available for download. Customer must update the Software at least once per year.':
          'GitHub 将提供更新和发行版供下载。客户必须至少每年更新一次软件。',
        'Updates.': '更新。',
        'Customer will provide GitHub with a Software-generated report upon 30 days’ notice, verifying that its use is in accordance with the Agreement. For any unlicensed use, Customer will order sufficient licenses within 30 days to cover the period of its unlicensed use.':
          '客户应在收到提前 30 天发出的通知后，向 GitHub 提供由软件生成的报告，以验证其使用符合本协议。对于任何未经许可的使用，客户应在 30 天内订购足够的许可证，以涵盖未经许可的使用期间。',
        'Verifying compliance.': '验证合规性。',
        'The Software includes components licensed to GitHub by third parties, including software whose licenses require GitHub to make the source code for those components available. The source code for such components will be provided upon request.':
          '本软件包含第三方向 GitHub 许可的组件，包括许可证要求 GitHub 提供其源代码的软件。如有请求，将提供这些组件的源代码。',
        'Third-party components.': '第三方组件。',
        'Customer’s use of Additional Products and Features may be subject to additional terms.':
          '客户对附加产品与功能的使用可能受附加条款的约束。',
        'Additional Products and Features.': '附加产品与功能。',
        '2. Support.': '2. 支持。',
        'The Software includes Support.': '本软件包含支持服务。',
        '3. Definitions.': '3. 定义。',
        '“Additional Products and Features” means additional offerings and features that GitHub may make available as listed on github.com/additional-products-and-features-terms.':
          '“附加产品与功能”指 GitHub 可能提供的附加产品和功能，详见 github.com/additional-products-and-features-terms。',
        '“License Key” means the data file that permits Customer to install and use the Software.':
          '“许可密钥”指允许客户安装和使用本软件的数据文件。',
        '“Release” means a Software release that GitHub makes generally available to its customers, along with Product documentation, containing enhancements, new features, or new functionality.':
          '“发行版”指 GitHub 向客户正式提供的软件发行版本及其产品文档，其中包含增强功能、新功能或新的功能特性。',
        '“Software” means GitHub Enterprise Server on-premises software, Releases and Updates.':
          '“软件”指本地部署的 GitHub 企业服务器软件及其发行版和更新。',
        '“Support” means GitHub’s support programs described at github.com/support-enterprise.':
          '“支持”指 github.com/support-enterprise 所述的 GitHub 支持计划。',
        '“Update” means a Software release that GitHub makes generally available to its customers, along with Product documentation, containing error corrections or bug fixes.':
          '“更新”指 GitHub 向客户正式提供的软件发行版本及其产品文档，其中包含错误更正或缺陷修复。',
        'Version: June 2021': '版本：2021 年 6 月'
      }
    ],
    [
      'main react-app[app-name="landing-pages"][initial-path="/customer-terms/updates"]',
      {
        'Customer Terms': '客户条款',
        'Updates to Customer Terms': '客户条款更新',
        'We only list agreement documents that have been updated in the particular month. If a document is not listed, no changes have been made to those terms in that month.':
          '我们仅列出在相应月份更新过的协议文件。如果某文件未列出，则表示该月未对其条款作出更改。',
        'Updates June 2026': '2026 年 6 月更新',
        'GitHub Service Level Agreement': 'GitHub 服务级别协议',
        'The GitHub SLA has been completely rewritten from the ground up, based on your feedback that our 2021 SLA was "dated" and significantly different from the Microsoft standard language customers expected.':
          '根据你们反馈的意见（即我们的 2021 年版服务级别协议已经“过时”，并且与客户预期的 Microsoft 标准措辞有很大差异），我们从头完整重写了 GitHub 服务级别协议。',
        'Our new SLA now largely mirrors the Microsoft SLA, in both content and style. We have three SLA service tiers covering the same products from the prior edition. We also made clarifying edits in Section 3 regarding who to contact to request service credits, and clarified in Section 5(B) that the GitHub Enterprise Cloud service features covered by the SLA are actually part of GitHub Enterprise Cloud.':
          '我们的新版服务级别协议在内容和风格上现已大体与 Microsoft 的服务级别协议保持一致。我们设置了三个服务级别，涵盖上一版中的相同产品。我们还在第 3 条中明确说明应联系谁来申请服务抵扣额度，并在第 5(B) 条中明确指出，服务级别协议所涵盖的 GitHub 企业云服务功能实际上属于 GitHub 企业云的一部分。',
        'This June 2026 version of the GitHub SLA will apply to new customers and renewals beginning 1 June 2026. If your agreement uses the 2021 GitHub SLA and you need a copy for your records, please':
          '此 2026 年 6 月版 GitHub 服务级别协议将适用于自 2026 年 6 月 1 日起的新客户和续订。如果你的协议使用 2021 年版 GitHub 服务级别协议，而你需要副本以供存档，请',
        '.': '。',
        'contact us': '联系我们',
        'Updates March 2026': '2026 年 3 月更新',
        'GitHub Copilot Product Specific Terms': 'GitHub Copilot 产品专项条款',
        'At the top of the document, inserted a preamble noting that the terms are deprecated as of 5 March 2026 and new subscriptions will be governed by the GitHub Generative AI Services Terms. No other terms were changed.':
          '在文件开头添加了序言，说明这些条款自 2026 年 3 月 5 日起弃用，新订阅将受 GitHub 生成式 AI 服务条款的约束。其他条款未作更改。',
        'GitHub Generative AI Services Terms': 'GitHub 生成式 AI 服务条款',
        'This new document has an expanded scope to include all GitHub products that use generative AI, regardless of what the product is named. It replaces the GitHub Copilot Product Specific Terms for new subscriptions and renewals that take place beginning 5 March 2026 or later.':
          '这份新文件扩大了适用范围，涵盖所有使用生成式 AI 的 GitHub 产品，而不论产品名称为何。对于自 2026 年 3 月 5 日起发生的新订阅和续订，它将取代 GitHub Copilot 产品专项条款。',
        'The commitments in the deprecated GitHub Copilot Product Specific Terms are included in these replacement terms. This document is not intended to limit any preexisting protections our customers had.':
          '已弃用的 GitHub Copilot 产品专项条款中的承诺均已纳入这些替代条款。本文件无意限制客户此前享有的任何保护。',
        'Updates October 2025': '2025 年 10 月更新',
        'Pre-Release License Terms': '预发布许可条款',
        ': moved Section 4(c) up to become Section 4(a), and updated the other section references accordingly':
          '：将第 4(c) 条上移为第 4(a) 条，并相应更新其他条款引用',
        'Section 4': '第 4 条',
        'In the first sentence, inserted the words "By default" at the beginning of the sentence and "and follows the terms below" at the end':
          '在第一句的开头加入“默认情况下”，并在句末加入“且遵循以下条款”',
        'Section 4(a):': '第 4(a) 条：',
        'Inserted three new sentences providing for DPA coverage of certain pre-release software':
          '新增三句话规定数据保护协议对某些预发布软件的覆盖范围',
        'GitHub Data Protection Agreement': 'GitHub 数据保护协议',
        'In the first sentence, inserted "unless expressly designated by GitHub as being governed by this DPA."':
          '在第一句中加入“除非 GitHub 明确指定其受本数据保护协议约束。”',
        'Section 2(A)(ii):': '第 2(A)(ii) 条：',
        'In the second sentence, deleted "which" and replaced with "Previews", and inserted the word "are" before "offered"':
          '在第二句中删除“which”并替换为“Previews”，且在“offered”之前加入“are”',
        'Updates August 2025': '2025 年 8 月更新',
        'In the first sentence, inserted "for evaluation and testing"': '在第一句中加入“用于评估和测试”',
        'Section 2(a):': '第 2(a) 条：',
        'In the second sentence, inserted "This means" at the beginning, "evaluate its functionality and internally" in the middle, and "for evaluation but not external distribution" at the end':
          '在第二句的开头加入“这意味着”，在句中加入“评估其功能并在内部”，并在句末加入“用于评估，但不得对外分发”',
        'In the last sentence, inserted the word "internally" in the middle, and the clause after the comma at the end':
          '在最后一句的句中加入“在内部”，并在句末加入逗号后的从句',
        'Updates July 2025': '2025 年 7 月更新',
        'Deleted the entire section previously labeled "No Indemnity" and replaced with the current section labeled "Defense of Third Party Claims"':
          '删除原来标题为“无赔偿”的整个条款，替换为当前标题为“第三方索赔抗辩”的条款',
        'Section 10:': '第 10 条：',
        'At the end of the section, inserted "This limit will not apply to the defense obligations in Section 10."':
          '在条款末尾加入“此限制不适用于第 10 条中的抗辩义务。”',
        'Section 12:': '第 12 条：',
        'Updates June 2025': '2025 年 6 月更新',
        'In the second sentence, inserted "not yet generally available" and deleted the previous language indicating the pre-release terms applied to trials of generally available software':
          '在第二句中加入“尚未正式发布”，并删除此前表明预发布条款适用于正式发布软件试用版的措辞',
        'Section 1:': '第 1 条：',
        'Added "technical preview" to the list of descriptions used to identify pre-release software':
          '在用于标识预发布软件的描述列表中加入“技术预览版”',
        'In the first sentence, inserted "telemetry"': '在第一句中加入“遥测”',
        'In the second sentence, inserted "Subject to the limitations in Section 4(b) below"': '在第二句中加入“受下文第 4(b) 条限制的约束”',
        'Changed the section format into a list': '将本条的格式改为列表',
        'Section 4(b):': '第 4(b) 条：',
        'Inserted a new three-part entry at the end of the list, confirming that customers retain ownership of their inputs to AI services, GitHub does not own outputs from those services, and that GitHub will not use either inputs or outputs for model training unless instructed in writing to do so':
          '在列表末尾新增一项，包含三个部分，确认客户保留其向 AI 服务提交的输入的所有权，GitHub 不拥有这些服务输出的所有权，且除非收到书面指示，否则 GitHub 不会将输入或输出用于模型训练',
        'Updates March 2025': '2025 年 3 月更新',
        'General Terms': '通用条款',
        'In the first sentence, inserted "for the products and services you use", and deleted "GitHub presents" and inserted "mutually agreed" in its place':
          '在第一句中加入“针对你使用的产品和服务”，删除“GitHub 提供”并替换为“双方同意”',
        'Preamble:': '序言：',
        'Added a sentence at the end of the section for purchases of GitHub through Microsoft':
          '在本条末尾新增一句说明通过 Microsoft 购买 GitHub 的情况',
        'Inserted "below" at the end of the sentence': '在句末加入“下述”',
        'General Terms Preamble:': '通用条款序言：',
        'Inserted "For volume-based Subscription Licenses" at the start of the second sentence, and added three new sentences at the end of the section for cloud-based services':
          '在第二句开头加入“对于按数量计费的订阅许可”，并在本条末尾新增三句话，说明基于云的服务',
        'Section 1.3 (Accounts):': '第 1.3 条（账户）：',
        'Inserted "its" in the second sentence': '在第二句中加入“its”',
        'Section 1.4 (End Users):': '第 1.4 条（最终用户）：',
        'Made grammatical changes to clarify that Product Specific Terms are product-specific': '调整语法明确产品专项条款针对特定产品',
        'Section 1.5 (Product Specific Terms):': '第 1.5 条（产品专项条款）：',
        'Rewrote this section to clarify that the General Terms do not apply to preview services that are still in development, which are instead governed by pre-release terms. The prior language in this section was moved to the end of Section 5.2.':
          '重写本条，明确通用条款不适用于仍处于开发阶段的预览服务，这些服务改由预发布条款约束。本条此前的措辞已移至第 5.2 条末尾。',
        'Section 1.6 (Early Access):': '第 1.6 条（抢先体验）：',
        'Inserted a new subsection (f)': '新增第 (f) 款',
        'Section 1.12 (Restrictions):': '第 1.12 条（限制）：',
        'Inserted a new subsection 3.2': '新增第 3.2 款',
        'Section 3 (Data Protection):': '第 3 条（数据保护）：',
        'Rewrote the section to clarify that a pre-existing NDA replaces the entirety of Section 4':
          '重写本条明确预先签订的保密协议将取代第 4 条的全部内容',
        'Section 4.1 (Existing NDA applies):': '第 4.1 条（现有保密协议适用）：',
        'Inserted "or this Agreement ends, whichever is later." at the end of the sentence': '在句末加入“或本协议结束，以较晚者为准。”',
        'Section 4.6 (Duration of confidentiality obligation):': '第 4.6 条（保密义务的期限）：',
        'Deleted "it" in the second sentence and inserted "the Product" in its place, and deleted "(a)" and "(b)" and inserted "(i)" and "(ii)" in their place':
          '在第二句中删除“it”并替换为“the Product”，删除“(a)”和“(b)”并分别替换为“(i)”和“(ii)”',
        'Section 5.1(b) (Software):': '第 5.1(b) 条（软件）：',
        'Moved the language from the previous version of Section 1.6 to the end of this section. No language was changed.':
          '将旧版第 1.6 条的措辞移至本条末尾，措辞本身未作更改。',
        'Section 5.2 (Exclusions):': '第 5.2 条（例外）：',
        'In the second sentence, inserted "To the maximum extent allowed by law," at the beginning, deleted "It" and inserted "GitHub" in its place, and deleted "any" and inserted "all" in its place':
          '在第二句开头加入“在法律允许的最大范围内”，删除“It”并替换为“GitHub”，删除“any”并替换为“all”',
        'Section 5.3 (Disclaimer):': '第 5.3 条（免责声明）：',
        'Inserted "To the extent permitted by applicable law," at the beginning of the sentence': '在句首加入“在适用法律允许的范围内”',
        'Section 7.1 (Limitation of Liability):': '第 7.1 条（责任限制）：',
        'In subsection (c) (Exclusions), corrected a typographical error by deleting the semicolon after "business," inserting a comma in its place, and deleting the comma after "however"':
          '在第 (c) 款（例外）中，更正排印错误：将“business”后的分号替换为逗号，并删除“however”后的逗号',
        'In subsection (d) (Exceptions), deleted "defense obligations above" and inserted "obligations in Section 6 above" in its place':
          '在第 (d) 款（例外情形）中，删除“上述抗辩义务”并替换为“上述第 6 条中的义务”',
        'Inserted "For volume-based billing" at the start of the first sentence, inserted "For metered billing, and" at the start of the second sentence, and inserted "Customer agrees to pay in full" in the second sentence':
          '在第一句开头加入“对于按数量计费”，在第二句开头加入“对于按量计费，以及”，并在第二句中加入“客户同意全额支付”',
        'Section 8.1 (Fees):': '第 8.1 条（费用）：',
        'Inserted "After termination of this Agreement" at the beginning of the sentence': '在句首加入“本协议终止后”',
        'Section 9.5 (Migration):': '第 9.5 条（迁移）：',
        'Deleted the previous header for the section and inserted "Entire Agreement" in its place. Inserted "This Agreement contains the entire agreement and understanding of the parties, and supersedes all prior agreements relating to its subject matter." at the beginning of the section. Inserted "when an Order is placed" in the second sentence. Inserted "On subscription renewal, any applicable Product Specific Terms in this Agreement shall be superseded by the then-current versions as to those products." at the end of the section.':
          '删除本条原有标题，替换为“完整协议”。在本条开头加入“本协议包含双方的完整协议和谅解，并取代此前与其标的有关的所有协议。”在第二句中加入“下订单时”。在本条末尾加入“订阅续订时，本协议中任何适用的产品专项条款将由届时相应产品的现行版本取代。”',
        'Section 10.2 (Entire Agreement):': '第 10.2 条（完整协议）：',
        'Deleted "Other than that," at the start of the second sentence. In the last sentence, corrected the section titles in the parentheticals and added the words "also" and "mutually".':
          '删除第二句开头的“除此之外”。在最后一句中，更正括号中的条款标题，并加入“也”和“双方”。',
        'Section 10.3 (Order of precedence):': '第 10.3 条（优先顺序）：',
        'Updated the GitHub email address for legal notices': '更新 GitHub 接收法律通知的电子邮箱地址',
        'Section 10.10 (Notices):': '第 10.10 条（通知）：',
        'added a new section regarding education customers': '新增关于教育客户的条款',
        'Section 10.15 (Educational Institution Amendment):': '第 10.15 条（教育机构修订条款）：',
        'Added new definitions for Controller, Data Protection Agreement, Educational Institution Amendment, GDPR, Privacy Statement, and Processor':
          '新增控制者、数据保护协议、教育机构修订条款、GDPR、隐私声明和处理者的定义',
        'Section 11 (Definitions):': '第 11 条（定义）：',
        'For "Previews," inserted "generally available" in the first portion of the definition, and inserted "as well as early access, technical preview, or other" in the second portion of the definition':
          '对于“预览版”，在定义的第一部分加入“正式发布”，并在第二部分加入“以及抢先体验、技术预览或其他”',
        'For "Product Specific Terms," deleted the long URL and inserted a short URL to the same location':
          '对于“产品专项条款”，删除长网址并替换为指向相同位置的短网址',
        'For "SLA," inserted the word "the", and deleted the long URL and inserted a short URL to the same location':
          '对于“服务级别协议”，加入“the”，并删除长网址、替换为指向相同位置的短网址',
        'For "Support," deleted the long URL and inserted a short URL to the same location':
          '对于“支持”，删除长网址并替换为指向相同位置的短网址',
        'For "U.S. Public Sector Amendment," deleted the long URL and inserted a short URL to the same location':
          '对于“美国公共部门修订条款”，删除长网址并替换为指向相同位置的短网址',
        'Updates December 2024': '2024 年 12 月更新',
        'At the end of Section 7(A), added the sentence: "If you select and use an Online Service where certain data is stored at rest in a specific geographic area, GitHub will store the applicable data based on that instruction."':
          '在第 7(A) 条末尾加入：“如果你选择并使用某项在线服务，该服务将特定数据静态存储在某个特定地理区域，GitHub 将根据该指示存储相应数据。”',
        'Section 7 (Data Transfers and Location):': '第 7 条（数据传输与位置）：',
        'Updates October 2024': '2024 年 10 月更新',
        'Expanded the second paragraph to identify the terms that apply to other products': '扩展第二段明确适用于其他产品的条款',
        'GitHub Enterprise Cloud Product Specific Terms': 'GitHub 企业云产品专项条款',
        'Rewrote the preamble to more accurately reflect the applicable contract documents, and that purchases through Microsoft are governed by a different document':
          '重写序言，以更准确地说明适用的合同文件，并指出通过 Microsoft 购买时适用另一份文件',
        'Added letters for each subsection': '为每一款添加字母编号',
        'Section 1 (Accounts):': '第 1 条（账户）：',
        'Section 2 (Content):': '第 2 条（内容）：',
        'Deleted "Additional" from the section heading and replaced with "Other", and rephrased the rest of the clause to be more clear. The substantive legal meaning is not changed.':
          '将条款标题中的“附加”替换为“其他”，并重新表述本条其余内容以使其更明确，实质性法律含义未作更改。',
        'Section 3 (Other Products and Features):': '第 3 条（其他产品与功能）：',
        'In the last sentence, deleted "the terms ... (if any)" and replaced with "any applicable terms"':
          '在最后一句中，删除“条款……（如有）”并替换为“任何适用条款”',
        'Section 4 (Non-GitHub Products):': '第 4 条（非 GitHub 产品）：',
        'Added a new section for users of the EMU feature. See the related entry below regarding the GitHub Enterprise Cloud (Enterprise Managed Users) Product Specific Terms being deprecated and removed. The substantive legal terms are not changed.':
          '新增针对 EMU 功能用户的条款。请参见下方关于弃用并移除 GitHub 企业云（企业托管用户）产品专项条款的相关条目。实质性法律条款未作更改。',
        'Section 7 (Enterprise Managed Users):': '第 7 条（企业托管用户）：',
        'For "Acceptable Use Policies", inserted the word "GitHub", deleted "on" and replaced with "at", and replaced the long URL to the policies with a short URL to the same location':
          '对于“可接受使用政策”，加入“GitHub”，将“on”替换为“at”，并将政策的长网址替换为指向相同位置的短网址',
        'Section 8 (Definitions):': '第 8 条（定义）：',
        'Changed "Additional Products and Features" to "GitHub Terms for Additional Products and Features"':
          '将“附加产品与功能”改为“GitHub 附加产品与功能条款”',
        'For "Data Protection Agreement," replaced the long URL to the DPA with a short URL to the same location':
          '对于“数据保护协议”，将其长网址替换为指向相同位置的短网址',
        'Added a new definition for "Enterprise Managed Users"': '新增“企业托管用户”的定义',
        'Added a new definition for "Microsoft Product Terms for GitHub Offerings"': '新增“GitHub 产品的 Microsoft 产品条款”的定义',
        'For "Privacy Statement", replaced the long URL to the Privacy Statement with a short URL to the same location':
          '对于“隐私声明”，将其长网址替换为指向相同位置的短网址',
        'Added a new definition for "Product Specific Terms"': '新增“产品专项条款”的定义',
        'For "Support", replaced the long URL to the Support documentation with a short URL to the same location':
          '对于“支持”，将支持文档的长网址替换为指向相同位置的短网址',
        'GitHub Enterprise Cloud (Enterprise Managed Users) Product Specific Terms': 'GitHub 企业云（企业托管用户）产品专项条款',
        "To help simplify GitHub's contract documents, effective 24 October 2024 the GitHub Enterprise Cloud (Enterprise Managed Users) Product Specific Terms has been deprecated and combined into the existing GitHub Enterprise Cloud Product Specific Terms. The substantive legal terms have not changed. If you need a copy of the deprecated GitHub Enterprise Cloud (Enterprise Managed Users) Product Specific Terms, please":
          '为简化 GitHub 的合同文件，自 2024 年 10 月 24 日起，GitHub 企业云（企业托管用户）产品专项条款已弃用，并合并到现有的 GitHub 企业云产品专项条款中。实质性法律条款未作更改。如果你需要已弃用条款的副本，请',
        'Updates September 2024': '2024 年 9 月更新',
        'Inserted ", including the Microsoft Product Terms for GitHub Offerings." at the end of the second paragraph':
          '在第二段末尾加入“其中包括 GitHub 产品的 Microsoft 产品条款。”',
        'Inserted "already" in the last clause of the third paragraph, so the section reads "...your Agreement with GitHub already includes a..."':
          '在第三段最后一个从句中加入“已经”，使本条表述为“……你与 GitHub 的协议已经包含一项……”',
        'Deleted the requirement to have the Duplicate Detection filter configured to its [Blocked] setting. Filter requirements are now found in the Microsoft Customer Copyright Commitment Required Mitigations document linked in the definitions.':
          '删除必须将重复检测筛选器设为 [Blocked] 的要求。筛选器要求现位于定义中链接的 Microsoft 客户版权承诺必要缓解措施文件中。',
        'Section 4 (Defense of Third Party Claims):': '第 4 条（第三方索赔抗辩）：',
        'In the first sentence, inserted "the AI Code of Conduct" and "the Required Mitigations"':
          '在第一句中加入“AI 行为准则”和“必要缓解措施”',
        'Section 5 (Acceptable Use):': '第 5 条（可接受使用）：',
        'In subsection (B)(3), deleted the previous subsection header and replaced it with "Custom Settings", deleted "customized" and replaced it with "configured", and deleted "customization" and replaced it with "configuration"':
          '在第 (B)(3) 款中，将原有款标题替换为“自定义设置”，将“customized”替换为“configured”，并将“customization”替换为“configuration”',
        'Section 6 (Data):': '第 6 条（数据）：',
        "This is a new section confirming an entitlement to GitHub's support services; the previous Sections 7-8 have been re-numbered to Sections 8-9":
          '此为新增条款，确认享有 GitHub 支持服务的权利；原第 7–8 条相应重新编号为第 8–9 条',
        'Section 7 (Support):': '第 7 条（支持）：',
        'Inserted a new definition for "AI Code of Conduct"': '新增“AI 行为准则”的定义',
        'Section 9 (Definitions):': '第 9 条（定义）：',
        'Inserted a new definition for "Required Mitigations"': '新增“必要缓解措施”的定义',
        'Inserted a new definition for "Support"': '新增“支持”的定义',
        'Updates August 2024': '2024 年 8 月更新',
        'GitHub AE Product Specific Terms': 'GitHub AE 产品专项条款',
        'GitHub AE was deprecated in July 2022. A copy of the Product Specific Terms for customers on legacy agreements was kept on the Customer Terms page for a 2-year transition window until July 2024, and has now been removed. If you need a copy of the GitHub AE Product Specific Terms, please':
          'GitHub AE 已于 2022 年 7 月弃用。在截至 2024 年 7 月的两年过渡期内，客户条款页面一直保留其产品专项条款副本，供使用旧版协议的客户查阅；该副本现已移除。如果你需要 GitHub AE 产品专项条款的副本，请',
        'Updates January 2024': '2024 年 1 月更新',
        'Deleted "or a Microsoft volume licensing agreement" from the first sentence': '从第一句中删除“或 Microsoft 批量许可协议”',
        'Inserted "If you purchase GitHub under a Microsoft agreement, this document does not apply to you. Your use of GitHub Copilot is instead governed by your Microsoft Product Terms."':
          '加入“如果你通过 Microsoft 协议购买 GitHub，则本文件不适用于你。你对 GitHub Copilot 的使用应受 Microsoft 产品条款的约束。”',
        'Inserted "GitHub Copilot includes tools for your code editor, as well as optional tools that can be used through a command- line interface, web browser, or mobile device." as the first sentence, and added "within your code editor" to the second sentence':
          '新增首句“GitHub Copilot 包含适用于代码编辑器的工具，以及可通过命令行界面、网页浏览器或移动设备使用的可选工具。”并在第二句中加入“在代码编辑器中”',
        'Deleted the last sentence': '删除最后一句',
        'Deleted "does not claim any ownership rights in" and replaced with "does not own"': '将“不主张任何所有权”替换为“不拥有”',
        'Section 2:': '第 2 条：',
        'In the last sentence, deleted "all" and replaced with "the"': '在最后一句中将“all”替换为“the”',
        'Section 3:': '第 3 条：',
        'Deleted "Block" and replaced with "Blocked"': '将“Block”替换为“Blocked”',
        'Section 4:': '第 4 条：',
        'This section has been reformatted to accommodate new products (e.g. Copilot Enterprise) and new features to existing products (e.g. customization settings). The prior Section 6 terms are now split across subsections (A), (B)(3), and (C), with new subsections (B)(1) and (B)(2) inserted for the new products and features.':
          '重新调整本条格式，以容纳新产品（例如 Copilot 企业版）以及现有产品的新功能（例如自定义设置）。原第 6 条的条款现拆分为第 (A)、(B)(3) 和 (C) 款，并为新产品和功能新增第 (B)(1) 和 (B)(2) 款。',
        'Section 6:': '第 6 条：',
        'This is a new section related to Copilot Labs and other pre-release Copilot services':
          '新增关于 Copilot Labs 和其他预发布 Copilot 服务的条款',
        'Section 7:': '第 7 条：',
        'Deleted "extension in a code editor"': '删除“代码编辑器中的扩展”',
        'Definitions ("Code" and "Your Code"):': '定义（“代码”和“你的代码”）：',
        'Deleted "or Microsoft equivalent, such as the Microsoft Business & Services Agreement"':
          '删除“或 Microsoft 的同等协议，例如 Microsoft 商业和服务协议”',
        'Definitions ("General Terms"):': '定义（“通用条款”）：',
        ': Inserted "including data you submit through a chat interface"': '：加入“包括你通过聊天界面提交的数据”',
        'Definitions ("Prompts")': '定义（“提示词”）',
        'Updates September 2023': '2023 年 9 月更新',
        'At the end of the first sentence, inserted ", including to the Suggestions you receive."': '在第一句末尾加入“包括你收到的建议。”',
        'deleted subsection (i)': '删除第 (i) 款',
        'Before the last sentence, inserted "If you have instructed GitHub otherwise, through purchasing or opting in to optional features or products that use alternative data processing such as custom private language models, those instructions will apply with respect to your use of those optional features or products."':
          '在最后一句之前加入“如果你已通过购买或选择加入使用其他数据处理方式的可选功能或产品（例如自定义私有语言模型）向 GitHub 发出其他指示，则这些指示将适用于你对这些可选功能或产品的使用。”',
        'The GitHub DPA has been completely rewritten from the ground up, based on your feedback that our old DPA was, to quote one particular customer, "a mess."':
          '根据你们对旧版 GitHub 数据保护协议的反馈（用一位客户的话说，就是“一团糟”），我们从头完整重写了该协议',
        'Our new DPA is –': '我们的新版数据保护协议如下',
        'We have deleted language that was redundant, irrelevant, or outdated. We then simplified the terms that were left. The end result is a document that is (hopefully!) much easier to read and to understand.':
          '我们删除了重复、无关或过时的措辞，并简化了保留下来的条款，最终形成了一份（希望如此！）更容易阅读和理解的文件。',
        'Simpler:': '更简单：',
        'The simplification effort enabled us to make the document 64% shorter too. The May 2022 version of our DPA was 18,928 words in 9-point font spanning 47 pages; the new DPA is a svelte 6,759 words in 12-point font spanning just 22 pages.':
          '简化工作也使文件篇幅缩短了 64%。2022 年 5 月版数据保护协议使用 9 磅字体，共 18,928 个词、47 页；新版精简为 6,759 个词，使用 12 磅字体，仅 22 页。',
        'Shorter:': '更精简：',
        "Even with the smaller size, we filled several gaps from the previous DPA. For example, Professional Services are now in the DPA scope instead of in a separate document. We also added EU SCC modules for more processing scenarios, such as when you process your customers' data and use GitHub as a subprocessor.":
          '虽然篇幅更短，我们仍填补了旧版数据保护协议中的若干空白。例如，专业服务现已纳入该协议的范围，不再使用单独的文件。我们还针对更多数据处理场景增加了欧盟标准合同条款模块，例如你处理客户数据并使用 GitHub 作为次级处理者的情况。',
        'Stronger:': '更有力：',
        'This September 2023 version of the GitHub DPA will apply to new customers and renewals beginning 22 September 2023. If your agreement uses an older GitHub Data Protection Agreement and you need a copy for your records, please':
          '此 2023 年 9 月版 GitHub 数据保护协议将适用于自 2023 年 9 月 22 日起的新客户和续订。如果你的协议使用旧版 GitHub 数据保护协议，而你需要副本以供存档，请',
        'Updates June 2023': '2023 年 6 月更新',
        'Inserted "or" after "the GitHub Customer Agreement\'s General Terms,"': '在“GitHub 客户协议的通用条款”之后加入“或”',
        'Deleted "an integrated development environment (IDE) or editor" and replaced with "your code editor"':
          '将“集成开发环境（IDE）或编辑器”替换为“你的代码编辑器”',
        'In subsection (ii), deleted "all filtering features" and rewrote the section to read "(ii) you have not set the Duplicate Detection filtering feature available in GitHub Copilot to its \'Block\' setting"':
          '在第 (ii) 款中删除“所有筛选功能”，并将该款重写为“(ii) 你尚未将 GitHub Copilot 中提供的重复检测筛选功能设为‘Block’”',
        'After subsection (ii), inserted "You can learn how to enable the Duplicate Detection filter at gh.io/cfb-dd."':
          '在第 (ii) 款之后加入“你可以在 gh.io/cfb-dd 了解如何启用重复检测筛选器。”',
        'Deleted "snippets of Your Code" and replaced with "an encrypted Prompt", and deleted "IDE" and replaced with "code editor", rewriting the first sentence to now read "GitHub Copilot sends an encrypted Prompt from your code editor to GitHub to provide Suggestions to you."':
          '将“你的代码片段”替换为“加密的提示词”，将“IDE”替换为“代码编辑器”，使第一句变为“GitHub Copilot 会从你的代码编辑器向 GitHub 发送加密的提示词，以便向你提供建议。”',
        'Deleted "Code snippets data" and replaced with "Prompts", and deleted "discarded" and replaced with "deleted", rewriting the second sentence to now read "Prompts are transmitted only to generate Suggestions in real-time and are deleted once Suggestions are generated."':
          '将“代码片段数据”替换为“提示词”，将“丢弃”替换为“删除”，使第二句变为“提示词仅为实时生成建议而传输，并会在建议生成后删除。”',
        'Added "Prompts are not used for any other purpose, including the training of language models. Prompts are encrypted during transit and are not stored at rest."':
          '加入“提示词不会用于任何其他目的，包括训练语言模型。提示词在传输过程中加密，不会静态存储。”',
        'Deleted "Copilot for Business" from the last sentence, and replaced the long URL to GitHub\'s privacy policies with a short URL to the same location':
          '从最后一句中删除“Copilot for Business”，并将 GitHub 隐私政策的长网址替换为指向相同位置的短网址',
        'In the definition for Acceptable Use Policies, replaced the long URL to the policies with a short URL to the same location':
          '在可接受使用政策的定义中，将政策的长网址替换为指向相同位置的短网址',
        'In the definition for Code, deleted "an IDE or editor" and replaced with "a code editor"':
          '在代码的定义中，将“IDE 或编辑器”替换为“代码编辑器”',
        'In the definition for Data Protection Agreement, replaced the long URL to the DPA with a short URL to the same location':
          '在数据保护协议的定义中，将其长网址替换为指向相同位置的短网址',
        'In the definition for General Terms, deleted "Microsoft Enterprise Agreement" and replaced with "Microsoft Business & Services Agreement"':
          '在通用条款的定义中，将“Microsoft 企业协议”替换为“Microsoft 商业和服务协议”',
        'Added a definition for "Prompt"': '新增“提示词”的定义',
        'Updates April 2023': '2023 年 4 月更新',
        'Deleted the word "Policy" and replaced with "Policies".': '将“Policy”替换为“Policies”。',
        'Revised the definition of "Data Protection Agreement" to delete references to the GitHub Addendum to Microsoft DPA. Please see':
          '修订“数据保护协议”的定义，删除对 GitHub Microsoft 数据保护协议附录的引用。关于该附录于 2021 年 3 月弃用后下架的更多信息，请参见',
        'for more information on the de-listing of the Addendum following its March 2021 deprecation.': '。',
        'the March 2023 terms update': '2023 年 3 月条款更新',
        'Revised the definition of "General Terms" to delete the reference to the Microsoft Enterprise Agreement and replace it with a reference to the Microsoft Business & Services Agreement.':
          '修订“通用条款”的定义，将对 Microsoft 企业协议的引用替换为对 Microsoft 商业和服务协议的引用。',
        'Revised the definition of "SLA" to correct the link where the SLA is located.': '修订“服务级别协议”的定义，更正其所在位置的链接。',
        'GitHub Enterprise Cloud (EMU) Product Specific Terms': 'GitHub 企业云（EMU）产品专项条款',
        'Updates March 2023': '2023 年 3 月更新',
        'Deleted the sentence containing a dollar limit for the defense of third party claims, and replaced it with "If your Agreement provides for the defense of third party claims, that provision will apply to your use of GitHub Copilot."':
          '删除包含第三方索赔抗辩金额上限的句子，替换为“如果你的协议规定了第三方索赔抗辩，该规定也将适用于你对 GitHub Copilot 的使用。”',
        'Deleted subsection (ii) and re-numbered subsection (iii) accordingly.': '删除第 (ii) 款，并相应调整第 (iii) 款的编号。',
        'GitHub is retroactively providing the benefits of these updated terms to all Copilot for Business customers, even if they have already agreed to the previous more-restrictive terms. If you need a signed copy memorializing this update, please':
          'GitHub 将追溯性地向所有 Copilot for Business 客户提供这些更新条款的权益，即使他们已同意此前更严格的条款。如果你需要一份载明此次更新的签署副本，请',
        'GitHub Addendum to Microsoft DPA': 'GitHub Microsoft 数据保护协议附录',
        'The Addendum was deprecated in March 2021, and removed from the': '该附录已于 2021 年 3 月弃用，并在当时从',
        'at that time. A copy for customers on legacy agreements was kept on the Customer Terms page for a 2-year transition window until March 2023, and has now been removed. If you need a copy of the Addendum, please':
          '中移除。在截至 2023 年 3 月的两年过渡期内，客户条款页面一直保留副本，供使用旧版协议的客户查阅；该副本现已移除。如果你需要该附录的副本，请',
        'Microsoft Product Terms for GitHub Offerings': 'GitHub 产品的 Microsoft 产品条款',
        'Updates December 2022': '2022 年 12 月更新',
        'Capitalized the O in Orders.': '将 Orders 中的 O 改为大写。',
        'Introduction:': '引言：',
        'Added "but not limited to."': '加入“但不限于”',
        'Section 1.5:': '第 1.5 条：',
        'Added "optional" to the first sentence. Changed "maybe" to "may be" and added "as long as the Customer’s confidential information remains confidential" in the second sentence.':
          '在第一句中加入“可选”。在第二句中将“maybe”改为“may be”，并加入“只要客户的机密信息仍然保密”。',
        'Section 1.12:': '第 1.12 条：',
        'Added subsection (a): "Customer fails to update their Product to the newest release".':
          '新增第 (a) 款：“客户未将其产品更新至最新发行版”。',
        'Added "subject to the limitations set out in Section 7 ("Limitation of liability")" to the introductory clause.':
          '在引导语中加入“受第 7 条（‘责任限制’）所列限制的约束”。',
        'Section 6.3:': '第 6.3 条：',
        'The maximum liability was changed to $500.00': '将最高责任限额改为 500.00 美元',
        'Section 7.1(b):': '第 7.1(b) 条：',
        '"(except for liability related to Customer Content, which is subject to the above limitation for Products);" was deleted and replaced with "unrelated to Customer Content."':
          '将“（与客户内容相关的责任除外，该责任受上述产品责任限制约束）；”替换为“与客户内容无关”',
        'Section 7.1(d):': '第 7.1(d) 条：',
        'were swapped with each other. The language did not change.': '的内容互换，措辞未作更改。',
        'Sections 9.4 and 9.5:': '第 9.4 条和第 9.5 条：',
        'Added "Customer shall ensure its contact for notices is up-to-date at least annually."':
          '加入“客户应确保其通知联系人信息至少每年更新一次。”',
        'Section 10.10:': '第 10.10 条：',
        'Defined Order. "Order” means the method by which Customer acquires its license to use a Product.':
          '定义订单：“订单”指客户获取产品使用许可的方式。',
        'Definitions:': '定义：',
        'Version: June 2026': '版本：2026 年 6 月'
      }
    ]
  ]
} satisfies PageDictionary

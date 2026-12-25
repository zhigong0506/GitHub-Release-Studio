import type { PageDictionary } from '../../../core/types'

/** /customer-terms/general-terms：GitHub 客户通用条款。 */
export default {
  scoped: {
    'GitHub General Terms': 'GitHub 通用条款',
    'Version: March 2025': '版本：2025 年 3 月'
  },
  contextual: [
    [
      'react-app[app-name="landing-pages"][initial-path="/customer-terms/general-terms"] [class*="Primer_Brand__Prose-module__Prose"]',
      {
        'This Agreement consists of the General Terms, the applicable Product Specific Terms for the products and services you use, and any additional terms mutually agreed when an Order is placed. The Agreement takes effect when Customer accepts the General Terms, and the individual who accepts these General Terms represents that they are authorized to enter into this Agreement on behalf of Customer.':
          '本协议由通用条款、适用于你所使用产品和服务的产品专项条款，以及下订单时双方另行约定的任何附加条款组成。客户接受通用条款时，本协议即生效；接受本通用条款的个人声明其已获授权代表客户签订本协议。',
        'If you purchase GitHub under a Microsoft agreement, these terms do not apply to you and your use of GitHub is instead governed by your Microsoft volume licensing agreement, including the Microsoft Product Terms for GitHub Offerings.':
          '如果你根据与 Microsoft 签订的协议购买 GitHub，则这些条款不适用于你；你使用 GitHub 应受 Microsoft 批量许可协议（包括适用于 GitHub 产品的 Microsoft 产品条款）约束。',
        'These General Terms apply to all of Customer’s Orders under this Agreement. Capitalized terms have the meanings given under Definitions below.':
          '本通用条款适用于客户在本协议项下的所有订单。首字母大写的术语具有下文“定义”部分赋予的含义。',
        '1 License to use GitHub Products': '1 使用 GitHub 产品的许可',
        '1.1 License grant.': '1.1 许可授予。',
        'Products are licensed and not sold. Subject to Customer’s compliance with this Agreement, GitHub grants to Customer a nonexclusive and limited license to install and use the Products ordered as provided in the applicable Product Specific Terms and this Agreement. The licenses are only for Customer’s internal business purposes and are non-transferable except as expressly permitted under this Agreement or applicable law.':
          '产品以许可方式提供，并非出售。在客户遵守本协议的前提下，GitHub 授予客户一项非独占、有限的许可，允许客户按照适用的产品专项条款及本协议安装和使用已订购的产品。该等许可仅供客户用于内部业务目的；除本协议或适用法律明确允许外，不得转让。',
        '1.2 Duration of licenses.': '1.2 许可期限。',
        'Licenses expire at the end of the applicable Subscription Term unless renewed.': '除非续订，许可将在适用的订阅期限届满时到期。',
        '1.3 Accounts.': '1.3 帐户。',
        'Customer may assign each Subscription License to one individual End User for use or access on any number of devices. For volume-based Subscription Licenses, Customer may not reassign a Subscription License to another End User within 90 days of the last assignment, except where End User’s relationship with Customer ends or End User goes on leave. End User accounts may not be shared by individuals. For GitHub’s cloud-based offerings, a Subscription License provides access to only one (1) cloud service at a time, such as to GitHub.com or to an enterprise-managed environment in GitHub Enterprise Cloud. Access to multiple different cloud environments at the same time for a single End User requires separate Subscription Licenses. For example, for the same End User to access both a US-based enterprise and a Europe-based enterprise at the same time would require two (2) Subscription Licenses.':
          '客户可以将每个订阅许可证分配给一名个人最终用户，以便其在任意数量的设备上使用或访问。对于按数量计费的订阅许可证，自上次分配之日起 90 天内，客户不得将订阅许可证重新分配给其他最终用户；但最终用户与客户的关系终止或最终用户休假时除外。个人不得共用最终用户帐户。对于 GitHub 的云端产品，每个订阅许可证一次只能访问一项云服务，例如 GitHub.com 或 GitHub 企业云中的企业管理环境。同一最终用户同时访问多个不同云环境时，必须使用单独的订阅许可证。例如，同一最终用户若要同时访问位于美国和欧洲的企业环境，就需要两个订阅许可证。',
        '1.4 End Users.': '1.4 最终用户。',
        'Customer controls access to and use of the Products by End Users. Customer is responsible for its End Users’ use.':
          '客户控制最终用户对产品的访问和使用，并对最终用户的使用行为负责。',
        '1.5 Product Specific Terms.': '1.5 产品专项条款。',
        'Product Specific Terms apply to certain Products, such as GitHub Enterprise Cloud and GitHub Enterprise Server. If there is a conflict between a Product’s Product Specific Terms and these General Terms, the Product Specific Terms govern as to that Product.':
          '部分产品（例如 GitHub 企业云和 GitHub 企业服务器）适用产品专项条款。如果某产品的产品专项条款与本通用条款发生冲突，则就该产品而言，以产品专项条款为准。',
        '1.6 Early access and other pre-release software.': '1.6 提前体验及其他预发布软件。',
        "From time to time, GitHub may allow you to opt in to experimental functionality or to preview services that are still in development and not yet generally available. If you choose to participate in such a preview, your use of the pre-release software or services will not be governed by this document and will instead be governed by GitHub's standard pre-release license terms. GitHub may change or discontinue these previews at any time without notice.":
          'GitHub 有时会允许你选择试用仍在开发中、尚未普遍提供的实验性功能或预览服务。如果你选择参与此类预览，你对预发布软件或服务的使用将不受本文档约束，而应受 GitHub 标准预发布许可条款约束。GitHub 可随时更改或停止这些预览，恕不另行通知。',
        '1.7 Product changes.': '1.7 产品变更。',
        'GitHub has the right to make changes to the Products if such changes do not materially lessen the Product’s functionality. GitHub may provide additional terms that apply to Customer’s use of updates, new features, or related software.':
          '只要不会实质性降低产品功能，GitHub 有权对产品进行变更。GitHub 可另行提供适用于客户使用更新、新功能或相关软件的附加条款。',
        '1.8 Affiliates.': '1.8 关联方。',
        'Customer’s Affiliates may use the Products under this Agreement. Customer is responsible for its Affiliates’ use, and Customer has the sole right to enforce this Agreement.':
          '客户的关联方可以根据本协议使用产品。客户须对关联方的使用负责，并拥有执行本协议的唯一权利。',
        '1.9 Compliance with laws.': '1.9 遵守法律。',
        'Customer’s use of the Products must not violate any applicable laws, including copyright or trademark laws, export control laws and regulations, including laws and regulations in its jurisdiction.':
          '客户使用产品时不得违反任何适用法律，包括版权或商标法律、出口管制法律法规，以及客户所在司法管辖区的法律法规。',
        '1.10 Reservation of rights.': '1.10 权利保留。',
        'Products are protected by copyright and other intellectual property laws and international treaties. GitHub reserves all rights not expressly granted in this Agreement, and no rights are granted or implied by waiver or estoppel.':
          '产品受版权及其他知识产权法律和国际条约保护。GitHub 保留本协议未明确授予的所有权利；任何权利均不会因弃权或禁止反言而被授予或默示授予。',
        '1.11 Feedback.': '1.11 反馈。',
        'Feedback by Customer is optional and voluntary. Feedback may be used by GitHub for any purpose without obligation of any kind as long as the Customer’s confidential information remains confidential.':
          '客户可自愿选择是否提供反馈。只要客户的机密信息仍受保密，GitHub 可将反馈用于任何目的，且无需承担任何义务。',
        '1.12 Restrictions.': '1.12 限制。',
        'Unless expressly permitted in this Agreement or by law, Customer may not:': '除非本协议或法律明确允许，客户不得：',
        '(a) reverse engineer, decompile, or disassemble any Product, or try to do so;':
          '（a）对任何产品进行或尝试进行逆向工程、反编译或反汇编；',
        '(b) run, upgrade or downgrade, or transfer parts of a Product separately at different times or on different devices;':
          '（b）在不同时间或不同设备上单独运行、升级、降级或转移产品的各个部分；',
        '(c) install, use, or distribute other software or technology in any way that makes GitHub’s intellectual property or technology subject to any other license terms;':
          '（c）安装、使用或分发任何会导致 GitHub 的知识产权或技术受其他许可条款约束的软件或技术；',
        '(d) work around technical limitations in a Product or restrictions in Product documentation;':
          '（d）规避产品中的技术限制或产品文档中的限制；',
        '(e) sell, rent, lease, sublicense, distribute or lend any Products to others, in whole or in part, or host Products for use by others; or':
          '（e）全部或部分向他人出售、出租、租赁、再许可、分发或借出任何产品，或托管产品供他人使用；或',
        '(f) use self-service tools to create multiple enterprise accounts for the same entity, without prior written permission from GitHub.':
          '（f）未经 GitHub 事先书面许可，使用自助工具为同一实体创建多个企业帐户。',
        '2 Support': '2 支持',
        'Support.': '支持。',
        'GitHub will Support a generally available release of a Product for one year from the original release date or 6 months from the last generally available update of such release, whichever is longer. GitHub is not responsible for Support if (a) Customer fails to update their Product to the newest release, (b) someone other than a GitHub Representative modifies the Products or (c) Customer uses the Products in a manner unauthorized by the Agreement or Product documentation.':
          'GitHub 将自产品原始发布日期起一年，或自该版本最后一次普遍提供的更新之日起六个月内，为普遍提供的产品版本提供支持，以较长期限为准。若出现以下情况，GitHub 不负责提供支持：(a) 客户未将产品更新至最新版本；(b) 非 GitHub 代表修改产品；或 (c) 客户以本协议或产品文档未授权的方式使用产品。',
        '3 Data Protection': '3 数据保护',
        '3.1 Personal Data.': '3.1 个人数据。',
        'Customer and GitHub will comply with applicable data protection laws.': '客户和 GitHub 将遵守适用的数据保护法律。',
        '3.2 Data protection terms.': '3.2 数据保护条款。',
        'When using GitHub’s cloud-based offerings, the Privacy Statement applies when GitHub acts as a data Controller, and the Data Protection Agreement applies when GitHub acts as a data Processor.':
          '使用 GitHub 云端产品时，如果 GitHub 作为数据控制者，则适用隐私声明；如果 GitHub 作为数据处理者，则适用数据保护协议。',
        '4 Confidentiality': '4 保密',
        '4.1 Existing NDA applies.': '4.1 适用现有保密协议。',
        'If the parties already have a separate non-disclosure agreement, either directly between them or as part of a Microsoft Non-Disclosure Agreement that includes “Affiliates” within its scope, this Section 4 does not apply and the terms of that existing non-disclosure agreement apply instead.':
          '如果双方已另行签订保密协议（无论是直接签订，还是作为 Microsoft 保密协议的一部分且该协议涵盖“关联方”），则本第 4 节不适用，而应适用该现有保密协议的条款。',
        '4.2 Confidential Information.': '4.2 机密信息。',
        '“Confidential Information” is non-public information in any form that is marked as “confidential” or that a reasonable person should understand is confidential. This includes, but is not limited to, Customer Content, the terms of this Agreement and Customer’s account authentication credentials.':
          '“机密信息”是指任何形式的非公开信息，凡标记为“机密”或合理人士应知悉其机密性质的信息均属此列。此类信息包括但不限于客户内容、本协议条款以及客户帐户的身份验证凭证。',
        'Confidential Information does not include information that:': '机密信息不包括以下信息：',
        '(a) becomes publicly available without a breach of a confidentiality obligation;': '（a）并非因违反保密义务而公开的信息；',
        '(b) was received lawfully from another source without a confidentiality obligation;':
          '（b）从其他来源合法取得且不受保密义务约束的信息；',
        '(c) is independently developed; or': '（c）独立开发的信息；或',
        '(d) is Feedback.': '（d）反馈。',
        '4.3 Protection of Confidential Information.': '4.3 机密信息的保护。',
        'Each party will take reasonable steps to protect the other’s Confidential Information. A party will only use the other party’s Confidential Information as part of the parties’ business relationship. Neither party will disclose Confidential Information to third parties. A party may only share Confidential Information with a party’s Representatives on a need-to-know basis, under nondisclosure obligations at least as protective as this Agreement. Each party remains responsible for the use of Confidential Information by its Representatives. A party must promptly notify the other party if it discovers any unauthorized use or disclosure.':
          '双方均应采取合理措施保护对方的机密信息。一方仅可在双方业务关系范围内使用另一方的机密信息。任何一方均不得向第三方披露机密信息。一方仅可在有必要知悉的情况下，向其代表披露机密信息，且该等代表须承担至少与本协议同等严格的保密义务。各方仍须对其代表使用机密信息的行为负责。一方发现任何未经授权的使用或披露时，必须立即通知另一方。',
        '4.4 Disclosure required by law.': '4.4 法律要求披露。',
        'A party may disclose the other’s Confidential Information if required by law, but only after it notifies the other party (if legally permissible) so that the other party can seek a protective order.':
          '如果法律要求一方披露另一方的机密信息，该方可以披露，但须先通知另一方（法律允许的情况下），以便另一方申请保护令。',
        '4.5 Residual information.': '4.5 残留信息。',
        'Neither party is required to restrict its Representatives in other work assignments if they have had access to Confidential Information. Each party agrees that the use of information retained in Representatives’ unaided memories in the development or deployment of the parties’ respective products or services does not create liability under this Agreement or trade secret law.':
          '如果代表曾接触机密信息，任何一方均无须限制其代表从事其他工作。双方同意，代表在开发或部署双方各自的产品或服务时，使用其未经辅助而记忆的信息，不会因此根据本协议或商业秘密法律承担责任。',
        '4.6 Duration of confidentiality obligation.': '4.6 保密义务期限。',
        'These confidentiality obligations apply (1) for Customer Content, until it is deleted from the Online Services; and (2) for all other Confidential Information, for a period of five years after a party receives the Confidential Information or this Agreement ends, whichever is later.':
          '对于客户内容，本保密义务持续至其从在线服务中删除为止；对于所有其他机密信息，本保密义务持续五年，自一方收到该机密信息之日或本协议终止之日起算，以较晚者为准。',
        '5 Warranties': '5 保证',
        '5.1 Limited warranties and remedies.': '5.1 有限保证及救济。',
        'Online Services': '在线服务',
        '. GitHub warrants that the Online Services will perform in accordance with the applicable SLA during Customer’s use. Customer’s remedies for breach of this warranty are described in the SLA.':
          '. GitHub 保证在线服务在客户使用期间将按照适用的服务级别协议运行。客户违反此保证时可获得的救济见该服务级别协议。',
        Software: '软件',
        '. GitHub warrants that the Software will perform substantially as described in the applicable Product documentation for one year from the date Customer acquires a license for that version. If the Product does not, and Customer notifies GitHub within the warranty term, GitHub will at its option (i) return the price Customer paid for the Software license or (ii) repair or replace the Software.':
          '. GitHub 保证，自客户取得该版本许可之日起一年内，软件的运行在实质上符合适用产品文档的说明。如果产品不符合此保证，且客户在保证期内通知 GitHub，GitHub 可自行选择 (i) 退还客户支付的软件许可费用，或 (ii) 修复或更换软件。',
        '(c) Support. GitHub warrants that it will perform Support in accordance with the applicable Support program. Customer’s remedies for breach of this warranty are described in the Support programs.':
          '（c）支持。GitHub 保证将按照适用的支持计划提供支持。客户违反此保证时可获得的救济见支持计划。',
        'The remedies above are Customer’s sole remedies for breach of the warranties. Customer waives any warranty claims not made during the warranty period.':
          '上述救济是客户违反保证时可获得的唯一救济。客户放弃未在保证期内提出的任何保证索赔。',
        '5.2 Exclusions.': '5.2 除外情形。',
        'The warranties in this Agreement do not apply to problems caused by accident, abuse, or use inconsistent with this Agreement, including failure to meet minimum system requirements. These warranties do not apply to Previews. Previews are provided “AS IS,” “AS AVAILABLE,” and “WITH ALL FAULTS.”':
          '本协议中的保证不适用于因意外、滥用或不符合本协议的使用方式（包括未达到最低系统要求）所导致的问题。上述保证不适用于预览版。预览版按“现状”“可用状态”及“包含所有瑕疵”提供',
        '5.3 Disclaimer.': '5.3 免责声明。',
        'Except for the limited warranties above and subject to applicable law, GitHub provides no other warranties. To the maximum extent allowed by law, GitHub disclaims all other express, implied, or statutory warranties, including warranties of quality, title, non-infringement, merchantability, and fitness for a particular purpose.':
          '除上述有限保证外，在适用法律允许的最大范围内，GitHub 不作任何其他明示、默示或法定保证，包括对质量、所有权、不侵权、适销性及特定用途适用性的保证。',
        '6 Third party claims': '6 第三方索赔',
        'The parties will defend each other against third party claims described in this section and will pay the amount of any resulting adverse final judgment or approved settlement, but only if the defending party is promptly notified in writing of the claim and has the right to control the defense and any settlement of it.':
          '双方将就本节所述第三方索赔为对方进行抗辩，并支付因此产生的不利最终判决金额或经批准的和解金额，但前提是抗辩方及时收到有关索赔的书面通知，并有权控制抗辩及相关和解。',
        'The party being defended must provide the defending party with all requested assistance, information, and authority. The defending party will then reimburse the other party for reasonable out-of-pocket expenses it incurs in providing such assistance.':
          '被抗辩方必须向抗辩方提供其要求的所有协助、信息和授权。随后，抗辩方将偿还另一方为提供此类协助而产生的合理自付费用。',
        'This section describes the parties’ sole remedies and entire liability for such claims, subject to the limitations set out in Section 7 (“Limitation of liability”).':
          '在第 7 节（“责任限制”）所述限制范围内，本节规定了双方针对此类索赔的唯一救济和全部责任。',
        'By GitHub.': '由 GitHub 承担。',
        'GitHub will defend Customer against any third-party claim that a Product made available by GitHub for a fee and used within the scope of this Agreement (unmodified as provided by GitHub and not combined with anything else), misappropriated a trade secret or directly infringes a patent, copyright, trademark, or other proprietary right of a third party. If GitHub is unable to resolve a claim of misappropriation or infringement, it may, at its option, either (1) modify or replace the Product with a functional equivalent or (2) terminate Customer’s license and refund any license fees, including amounts paid in advance for any usage period after the termination date. GitHub will not be liable for any claims or damages due to Customer’s continued use of a Product after being notified to stop due to a third-party claim.':
          '对于 GitHub 收费提供并在本协议范围内使用的产品（未经修改且未与其他内容结合），若第三方声称该产品盗用商业秘密，或直接侵犯其专利、版权、商标或其他专有权利，GitHub 将为客户进行抗辩。如果 GitHub 无法解决盗用或侵权索赔，GitHub 可自行选择 (1) 修改或更换产品，使其具有同等功能，或 (2) 终止客户的许可并退还许可费，包括终止日之后任何使用期间已预付的费用。若客户在收到因第三方索赔而要求停止使用产品的通知后仍继续使用，GitHub 不对由此产生的任何索赔或损害承担责任。',
        'By Customer.': '由客户承担。',
        'To the extent permitted by applicable law, Customer will defend GitHub and its Affiliates against any third-party claim that: (1) any Customer Content misappropriated a trade secret or directly infringes a patent, copyright, trademark, or other proprietary right of a third party; or (2) Customer’s use of any Product, alone or in combination with anything else, violates the law or harms a third party.':
          '在适用法律允许的范围内，如果第三方声称 (1) 任何客户内容盗用商业秘密，或直接侵犯其专利、版权、商标或其他专有权利；或 (2) 客户单独或结合其他内容使用任何产品违反法律或损害第三方权益，客户将为 GitHub 及其关联方进行抗辩。',
        '7 Limitation of liability': '7 责任限制',
        'To the extent permitted by applicable law, each party’s maximum, aggregate liability to the other under this Agreement is limited to direct damages finally awarded in an amount not to exceed the following:':
          '在适用法律允许的范围内，双方根据本协议对另一方承担的最高累计责任，以最终裁定的直接损害赔偿金额为限，且不得超过以下金额：',
        Products: '产品',
        '. For Products ordered on a subscription basis, GitHub’s maximum liability to Customer for any incident giving rise to a claim will not exceed the amount Customer paid for the Product during the 12 months before the incident.':
          '. 对于按订阅方式订购的产品，若发生导致索赔的事件，GitHub 对客户承担的最高责任不超过该事件发生前 12 个月内客户为该产品支付的金额。',
        Previews: '预览版',
        '. For Previews, GitHub’s maximum liability is limited to US $500.00.': '. 对于预览版，GitHub 的最高责任限于 500.00 美元。',
        Exclusions: '除外责任',
        '. In no event will either party be liable for indirect, incidental, special, punitive, or consequential damages, or loss of use, loss of profits, or interruption of business, however caused or on any theory of liability.':
          '. 在任何情况下，任何一方均不对间接、附带、特殊、惩罚性或后果性损害，或使用损失、利润损失或业务中断承担责任，无论其原因或责任理论为何。',
        Exceptions: '例外',
        '. No limitation or exclusions will apply to liability arising out of either party’s (1) confidentiality obligations unrelated to Customer Content; (2) obligations in Section 6 above; or (3) violation of the other party’s intellectual property rights.':
          '. 以下责任不受限制或排除：(1) 与客户内容无关的任一方保密义务；(2) 上述第 6 节规定的义务；或 (3) 侵犯另一方知识产权的行为。',
        '8 Pricing and payment': '8 定价与付款',
        '8.1 Fees.': '8.1 费用。',
        'For volume-based billing, Customer agrees to pay fees in full, up front. For metered billing, and if invoiced, Customer agrees to pay in full within thirty (30) days of the invoice date. Amounts payable are non-refundable, except as stated in this Agreement regarding Product warranty and third-party claims. If billed based on usage, GitHub will invoice according to the billing model described in the Product documentation.':
          '对于按数量计费的费用，客户同意预先全额支付。对于按用量计费的费用，若采用发票付款，客户同意在发票日期后 30 天内全额支付。除本协议关于产品保证和第三方索赔的规定外，应付金额均不予退款。如果费用按用量计费，GitHub 将按照产品文档所述的计费模式开具发票。',
        '8.2 Late payment.': '8.2 延迟付款。',
        'If Customer fails to pay fees on time, GitHub has the right to charge 2% monthly interest on past due amounts as allowed by law. GitHub also has the right to charge Customer for all expenses of recovery, to terminate the applicable order, turn off access and to take any other action at law.':
          '如果客户未按时支付费用，GitHub 有权在法律允许的范围内，对逾期金额按月收取 2% 的利息。GitHub 还有权向客户收取所有追偿费用、终止适用订单、关闭访问权限，并依法采取任何其他措施。',
        '8.3 Taxes.': '8.3 税费。',
        'Customer is solely responsible for all taxes, fees, duties and governmental assessments (except for taxes based on GitHub’s net income) that are imposed or become due in connection with this Agreement. If any taxes are required to be withheld on payments invoiced by GitHub, Customer may deduct such taxes from the amount owed and pay them to the appropriate taxing authority, but only if Customer promptly provides GitHub an official receipt for those withholdings and other documents reasonably requested to allow GitHub to claim a foreign tax credit or refund. Customer will ensure that any taxes withheld are minimized to the extent possible under applicable law.':
          '客户须独自承担因本协议而征收或到期的所有税款、费用、关税及政府征费，但基于 GitHub 净收入征收的税款除外。如果 GitHub 开具的发票款项须预扣税款，客户可以从应付款项中扣除该税款并支付给适当的税务机关，但客户须及时向 GitHub 提供预扣税款的官方收据，以及 GitHub 合理要求的其他文件，以便 GitHub 申请外国税收抵免或退税。客户应确保在适用法律允许的范围内尽可能减少预扣税款。',
        '9 Term and termination': '9 期限与终止',
        '9.1 Term.': '9.1 期限。',
        'This Agreement is effective until terminated by a party, as described below.': '本协议持续有效，直至一方按照下文所述终止本协议。',
        '9.2 Termination without cause.': '9.2 无故终止。',
        'Either party may terminate this Agreement without cause on 30 days’ notice. Licenses granted on a subscription basis will continue for the duration of the Subscription Term, subject to the terms of this Agreement.':
          '任何一方均可提前 30 天通知对方，无故终止本协议。按订阅方式授予的许可将在订阅期限内继续有效，但须遵守本协议条款。',
        '9.3 Termination for cause.': '9.3 因故终止。',
        'Without limiting other remedies, either party may terminate this Agreement for material breach immediately if the other party fails to cure a curable breach within a 30-day notice period. Upon such termination:':
          '在不限制其他救济的前提下，如果一方发生重大违约，且另一方未能在 30 天通知期内补救可补救的违约行为，则任何一方均可立即终止本协议。终止后：',
        '(a) All licenses granted under this Agreement will terminate immediately.': '（a）本协议授予的所有许可将立即终止。',
        '(b) All amounts due under any unpaid invoices will become due and payable immediately.':
          '（b）任何未付发票中的所有到期款项将立即到期应付。',
        '(c) If GitHub is in breach, Customer will be reimbursed for any prepaid unused fees.':
          '（c）如果 GitHub 违约，客户将获得任何已预付但未使用费用的退款。',
        '9.4 Termination for regulatory reasons.': '9.4 因监管原因终止。',
        'GitHub may modify, discontinue, or terminate a Product in any country or jurisdiction where there is any current or future government regulation, obligation, or other requirement, that (1) is not generally applicable to businesses operating there; (2) presents a hardship for GitHub to continue offering the Product without modification; or (3) causes GitHub to believe these terms or the Product may conflict with any such regulation, obligation, or requirement. If GitHub terminates a subscription for regulatory reasons, Customer will receive, as its sole remedy, a reimbursement for any prepaid, unused subscription fees.':
          '如果任何国家或司法管辖区存在当前或未来的政府法规、义务或其他要求，且该要求 (1) 并非普遍适用于在当地经营的企业；(2) 令 GitHub 难以在不修改产品的情况下继续提供产品；或 (3) 使 GitHub 认为这些条款或产品可能与该法规、义务或要求相冲突，则 GitHub 可在该国家或司法管辖区修改、停止提供或终止产品。如果 GitHub 因监管原因终止订阅，客户可获得已预付但未使用订阅费用的退款，作为唯一救济。',
        '9.5 Migration.': '9.5 数据迁移。',
        'After termination of this Agreement, Customer may migrate or request migration of the data in its repositories for up to ninety (90) days. Customer may not use the Products on a production basis during that time.':
          '本协议终止后，客户可在最多 90 天内迁移或请求迁移其存储库中的数据。在此期间，客户不得将产品用于生产环境。',
        '10 Miscellaneous': '10 其他条款',
        '10.1 Independent contractors.': '10.1 独立承包商。',
        'The parties are independent contractors. Customer and GitHub may develop products independently without using the other’s Confidential Information.':
          '双方均为独立承包商。客户和 GitHub 可在不使用对方机密信息的情况下独立开发产品。',
        '10.2 Entire Agreement.': '10.2 完整协议。',
        'This Agreement contains the entire agreement and understanding of the parties, and supersedes all prior agreements relating to its subject matter. Any additional or conflicting terms and conditions presented by Customer when an Order is placed are expressly rejected and will not apply. On subscription renewal, any applicable Product Specific Terms in this Agreement shall be superseded by the then-current versions as to those products.':
          '本协议构成双方就其主题事项达成的完整协议和谅解，并取代此前所有相关协议。客户下订单时提出的任何附加或冲突条款和条件均被明确拒绝，且不适用。续订订阅时，本协议中适用于相关产品的产品专项条款将由当时的最新版本取代。',
        '10.3 Order of precedence.': '10.3 优先顺序。',
        'Conflicting terms in the Product Specific Terms take precedence over these General Terms as to the applicable Products. These General Terms will take precedence over any conflicting terms in other documents. The parties may also agree on changes to Section 8 (“Pricing and Payment”) and Section 10.11 (“Applicable law and venue”) by a mutually signed order form.':
          '就适用产品而言，产品专项条款中的冲突条款优先于本通用条款。本通用条款优先于其他文件中的任何冲突条款。双方还可通过共同签署的订单表单，同意变更第 8 节（“定价与付款”）及第 10.11 节（“适用法律与审理地点”）。',
        '10.4 Assignment.': '10.4 转让。',
        'Either party may assign this Agreement to an Affiliate but it must notify the other party in writing of the assignment. GitHub may also assign its rights to receive payment and enforce Customer’s payment obligations. Any other assignment of this Agreement must be approved by the other party in writing. Such notification to GitHub shall be made to the account manager at GitHub. Any attempted assignment without required approval will be void.':
          '任何一方均可将本协议转让给关联方，但须以书面形式通知另一方。GitHub 还可转让其收款权及执行客户付款义务的权利。任何其他本协议转让均须事先取得另一方书面批准。向 GitHub 发出的此类通知应送达 GitHub 客户经理。未经必要批准而尝试转让本协议的行为无效。',
        '10.5 Compliance with trade laws.': '10.5 遵守贸易法律。',
        'The parties acknowledge that the Products may be subject to U.S. and other countries’ export jurisdictions. Each party will comply with all laws and regulations applicable to the import or export of the Products, including, but not limited to, the U.S. Export Administration Regulations, International Traffic in Arms Regulations, and sanctions regulations administered by the U.S. Office of Foreign Assets Control (“trade laws”). Customer will not take any action that causes GitHub to violate U.S. or other applicable trade laws. If Customer learns of a potential violation of trade laws relating to the performance of this Agreement, or a potential violation of the terms in this subsection, it will alert GitHub as soon as possible, but in no event more than 14 days after acquiring this knowledge. GitHub may suspend or terminate this Agreement to the extent that it reasonably concludes that performance would cause it to violate U.S. or other applicable trade laws, including those described above, or put it at risk of becoming the subject of economic sanctions under such trade laws.':
          '双方承认，产品可能受美国及其他国家的出口管辖。双方均须遵守适用于产品进出口的所有法律法规，包括但不限于美国《出口管理条例》、《国际武器贸易条例》以及美国财政部外国资产控制办公室实施的制裁条例（统称“贸易法律”）。客户不得采取任何导致 GitHub 违反美国或其他适用贸易法律的行为。如果客户发现与履行本协议有关的潜在贸易法律违规行为，或发现违反本小节条款的潜在行为，应尽快通知 GitHub，且最迟不得超过获知该情况后的 14 天。如果 GitHub 合理认定履行本协议将导致其违反美国或其他适用贸易法律（包括上述法律），或使其面临根据此类贸易法律受到经济制裁的风险，GitHub 可在相应范围内暂停或终止本协议。',
        '10.6 Severability.': '10.6 可分割性。',
        'If any part of this Agreement is held to be unenforceable, the rest of the Agreement will remain in full force and effect.':
          '如果本协议任何部分被认定为不可执行，其余部分仍完全有效。',
        '10.7 Waiver.': '10.7 弃权。',
        'Failure to enforce any provision of this Agreement will not constitute a waiver. Any waiver must be in writing and signed by the waiving party.':
          '未执行任何条款不构成弃权。任何弃权均须以书面形式作出，并由弃权方签署。',
        '10.8 No third-party beneficiaries.': '10.8 无第三方受益人。',
        'This Agreement does not create any third-party beneficiary rights except as expressly provided by its terms.':
          '除本协议明确规定外，本协议不会产生任何第三方受益人权利。',
        '10.9 Survival.': '10.9 存续。',
        'All provisions survive termination of this Agreement except those requiring performance only during the term of the Agreement.':
          '除仅要求在协议期限内履行的条款外，所有条款在协议终止后仍然有效。',
        '10.10 Notices.': '10.10 通知。',
        'Notices to GitHub may be submitted via email to legal-support@github.com. If Customer wishes to formally service notice on GitHub, it must be made through GitHub’s registered agent:':
          '向 GitHub 发出的通知可通过电子邮件发送至 legal-support@github.com。如果客户希望正式向 GitHub 送达通知，则必须通过 GitHub 的注册代理进行：',
        'Notices must be in writing and will be treated as delivered on the date received at the address, date shown on the return receipt, email transmission date, or date on the courier confirmation of delivery. Notices to Customer will be sent to the individual at the address Customer identifies on its account as its contact for notices. Customer shall ensure its contact for notices is up to date during each renewal. GitHub may send notices and other information to Customer by email or other electronic form.':
          '通知必须采用书面形式，并将视为在以下日期送达：收件地址实际收到通知的日期、回执上显示的日期、电子邮件发送日期，或快递确认送达的日期。向客户发出的通知将发送给客户在帐户中指定的通知联系人。客户须在每次续订期间确保通知联系人信息保持最新。GitHub 可通过电子邮件或其他电子形式向客户发送通知及其他信息。',
        '10.11 Applicable law and venue.': '10.11 适用法律与审理地点。',
        'This Agreement will be governed by and construed in accordance with the laws of the State of California and federal laws of the United States. Any legal action or proceeding will be brought exclusively in the federal or state courts located in the Northern District of California. The parties consent to personal jurisdiction and venue there.':
          '本协议受美国加利福尼亚州法律及美国联邦法律管辖，并依其解释。任何法律诉讼或程序均应专属提交至位于加利福尼亚州北区的联邦法院或州法院。双方同意该等法院对其享有属人管辖权，且审理地点适当。',
        'If Customer’s principal office is within the European Union, European Economic Area, or Switzerland, however, this Agreement will be governed by the laws of Ireland. Any legal action or proceeding will be brought exclusively in the courts located in Dublin. The parties consent to personal jurisdiction and venue there.':
          '但是，如果客户的主要办公地点位于欧盟、欧洲经济区或瑞士，则本协议受爱尔兰法律管辖。任何法律诉讼或程序均应专属提交至都柏林的法院。双方同意该等法院对其享有属人管辖权，且审理地点适当。',
        'The above choices of venue do not prevent either party from seeking injunctive relief in any jurisdiction with respect to a violation of intellectual property rights or confidentiality obligations.':
          '上述审理地点的选择不妨碍任何一方就侵犯知识产权或违反保密义务的行为，在任何司法管辖区申请禁令救济。',
        'The 1980 United Nations Convention on Contracts for the International Sale of Goods and its related instruments will not apply to this Agreement.':
          '《1980 年联合国国际货物销售合同公约》及其相关文书不适用于本协议。',
        '10.12 GitHub Affiliates and contractors.': '10.12 GitHub 关联方与承包商。',
        'GitHub may perform its obligations under this Agreement through its Affiliates and use contractors to provide certain services. GitHub remains responsible for their performance.':
          'GitHub 可通过其关联方履行本协议项下的义务，并可聘用承包商提供某些服务。GitHub 仍须对其履行情况负责。',
        '10.13 U.S. Public Sector Amendment.': '10.13 美国公共部门修订条款。',
        'The U.S. Public Sector Amendment applies if you are a Government Entity, as defined in that amendment.':
          '如果你是该修订条款所定义的政府实体，则适用美国公共部门修订条款。',
        '10.14 Government procurement rules.': '10.14 政府采购规则。',
        'By accepting this Agreement, Customer represents and warrants that (a) it has complied and will comply with all applicable government procurement laws and regulations; (b) it is authorized to enter into this Agreement; and (c) this Agreement satisfies all applicable procurement requirements.':
          '接受本协议即表示客户声明并保证：(a) 已遵守且将继续遵守所有适用的政府采购法律法规；(b) 已获授权签订本协议；且 (c) 本协议符合所有适用的采购要求。',
        '10.15 Educational Institution Amendment.': '10.15 教育机构修订条款。',
        'The Educational Institution Amendment applies if you subscribe to one of GitHub’s paid programs or bundles for education customers.':
          '如果你订阅了 GitHub 面向教育客户提供的付费计划或套餐，则适用教育机构修订条款。',
        '11 Definitions': '11 定义',
        '“Affiliate” means any legal entity that controls, is controlled by, or is under common control with a party. In this context control means ownership of more than a 50% interest in an entity.':
          '“关联方”是指控制一方、受一方控制或与一方受共同控制的任何法律实体。在此情境下，“控制”是指拥有某实体超过 50% 的权益。',
        '“Content” means text, data, software, images and any other materials that are displayed or otherwise made available through the Online Service.':
          '“内容”是指通过在线服务展示或以其他方式提供的文本、数据、软件、图像及任何其他材料。',
        '“Controller” has the meaning provided in Article 4 of the GDPR, regardless of whether the GDPR applies.':
          '“控制者”具有 GDPR 第 4 条所规定的含义，无论 GDPR 是否适用。',
        '“Customer” means the entity that has entered into this Agreement.': '“客户”是指已签订本协议的实体。',
        '“Customer Content” means Content that Customer creates, owns, or to which Customer holds the rights.':
          '“客户内容”是指由客户创建、拥有或持有权利的内容。',
        '“Data Protection Agreement” means the GitHub Data Protection Agreement available at gh.io/dpa.':
          '“数据保护协议”是指可通过 gh.io/dpa 查阅的 GitHub 数据保护协议。',
        '“Educational Institution Amendment” means the Educational Institution Amendment available at gh.io/terms.':
          '“教育机构修订条款”是指可通过 gh.io/terms 查阅的教育机构修订条款。',
        '“End User” means any person or machine account that Customer permits to use a Product or access Customer Content.':
          '“最终用户”是指客户允许使用产品或访问客户内容的任何个人或机器帐户。',
        '“Feedback” means a comment or suggestion volunteered by a party about the other party’s business, products or services.':
          '“反馈”是指一方自愿就另一方的业务、产品或服务提出的评论或建议。',
        '“GDPR” means Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of natural persons with regard to the processing of personal data and on the free movement of such data and repealing Directive 95/46/EC (General Data Protection Regulation).':
          '“GDPR”是指欧洲议会和理事会于 2016 年 4 月 27 日颁布的《欧盟 2016/679 号条例》，该条例涉及在处理个人数据时对自然人的保护、个人数据的自由流通，并废除《指令 95/46/EC》（《通用数据保护条例》）。',
        '“GitHub” means GitHub, Inc.': '“GitHub”是指 GitHub, Inc.',
        '“Online Service” means the GitHub-hosted service to which Customer may subscribe under this Agreement.':
          '“在线服务”是指客户可根据本协议订阅的 GitHub 托管服务。',
        '“Order” means the method by which a Customer obtains its license to use a Product.': '“订单”是指客户取得产品使用许可的方式。',
        '“Previews” means generally available Products provided for preview, evaluation, demonstration, or trial purposes, as well as early access, technical preview, or other pre-release versions of the Products.':
          '“预览版”是指为预览、评估、演示或试用目的提供的普遍可用产品，以及产品的提前体验版、技术预览版或其他预发布版本。',
        '“Privacy Statement” means the GitHub General Privacy Statement available at gh.io/privacy.':
          '“隐私声明”是指可通过 gh.io/privacy 查阅的 GitHub 通用隐私声明。',
        '“Processor” has the meaning provided in Article 4 of the GDPR, regardless of whether the GDPR applies.':
          '“处理者”具有 GDPR 第 4 条所规定的含义，无论 GDPR 是否适用。',
        '“Product” means all Software, Online Services and Additional Products and Features that GitHub offers, including Previews, updates, patches, bug fixes and support provided by GitHub.':
          '“产品”是指 GitHub 提供的所有软件、在线服务及附加产品和功能，包括预览版、更新、补丁、错误修复以及 GitHub 提供的支持。',
        '“Product Specific Terms” means the additional product terms that apply to Products available under this Agreement. The Product Specific Terms are provided at gh.io/terms.':
          '“产品专项条款”是指适用于本协议项下产品的附加产品条款，详见 gh.io/terms。',
        '“Representatives” means a party’s employees, Affiliates, contractors, advisors and consultants.':
          '“代表”是指一方的员工、关联方、承包商、顾问及咨询人员。',
        '“SLA” means the GitHub Online Services SLA, available at gh.io/terms.':
          '“SLA”是指可通过 gh.io/terms 查阅的 GitHub 在线服务级别协议。',
        '“Software” means licensed copies of the on-premises software GitHub Enterprise Server identified in the Product Specific Terms, including any generally available updates of the Software.':
          '“软件”是指产品专项条款中所列的 GitHub 企业服务器本地部署软件的许可副本，包括该软件所有普遍可用的更新。',
        '“Subscription License” means the license assigned to an End User.': '“订阅许可证”是指分配给最终用户的许可证。',
        '“Subscription Term” means the license period agreed between the parties when the Products are ordered.':
          '“订阅期限”是指双方在订购产品时约定的许可期限。',
        '“Support” means GitHub’s support programs described on gh.io/about-support.':
          '“支持”是指可通过 gh.io/about-support 查阅的 GitHub 支持计划。',
        '“U.S. Public Sector Amendment” means the U.S. Public Sector Amendment available at gh.io/terms.':
          '“美国公共部门修订条款”是指可通过 gh.io/terms 查阅的美国公共部门修订条款。'
      }
    ]
  ]
} satisfies PageDictionary

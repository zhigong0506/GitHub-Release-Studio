import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, MONTH_SOURCE, translateDate } from '../helpers'

/** 企业合规证书、定期报告和不活跃用户。 */
export default {
  scoped: {
    'Note: Bridge Letters are made available approximately mid-month after the end of the reporting period.':
      '注意：衔接函通常在报告期结束后的次月中旬提供。',
    'GitHub.com CSA STAR Level 2 certification': 'GitHub.com CSA STAR 二级认证',
    "This certificate is evidence of the GitHub's conformance with the Cloud Controls Matrix (CCM) in coordination with an assessment of the ISO/IEC 27001:2022 standard performed by an ANAB-accredited certification body.":
      '此证书证明 GitHub 符合云控制矩阵（CCM）的要求，相关评估由 ANAB 认可的认证机构结合 ISO/IEC 27001:2022 标准评估开展。',
    'GitHub.com Services Continuity Plan': 'GitHub.com 服务连续性计划',
    'The Services Continuity and Incident Management Plan documents the measures GitHub has taken to respond to significant business disruptions.':
      '服务连续性和事件管理计划记录了 GitHub 为应对重大业务中断而采取的措施。',
    'Penetration Tests': '渗透测试',
    'Detailed Letter of Engagements for Penetration Tests on the GitHub infrastructure.': '有关 GitHub 基础设施渗透测试的详细委托书。',
    'Bug Bounty': '漏洞赏金计划',
    "Reports for the GitHub Bug Bounty program used to continuously assess and harden GitHub's products and services. The scope of the Bug Bounty program can be found at":
      'GitHub 漏洞赏金计划报告用于持续评估并加强 GitHub 产品和服务的安全性。有关该计划的范围，请参阅',
    'PCI DSS Compliance': 'PCI DSS 合规性',
    'PCIDSS Compliance documentation': 'PCI DSS 合规文档',
    'GitHub PCI DSS Attestation of Compliance': 'GitHub PCI DSS 合规证明',
    Reports: '报告',
    'Dormant Users': '不活跃用户',
    'Managing dormant users': '管理不活跃用户',
    'for more information on what inactivity means.': '以详细了解不活跃的判定标准。',
    'New report': '新建报告'
  },
  regexp: [
    [/^SOC ([12]), Type 2 Report$/, 'SOC $1 第 2 类报告'],
    [
      /^The SOC ([12]), Type 2 report documents GitHub['’]s internal controls that may be relevant to a customer['’]s financial statements\.$/,
      'SOC $1 第 2 类报告记录了 GitHub 可能与客户财务报表相关的内部控制措施。'
    ],
    [
      /^Note: Reports for the current quarter are not yet available as the quarter is still in progress\. New reports will be published (\d+)[-–](\d+) weeks? after the quarter ends\.$/,
      '注意：本季度尚未结束，暂时无法提供本季度报告。新报告将在季度结束后 $1 至 $2 周发布。'
    ],
    [/^SOC ([12]), Type 2 Bridge Letters$/, 'SOC $1 第 2 类报告衔接函'],
    [
      /^Accompanying bridge letters for the SOC ([12]), Type 2 report, located in the GitHub Trust Center\.$/,
      'GitHub 信任中心提供的 SOC $1 第 2 类报告配套衔接函。'
    ],
    [/^Last updated (\d{4})-(0?[1-9]|1[0-2])$/, (_, year: string, month: string) => `上次更新于 ${year}年${Number(month)}月`],
    [/^GitHub Enterprise Cloud GHEC Data Residency Penetration Test (\d{4})$/, '$1 年 GitHub 企业云（GHEC）数据驻留渗透测试'],
    [/^GitHub Copilot Penetration Test (\d{4})$/, '$1 年 GitHub Copilot 渗透测试'],
    [/^GitHub External Penetration Test (\d{4})$/, '$1 年 GitHub 外部渗透测试'],
    [
      /^Organization members and outside collaborators who have been inactive for (\d[\d,]*) days?\. See$/,
      '已连续 $1 天不活跃的组织成员和外部协作者。请参阅'
    ],
    [
      new RegExp(
        `^The SOC ([12]), Type 2 report documents GitHub['’]s internal controls that may be relevant to a customer['’]s financial statements\\. The GitHub SOC reporting periods conclude (${DATE_SOURCE}) and (${DATE_SOURCE})\\.$`
      ),
      (_, type: string, a: string, b: string) =>
        `SOC ${type} 第 2 类报告记录了 GitHub 可能与客户财务报表相关的内部控制措施。GitHub SOC 报告期分别于 ${translateDate(a)} 和 ${translateDate(b)} 结束。`
    ],
    [
      new RegExp(`^Bug Bounty, (${MONTH_SOURCE}) [-–] (${MONTH_SOURCE}), (\\d{4})$`),
      (_, from: string, to: string, year: string) =>
        `${translateDate(`${from} ${year}`)}至${translateDate(`${to} ${year}`)?.slice(5)}漏洞赏金计划`
    ]
  ]
} satisfies PageDictionary

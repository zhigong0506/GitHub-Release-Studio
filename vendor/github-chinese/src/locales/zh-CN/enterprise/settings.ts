import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, translateDate } from '../helpers'

/** 企业网络、应用和公告。 */
export default {
  scoped: {
    'our documentation': '我们的文档',
    '. We will be launching a new region request process soon.': '。我们很快会推出新的区域申请流程。',
    'Enterprise owner': '企业所有者',
    "Can't grant permission because the manager is invalid or missing": '无法授予权限，因为管理员无效或未指定',
    Hooks: 'Web 钩子',
    'Add new hook': '添加 Web 钩子',
    'Organization custom property is created, updated, or deleted': '创建、更新或删除了组织自定义属性',
    'Secret scanning custom patterns': '机密扫描自定义模式',
    'Secret scanning custom pattern bulk dry run completed.': '机密扫描自定义模式的批量试运行已完成。',
    'Secret scanning public monitoring alerts': '机密扫描公共监控警报',
    'Secret scanning public monitoring alert lifecycle or validity change.': '机密扫描公共监控警报的生命周期或有效性发生更改。',
    'Supported regions can be found in': '支持的区域请参阅',
    'our documentation.': '我们的文档。',
    'We will be launching a new region request process soon.': '我们即将推出新的区域申请流程。',
    'Where can I get the resource ID?': '在哪里可以找到资源 ID？',
    'Resource name': '资源名称',
    'Azure subscription ID': 'Azure 订阅 ID',
    'Virtual network': '虚拟网络',
    Subnet: '子网',
    'Resource group': '资源组',
    Region: '区域',
    'Azure Virtual Network must not be empty.': 'Azure 虚拟网络不能为空。',
    'No resource with the given ID was found.': '未找到具有指定 ID 的资源。',
    'New Private Network': '新建专用网络',
    'Preview announcement': '预览公告',
    'Set up the required network settings for your GitHub-hosted compute with network configurations.':
      '通过网络配置为 GitHub 托管计算资源设置所需的网络选项。',
    'No network configurations added': '尚未添加网络配置',
    'Network configurations associated with your GitHub Enterprise account will be listed here.':
      '与 GitHub 企业帐户关联的网络配置将列在此处。',
    'Back to 托管计算网络': '返回托管计算网络',
    'Back to hosted compute networking': '返回托管计算网络',
    'Back to': '返回',
    'Back to Hosted compute networking': '返回托管计算网络',
    'Back to 代管運算網路': '返回托管计算网络',
    'Connect your Azure Virtual Network to align hosted runners to GitHub Actions with your network policies.':
      '连接 Azure 虚拟网络，使 GitHub Actions 托管运行器符合你的网络策略。',
    'Configuration name': '配置名称',
    'Azure Virtual Networks': 'Azure 虚拟网络',
    'Add an Azure Virtual Network to align hosted runners with your Azure network policies.':
      '添加 Azure 虚拟网络，使托管运行器符合你的 Azure 网络策略。',
    'No Azure private network added': '尚未添加 Azure 专用网络',
    'My Apps': '我的应用',
    'Installed Apps': '已安装的应用',
    'Critical message': '重要消息',
    'Critical message for all members of this enterprise': '面向此企业所有成员的重要消息',
    'Expiration date': '过期日期',
    'If set, the announcement will expire at midnight UTC at the start of the chosen day.': '设置后，公告将在所选日期的 UTC 零点过期。',
    'Allow users to dismiss the announcement': '允许用户关闭公告',
    'Publish announcement': '发布公告',
    Guidelines: '指南',
    'Use this announcement to display a critical message on all pages of this enterprise.': '使用此公告在企业的所有页面上显示重要消息。',
    'Publishing announcement...': '正在发布公告...',
    'Error setting announcement: announcements must either have an expiration date or be dismissible.':
      '设置公告时出错：公告必须设置过期日期或允许用户关闭。',
    'The announcement message is empty.': '公告内容为空。',
    'The announcement banner will appear to users as shown above.': '用户将看到如上所示的公告横幅。'
  },
  // 公告日期之后的内容由企业管理员填写，可能包含与界面同名的文字。
  ignore: ['.js-notice .flex-1 > b + p.f6.color-fg-muted ~ *'],
  regexp: [
    [
      /^(?:这些人员|這些人員)可以管理 (.+?) 的(?:设置、权限|設定、權限)和 Webhook[。.]$/,
      '这些人员可以管理 $1 的设置、权限和 Web 钩子。'
    ],

    [/^Only (.+?)-owned organizations$/, '仅限 $1 拥有的组织'],
    [
      /^Only allow this GitHub App to be installed on organizations owned by the (.+?) enterprise\.$/,
      '仅允许在企业 $1 拥有的组织中安装此 GitHub 应用。'
    ],
    [
      /^Must be (\d+)[-–](\d+) characters, and may only contain letters, numbers, periods \(\.\), hyphens \(-\), and underscores \(_\)\.$/,
      '长度须为 $1 至 $2 个字符，只能包含字母、数字、句点 (.)、连字符 (-) 和下划线 (_)。'
    ],
    [
      /^Limit the message to (\d+)[-–](\d+) brief sentences to occupy less display space\. Avoid adding headings because they can reduce accessibility\.$/,
      '请将消息限制在 $1 至 $2 个短句内，以减少占用的显示空间。避免添加标题，以免影响无障碍访问。'
    ],
    [
      new RegExp(`^Posted to (.+?) on (${DATE_SOURCE})$`),
      (_, enterprise: string, date: string) => `于 ${translateDate(date)} 发布到 ${enterprise}`
    ]
  ]
} satisfies PageDictionary

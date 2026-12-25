import type { PageDictionary } from '../../core/types'

/** 仅 GitHub 应用安装页使用；市场里的 Action 名属于发布者内容，不能套用此动态标题。 */
export default {
  static: {
    'Select Account': '选择帐户',
    'Select user to authorize': '选择要授权的用户',
    'This app will have': '此应用将拥有',
    'access to': '权限并可访问',
    resources: '资源'
  },
  scoped: { read: '读取', public: '公开' },
  regexp: [
    [/^Install & Authorize on your personal account (\S+)$/, '安装并授权到个人帐户 $1'],
    [/^Install & Authorize on your organization (\S+)$/, '安装并授权到组织 $1'],
    [/^Install on your personal account (\S+)$/, '安装到个人帐户 $1'],
    [/^Install on your organization (\S+)$/, '安装到组织 $1'],
    [/^Authorize & Request on your organization (\S+)$/, '授权并向组织 $1 申请'],
    [/^Request on your organization (\S+)$/, '向组织 $1 申请'],
    [/^Install (.+)$/, '安装 $1'],
    [/^Installing (.+)$/, '正在安装 $1']
  ],
} satisfies PageDictionary

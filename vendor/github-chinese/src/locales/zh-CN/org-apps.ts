import { tableEntries } from '../../core/table'
import type { PageDictionary } from '../../core/types'
import apps from './settings-developer/apps'
import applications from './settings-developer/applications'

/** 应用设置页 Web 钩子请求记录的原文：组织 Web 钩子页与应用设置页同属 org-settings，译法不同，由 org-apps 区分 */
export const APP_DELIVERY_KEYS: ReadonlySet<string> = new Set([
  'Recent deliveries',
  'Recent Deliveries',
  'Redeliver',
  'redelivery',
  'Redeliver payload?',
  'Yes, redeliver this payload',
  'Oops, there was an error while trying to redeliver this payload.'
])

/**
 * 组织拥有的 GitHub 应用、OAuth 应用设置页（/organizations/<组织>/settings/apps/*、applications/*）：
 * 叠加在 org-settings 之上，Web 钩子请求记录沿用个人应用设置页（settings-developer/apps）的译法
 */
export default {
  static: {
    'Registered GitHub Apps': '已注册的 GitHub 应用',
    'Manage apps registered by this organization here. Apps installed on this organization, including its own apps, are managed separately under Installed GitHub Apps.':
      '在此管理由此组织注册的应用。安装到此组织的应用（包括组织自己的应用）请在“已安装的 GitHub 应用”中单独管理。',
    'Manage the access of apps installed on this organization here. Apps registered by this organization are managed separately under Registered GitHub Apps.':
      '在此管理安装到此组织的应用的访问权限。由此组织注册的应用请在“已注册的 GitHub 应用”中单独管理。',
    'The organization restricts the applications that may access its data. This application currently has limited, read-only access to this organization’s public data.':
      '此组织限制了可访问其数据的应用。此应用目前仅能以只读方式访问该组织的公开数据。'
  },
  scoped: {
    'This GitHub App cannot be transferred.': '此 GitHub 应用无法转让。',
    'GitHub App settings': 'GitHub 应用设置',
    'Installations': '安装实例',
    'Homepage URL must be a valid URL': '主页网址必须是有效的网址',
    'Webhook URL is missing a scheme': 'Web 钩子网址缺少协议',
    'Name should not include any URLs': '名称中不能包含网址',
    'Profile page': '个人资料页',
    'GitHub App credentials': 'GitHub 应用凭据',
    'This action': '此操作',
    CANNOT: '无法',
    'GitHub App.': 'GitHub 应用。',
    'Install is prohibited': '禁止安装',
    ...Object.fromEntries(tableEntries(apps.scoped).filter(([key]) => APP_DELIVERY_KEYS.has(key))),
    ...Object.fromEntries(tableEntries(applications.scoped)),
    by: '由'
  },
  inline: [['Install {} on this account.', '在此帐户上安装 {}。']],
  regexp: [
    [/^(?:Install|安装|安裝) (.+?) on this account\.$/, '在此帐户上安装 $1。'],
    [/^Name is reserved for the account @([\w-]+)$/, '此名称已为帐户 @$1 保留'],

    ...(applications.regexp ?? []),
    [/^([\w.-]+) - OAuth applications$/, '$1 - OAuth 应用'],
    [/^Install (.+)$/, '安装 $1']
  ]
} satisfies PageDictionary

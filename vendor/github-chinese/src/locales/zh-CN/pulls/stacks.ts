import type { PageDictionary } from '../../../core/types'

/**
 * 堆栈页：堆栈列表（/<所有者>/<存储库>/stacks）与堆栈详情（/<所有者>/<存储库>/stack/<编号>），两页的作用域含 pulls（见 page.ts）；
 * 另有拉取请求页上可堆叠横幅、堆栈创建横幅、预览堆栈对话框中被链接拆开的句子。
 * 已收录的堆栈词条不在此重复：列表标题、空状态、返回链接、进度（list.ts），堆栈操作菜单、取消堆叠对话框、
 * 堆栈编号与成员数（header.ts）；列表筛选、排序、分页、侧栏与拉取请求列表项沿用 pulls、common 的词条。
 */
export default {
  static: {
    'Blocked by closed PR': '被已关闭的拉取请求阻止',
    "This stack can't be fully merged": '此堆栈无法全部合并',
    'This stack can’t be fully merged': '此堆栈无法全部合并',
    'was closed without merging. Reopen it or unstack to unblock any upstack pull requests.':
      '已关闭且未合并。请重新打开或取消堆叠，以解除对堆栈中后续拉取请求的阻止。',
    // 列表头部的操作栏放不下排序按钮时的溢出菜单按钮：More + 操作栏名称 Actions
    'More Actions': '更多操作',
    // 窄屏时打开侧栏的按钮：Open + 侧栏名称 Pull requests navigation
    'Open Pull requests navigation': '打开拉取请求导航',
    // 拉取请求页面数据接口的错误信息：取消堆叠、创建堆栈失败时显示在对话框中
    'Unable to perform this operation. Please check your internet connection and try again later.':
      '无法执行此操作。请检查网络连接并稍后重试。',
    'The server is currently unable to perform this operation. Please try again later.': '服务器当前无法执行此操作。请稍后重试。',
    'Unable to read response from the server. Please try again later.': '无法读取服务器的响应。请稍后重试。',
    'You need to sign in again to perform this action. Please refresh the page and try again.':
      '你需要重新登录才能执行此操作。请刷新页面后重试。'
  },
  scoped: {
    // 列表项堆栈徽章打开的对话框：数据加载完成前标题只有 Stack（加载后为 Stack #N，见 header.ts）
    Stack: '堆栈'
  },
  contextual: [
    // 堆栈导航面板的复制菜单项：成功后同时显示可见反馈与读屏反馈。
    [
      '[data-telemetry-action="pull_requests.stack.copy"] [data-component="ActionList.Item.Label"]',
      {
        'Copy stack link': '复制堆栈链接',
        'Link copied!': '链接已复制！',
        'Stack link copied': '堆栈链接已复制'
      }
    ],
    // 堆栈详情的作者说明：stacked <数量> pull requests targeting <BranchName>。
    // 两个片段仅限目标分支链接之前的原生说明，分支名、作者名继续保持原文。
    ['[class*="Meta__"] > span:has(+ a[data-component="BranchName"])', { stacked: '堆叠了', targeting: '目标分支为' }]
  ],
  inline: [
    // 列表项的目标分支是子元素；不能将 targeting 作为区域词条，否则同名分支也会被翻译。
    [/^(\d+) pull requests? targeting \{\}$/, '$1 个拉取请求 目标分支为 {}'],
    // 可堆叠横幅：句号与“了解堆栈”链接之间的空格是单独的文本节点，按片段会在“。”后留空格
    ['This pull request can be stacked with other pull requests. {}', '此拉取请求可以与其他拉取请求堆叠。{}'],
    // 堆栈创建横幅：堆栈引用是链接时（This pull request was added to <stack #4>）；不是链接时整段由 header.ts 的堆栈编号正则处理
    ['This pull request was added to {}', '此拉取请求已添加到{}'],
    // 预览堆栈对话框的说明：堆栈引用在 <span> 中（链接或文字）
    [
      'This pull request can be added to {}. Review and update the stack when you’re ready.',
      '此拉取请求可添加到{}。准备好后审查并更新堆栈。'
    ],
    [
      'This pull request and other pull requests can be added to {}. Review and update the stack when you’re ready.',
      '此拉取请求及其他拉取请求可添加到{}。准备好后审查并更新堆栈。'
    ]
  ]
} satisfies PageDictionary

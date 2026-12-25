import type { PageDictionary } from '../../../core/types'

/** 搜索首页的前缀速查弹窗：官方说明使用 Markdown 容器，查询示例首列由引擎保持原文。 */
export default {
  static: {
    'Search cheat sheet': '搜索速查表',
    'GitHub’s search supports a variety of different operations. Here’s a quick cheat sheet for some of the common searches.':
      'GitHub 搜索支持多种操作。以下速查表列出了一些常见搜索用法。',
    'For more information, visit our': '更多信息请参阅',
    'search help section': '搜索帮助',
    'Basic search': '基本搜索',
    'This search': '搜索示例',
    'Finds repositories with…': '搜索结果…',
    'Find cat repositories with greater than 100 stars.': '查找星标数超过 100 的 cat 存储库。',
    'Get all repositories from the user defunkt.': '查找用户 defunkt 的所有存储库。',
    'Find all tom users in "San Francisco, CA".': '查找位于“San Francisco, CA”且名为 tom 的所有用户。',
    'Find all instances of join in code with coffee extension.': '查找扩展名为 coffee 的代码中所有 join。',
    'Excludes all results containing cat.': '排除所有包含 cat 的结果。',
    'Repository search': '存储库搜索',
    'Repository search looks through the projects you have access to on GitHub. You can also filter the results:':
      '存储库搜索会查找你有权访问的 GitHub 项目。你还可以筛选结果：',
    'Pugs repositories pushed to since Jan 28, 2013.': '查找自 2013 年 1 月 28 日以来有推送的 Pugs 存储库。',
    'Find all node.js repositories with less than 200 forks.': '查找复刻数少于 200 的所有 node.js 存储库。',
    'Find jquery repositories between the sizes 1024 and 4089 kB.': '查找大小在 1024 到 4089 KB 之间的 jquery 存储库。',
    'Repository search includes forks of gitx.': '搜索存储库时包含 gitx 的复刻。',
    'Repository search returns only forks of gitx.': '搜索存储库时仅返回 gitx 的复刻。',
    'Code search looks through the files hosted on GitHub. You can also filter the results:':
      '代码搜索会查找托管在 GitHub 上的文件。你还可以筛选结果：',
    'Find all instances of install in code from the repository charles/privaterepo.': '查找 charles/privaterepo 存储库代码中所有 install。',
    'Find references to shogun from all public heroku repositories.': '查找所有 heroku 公共存储库中对 shogun 的引用。',
    'Find all instances of system in code of file size greater than 1000kbs.': '查找文件大小超过 1000 KB 的代码中所有 system。',
    'Find all examples in the path /docs/.': '查找路径 /docs/ 下的所有示例。',
    'Search replace in the source code of forks.': '在复刻的源代码中搜索 replace。',
    'Issue search': '议题搜索',
    'Issue search looks through issues and pull requests on GitHub. You can also filter the results:':
      '议题搜索会查找 GitHub 上的议题和拉取请求。你还可以筛选结果：',
    'Finds issues…': '议题搜索结果…',
    'Encoding issues across the Heroku organization.': '查找整个 Heroku 组织中的 Encoding 议题。',
    'Find cat issues that are open.': '查找未解决的 cat 议题。',
    'Issues with more than 42 comments.': '查找评论数超过 42 的议题。',
    'Hard issues labeled as a bug.': '查找带有 bug 标签的 Hard 议题。',
    'All issues authored by mojombo.': '查找 mojombo 创建的所有议题。',
    'All issues mentioning tpope.': '查找所有提及 tpope 的议题。',
    'All issues assigned to rtomayko.': '查找所有分配给 rtomayko 的议题。',
    'Created since the beginning of 2013.': '查找自 2013 年初以来创建的议题。',
    'Last updated before 2013.': '查找最后更新于 2013 年之前的议题。',
    'User search': '用户搜索',
    'User search finds users with an account on GitHub. You can also filter the results:':
      '用户搜索会查找拥有 GitHub 帐户的用户。你还可以筛选结果：',
    'Find users with the full name "Linus Torvalds".': '查找全名为“Linus Torvalds”的用户。',
    'Find all chris users with followers between 100 and 200.': '查找关注者数在 100 到 200 之间且名为 chris 的所有用户。',
    'Find all ryan users with more than 10 repositories.': '查找存储库数超过 10 且名为 ryan 的所有用户。'
  },
  ignore: [
    // 速查表首列是可复制的原始查询，不能按通用界面词典改写。
    '[role="dialog"][data-component="Dialog"] [data-component="Dialog.Body"] > .markdown-body[class*="dialogBody__"] table > tbody > tr > td:first-child'
  ]
} satisfies PageDictionary

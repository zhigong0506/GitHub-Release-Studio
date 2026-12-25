import type { PageDictionary } from '../../core/types'

/** 存储库反馈也会出现在首页提示及跨页面的拉取请求悬浮提示中。 */
export default {
  static: {
    'Archive settings could not be toggled at this time.': '目前无法切换存档设置。',
    'Code scanning will resume': '代码扫描将恢复',
    'This repository is being transferred to': '此存储库正在转让给',
    'Abort transfer': '取消转让',
    'Sorry, this repository transfer can’t be finished.': '抱歉，无法完成此存储库转让。',
    "Sorry, this repository transfer can't be finished.": '抱歉，无法完成此存储库转让。'
  },
  regexp: [
    [/^(.+) was installed on this repository$/, '已在此存储库安装 $1'],
    [/^You and ([\w.-]+(?:\[bot\])?) approved this pull request$/, '你和 $1 已批准此拉取请求'],
    [/^Repository transfer to ([\w.-]+) requested$/, '已请求将存储库转让给 $1'],
    [/^Moving repository to ([\w.-]+\/[\w.-]+)\. This may take a few minutes\.$/, '正在将存储库转移到 $1。这可能需要几分钟。'],
    [/^(\d[\d,]*) entit(?:y|ies)$/, '$1 个实体']
  ]
} satisfies PageDictionary

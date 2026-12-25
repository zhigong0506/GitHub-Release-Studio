import type { PageDictionary } from '../../../core/types'
import { DEFAULT_CATEGORIES } from './categories'

/** 讨论搜索仅翻译建议中的界面文字，原始查询、作者名及自定义类别名保持原文。 */
export default {
  contextual: [
    [
      '#discussions-search-combobox-results [data-type="filter-result"] .ActionListItem-label',
      { 'author:': '作者：', 'category:': '类别：', 'is:': '状态：', 'label:': '标签：' }
    ],
    [
      // 引擎区分状态值、标签与同名作者；这里只提供已知状态的译文。
      '#discussions-search-combobox-results [data-type="filter-item"] .ActionListItem-label',
      {
        ...Object.fromEntries(DEFAULT_CATEGORIES),
        open: '打开',
        closed: '已关闭',
        answered: '已回答',
        unanswered: '未回答',
        locked: '已锁定',
        unlocked: '未锁定'
      }
    ]
  ],
  attributeRules: [
    [
      '#discussions-search-combobox-results [data-type="filter-result"]',
      'aria-label',
      /^(author|category|is|label), filter$/,
      (_, qualifier: string) => ({ author: '作者', category: '类别', is: '状态', label: '标签' })[qualifier] + '，筛选条件'
    ]
  ]
} satisfies PageDictionary

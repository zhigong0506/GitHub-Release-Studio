import type { PageDictionary } from '../../../core/types'
import { joinCjk } from '../helpers'
import { translateFieldName } from './fields'
import { translateOptionName } from './templates'
import { ROADMAP_SPAN_SOURCE, translateRoadmapSpan } from './views'

/** 字段排序预览、默认视图与迭代名称；不改自定义名称和表单值。 */
export default {
  contextual: [
    [
      'fieldset:has(input[type="radio"][value="GRAY"]) [role="tooltip"], [role="dialog"] [role="tooltip"], [role="dialog"] [role="option"], [role="menu"] [role="menuitemradio"], [role="listbox"] [role="option"]',
      { Gray: '灰色', Blue: '蓝色', Green: '绿色', Yellow: '黄色', Orange: '橙色', Red: '红色', Pink: '粉色', Purple: '紫色' }
    ],
    [
      'th, [role="columnheader"], [role="grid"], [class*="DayOfWeek"], [class*="Weekday"], [class*="Calendar"] th, [class*="Calendar"] abbr',
      { Su: '日', Mo: '一', Tu: '二', We: '三', Th: '四', Fr: '五', Sa: '六' }
    ]
  ],
  regexp: [
    [/^(.{1,100}) will be last item in the list\.$/, (_, name: string) => joinCjk(translateOptionName(name), '将成为列表中的最后一项。')],
    [/^View (\d+)$/, '视图 $1'],
    [/^Iteration (\d+)$/, '迭代 $1'],
    [/^(.{1,100}) will be first item in the list\.$/, (_, name: string) => joinCjk(translateOptionName(name), '将成为列表中的第一项。')],
    [
      /^(.{1,100}) will be between (.{1,100}) and (.{1,100})\.$/,
      (_, name: string, before: string, after: string) =>
        '将' +
        joinCjk(translateOptionName(name), '移至') +
        joinCjk(translateOptionName(before), '与') +
        joinCjk(translateOptionName(after), '之间。')
    ],
    [/^(.{1,100}) will not be moved\.$/, (_, name: string) => joinCjk(translateOptionName(name), '将不会移动。')],
    [
      new RegExp(`^(Iteration \\d+) (\\d+): (${ROADMAP_SPAN_SOURCE})$`),
      (_, name: string, count: string, span: string) => `${translateFieldName(name)} ${count}：${translateRoadmapSpan(span)}`
    ]
  ]
} satisfies PageDictionary

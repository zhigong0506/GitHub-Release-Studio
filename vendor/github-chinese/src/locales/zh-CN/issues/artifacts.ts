import type { PageDictionary } from '../../../core/types'

/** 议题附件列表及 HTML 附件查看器；源码页签仅按原生操作标识翻译。 */
export default {
  scoped: {
    'Unable to load issue artifacts': '无法加载议题附件',
    'Retry loading artifacts': '重新加载附件',
    'More list item action bar': '更多操作',
    'Artifact actions': '附件操作',
    'HTML preview': 'HTML 预览',
    'Expand HTML preview': '展开 HTML 预览',
    'Collapse HTML preview': '折叠 HTML 预览'
  },
  contextual: [
    [
      'ul[data-component="SegmentedControl"] > li[data-component="SegmentedControl.IconButton"]:has(> button[data-telemetry-action="shared.html_preview.select_source"]) > span[data-component="Tooltip"]',
      { Source: '源码' }
    ]
  ]
} satisfies PageDictionary

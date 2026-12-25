import type { ContextualRule, PageDictionary } from '../../../core/types'
import { policyDeleteLabels } from '../../shared/helpers'
import { TRIGGER_EVENTS } from '../actions/format'

/** 只用于操作策略的事件选择与已选项；不改工作流源码、输入值或请求参数。 */
export const EVENT_LABELS: Readonly<Record<string, string>> = {
  ...Object.fromEntries(
    Object.entries(TRIGGER_EVENTS)
      .filter(([event]) => !['dynamic', 'GitHub Pages', 'issue'].includes(event))
      .map(([event, label]) => [event.replaceAll(' ', '_'), label])
  ),
  branch_protection_rule: '分支保护规则',
  gollum: 'Wiki 更新',
  image_version: '映像版本',
  project: '项目',
  project_card: '项目卡片',
  project_column: '项目列'
}
export const DELETE_EVENT_LABELS = policyDeleteLabels(EVENT_LABELS, '删除')
export const EVENT_OPTIONS = Object.keys(EVENT_LABELS)
  .map(event => `[data-id="${event}"]`)
  .join(', ')
const PICKER_BUTTON = 'button[data-telemetry-action="repo.rulesets.open_values_picker"]'

// 存储库和企业的事件选择器使用相同结构，按表单区分，避免改写参与者等同名选项。
export function policyEventRules(form: string): readonly ContextualRule[] {
  const eventsList = form + ' .Box > .Box-header:has(' + PICKER_BUTTON + ') + ul'
  return [
    [
      eventsList + ' > li.Box-row:has(> button[data-telemetry-action="repo.ruleset_form.delete_option"]) > span.wb-break-word',
      EVENT_LABELS
    ],
    [
      'body:has(' +
        form +
        ' .Box > .Box-header ' +
        PICKER_BUTTON +
        ') [role="dialog"][data-component="AnchoredOverlay"] [role="listbox"][data-component="ActionList"][data-id="item-picker-root-id"][data-testid="item-picker-root"] > ' +
        'li[role="option"][data-component="ActionList.Item"]:is(' +
        EVENT_OPTIONS +
        ') [data-component="ActionList.Item.Label"]',
      EVENT_LABELS
    ],
    [
      eventsList + ' > li.Box-row > button[data-telemetry-action="repo.ruleset_form.delete_option"] ~ span[data-component="Tooltip"]',
      DELETE_EVENT_LABELS
    ]
  ]
}

export default {
  scoped: {
    'GitHub restricts': 'GitHub 默认限制公共存储库中的',
    'on public repositories by default. To allow the event trigger, configure an Actions policy.':
      '事件。如需允许此事件触发器，请配置操作策略。',
    'Policy menu': '策略菜单',
    'Export policy': '导出策略',
    'Evaluate this policy to trial policies and view insights': '评估此策略以试用策略并查看洞察',
    'Evaluate this policy to trial policies and viewinsights': '评估此策略以试用策略并查看洞察',
    'Restore the policy to this version': '将策略恢复到此版本'
  },
  regexp: [
    [/^(\d+) actions polic(?:y|ies)$/, '$1 个操作策略'],
    [/^Delete include of (.+)$/, '删除包含项 $1'],
    [/^Delete exclude of (.+)$/, '删除排除项 $1']
  ],
  contextual: [
    ['[data-component="Flash"] > code', { pull_request_target: '拉取请求目标' }],
    ...policyEventRules('form[action*="/settings/actions/rules/"]')
  ],
  inline: [
    [
      'GitHub restricts {} on public repositories by default. To allow the event trigger, configure an Actions policy.',
      'GitHub 默认限制公共存储库中的 {} 事件。如需允许此事件触发器，请配置操作策略。'
    ]
  ]
} satisfies PageDictionary

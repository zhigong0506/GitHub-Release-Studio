import type { PageDictionary } from '../../core/types'
import { policyActors } from './enterprise/policies'
import { DELETE_EVENT_LABELS, EVENT_LABELS, EVENT_OPTIONS, policyEventRules } from './repo-settings/actions-policies'

// 企业新建和编辑页的选择器可单独挂载在表单外。只认原生事件选项和已选事件行，避免翻译同名参与者。
const selectedEvent =
  ':is(li, .Box-row, [role="listitem"], label):has(input[name*="allowed_events"]), li:has(button[data-telemetry-action="repo.ruleset_form.delete_option"])'
const eventPicker =
  ':is([data-testid="item-picker-root"], [data-id="item-picker-root-id"], [data-testid*="event-picker"], [data-testid*="allowed-events"])'
const { Automation: automation, ...actorNames } = policyActors

export default {
  // 未指定 value 的原生选项会直接提交文字，保持原值。
  ignore: ['select[name*="allowed_events"] option:not([value])'],
  contextual: [
    ['[role="dialog"] [role="option"] [data-component="ActionList.Description"]', { Automation: automation }],
    ...policyEventRules('form[action*="/settings/policies/actions"]'),
    ['[role="listbox"] [role="option"]:is(' + EVENT_OPTIONS + ')', EVENT_LABELS],
    [
      eventPicker +
        ' :is([role="option"], [role="menuitemcheckbox"]):not([data-id^="actor-"]), select[name*="allowed_events"] option[value]',
      EVENT_LABELS
    ],
    [
      ':is(' +
        selectedEvent +
        ') :is(.wb-break-word, .ActionListItem-label, [data-component="ActionList.Item.Label"], [data-filterable-item-text], code), label:has(input[name*="allowed_events"])',
      EVENT_LABELS
    ],
    [
      'h2, h3, h4, [role="heading"], [data-component="ActionList.GroupHeading"], .ActionList-sectionDivider-title, [class*="ActionList-GroupHeading"]',
      { Automation: automation }
    ],
    ['li:has(button[data-telemetry-action="settings.actor_list.remove"]) .wb-break-word + span.fgColor-muted', { Automation: automation }],
    [':is(' + selectedEvent + ') > button ~ [data-component="Tooltip"]', DELETE_EVENT_LABELS],
    [
      ':is([role="listbox"], [role="menu"], [data-component="AnchoredOverlay"]) :is([role="option"], [role="menuitem"], [role="menuitemcheckbox"]):not([data-id^="Team:"]):not([data-id^="BusinessTeam:"]):not([data-id^="User:"])',
      { ...policyActors, 'github-advanced-security[bot]': 'GitHub 高级安全机器人' }
    ],
    [
      'li:has([data-telemetry-action="settings.actor_list.remove"]) :is(.wb-break-word, [data-component="ActionList.Item.Label"])',
      { ...actorNames, 'github-advanced-security[bot]': 'GitHub 高级安全机器人' }
    ]
  ]
} satisfies PageDictionary

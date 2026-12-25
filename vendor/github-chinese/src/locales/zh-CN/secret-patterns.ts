import type { PageDictionary } from '../../core/types'

/** 企业与存储库机密扫描的自定义模式表单。输入中的正则表达式和示例保持原值。 */
export default {
  ignore: ['#generate-expressions-sidebar .js-generated-expression'],
  scoped: {
    'In progress': '进行中',
    'Dry run in progress': '试运行进行中',
    'Nothing to display yet. Click refresh above to check again': '暂无内容可显示。单击上方的刷新以重新检查',
    'Unpublished pattern': '未发布的模式',
    'Edit pattern': '编辑模式',
    'Showing all time activity.': '显示所有时间的活动。',
    'View open alerts': '查看未解决的警报',
    'View closed alerts': '查看已关闭的警报',
    'Closed as false positive': '已作为误报关闭',
    'View false positive alerts': '查看误报警报',
    'Push protection insights': '推送保护分析',
    'Published. Any alerts no longer matching the updated pattern will be closed.': '已发布。不再匹配更新后模式的警报将被关闭。',
    'Are you sure you want to delete this pattern?': '确定要删除此模式吗？',
    'Delete all alerts associated with the pattern': '删除与此模式关联的所有警报',
    'Alerts will not be accessible, not appear in overview counts and will not be recoverable.':
      '警报将无法访问，不再计入概览数量，且无法恢复。',
    'Close alerts associated with the pattern as resolved': '将与此模式关联的警报关闭为已解决',
    'Alerts will be accessible and appear in overview counts. You will no longer have the option to delete those alerts.':
      '警报仍可访问并计入概览数量。你将无法再删除这些警报。',
    'Yes, delete this pattern': '是，删除此模式',

    'Push protection is disabled.': '推送保护已禁用。',
    'custom pattern from all repositories with GitHub Advanced Security enabled. If this pattern created alerts, choose whether to delete or close them.':
      '自定义模式，它将从所有已启用 GitHub 高级安全的存储库中移除。如果此模式创建过警报，请选择删除还是关闭这些警报。',
    'Dry run successfully cancelled.': '已成功取消试运行。',
    'Dry run cancelled': '试运行已取消',

    'This regular expression matches URLs that start with either "http://" or "https://". It looks for any characters that are not whitespace (using [^\\s]*) after the protocol but requires that the string "CompanyXYZ" appears somewhere in the URL before any additional non-whitespace characters follow. It effectively captures the desired pattern for valid URLs containing the specified word.':
      '此正则表达式匹配以“http://”或“https://”开头的网址。协议之后通过 [^\\s]* 匹配非空白字符，并要求网址中包含“CompanyXYZ”，其后还可以有其他非空白字符，从而匹配包含该词的有效网址。',
    'Delete pattern': '删除模式',

    'This regular expression matches URLs that start with either "http://" or "https://". It includes the term "CompanyXYZ" anywhere in the URL by allowing any character except whitespace characters before and after "CompanyXYZ".':
      '此正则表达式匹配以“http://”或“https://”开头的网址。它允许“CompanyXYZ”前后出现空白字符以外的任意字符，因此网址中任意位置都可以包含“CompanyXYZ”。',
    'This regular expression matches URLs that start with either "http://" or "https://". It looks for any characters that are not whitespace (using [^\\\\s]*) after the protocol but requires that the string "CompanyXYZ" appears somewhere in the URL before any additional non-whitespace characters follow. It effectively captures the desired pattern for valid URLs containing the specified word.':
      '此正则表达式匹配以“http://”或“https://”开头的网址。协议之后通过 [^\\\\s]* 匹配非空白字符，并要求网址中包含“CompanyXYZ”，其后还可以有其他非空白字符，从而匹配包含该词的有效网址。',
    'This regular expression matches URLs that start with either "http://" or "https://". It then continues with any characters that are not spaces (indicated by [^ ]*), ensuring that the URL includes the substring "CompanyXYZ" somewhere in its path or query. The expression allows for any characters to follow, ensuring it captures the full URL until a space is encountered.':
      '此正则表达式匹配以“http://”或“https://”开头的网址，之后通过 [^ ]* 匹配空格以外的任意字符，并确保路径或查询中包含“CompanyXYZ”。后续可以包含任意字符，直到遇到空格为止，以匹配完整网址。',
    'This regular expression matches URLs that start with either "http" or "https". The "s?" allows for the optional "s" in "https". The "://"" follows, indicating the start of a URL. The "[^ \\n]*" portion matches any characters except spaces and new lines, allowing any valid characters in the URL up until it encounters "CompanyXYZ". After "CompanyXYZ", it again matches any characters except spaces and new lines, allowing for the rest of the URL to be captured.':
      '此正则表达式匹配以“http”或“https”开头的网址。“s?”表示“https”中的“s”可选，随后是标示网址开头的“://”。“[^ \\n]*”匹配空格和换行符以外的任意字符，直到遇到“CompanyXYZ”；其后再次匹配空格和换行符以外的任意字符，以包含网址的剩余部分。',

    Results: '结果',
    'Use result': '使用此结果',
    'Dry run': '试运行',
    'Total matches': '匹配总数',
    'Expecting something? Try changing your secret format': '未得到预期结果？请尝试更改机密格式',
    'Discard this pattern': '丢弃此模式',
    'Once you discard this pattern, dry run results will be lost.': '丢弃此模式后，试运行结果将丢失。',
    'Discard pattern': '丢弃模式',
    'Publish changes': '发布更改',
    'Dry run results are only from repositories that you have access to. There may be additional detections in other repositories.':
      '试运行结果仅来自你有权访问的存储库。其他存储库中可能还检测到了更多匹配项。',
    'Publishing will scan all repositories with secret scanning enabled and alert all related users. Broad patterns may cause significant noise.':
      '发布后，将扫描所有已启用机密扫描的存储库，并向所有相关用户发送警报。过于宽泛的模式可能产生大量干扰。',

    'Dry run queued': '试运行已加入队列',
    'Update pattern': '更新模式',
    'No dry runs queued': '没有排队中的试运行',
    'Nothing to display yet. Queue a dry run to see results': '暂无内容可显示。将试运行加入队列以查看结果',
    'Delete this pattern': '删除此模式',
    'Once you delete this pattern, it will stop scanning repositories.': '删除此模式后，将停止使用它扫描存储库。',
    'Unpublish this pattern?': '取消发布此模式？',
    "A dry run unpublishes this pattern. Until you publish it again, push protection won't block its matches and secret scanning won't surface its alerts.":
      '试运行会取消发布此模式。重新发布前，推送保护不会阻止匹配项，机密扫描也不会显示相关警报。',
    'Unpublish and dry run': '取消发布并试运行',
    "Pattern saved. The dry run is in progress, you'll get an email when results are available.":
      '模式已保存。试运行正在进行，结果可用时会通过电子邮件通知你。',
    'Cancel dry run': '取消试运行',
    'Cancelling...': '正在取消...',
    'New custom pattern': '新建自定义模式',
    'Pattern name *': '模式名称 *',
    'Pattern name': '模式名称',
    'A distinctive name for the pattern': '便于识别此模式的名称',
    'This cannot be edited after saving.': '保存后无法编辑。',
    'Secret format (specified as a regular expression) *': '机密格式（使用正则表达式指定）*',
    'Secret format (specified as a regular expression)': '机密格式（使用正则表达式指定）',
    'The pattern for the secret, specified as a regular expression.': '使用正则表达式指定的机密模式。',
    'Learn more about defining custom patterns.': '详细了解如何定义自定义模式。',
    'Less options': '收起选项',
    'Before secret': '机密之前',
    'After secret': '机密之后',
    'Additional match requirements': '附加匹配要求',
    'Add extra patterns that detected secrets must or must not match, e.g. "[a-z]" would ensure any detected secrets contain at least one lowercase character.':
      '添加检测到的机密必须匹配或不得匹配的模式。例如，使用“[a-z]”可确保检测到的机密至少包含一个小写字母。',
    'Add requirement': '添加要求',
    'Test string *': '测试字符串 *',
    'Test string': '测试字符串',
    'Provide a sample test string to make sure your configuration matches the patterns you expect.':
      '提供示例测试字符串，确认配置能按预期匹配模式。',
    'Patterns must be published to be included in push protection. Enable push protection for this pattern under':
      '模式必须先发布才能用于推送保护。要为此模式启用推送保护，请前往',
    'Pattern configurations.': '模式配置。',
    'Additional secret format': '附加机密格式',
    'Generate with AI': '使用 AI 生成',
    'Generate with Al': '使用 AI 生成',
    'Generate regular expression': '生成正则表达式',
    'I want a regular expression that *': '我需要一个能实现以下功能的正则表达式 *',
    'I want a regular expression that': '我需要一个能实现以下功能的正则表达式',
    'finds a valid URL that starts with http or https and contains the word CompanyXYZ':
      '查找以 http 或 https 开头且包含单词 CompanyXYZ 的有效网址',
    'Examples of what I am looking for': '我想要匹配的示例',
    'This AI-powered feature may produce inaccurate results. Double-check the expressions generated and make any necessary adjustments.':
      '此 AI 功能可能会产生不准确的结果。请仔细检查生成的表达式，并根据需要进行调整。',
    'Generate suggestions': '生成建议',
    'Field cannot be blank': '字段不能为空',
    'No expressions were generated. Please retry with a different description.': '未生成任何表达式。请换一种描述重试。',
    'Learn more about defining custom patterns': '详细了解如何定义自定义模式',
    'Save and dry run': '保存并试运行',
    '- No matches': '－ 无匹配项',
    '- Finding matches..': '正在查找匹配项…',
    'Alert insights': '警报分析',
    'to learn more about its performance.': '以了解其表现。'
  },
  inline: [
    [
      'Publishing will scan all repositories with secret scanning enabled and alert {} related users. Broad patterns may cause significant noise.',
      '发布后，将扫描所有已启用机密扫描的存储库，并向{}相关用户发送警报。过于宽泛的模式可能产生大量干扰。'
    ]
  ],
  contextual: [
    ['#custom-pattern-form-frame p.color-fg-muted.f5 > b, .js-custom-secret-scanning-pattern-form p.color-fg-muted.f5 > b', { all: '所有' }]
  ],
  regexp: [
    [/^(\d[\d,]*) patterns?$/, '$1 个模式'],

    [/^-\s*(\d[\d,]*) match(?:es)?$/, '－ $1 个匹配项'],
    [/^(.{1,100}) custom pattern$/, '$1 自定义模式']
  ]
} satisfies PageDictionary

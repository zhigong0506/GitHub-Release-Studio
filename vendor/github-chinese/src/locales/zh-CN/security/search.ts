import type { PageDictionary } from '../../../core/types'

const qualifiers: Readonly<Record<string, string>> = {
  'branch:': '分支：',
  'pr:': '拉取请求：',
  'ref:': '引用：',
  'path:': '路径：',
  'language:': '语言：',
  'ecosystem:': '生态系统：',
  'package:': '软件包：',
  'is:': '状态：',
  'tool:': '工具：',
  'rule:': '规则：',
  'tag:': '标签：',
  'autofilter:': '自动筛选：',
  'has:': '包含：',
  'no:': '不含：',
  'secret-type:': '机密类型：',
  'provider:': '提供程序：',
  'resolution:': '解决方式：',
  'sort:': '排序：',
  'team:': '团队：',
  'topic:': '主题：',
  'repo:': '存储库：',
  'assignee:': '受理人：',
  'campaign:': '活动：',
  'results:': '结果：',
  'validity:': '有效性：',
  'bypassed:': '已绕过：',
  'location:': '位置：',
  'artifact-registry:': '构件注册表：',
  'artifact-registry-url:': '构件注册表 URL：',
  'runtime-risk:': '运行时风险：',
  'severity:': '严重性：'
}
const descriptions: Readonly<Record<string, string>> = {
  'filter by open/closed state': '按未解决或已关闭状态筛选',
  'filter by tool': '按工具筛选',
  'filter by branch name': '按分支名称筛选',
  'filter by pr number': '按拉取请求编号筛选',
  'filter by ref (e.g. branches/tags)': '按引用筛选（如分支或标签）',
  'filter by rule': '按规则筛选',
  'filter by rule tag': '按规则标签筛选',
  'filter by severity': '按严重性筛选',
  'sort by': '排序方式',
  'only show alerts in application code': '仅显示应用程序代码中的警报',
  'filter by closure reason': '按关闭原因筛选',
  'filter by file path (e.g. lib/crypto or *_test.js)': '按文件路径筛选（如 lib/crypto 或 *_test.js）',
  'filter by language': '按语言筛选',
  'filter by assignee': '按受理人筛选',
  'filter by presence of a property': '按属性是否存在筛选',
  'filter by absence of a property': '按缺少的属性筛选',
  'critical, high, moderate, low': '严重、高、中、低',
  'filter by package name': '按软件包名称筛选',
  'newest, oldest, severity': '最新、最早、严重性',
  'All dismissed': '所有已消除',
  'False positive': '误报',
  'Used in tests': '用于测试',
  "Won't fix": '不予修复',
  Mitigated: '已缓解',
  Fixed: '已修复',
  'assignee, metadata presence': '受理人、元数据是否存在',
  assignee: '受理人',
  team: '团队',
  'repo-topic': '存储库主题',
  username: '用户名',
  'filter by team name': '按团队名称筛选',
  'filter by repository topic': '按存储库主题筛选',
  'flter by repository topic': '按存储库主题筛选',
  'filter by artifact registry': '按构件注册表筛选',
  'filter by artifact registry URL': '按构件注册表 URL 筛选',
  'filter by runtime risk level': '按运行时风险级别筛选',
  'open, closed, publicly-leaked, multi-repository':
    '未解决 (open)、已关闭 (closed)、已公开泄露 (publicly-leaked)、多个存储库 (multi-repository)',
  'provider-pattern, custom-pattern': '提供程序模式 (provider-pattern)、自定义模式 (custom-pattern)',
  'revoked, false-positive, used-in-tests, wont-fix, pattern-edited, pattern-deleted, hidden-by-config':
    '已撤销 (revoked)、误报 (false-positive)、用于测试 (used-in-tests)、不予修复 (wont-fix)、模式已编辑 (pattern-edited)、模式已删除 (pattern-deleted)、被配置隐藏 (hidden-by-config)',
  'created-desc, created-asc, updated-desc, updated-asc':
    '创建时间降序 (created-desc)、创建时间升序 (created-asc)、更新时间降序 (updated-desc)、更新时间升序 (updated-asc)',
  'open, closed, none': '进行中 (open)、已关闭 (closed)、无 (none)',
  'default, generic': '默认 (default)、通用 (generic)',
  'active, inactive, unknown': '有效 (active)、无效 (inactive)、未知 (unknown)',
  'true, false': '是 (true)、否 (false)',
  'repository, commit-metadata, commit-comments, issues, pull-requests, discussions, wiki, actions-logs':
    '存储库 (repository)、提交元数据 (commit-metadata)、提交评论 (commit-comments)、议题 (issues)、拉取请求 (pull-requests)、讨论 (discussions)、Wiki (wiki)、操作日志 (actions-logs)'
}
const values: Readonly<Record<string, string>> = {
  'tool:"AI Scan"': '工具：“AI 扫描”',
  'tool:"Al Scan"': '工具：“AI 扫描”',
  'has:deployment': '包含：部署',
  'severity:critical': '严重性：严重',
  'severity:high': '严重性：高',
  'severity:moderate': '严重性：中',
  'severity:low': '严重性：低',
  'sort:newest': '排序：最新',
  'sort:oldest': '排序：最早',
  'sort:severity': '排序：严重性',
  'sort:created-asc:': '排序：创建时间升序',
  'sort:updated-asc:': '排序：更新时间升序',
  'is:open': '状态：未解决',
  'is:closed': '状态：已关闭',
  'is:publicly-leaked': '状态：已公开泄露',
  'is:multi-repository': '状态：多个存储库',
  'has:assignee': '包含：受理人',
  'has:tracking': '包含：跟踪议题',
  'has:owner-email': '包含：所有者邮箱',
  'has:owner-id': '包含：所有者 ID',
  'has:owner-name': '包含：所有者名称',
  'has:secret-id': '包含：机密 ID',
  'has:secret-name': '包含：机密名称',
  'has:secret-issued-date': '包含：机密颁发日期',
  'has:secret-expiration-date': '包含：机密到期日期',
  'has:organization-name': '包含：组织名称',
  'has:organization-id': '包含：组织 ID',
  'has:last-used-date': '包含：上次使用日期',
  'no:assignee': '不含：受理人',
  'no:tracking': '不含：跟踪议题',
  'secret-type:provider-pattern': '机密类型：提供程序模式',
  'secret-type:custom-pattern': '机密类型：自定义模式',
  'resolution:dismissed': '解决方式：已消除',
  'resolution:revoked': '解决方式：已撤销',
  'resolution:false-positive': '解决方式：误报',
  'resolution:used-in-tests': '解决方式：用于测试',
  'resolution:wont-fix': '解决方式：不予修复',
  'resolution:mitigated': '解决方式：已缓解',
  'resolution:fixed': '解决方式：已修复',
  'resolution:pattern-edited': '解决方式：模式已编辑',
  'resolution:pattern-deleted': '解决方式：模式已删除',
  'resolution:hidden-by-config': '解决方式：被配置隐藏',
  'sort:created-desc': '排序：创建时间降序',
  'sort:created-asc': '排序：创建时间升序',
  'sort:updated-desc': '排序：更新时间降序',
  'sort:updated-asc': '排序：更新时间升序',
  'campaign:open': '活动：进行中',
  'campaign:closed': '活动：已关闭',
  'campaign:none': '活动：无',
  'results:default': '结果：默认',
  'results:generic': '结果：通用',
  'validity:active': '有效性：有效',
  'validity:inactive': '有效性：无效',
  'validity:unknown': '有效性：未知',
  'bypassed:true': '已绕过：是',
  'bypassed:false': '已绕过：否',
  'location:repository': '位置：存储库',
  'location:commit-metadata': '位置：提交元数据',
  'location:commit-comments': '位置：提交评论',
  'location:issues': '位置：议题',
  'location:pull-requests': '位置：拉取请求',
  'location:discussions': '位置：讨论',
  'location:wiki': '位置：Wiki',
  'location:actions-logs': '位置：操作日志',
  'autofilter:true': '自动筛选：是',
  'autofilter:false': '自动筛选：否',
  'severity:error': '严重性：错误',
  'severity:warning': '严重性：警告',
  'severity:note': '严重性：提示',
  'severity:medium': '严重性：中',
  'artifact-registry:jfrog-artifactory': '构件注册表：JFrog Artifactory',
  'runtime-risk:critical-resource': '运行时风险：关键资源',
  'runtime-risk:internet-exposed': '运行时风险：暴露于互联网',
  'runtime-risk:sensitive-data': '运行时风险：敏感数据',
  'runtime-risk:lateral-movement': '运行时风险：横向移动'
}
const option =
  '.js-navigation-item[role="option"][data-value]:is([data-action*="code-scanning-alert-filter#"], [data-action*="secret-scanning-filter#"], [data-action*="repository-advisories-filter#"])'
function dynamicValue(source: string): string | undefined {
  const match = /^(tool|branch|rule|tag|language|ecosystem):(\S.*)$/.exec(source)
  if (!match) return undefined
  return qualifiers[match[1] + ':']! + (match[1] === 'tool' && ['"AI Scan"', '"Al Scan"'].includes(match[2]!) ? '“AI 扫描”' : match[2])
}

/** 只改建议中的显示文字与读屏名称，不改 data-value、输入或自定义查询值。 */
export default {
  contextual: [
    [option + ' > .text-bold', { ...qualifiers, ...values }],
    [option + ' > .autocomplete-text-qualifier', descriptions]
  ],
  regexp: [
    [/^assignee:([a-zA-Z0-9][a-zA-Z0-9-]{0,38})$/, '受理人：$1'],
    [/^props\.([^:\s]{1,100}):([^\r\n]{0,100})$/, '属性 $1：$2']
  ],
  attributeRules: [
    [option, 'aria-label', /^assignee:([a-zA-Z0-9][a-zA-Z0-9-]{0,38})(?: undefined)?$/, '受理人：$1'],
    [option, 'aria-label', /^props\.([^:\s]{1,100}):([^\r\n]{0,100})$/, '属性 $1：$2'],
    [
      option,
      'aria-label',
      /^(.+?)(?: undefined)?$/,
      (_, source: string) => {
        const dynamic = dynamicValue(source)
        if (dynamic !== undefined) return dynamic
        if (Object.hasOwn(values, source)) return values[source]
        if (Object.hasOwn(qualifiers, source)) return qualifiers[source]
        const valueWithDescription = /^(\S+:\S+) (.+)$/.exec(source)
        if (
          valueWithDescription &&
          Object.hasOwn(values, valueWithDescription[1]!) &&
          Object.hasOwn(descriptions, valueWithDescription[2]!)
        ) {
          return values[valueWithDescription[1]!]! + '，' + descriptions[valueWithDescription[2]!]!
        }
        const split = /^(\S+:) (.+)$/.exec(source)
        if (!split || !Object.hasOwn(qualifiers, split[1]!)) return undefined
        return qualifiers[split[1]!]! + (Object.hasOwn(descriptions, split[2]!) ? descriptions[split[2]!]! : split[2]!)
      }
    ]
  ]
} satisfies PageDictionary

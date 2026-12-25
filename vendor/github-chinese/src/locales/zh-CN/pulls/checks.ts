import type { PageDictionary } from '../../../core/types'
import { TRIGGER_EVENTS } from '../actions/format'
import { duration, DURATION_SOURCE } from './mergebox'

/** 检查 / 作业状态图标的无障碍名称：This check passed、This job was skipped */
const CHECK_RESULT: Readonly<Record<string, string>> = {
  passed: '已通过',
  succeeded: '已成功',
  failed: '失败',
  'was skipped': '已跳过',
  'was cancelled': '已取消',
  'was canceled': '已取消',
  'was neutral': '结果为中性',
  'timed out': '已超时',
  'requires action': '需要操作',
  'is in progress': '正在进行',
  'is queued': '已排队',
  // Pending（检查）→ 挂起；整句作“处于挂起状态”（与合并框的必需检查状态一致）
  'is pending': '处于挂起状态',
  'is waiting': '正在等待',
  'is stale': '已过时',
  'had a startup failure': '启动失败'
}

const CHECK_RESULT_SOURCE = Object.keys(CHECK_RESULT).join('|')

const CHECK_SUBJECT: Readonly<Record<string, string>> = { check: '此检查', job: '此作业' }

/** 注释计数：3 errors / 1 warning / 2 notices */
const ANNOTATION_UNIT: Readonly<Record<string, string>> = {
  error: '个错误',
  errors: '个错误',
  warning: '个警告',
  warnings: '个警告',
  notice: '个提示',
  notices: '个提示'
}

const ANNOTATION_PART = '\\d+ (?:error|warning|notice)s?'

/**
 * 2 errors and 6 notices → 2 个错误和 6 个提示；1 error, 2 warnings, and 3 notices → 1 个错误、2 个警告和 3 个提示。
 * 原文只有 and 时不加标点，与 actions 词典的注释计数同译
 */
function annotationCounts(text: string): string {
  const items = [...text.matchAll(/(\d+) ((?:error|warning|notice)s?)/g)].map(
    ([, count, unit]) => `${count} ${ANNOTATION_UNIT[unit!] ?? unit}`
  )
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join('、')}和 ${items.at(-1)}`
}

/**
 * “检查”标签页：检查套件列表、检查运行详细信息（状态、耗时、详细信息链接）、作业日志工具栏、注释、重新运行。
 * 作业日志的通用文字（Search logs、Set up job 等）由 actions 词典的 static 收录；
 * 这里补充 actions 词典放在 scoped、在拉取请求页不生效的短词。
 * 套件名、检查名、工作流名是用户内容；仅按用户明确要求精确翻译固定安全检查名称。
 */
export default {
  static: {
    'Code scanning results': '代码扫描结果',
    'Check suites': '检查套件',
    'Check run summary': '检查运行摘要',
    'Select a check to view from the sidebar': '从侧栏选择要查看的检查',
    'Workflow runs completed with no jobs': '工作流运行已完成且没有作业',
    'Re-running checks...': '正在重新运行检查...',
    'Re-running checks…': '正在重新运行检查…',
    'This check run has no output.': '此检查运行没有输出。'
  },
  scoped: {
    // 用户明确指定的第三方检查名称；其他自定义检查名保持原文。
    'Cursor Security Agent: Security Reviewer': 'Cursor 安全智能体：安全审查者',
    'GitHub Advanced Security': 'GitHub 高级安全',
    'GitHub Advanced Security / CodeQL': 'GitHub 高级安全 / CodeQL',
    'GitHub Advanced Security / Trivy': 'GitHub 高级安全 / Trivy',
    'GitHub Advanced Security / zizmor': 'GitHub 高级安全 / zizmor',
    'View all branch alerts.': '查看所有分支警报。',
    'View all branch alerts': '查看所有分支警报',
    'No secrets detected': '未检测到机密',
    'Included in': '包含于',
    'Cannot update this protected ref.': '无法更新此受保护的引用。',
    'All CLA requirements met.': '已满足所有 CLA 要求。',
    'on:': '针对：',
    // 运行状态（小写）
    queued: '已排队',
    'in progress': '正在进行',
    requested: '已请求',
    waiting: '等待中',
    pending: '挂起',
    // 检查运行头部、作业标题后接时间：completed <时间> in 30s、succeeded <时间> in 1m 41s（与 actions 词典同译）
    completed: '完成于',
    succeeded: '成功于',
    failed: '失败于',
    cancelled: '取消于',
    // 重新运行
    'Re-run': '重新运行',
    'Re-run checks': '重新运行检查',
    'Re-run all checks': '重新运行所有检查',
    'Re-run failed checks': '重新运行失败的检查',
    'Re-run all jobs': '重新运行所有作业',
    'Re-run failed jobs': '重新运行失败的作业',
    'Re-run jobs': '重新运行作业',
    // 运行详细信息与作业日志
    Summary: '摘要',
    Jobs: '作业',
    'Run details': '运行详细信息',
    Usage: '使用情况',
    'Workflow file': '工作流文件',
    Annotations: '注释',
    'Set up job': '设置作业',
    'Complete job': '完成作业',
    'Search logs': '搜索日志',
    'View raw logs': '查看原始日志',
    'Show timestamps': '显示时间戳',
    'Go to next result': '转到下一个结果',
    'Go to previous result': '转到上一个结果'
  },
  contextual: [
    // 检查结果说明，前方成功耗时由独立子节点呈现；自定义检查名称不在此区域。
    [
      '[class*="titleDescription__"]',
      {
        // Vercel 的结果说明与分隔符、成功图标可能共用同一个文本节点。
        '— Deployment has completed': '— 部署已完成',
        '— No unresolved feedback': '— 没有未解决的反馈',
        '✅ No unresolved feedback': '✅ 没有未解决的反馈',
        '— ✅ No unresolved feedback': '— ✅ 没有未解决的反馈',
        'No dependency changes': '没有依赖项更改',
        '— No dependency changes': '— 没有依赖项更改',
        'Not Found': '未找到',
        '— Not Found': '— 未找到',
        Finished: '已完成',
        '— Finished': '— 已完成',
        'Review paused': '审查已暂停',
        '— Review paused': '— 审查已暂停',
        '— Waiting to run this check...': '— 正在等待运行此检查...',
        '— Waiting to run this check…': '— 正在等待运行此检查…',
        'Read the Docs build succeeded!': 'Read the Docs 构建成功！',
        '— Read the Docs build succeeded!': '— Read the Docs 构建成功！',
        'Project Report: Success': '项目报告：成功',
        '— Project Report: Success': '— 项目报告：成功',
        '— Completed successfully': '— 已成功完成',
        '— ✅ Completed successfully': '— ✅ 已成功完成'
      }
    ],
    // 原生操作失败横幅的服务器错误，不把同名的用户标题或检查名称当作界面文字。
    ['[role="alert"]:has([data-banner-title])', { 'Not Found': '未找到' }]
  ],
  inline: [
    [
      /^\{\}: Code scanning cannot determine the alerts introduced by this pull request, because (\d+) configurations? present on\{\}(?:was|were) not found:$/,
      '{}：代码扫描无法确定此拉取请求引入的警报，因为未找到 {} 上存在的 $1 个配置：'
    ],
    ['Actions workflow ({})', '操作工作流（{}）'],
    // CodeQL 检查摘要的前导状态 span 即使为空也保留；不截取任意工具日志。
    [/^\{\}— (\d+) configurations? not found$/, '{} — 未找到 $1 个配置']
  ],
  regexp: [
    // 第三方检查的固定结果模板；数量、用户名、PR 编号及平台标识保留。
    [
      /^(— )?Package: added (\d[\d,]*), removed (\d[\d,]*), changed (\d[\d,]*) — Rebuild: linux (\d[\d,]*), darwin (\d[\d,]*)$/,
      (_, prefix, added, removed, changed, linux, darwin) =>
        `${prefix}软件包：新增 ${added}，移除 ${removed}，更改 ${changed} — 重新构建：linux ${linux}，darwin ${darwin}`
    ],
    [/^(— )?Found (\d[\d,]*) merged PRs? by ([A-Za-z0-9-]+(?:\[bot\])?)\.$/, '$1找到 $3 的 $2 个已合并拉取请求。'],
    [/^(— )?Pull Request #(\d+) Alerts: Skipped$/, '$1拉取请求 #$2 警报：已跳过'],
    // VS Code 检查的固定输出标题；批准数量由检查服务动态提供。
    [
      /^(— )?Awaiting approvals \((\d+)\/(\d+)\)$/,
      (_, prefix, received, required) => `${prefix || ''}正在等待批准（${received}/${required}）`
    ],
    [/^Attested by @([\w-]+(?:\[bot\])?) \(Entra sign-in\)$/, '由 @$1 证明（Entra 登录）'],
    [/^on: (dynamic|pull_request(?:_target)?|push)$/, (_, event) => `针对：${TRIGGER_EVENTS[event.replaceAll('_', ' ')]}`],
    [/^(\d+) errors? \/ (\d+) warnings?$/, '$1 个错误 / $2 个警告'],
    // 第三方检查的作业名是用户内容，只翻译后缀状态。
    [/^(.+) succeeded( with issues)?$/, (_, name, warnings) => `${name} 已成功${warnings ? '但存在问题' : ''}`],
    // 检查摘要也可能不包含前导状态槽位，保留原文的破折号。
    [/^(— )?(\d+) configurations? not found$/, (_, prefix, count) => `${prefix ?? ''}未找到 ${count} 个配置`],
    [
      new RegExp(`^This (check|job) (${CHECK_RESULT_SOURCE})$`),
      (_, subject, result) => `${CHECK_SUBJECT[subject] ?? subject}${CHECK_RESULT[result] ?? result}`
    ],
    // 耗时：completed 9 minutes ago in 30s
    [new RegExp(`^in (${DURATION_SOURCE})$`), (_, time) => `用时 ${duration(time)}`],
    // 第三方检查的详细信息链接
    [/^View more details on (.+)$/, '在 $1 上查看更多详细信息'],
    // 注释计数：3 errors、2 errors and 6 notices
    [new RegExp(`^${ANNOTATION_PART}(?:(?:,| and|, and) ${ANNOTATION_PART}){0,2}$`), (match: string) => annotationCounts(match)],
    // 注释内容（GitHub 生成，与 actions 词典同译；原文只有句号，不加逗号）
    [/^Process completed with exit code (-?\d+)\.$/, '进程以退出代码 $1 完成。']
  ]
} satisfies PageDictionary

import type { PageDictionary } from '../../../core/types'

/** 工作流编辑器的官方指南，仅处理说明，代码示例仍由引擎忽略。 */
export default {
  static: { 'Help panel navigation': '帮助面板导航' },
  inline: [
    ['Set your workflow to run on push events to the {} and {} branches', '将工作流设为在向 {} 和 {} 分支推送时运行'],
    ['Set your workflow to run on {} events that target the {} branch', '将工作流设为在发生 {} 事件且目标为 {} 分支时运行']
  ],
  contextual: [
    [
      '[data-testid="editor-side-panel"] > .markdown-body[class*="ServerSideDocumentation-"][class*="VerifiedHTMLBox"]',
      {
        'Getting started with a workflow': '工作流入门',
        'To help you get started, this guide shows you some basic examples. For the full GitHub Actions documentation on workflows, see "':
          '本指南通过一些基本示例帮助你入门。完整的 GitHub 操作工作流文档请参阅“',
        'Configuring workflows': '配置工作流',
        '."': '。”',
        'Customizing when workflow runs are triggered': '自定义工作流运行的触发时机',
        'Set your workflow to run on push events to the': '将工作流设为在向',
        and: '和',
        branches: '分支推送时运行',
        'Set your workflow to run on': '将工作流设为在发生',
        'events that target the': '事件且目标为',
        branch: '分支时运行',
        'Set your workflow to run every day of the week from Monday to Friday at 2:00 UTC': '将工作流设为在每周一至周五的 UTC 2:00 运行',
        'For more information, see "': '更多信息请参阅“',
        'Events that trigger workflows': '触发工作流的事件',
        'Manually running a workflow': '手动运行工作流',
        'To manually run a workflow, you can configure your workflow to use the': '要手动运行工作流，可以将工作流配置为使用',
        'event. This enables a "Run workflow" button on the Actions tab.': '事件。这会在“操作”选项卡中启用“运行工作流”按钮。',
        'Running your jobs on different operating systems': '在不同操作系统上运行作业',
        'GitHub Actions provides hosted runners for Linux, Windows, and macOS.': 'GitHub 操作为 Linux、Windows 和 macOS 提供托管运行器。',
        'To set the operating system for your job, specify the operating system using': '要为作业设置操作系统，请使用以下字段指定',
        'The available virtual machine types are:': '可用的虚拟机类型包括：',
        ', or': '，或',
        'Virtual environments for GitHub Actions': 'GitHub 操作的虚拟环境',
        'Using an action': '使用操作',
        'Actions are reusable units of code that can be built and distributed by anyone on GitHub. You can find a variety of actions in':
          '操作是可重用的代码单元，任何人都可以在 GitHub 上构建和分发。你可以在以下位置找到各种操作',
        ', and also in the official': '，以及官方的',
        'Actions repository': '操作存储库',
        'To use an action, you must specify the repository that contains the action. We also recommend that you specify a Git tag to ensure you are using a released version of the action.':
          '要使用操作，必须指定包含该操作的存储库。我们还建议指定 Git 标签，以确保使用该操作的已发布版本。',
        'Workflow syntax for GitHub Actions': 'GitHub 操作的工作流语法',
        'Running a command': '运行命令',
        "You can run commands on the job's virtual machine.": '你可以在作业的虚拟机上运行命令。',
        'Running a job across a matrix of operating systems and runtime versions': '使用操作系统和运行时版本矩阵运行作业',
        'You can automatically run a job across a set of different values, such as different versions of code libraries or operating systems.':
          '你可以针对一组不同的值自动运行作业，例如代码库或操作系统的不同版本。',
        'For example, this job uses a matrix strategy to run across 3 versions of Node and 3 operating systems:':
          '例如，此作业使用矩阵策略在 3 个 Node 版本和 3 个操作系统上运行：',
        'Running steps or jobs conditionally': '按条件运行步骤或作业',
        'GitHub Actions supports conditions on steps and jobs using data present in your workflow context.':
          'GitHub 操作支持使用工作流上下文中的数据为步骤和作业设置条件。',
        'For example, to run a step only as part of a push and not in a pull_request, you can specify a condition in the':
          '例如，要仅在 push 而非 pull_request 中运行某个步骤，可以在以下字段中指定条件',
        'property based on the event name:': '根据事件名称判断：',
        'Contexts and expression syntax for GitHub Actions': 'GitHub 操作的上下文和表达式语法'
      }
    ]
  ]
} satisfies PageDictionary

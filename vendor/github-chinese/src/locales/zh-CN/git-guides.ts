import type { PageDictionary } from '../../core/types'

/** Git 指南系列页面的双语词典，正文只在 /git-guides 路径下生效。 */
export default {
  scoped: {
    'Git Guide': 'Git 指南',
    'Install Git': '安装 Git',
    'Git Init': 'Git 初始化',
    'Git Clone': 'Git 克隆',
    'Git Add': 'Git 添加',
    'Git Commit': 'Git 提交',
    'Git Remote': 'Git 远程仓库',
    'Git Status': 'Git 状态',
    'Git Pull': 'Git 拉取',
    'Git Push': 'Git 推送',
    'Git Guides': 'Git 指南',
    'Git Guides - install git': 'Git 指南 - 安装 Git'
  },
  regexp: [[/^Git Guides - (git (?:init|clone|add|commit|remote|status|pull|push))$/, 'Git 指南 - $1']],
  inline: [
    ['You can see all of the options with {} in {}.', '若要查看 {} 的所有选项，请参阅 {}。'],
    ['You can see all of the many options with {} in {}.', '若要查看 {} 的所有选项，请参阅 {}。'],
    ['Git packages are available using {}.', '可通过 {} 安装 Git 软件包。'],
    ['open source as a part of the {} repository', '作为 {} 仓库的一部分以开源方式提供'],
    [
      "{}: Always a good idea, this command shows you what branch you're on, what files are in the working or staging directory, and any other important information.",
      '{}：随时执行都是好习惯。此命令会显示当前所在分支、工作目录或暂存区中的文件，以及其他重要信息。'
    ],
    [
      '{}: This shows the existing branches in your local repository. You can also use {} to create a branch from your current location, or {} to see all branches, both the local ones on your machine, and the remote tracking branches stored from the last {} or {} from the remote.',
      '{}：显示本地仓库中的现有分支。你也可以使用 {} 从当前位置创建分支，或使用 {} 查看所有分支，包括电脑上的本地分支，以及上次从远程执行 {} 或 {} 时保存的远程跟踪分支。'
    ],
    ['{}: Switches to the specified branch and updates the working directory.', '{}：切换至指定分支并更新工作目录。'],
    [
      '{}: Snapshots the file in preparation for versioning, adding it to the staging area.',
      '{}：为文件建立快照以准备进行版本控制，并将它加入暂存区。'
    ],
    ['{}: Records file snapshots permanently in the version history.', '{}：将文件快照永久记录在版本历史中。'],
    [
      '{}: Updates your current local working branch with all new commits from the corresponding remote branch on GitHub. {} is a combination of {} and {}.',
      '{}：使用 GitHub 上对应远程分支的所有新提交更新当前的本地工作分支。{} 结合了 {} 和 {}。'
    ],
    ['{}: Uploads all local branch commits to the remote.', '{}：将本地分支的所有提交上传至远程。'],
    ['{}: Browse and inspect the evolution of project files.', '{}：浏览并检视项目文件的演变历程。'],
    ['{}: Show the associated remote repositories and their stored name, like {}.', '{}：显示关联的远程仓库及其保存名称，例如 {}。'],
    ["By default, {} only pushes the branch that you've currently checked out to.", '根据默认，{} 只会推送当前已检出的分支。'],
    ['Merge into {}', '合并到 {}'],
    [
      'Open the windows command prompt (or {} if you selected not to use the standard Git Windows Command Prompt during the Git installation).',
      '打开 Windows 命令提示符（如果安装 Git 时选择不使用标准命令提示符，则打开 {}）。'
    ],
    [
      "Most versions of MacOS will already have {} installed, and you can activate it through the terminal with {}. However, if you don't have Git installed for whatever reason, you can install the latest version of Git using one of several popular methods as listed below:",
      '大多数版本的 macOS 都已安装 {}，你可以在终端中执行 {} 来启用它。如果因故尚未安装 Git，可以使用下列几种常见方法安装最新版本：'
    ],
    ['Open the command prompt "terminal" and type {} to verify Git was installed.', '开启命令提示符「终端」，输入 {} 以确认 Git 已安装。'],
    ['Open up a terminal window and install Git using the following command: {}.', '开启终端窗口，并使用以下命令安装 Git：{}。'],
    [
      'Once the command output has been completed, you can verify the installation by typing: {}.',
      '命令执行完毕后，输入 {} 即可确认安装结果。'
    ],
    [
      'You can install {} on Linux through the package management tool that comes with your distribution.',
      '你可以通过 Linux 发行版内建的软件包管理工具安装 {}。'
    ],
    [
      "It's a good idea to make sure you're running the latest version. To do so, Navigate to your command prompt shell and run the following command to make sure everything is up-to-date: {}.",
      '建议确认自己使用的是最新版本。请开启命令行 Shell，并执行以下命令确保所有软件包信息皆为最新：{}。'
    ],
    ['To install Git, run the following command: {}.', '若要安装 Git，请执行以下命令：{}。'],
    [
      'To install Git, navigate to your command prompt shell and run the following command: {}.',
      '若要安装 Git，请开启命令行 Shell 并执行以下命令：{}。'
    ],
    ['{} turns any directory into a Git repository.', '{} 可以将任意目录初始化为 Git 仓库。'],
    ['What Does {} Do?', '{} 有什么作用？'],
    [
      '{} is one way to start a new project with Git. To start a repository, use either {} or {} – not both.',
      '{} 是使用 Git 开始新项目的一种方式。要创建仓库，请使用 {} 或 {}，不要同时使用两者。'
    ],
    [
      "To initialize a repository, Git creates a hidden directory called {}. That directory stores all of the objects and refs that Git uses and creates as a part of your project's history. This hidden {} directory is what separates a regular directory from a Git repository.",
      '初始化仓库时，Git 会建立名为 {} 的隐藏目录。此目录会保存 Git 使用的所有对象和引用，并记录项目历史；这个隐藏的 {} 目录正是一般目录与 Git 仓库的区别。'
    ],
    ['How to Use {}', '如何使用 {}'],
    ['Common usages and options for {}', '{} 的常见用法和选项'],
    ['{}: Transform the current directory into a Git repository', '{}：将当前目录转换为 Git 仓库'],
    ['{}: Transform a directory in the current path into a Git repository', '{}：将当前路径中的指定目录转换为 Git 仓库'],
    [
      "{}: Create a new bare repository (a repository to be used as a remote repository only, that won't contain active development)",
      '{}：创建新的裸仓库（仅供作为远程仓库使用，不包含实际开发工作）'
    ],
    ['Examples of {}', '{} 示例'],
    [
      "Starting a new project can be confusing. Sometimes, it's unclear if you should use {}, {}, or both.",
      '开始新项目时，有时会让人困惑，不确定应该使用 {}、{}，还是两者都用。'
    ],
    [
      "Your project may already exist locally, but it doesn't have Git yet. {} is probably the right choice for you. This is only run once, even if other collaborators share the project.",
      '你的项目可能已经存在于本地，但尚未使用 Git。此时 {} 通常是合适的选择。即使其他协作者也参与项目，此操作也只需执行一次。'
    ],
    [
      'Then, add the remote URL to your local git repository with {}. This stores the remote URL under a more human-friendly name, {}.',
      '接着，使用 {} 将远程 URL 加入本地 Git 仓库。这会以更容易辨识的名称 {} 保存远程 URL。'
    ],
    [
      'Shape your history into at least one commit by using {} to stage the existing files, and {} to make the snapshot.',
      '使用 {} 暂存现有文件，再使用 {} 建立快照，让历史记录至少包含一次提交。'
    ],
    [
      'Once you have at least one commit, you can push to the remote and set up the tracking relationship for good with {}.',
      '至少建立一次提交后，就可以推送至远程，并使用 {} 设置跟踪关系。'
    ],
    [
      'The {} command is used to create a copy of a specific repository or branch within a repository.',
      '{} 命令用于复制指定仓库，或仓库中的特定分支。'
    ],
    ['later use {} to share your branch with the remote repository', '之后使用 {} 将分支分享至远程仓库'],
    ['{}: Clone only a single branch', '{}：只复制单一分支'],
    [
      '{}: Instead of populating the working directory with all of the files in the current commit recursively, only populate the files present in the root directory. This could help with performance when cloning large repositories with many directories and sub-directories.',
      '{}：不递归填入当前提交中的所有文件，只填入根目录中的文件。复制包含许多目录和子目录的大型仓库时，这可能有助于提升性能。'
    ],
    [
      'The {} command adds new or changed files in your working directory to the Git staging area.',
      '{} 命令会将工作目录中的新文件或已更改文件添加到 Git 暂存区。'
    ],
    ['When do you use {}?', '何时使用 {}？'],
    [
      '{} selects that file, and moves it to the staging area, marking it for inclusion in the next commit. You can select all files, a directory, specific files, or even specific parts of a file for staging and commit.',
      '{} 会选取指定文件并将它移至暂存区，标记为下一次提交的内容。你可以选取所有文件、某个目录、特定文件，甚至文件中的特定部分来暂存和提交。'
    ],
    ['{}: Stage a specific directory or file', '{}：暂存指定目录或文件'],
    ['{}: Stage all files (that are not listed in the {}) in the entire repository', '{}：暂存整个仓库中的所有文件（{} 所列文件除外）'],
    ['{}: Interactively stage hunks of changes', '{}：以交互方式暂存更改区块'],
    [
      'The safest and clearest way to use {} is by designating the specific file or directory to be staged. The syntax for this could look like:',
      '使用 {} 最安全、清楚的方式，是指定要暂存的文件或目录。语法如下：'
    ],
    [
      "If you're changing history and undoing commits, you should know about {}. If you get into trouble, the reflog could get you out of trouble. The reflog is a log of every commit that {} has pointed to. So, for example, if you use {} and unintentionally lose commits, you can find and access them with {}.",
      '如果要改写历史或撤销提交，应该了解 {}。遇到问题时，reflog 可能会帮你脱困。reflog 会记录 {} 曾指向的每次提交。例如，若使用 {} 时不小心遗失提交，可以通过 {} 找回并访问它们。'
    ],
    ['{} manages the set of remotes that you are tracking with your local repository.', '{} 用于管理本地仓库所跟踪的远程仓库。'],
    ['Common {} commands', '{} 常用命令'],
    [
      'To delete the remote tracking branches that are deleted on the remote, run {}. This is safe to do if you are using GitHub, because branches merged via pull requests can be restored.',
      '若要删除远程已不存在的远程跟踪分支，请执行 {}。使用 GitHub 时可以安心执行，因为通过拉取请求合并的分支都能还原。'
    ],
    ['{} shows the current state of your Git working directory and staging area.', '{} 会显示 Git 工作目录和暂存区的当前状态。'],
    [
      'A useful feature of {} is that it will provide helpful information depending on your current situation. In general, you can count on it to tell you:',
      '{} 会根据当前情况提供有用信息。通常，它会告诉你：'
    ],
    [
      'Where {} is pointing, whether that is a branch or a commit (this is where you are "checked out" to)',
      '{} 当前指向何处，可能是分支或提交（也就是当前「检出」的位置）'
    ],
    [
      'If your current local branch is linked to a remote branch, then {} will tell you if your local branch is behind or ahead by any commits',
      '如果当前的本地分支已关联远程分支，{} 会告诉你本地分支落后或超前几个提交'
    ],
    [
      'During merge conflicts, {} will also tell you exactly which files are the source of the conflict.',
      '发生合并冲突时，{} 还会准确指出哪些文件存在冲突。'
    ],
    ['{}: Most often used in its default form, this shows a good base of information', '{}：最常以默认形式使用，可提供丰富的基本信息'],
    [
      '{}: Shows more "verbose" detail including the textual changes of any uncommitted files',
      '{}：显示更详细的信息，包括所有未提交文件的文字更改'
    ],
    [
      "{} updates your current local working branch and all of the remote tracking branches. It's a good idea to run {} regularly on the branches you are working on locally.",
      '{} 会更新当前本地工作分支以及所有远程跟踪分支。建议定期在本地正在使用的分支上运行 {}。'
    ],
    [
      "Without {}, (or the effect of it,) your local branch wouldn't have any of the updates that are present on the remote.",
      '如果不运行 {}（或执行相同效果的操作），本地分支就不会包含远程仓库中的更新。'
    ],
    ['{} is the most common way to update your repository.', '{} 是更新仓库最常见的方式。'],
    [
      'If you do use {} instead of {}, make sure you remember to {}. Merging the remote tracking branch into your own branch ensures you will be working with any updates or changes.',
      '如果使用 {} 替代 {}，请记得接着执行 {}。将远程跟踪分支合并至自己的分支，才能确保纳入所有更新与更改。'
    ],
    [
      '{}: Update your local working branch with commits from the remote, but rewrite history so any local commits occur after all new commits coming from the remote, avoiding a merge commit.',
      '{}：使用远程提交更新本地工作分支，并改写历史，让本地提交排在远程所有新提交之后，避免产生合并提交。'
    ],
    [
      '{}: This option allows you to force a fetch of a specific remote tracking branch when using the {} option that would otherwise not be fetched due to conflicts. To force Git to overwrite your current branch to match the remote tracking branch, read below about using {}.',
      '{}：使用 {} 选项时，如果特定远程跟踪分支因冲突而无法抓取，此选项可强制抓取。若要强制 Git 覆盖当前分支，使其符合远程跟踪分支，请参阅下方 {} 的说明。'
    ],
    [
      'If this happens, use {} to identify what changes are causing the problem. Either delete or commit those changes, then {} or {} again.',
      '如果发生这种情况，请使用 {} 找出造成问题的更改。删除或提交这些更改后，再次执行 {} 或 {}。'
    ],
    ['Keeping the {} branch up to date is generally a good idea.', '通常建议让 {} 分支保持在最新状态。'],
    [
      'To effectively "undo" a {}, you cannot undo the {} – but you can undo the {} that changed your local working branch.',
      '若要有效「撤销」{}，虽然无法撤销 {}，但可以撤销已更改本地工作分支的 {}。'
    ],
    [
      'Run {} and search for the commit that you would like to return to. Then, run {} to reset HEAD and your current branch to the SHA of the commit from before the merge.',
      '执行 {}，找出想要返回的提交。接着执行 {}，将 HEAD 和当前分支重设为合并前提交的 SHA。'
    ],
    [
      'If there have been new commits on both your local branch and the remote branch, a merge commit will be created when you {}. This recursive merge is the default merge style when there are two splits in history being brought together. But, you may want history on a branch to be only one line.',
      '如果本地分支和远程分支都有新提交，执行 {} 时就会建立合并提交。当两条分岔的历史线重新合并时，默认会使用递归合并方式。不过，你可能希望分支的历史记录维持单一直线。'
    ],
    [
      'Using {} does not affect the integrity of the changes or the commits, but it does affect how history looks in the commit parent/child relationship.',
      '使用 {} 不会影响更改或提交的完整性，但会改变历史记录中提交的父子关系。'
    ],
    ['{} uploads all local branch commits to the corresponding remote branch.', '{} 会将本地分支的所有提交上传到对应的远程分支。'],
    [
      "After you make and commit changes locally, you can share them with the remote repository using {}. Pushing changes to the remote makes your commits accessible to others who you may be collaborating with. This will also update any open pull requests with the branch that you're working on.",
      '在本地修改并创建提交后，可以使用 {} 将更改分享至远程仓库。推送后，协作者便能访问你的提交；你当前分支上已开启的拉取请求也会一并更新。'
    ],
    [
      '{}: Useful when pushing a new branch, this creates an upstream tracking branch with a lasting relationship to your local branch',
      '{}：推送新分支时很有用，会建立上游跟踪分支，并与本地分支保持关联'
    ],
    ["{}: Publish tags that aren't yet in the remote repository", '{}：发布尚未存在于远程仓库的标签'],
    [
      'If you are trying to {} but are running into problems, there are a few common solutions.',
      '如果执行 {} 时遇到问题，可以尝试以下几种常见解决方法。'
    ],
    [
      "Check what branch you are currently on with {}. If you are working on a protected branch, like {}, you may be unable to push commits directly to the remote. If this happens to you, it's OK! You can fix this a few ways.",
      '使用 {} 检查当前分支。如果你正在使用 {} 等受保护分支，可能无法直接向远程推送提交。遇到这种情况也没关系，可以通过几种方式解决。'
    ]
  ],
  contextual: [
    [
      'main.font-mktg > .sub-nav-mktg',
      {
        'Git Guides': 'Git 指南',
        Install: '安装',
        Init: '初始化',
        Clone: '克隆',
        Add: '添加',
        Commit: '提交',
        Remote: '远程仓库',
        Status: '状态',
        Pull: '拉取',
        Push: '推送'
      }
    ],
    ['main.font-mktg', { 'Learn more on Skills': '在 Skills 上了解更多' }],
    [
      'main > .git-guide, main > .git-guide *',
      {
        Install: '安装',
        Init: '初始化',
        Add: '添加',
        Commit: '提交',
        Remote: '远程仓库',
        Status: '状态',
        Pull: '拉取',
        Push: '推送',
        'Git Cheat sheet': 'Git 速查表',
        'Git for Windows installer': 'Git for Windows 安装程序',
        push: '推送',
        pull: '拉取',
        'changes to a repository and easily collaborate with others.': '仓库的更改，并轻松与他人协作。',
        'Git can handle merge conflicts, which means that': 'Git 能处理合并冲突，因此',
        "it's OK for multiple people to work on the same file at the same time": '多人可以同时处理同一个文件',
        ". This opens up the world of development in a way that isn't possible with centralized version control. You have access to the entire project, and if you're working on a branch, you can do whatever you need to and know that your changes are safe.":
          '。这让你能以集中式版本控制难以实现的方式开展开发。你可以访问整个项目，并在分支上放心进行所需的更改。',
        'Speaking of branches, Git offers a lot of flexibility and opportunity for collaboration with branches.':
          '说到分支，Git 让协作更加灵活，也提供了更多协作方式。',
        'By using branches, developers can make changes in a safe sandbox.': '开发者可以使用分支，在隔离的环境中安全地进行更改。',
        "If you make a mistake, it's OK! Commits are immutable, meaning they can't be changed. (":
          '出错也没关系！提交是不可变的，创建后就不能修改。（',
        'Note: You': '注意，你',
        can: '可以',
        'change history, but it will create new replacement commits instead of editing the existing commits. More on that later!':
          '改写历史，但这样会创建新的提交来替换现有提交。后面会详细介绍！',
        ') This means that if you do make a mistake, even on an important branch, like': '）因此，即使你在重要分支上出了错，例如',
        ", it's": '，也',
        'You can easily revert that change, or roll back the branch pointer to the commit where everything was fine.':
          '你可以轻松撤销该更改，或将分支指针回退到出错前的提交。',
        ". It's translated into many languages,": '。它已被译成多种语言，',
        ', and a great starting place for the fundamentals on the command line.': '，也是学习命令行基础知识的好起点。',
        Clone: '克隆',
        '(download) a repository that already exists on GitHub, including all of the files, branches, and commits.':
          '（下载）GitHub 上已有的仓库，包括其中的所有文件、分支和提交。',
        "If you're looking for more GitHub-specific technical guidance, check out": '如果你需要更多 GitHub 技术指导，请参阅',
        "GitHub's help documentation": 'GitHub 帮助文档',
        'or our': '或观看我们的',
        'GitHub for Developers series': '面向开发者的 GitHub 系列',
        'on YouTube.': '（在 YouTube 上）。',
        'Depending on your operating system, you may already have': '根据操作系统的不同，你的设备可能已',
        'Git installed': '安装 Git',
        OK: '没关系',
        ". But, getting started means more than having the software! To get started, it's important to know the basics of how Git works. You may choose to do the actual work within a terminal, an app like GitHub Desktop, or through GitHub.com. (":
          '。不过，要开始使用 Git，除了安装软件，还需要了解它的基本工作原理。你可以在终端、GitHub Desktop 等应用或 GitHub.com 上操作。（',
        'Note: while you can interact with Git through GitHub.com, your experience may be limited. Many local tools can give you access to the most widely used Git functionalities, though only the terminal will give you access to them all.':
          '注意，虽然可以在 GitHub.com 上操作 Git，但可用功能可能有限。许多本地工具支持常用的 Git 功能，终端则可访问所有功能。',
        'There are': 'Git 有',
        many: '很多',
        "ways to use Git, which doesn't necessarily make it easier! But, the fundamental Git workflow has a few main steps. You can practice all of these in the":
          '种用法，但选择多也可能让人难以入门。Git 的基本工作流程包括几个主要步骤。你可以在',
        'The main branch is usually called': '主分支通常称为',
        '. We want to work on': '。我们希望在',
        another: '另一个',
        'branch, so we can make a pull request and make changes safely. To get started, create a branch off of':
          '分支上工作，以便创建拉取请求并安全地更改代码。首先，从',
        '. Name it however you\'d like – but we recommend naming branches based on the function or feature that will be the focus of this branch. One person may have several branches, and one branch may have several people collaborate on it – branches are for a purpose, not a person. Wherever you currently "are" (wherever HEAD is pointing, or whatever branch you\'re currently "checked out" to) will be the parent of the branch you create. That means you can create branches from other branches, tags, or any commit! But, the most typical workflow is to create a branch from':
          '创建新分支。你可以自由命名，但建议按这个分支要实现的功能来命名。一个人可以维护多个分支，多人也可以在同一个分支上协作。分支服务于具体任务，而非某个人。当前所在的位置（HEAD 指向的位置，或当前检出的分支）会成为新分支的起点。因此，你可以从其他分支、标签或任意提交创建分支。最常见的做法是从',
        '– which represents the most current production code.': '创建分支，这里保存着最新的生产环境代码。',
        'To start your': '要开始创建',
        commit: '提交',
        ", you need to let Git know what changes you'd like to include with": '，你需要告诉 Git 本次要包含哪些更改，方法是使用',
        "Once you've saved and staged the changes, you're ready to": '保存并暂存更改后，就可以',
        'make the commit': '创建提交',
        with: '命令为',
        'So far, if you\'ve made a commit locally, you\'re the only one that can see it. To let others see your work and begin collaboration, you should "push" your changes using':
          '到这一步，只有你能看到在本地创建的提交。要让他人看到你的工作并开始协作，请使用以下命令推送更改',
        ". If you're pushing from a branch for the first time that you've created locally, you may need to give Git some more information.":
          '。如果是第一次推送本地创建的分支，可能需要向 Git 提供更多信息。',
        'tells Git to push the current branch, and create a branch on the remote that matches it with the same name – and also, create a relationship with that branch so that':
          '会让 Git 推送当前分支，在远程仓库创建同名分支，并将两者关联。这样，以后只需运行',
        'will be enough information in the future.': '即可。',
        'Sometimes, if there has been a new commit on the branch on the': '有时，如果',
        remote: '远程',
        ", you may be blocked from pushing. Don't worry! Start with a simple": '分支上有新的提交，推送可能会失败。不用担心，先运行',
        'to incorporate the changes on the remote into your own local branch, resolve any conflicts or finish the merge from the remote into the local branch, and then try the push again.':
          '将远程更改纳入你的本地分支，解决冲突或完成合并，然后重试推送。',
        "Pushing a branch, or new commits, to a remote repository is enough if a pull request already exists, but if it's the first time you're pushing that branch, you should open a new pull request. A pull request is a comparison of two branches – typically":
          '如果已有拉取请求，只需将分支或新的提交推送到远程仓库。如果是第一次推送该分支，则应创建一个新的拉取请求。拉取请求比较两个分支，通常是',
        ', or the branch that the feature branch was created from, and the feature branch. This way, like branches, pull requests are scoped around a specific function or addition of work, rather than the person making the changes or the amount of time the changes will take.':
          '或其他用于创建功能分支的分支，与功能分支本身进行比较。因此，拉取请求和分支一样，围绕特定功能或工作内容展开，与更改由谁完成或需要多久无关。',
        "Once the pull request is open, then the real fun starts. It's important to recognize that pull requests aren't meant to be open when work is":
          '创建拉取请求后，真正的协作才开始。请记住，别等工作',
        finished: '完成',
        '. Pull requests should be open when work is': '了才创建拉取请求。你应该在工作刚',
        beginning: '开始',
        "! The earlier you open a pull request, the more visibility the entire team has to the work that you're doing. When you're ready for feedback, you can get it by integrating tests or requesting reviews from teammates.":
          '时创建！越早创建拉取请求，团队就越能及时了解你的进展。需要反馈时，你可以接入测试或请队友审查。',
        'Once you and your team decide that the pull request looks good, you can merge it. By merging, you integrate the feature branch into the other branch (most typically the':
          '当你和团队都认可拉取请求后，就可以合并了。合并会把功能分支的更改纳入另一个分支（通常是',
        'branch). Then,': '分支）。随后，',
        "will be updated with your changes, and your pull request will be closed. Don't forget to delete your branch! You won't need it anymore. Remember, branches are lightweight and cheap, and you should create a new one when you need it based on the most recent commit on the":
          '会更新为包含你的更改，拉取请求也会关闭。记得删除用完的分支。分支轻量，创建成本很低。需要时可以基于',
        'branch.': '分支的最新提交创建新的分支。',
        'The best place to practice using Git and GitHub is the': '要练习使用 Git 和 GitHub 最好的地方是',
        'If you already know Git and need to sign up for a GitHub account, head over to':
          '如果你已经会用 Git，只需注册 GitHub 帐户，请前往',
        'Contribute to this article': '参与完善本文',
        'on GitHub.': '（在 GitHub 上）。',
        'Get started with git and GitHub': '开始使用 Git 和 GitHub',
        'Review code, manage projects, and build software alongside 40 million developers.':
          '与 4000 万开发者一起审查代码、管理项目和构建软件。',
        '. The output will either tell you which version of Git is installed, or it will alert you that':
          '。输出会显示已安装的 Git 版本，或提示',
        "is an unknown command. If it's an unknown command, read further and find out how to install Git.":
          '是未知命令。如果看到此提示，请继续阅读，了解如何安装 Git。',
        "Installing GitHub Desktop will also install the latest version of Git if you don't already have it. With GitHub Desktop, you get a command-line version of Git with a robust GUI. Regardless of if you have Git installed or not, GitHub Desktop offers a simple collaboration tool for Git. You can":
          '如果尚未安装 Git，安装 GitHub Desktop 时也会安装最新版 Git。GitHub Desktop 为 Git 命令行工具提供了功能丰富的图形界面。无论是否已经安装 Git，你都能使用 GitHub Desktop 轻松协作。你可以',
        'learn more here': '在此了解详情',
        'Navigate to the latest': '打开最新的',
        'and download the latest version.': '并下载最新版本。',
        'Once the installer has started, follow the instructions as provided in the': '启动安装程序后，请按照',
        'wizard screen until the installation is complete.': '向导中的说明完成安装。',
        Type: '输入',
        'to verify Git was installed.': '以确认 Git 已安装。',
        'is a popular and recommended resource for downloading Git for Windows. The advantage of downloading Git from':
          '是下载 Windows 版 Git 的常用来源，也值得推荐。从',
        'is that your download automatically starts with the latest version of Git included with the recommended command prompt,':
          '下载时，会自动开始下载最新版 Git，并附带推荐的命令行工具',
        '. The download source is the same': '。下载来源与',
        'as referenced in the steps above.': '（上文步骤所列）相同。',
        'GitHub integration is provided through the': '通过以下扩展可集成 GitHub',
        'GitHub Pull Requests and Issues extension': 'GitHub Pull Requests and Issues 扩展',
        "Once you've installed the": '安装',
        ", you'll need to sign in. Follow the prompts to authenticate with GitHub and return to VS Code.":
          '后，需要登录。请按照提示通过 GitHub 验证身份，然后返回 VS Code。',
        'Note: You can perform actions like, you can search for and clone a repository from GitHub using the Git: Clone command in the Command Palette (Ctrl+Shift+P) or by using the Clone Repository button in the Source Control view (available when you have no folder open).':
          '注意，你可以通过命令面板（Ctrl+Shift+P）中的“Git: Clone”命令搜索并克隆 GitHub 仓库。未打开任何文件夹时，也可以使用源代码管理视图中的“克隆仓库”按钮。',
        'Learn more here': '在此了解详情',
        'Install Git on Mac': '在 Mac 上安装 Git',
        'Install Git From an Installer': '使用安装程序安装 Git',
        'macOS Git Installer': 'macOS 版 Git 安装程序',
        'is a popular and recommended resource for downloading Git on a Mac. The advantage of downloading Git from':
          '是下载 Mac 版 Git 的常用来源，也值得推荐。从',
        'is that your download automatically starts with the latest version of Git. The download source is the same':
          '下载时，会自动开始下载最新版 Git。下载来源与',
        'Install Git from Homebrew': '使用 Homebrew 安装 Git',
        'is a popular package manager for macOS. If you already have Homebrew installed, you can follow the below steps to install Git:':
          '是 macOS 上常用的包管理工具。如果你已经安装 Homebrew，可以按以下步骤安装 Git：',
        'Install Git on Linux': '在 Linux 上安装 Git',
        'Note: You can download the proper Git versions and read more about how to install on specific Linux systems, like installing Git on Ubuntu or Fedora,':
          '注意，关于如何在 Ubuntu 或 Fedora 等特定 Linux 发行版上安装 Git，请参阅',
        "in git-scm's documentation": 'git-scm 文档，其中也提供对应的 Git 版本供下载',
        'Other Methods of Installing Git': '安装 Git 的其他方法',
        'Looking to install Git via the source code?': '想从源代码安装 Git 吗？',
        'You can see all of the options with': '要查看所有选项请参阅',
        "git-scm's documentation": 'git-scm 文档',
        vs: '与',
        ': One Person Starting a New Repository Locally': '：在本地独立创建新仓库',
        ': The Remote Already Exists': '：远程仓库已存在',
        'If the repository already exists on a remote, you would choose to': '如果远程仓库已经存在，应使用',
        not: '而不是',
        'If you create a remote repository first with the intent of moving your project to it later, you may have a few other steps to follow. If there are no commits in the remote repository, you can follow the steps above for':
          '如果先创建了远程仓库，打算稍后再将项目移入其中，可能还需要执行几个步骤。如果远程仓库还没有提交，可以按上文的方法执行',
        '. If there are commits and files in the remote repository but you would still like it to contain your project files,':
          '。如果远程仓库已有提交和文件，而你仍希望把项目文件放进去，请先克隆',
        "that repository. Then, move the project's files into that cloned repository.": '该仓库。然后，将项目文件移入克隆后的仓库。',
        'to create a history that makes sense for the beginning of your project. Then, your team can interact with the repository without':
          '来建立合适的项目初始历史。之后，团队成员也可以使用该仓库，无需再次执行',
        'again.': '。',
        'Existing Folder': '现有文件夹',
        'The default behavior of': '在默认情况下',
        'is to transform the current directory into a Git repository. For an existing project to become a Git repository, navigate into the targeted root directory. Then, run':
          '会将当前目录初始化为 Git 仓库。要将现有项目转为 Git 仓库，先进入项目的根目录，再运行',
        'Or, you can create a new repository in a directory in your current path. Use': '也可以在当前路径下的某个目录中新建仓库。使用',
        'and specify which directory to turn into a Git repository.': '并指定要初始化为 Git 仓库的目录。',
        'Gone Wrong': '出错',
        'in the wrong directory': '在错误的目录中执行',
        Running: '运行',
        'in the wrong place will create unintended repositories. You may have noticed strange error messages when using Git. Maybe you suspect that another parent directory is also a Git repository.':
          '时选错目录会创建额外的仓库。你可能会看到 Git 报出异常错误，也可能怀疑某个上级目录也是 Git 仓库。',
        'To fix this, you first need to track down which directory is the unintended repository. Use':
          '要解决此问题，先找出被意外初始化为仓库的目录。使用',
        'to see if the current directory is tracked by Git. If it is, you can either run': '检查 Git 是否跟踪当前目录。如果是，可以运行',
        'and look for an otherwise hidden': '查看是否存在隐藏的',
        'directory.': '目录。',
        "If you don't see it, navigate one level up in the directory structure with": '如果没找到，就向上进入一级目录，使用',
        'again in combination with': '再配合',
        '. Repeat this until you find the': '。重复操作，直到找到',
        'Once you find the': '找到',
        "directory, and you are sure that you don't want that to be a Git repository, use": '目录后，如果确认不需要该 Git 仓库，请使用',
        '. This will remove the': '。这样会移除',
        'directory, effectively un-initializing that repository. Run': '目录，从而撤销该仓库的初始化。再次运行',
        'again to confirm that Git is no longer tracking any of these files. (It could be possible that multiple layers of':
          '确认 Git 已不再跟踪这些文件。（可能存在多层',
        'directories are present.)': '目录。）',
        'Return to your working repository, the one that you': '回到你正在工作的仓库，也就是你',
        expect: '希望',
        'to be under version control. Things should be working as expected.': '纳入版本控制的目录。现在应该可以正常工作了。',
        ': Clone (download) a repository that already exists on GitHub, including all of the files, branches, and commits.':
          '：克隆（下载）GitHub 上已有的仓库，包括所有文件、分支和提交。',
        ': Add a remote so you can collaborate with others on a newly initialized repository.':
          '：添加一个远程仓库，便于与他人协作开发刚初始化的仓库。',
        ': When pushing a branch for the first time, this type of push will configure the relationship between the remote and your local repository so that you can use':
          '：首次推送分支时，此命令会建立本地仓库与远程仓库的跟踪关系，今后使用',
        'with no additional options in the future.': '时无需再指定选项。',
        'test and deploy as needed from the branch': '按需从该分支测试和部署',
        'merge into the': '合并到',
        ': Clone a repository but without the ability to edit any of the files. This includes the refs or branches. You may want to use this if you are trying to create a secondary copy of a repository on a separate remote and you want to match all of the branches. This may occur during configuration using a new remote for your Git hosting, or when using Git during automated testing.':
          '：克隆一个仓库，但不能编辑其中的文件，包括引用或分支。如果要在另一个远程位置保存副本并保持所有分支一致，可以使用此选项。例如，更换 Git 托管的远程仓库或在自动化测试中使用 Git 时。',
        ': After the clone is created, initialize and clone submodules within based on the provided pathspec (or all submodules if no pathspec is given). This may be a good option if you are cloning a repository that you know to have submodules, and you will be working with those submodules as dependencies in your local development.':
          '：克隆完成后，根据指定的路径规范初始化并克隆子模块。未指定路径时，会处理所有子模块。如果仓库包含子模块，且本地开发依赖这些子模块，此选项很实用。',
        'You can see all of the many options with': '要查看所有可用选项请参阅',
        'Examples of': '示例',
        'The most common usage of cloning is to simply clone a repository. This is only done once, when you begin working on a project, and would follow the syntax of':
          '最常见的用法是直接克隆整个仓库。这通常只在开始参与项目时执行一次，语法为',
        'A Branch': '指定分支',
        ': By default,': '：默认情况下，',
        'will create remote tracking branches for all of the branches currently present in the remote which is being cloned. The only local branch that is created is the default branch.':
          '会为被克隆仓库中的每个远程分支创建远程跟踪分支，但只为默认分支创建本地分支。',
        'But, maybe for some reason, you would like to': '不过，有时你可能想',
        only: '只',
        'get a remote tracking branch for one specific branch, or clone one branch which': '为某个分支创建远程跟踪分支，或克隆一个',
        "isn't": '并非',
        'the default branch. Both of these things happen when you use': '默认分支的分支。这两种情况都可以使用',
        'This will create a clone that only has commits included in the current line of history. This means no other branches will be cloned. You can specify a certain branch to clone, but the default branch, usually':
          '这样克隆后只会保留当前历史线上的提交，其他分支不会被克隆。可以指定要克隆的分支，默认选择默认分支，通常是',
        ', will be selected by default.': '。',
        'To clone one specific branch, use:': '要克隆某个分支，请使用：',
        'Cloning only one branch does not add any benefits unless the repository is very large and contains binary files that slow down the performance of the repository. The recommended solution is to optimize the performance of the repository before relying on single branch cloning strategies.':
          '只有当仓库非常大且含有拖慢操作的二进制文件时，只克隆一个分支才有益处。建议先优化仓库性能，再考虑单分支克隆。',
        'With SSH': '通过 SSH',
        'Depending on how you authenticate with the remote server, you may choose to clone using SSH.':
          '根据你在远程服务器上的身份验证方式，可以选择通过 SSH 克隆。',
        'If you choose to clone with SSH, you would use a specific SSH path for the repository instead of a URL. Typically, developers are authenticated with SSH from the machine level. This means that you would probably clone with HTTPS or with SSH – not a mix of both for your repositories.':
          '如果选择通过 SSH 克隆，需要使用仓库的 SSH 地址。SSH 验证通常在开发设备上进行，因此你的仓库一般会统一通过 HTTPS 或 SSH 克隆。',
        ': This shows the existing branches in your local repository. You can also use': '：显示本地仓库中现有的分支。你也可以使用',
        'to create a branch from your current location, or': '从当前位置创建分支，或使用',
        'to see all branches, both the local ones on your machine and the remote tracking branches stored from the last':
          '查看所有分支，包括本地分支和上次从远程仓库执行',
        'from the remote.': '时记录的远程跟踪分支。',
        'There are some operations with': '你有时会用到',
        ', like': '相关命令，例如',
        ', that you may use occasionally.': '。',
        ': List the current remotes associated with the local repository': '：列出与本地仓库关联的远程仓库',
        ': Add a remote': '：添加远程仓库',
        ': Remove a remote': '：移除远程仓库',
        'If you try running': '如果运行',
        "in your repositories, you'll probably see something called": '，你可能会在仓库中看到一个名为',
        '. You may notice': '。你在 Git 的很多消息里都可能看到',
        'in many messages from Git.': '。',
        "is the human-friendly name for the URL that the remote repository is stored at. It's like a key-value pair, and":
          '是远程仓库 URL 的易读名称。两者类似于键值对，',
        'is the default.': '是默认名称。',
        "In this case, it's common to create and clone a fork. Then, the default remote would be":
          '这时，通常先创建一个分叉，再将它克隆到本地。这个分叉的默认远程仓库名为',
        ", in reference to the fork. To make it easier to pull any changes to update the local copy of the fork from the original repository, many people add the original repository as a remote also. It's typical to name this remote":
          '。为了便于从原仓库拉取更改、更新本地副本，很多人也会将原仓库添加为另一个远程仓库，通常命名为',
        'Branches and the remote': '分支与远程仓库',
        'Remote tracking branches': '远程跟踪分支',
        'If you run': '如果运行',
        'in your repository, you will notice a long list of branches. The branches that (by default) appear in red are the':
          '，你会在仓库中看到一长串分支。默认情况下，以红色显示的是',
        'remote tracking branches': '远程跟踪分支',
        '. These branches are read-only copies of the branches on the remote. These update every time you run':
          '。这些分支是远程分支的只读副本，每次执行下列命令时都会更新',
        'Local working branches': '本地工作分支',
        'When you run': '运行',
        ', you will also see the local working branches. These can be linked with branches on the remote, or they could exist with no remote counterpart.':
          '时，你还会看到本地工作分支。这些分支可以与远程分支关联，也可以没有对应的远程分支。',
        'When in doubt, run': '有疑问时，运行',
        '. This is': '。这',
        always: '总是',
        'a good idea. The': '是个好办法',
        "command only outputs information, it won't modify commits or changes in your local repository.":
          '命令只显示信息，不会修改本地仓库里的提交或更改。',
        'If changed files are staged or not': '更改过的文件是否已暂存',
        ': Give output in short format': '：以简短格式显示结果',
        'updates the remote branch with local commits. It is one of the four commands in Git that prompts interaction with the remote repository. You can also think of':
          '会用本地提交更新远程分支。它是 Git 中与远程仓库交互的四个命令之一。也可以把',
        as: '理解为',
        update: '更新',
        publish: '发布',
        'By default,': '默认情况下，',
        'only updates the corresponding branch on the remote. So, if you are checked out to the':
          '只更新对应的远程分支。例如，如果你已检出',
        'branch when you execute': '分支那么执行',
        ', then only the': '时，只会更新远程仓库的',
        "branch will be updated. It's always a good idea to use": '分支。建议先用',
        'to see what branch you are on before pushing to the remote.': '确认当前分支，然后再推送到远程仓库。',
        "As best practice, it's important to run the": '建议执行',
        'command before you push any new changes to the remote branch. This will update your local branch with any new changes that may have been pushed to the remote from other contributors. Pulling before you push can reduce the amount of merge conflicts you create on GitHub – allowing you to resolve them locally before pushing your changes to the remote branch.':
          '后再向远程分支推送更改。它会将其他协作者推送到远程的更改同步到本地分支。先拉取再推送有助于减少 GitHub 上的合并冲突，让你可以在本地解决冲突。',
        ': Force a push that would otherwise be blocked, usually because it will delete or overwrite existing commits':
          '：强制执行原本会被阻止的推送。这通常会删除或覆盖已有提交',
        '(Use with caution!)': '（请谨慎使用！）',
        ': Push all branches': '：推送所有分支',
        'Create and checkout to a new branch from your current commit:': '从当前提交创建新分支，并切换到该分支：',
        'Then, push the new branch up to the remote:': '然后，将新分支推送到远程仓库：',
        'Accidentally committed to the wrong branch': '误提交到其他分支',
        'Checkout to the branch that you intended to commit to:': '切换到原本要提交的分支：',
        'Merge the commits from the branch that you': '把你',
        did: '实际',
        'accidentally commit to:': '误提交到的分支中的提交合并过来：',
        'Push your changes to the remote:': '将更改推送到远程仓库：',
        'Fix the other branch by checking out to that branch, finding what commit it': '再修正另一个分支。切换到该分支，找出它',
        should: '应该',
        'be pointed to, and using': '指向的提交，然后使用',
        'to correct the branch pointer': '修正分支指针',
        'is an important command – without it, no': '是一条重要命令。没有它，任何',
        'would ever do anything. Sometimes,': '都不会生效。有时，',
        'can have a reputation for being an unnecessary step in development. But in reality,': '被认为是开发中的多余步骤。实际上，',
        'is an important and powerful tool.': '是一项重要且强大的工具。',
        'allows you to shape history without changing how you work.': '让你无需改变工作方式，就能整理提交历史。',
        "As you're working, you change and save a file, or multiple files. Then, before you commit, you must":
          '工作时，你会修改并保存一个或多个文件。在提交之前，你必须运行',
        '. This step allows you to choose what you are going to commit. Commits should be logical, atomic units of change – but not everyone works that way. Maybe you are making changes to files that':
          '。这一步让你选择要提交的内容。每次提交应是一组完整、不可再分的逻辑更改，但人们未必都按这种方式工作。你可能正在修改一些本身',
        "aren't": '并不构成',
        'logical or atomic units of change.': '独立逻辑单元的文件。',
        'allows you to systematically shape your commits and your history anyway.': '仍能帮助你有条理地组织每次提交和提交历史。',
        'What Does Git Add Do?': 'git add 有什么作用？',
        'This means if you': '也就是说如果你使用',
        'a deleted file the': '处理已删除的文件那么',
        deletion: '这次删除',
        'is staged for commit. The language of "add" when you\'re actually "deleting" can be confusing. If you think or use':
          '会被暂存以便提交。实际在删除文件，却用了“添加”命令，容易让人困惑。若改用',
        'in place of': '来代替',
        ', the reality of what is happening may be more clear.': '，就更容易理解实际发生了什么。',
        "go together hand in hand. They don't work when they aren't used together. And, they both work best when used thinking of their joint functionality.":
          '需要配合使用，才能发挥各自的作用。理解它们如何协作，能更好地使用这两个命令。',
        'usually fits into the workflow in the following steps:': '通常按以下步骤纳入工作流：',
        'Add the files or segments of code that should be included in the next commit:': '暂存应纳入下一次提交的文件或代码片段：',
        'But,': '不过，',
        'could also be used like:': '也可以这样使用：',
        'Add only one file, or one part of the changed file:': '只暂存一个文件，或已修改文件的一部分：',
        'Commit the first set of changes:': '提交第一组更改：',
        'Add another file, or another part of the changed file:': '暂存另一个文件，或已修改文件的另一部分：',
        'Commit the second set of changes:': '提交第二组更改：',
        '(Repeat as necessary)': '（按需重复）',
        'All Files': '所有文件',
        'Poorly thought out history': '缺乏规划的提交历史',
        'Accidentally staging and committing files': '意外暂存和提交文件',
        "By using an option to add all files at once, you may accidentally stage and commit a file. Most common flags don't add files tracked in the":
          '如果选择一次性暂存所有文件，可能会误将某些文件暂存并提交。大多数常用选项都不会暂存',
        'file. But, any file not listed in the': '中列出的文件。但任何未列入',
        'file will be staged and committed. This applies to large binary files, and files containing sensitive information like passwords or authentication tokens.':
          '的文件都会被暂存并提交，其中可能包括大型二进制文件，以及包含密码或身份验证令牌等敏感信息的文件。',
        'Deciding to stage all files': '何时暂存所有文件',
        "If the time is right to stage all files, there are several commands that you can choose from. As always, it's very important to know what you are staging and committing.":
          '需要暂存所有文件时，可以从多个命令中选择。无论如何，都应确认自己要暂存和提交的内容。',
        ': stages all files, including new, modified, and deleted files, including files in the current directory':
          '：暂存所有新增、修改和删除的文件，包括当前目录中的文件',
        'in higher directories that still belong to the same git repository': '同一 Git 仓库的上级目录中的文件',
        ': adds the entire directory recursively, including files whose names begin with a dot':
          '：递归暂存整个目录，包括名称以点号开头的文件',
        ': stages modified and deleted files only, NOT new files': '：只暂存修改和删除的文件，跳过新文件',
        Command: '命令',
        'New files': '新文件',
        'Modified files': '已修改的文件',
        'Deleted files': '已删除的文件',
        'Files with names beginning with a dot': '名称以点号开头的文件',
        'Current directory': '当前目录',
        'Higher directories': '上级目录',
        'A Folder or Specific File': '指定文件夹或文件',
        ': Stage all changes to all files within a directory titled': '：暂存指定目录内所有文件的更改。目录名为',
        ': Stage all changes within the': '：暂存',
        file: '文件中的所有更改',
        'Undo Added Files': '撤销文件暂存',
        'Before undoing a': '撤销',
        ', you should first be sure that you won\'t lose any work. There\'s no way to "revert" an add in the same way you can revert a commit, but you can move the files out of the staging area.':
          '前，请先确认不会丢失工作成果。你无法像撤销提交那样撤销一次暂存，但可以将文件移出暂存区。',
        'For example, if you have a staged file, and then you make more changes to that file in your working directory. Now, the versions in your working directory and your staging area are different. If you take action to remove the changed version of the file from the staging area, the changes that were in your working directory':
          '例如，你先暂存了某个文件，然后又在工作目录中继续修改它。此时，工作目录和暂存区中的版本不同。如果将该文件的已修改版本移出暂存区，先前已在工作目录中修改',
        'but not': '但尚未',
        'staged will be overwritten.': '暂存的更改将被覆盖。',
        'To avoid this, first stage all changes, then unstage them together, or commit the changes and reset back before the commit happened.':
          '为避免这种情况，请先暂存所有更改，再一并取消暂存，或先提交更改，再重置到该次提交之前。',
        Using: '使用',
        'to undo': '撤销',
        'is a flexible and powerful command. One of its many use cases is to move changes': '是一个灵活而强大的命令。它的用途之一是将更改',
        out: '移出',
        'of the staging area. To do this, use the "mixed" level of reset, which is the default.':
          '暂存区。为此，请使用默认的 mixed 重置模式。',
        "To move staged changes from the staging area to the working directory without affecting committed history, first make sure that you don't have any additional changes to the files in question as mentioned above. Then, type":
          '要在保留提交历史的情况下，将更改从暂存区移回工作目录，请先按前文所述确认相关文件没有其他更改，再输入',
        '(aka': '（也可以用',
        ': Records file snapshots permanently in version history.': '：将文件快照永久记录在版本历史中。',
        'creates a commit, which is like a snapshot of your repository. These commits are snapshots of your entire repository at specific times. You should make new commits often, based around logical units of change. Over time, commits should tell a story of the history of your repository and how it came to be the way that it currently is. Commits include lots of metadata in addition to the contents and message, like the author, timestamp, and more.':
          '会创建一次提交，相当于给仓库拍一张快照。每次提交都会记录整个仓库在某个时间点的状态。应经常提交，以一组相关更改为单位逐步记录。久而久之，这些提交应能讲清仓库如何演变成现在的样子。除了更改内容和提交信息，提交还记录作者、时间戳等元数据。',
        "By using commits, you're able to craft history intentionally and safely. You can make commits to different branches, and specify exactly what changes you want to include. Commits are created on the branch that you've currently checked out to (wherever HEAD is pointing) so it's always a good idea to run":
          '有条理地提交，可以安全地组织项目历史。你可以向不同的分支提交，并准确指定每次要包含的更改。提交会记录在当前检出的分支上，也就是 HEAD 所指的位置，因此最好在提交前运行',
        "before making a commit, to check that you're checked out to the branch that you intend to be. Before you commit, you will need to stage any new changes that you'd like to include in the commit using":
          '，确认当前分支就是你打算提交的分支。提交前，还需要暂存要纳入的新更改，方法是使用',
        "Commits have two phases to help you craft commits properly. Commits should be logical, atomic units of change that represent a specific idea. But, not all humans work that way. You may get carried away and end up solving two or three problems before you remember to commit! That's OK – Git can handle that. Once you're ready to craft your commits, you'll use":
          '提交分为两个阶段，以便有条理地组织更改。每次提交应是一组完整、不可再分的逻辑更改，表达一个明确的意图。但实际工作时，你可能一口气解决了两三个问题才想起提交。没关系，Git 可以处理。准备组织这些提交时，就可以使用',
        'to specify the files that you\'d like to "stage" for commit. Without adding any files, the command':
          '，指定要暂存以便提交的文件。如果没有暂存任何文件，命令',
        "won't work. Git only looks to the staging area to find out what to commit. Staging, or adding, files, is possible through the command line, and also possible with most Git interfaces like GitHub Desktop by selecting the lines or files that you'd like to stage.":
          '将不会生效。Git 只根据暂存区中的内容来决定要提交什么。你既可以在命令行暂存文件，也可以在 GitHub Desktop 等 Git 界面里选择要暂存的行或文件。',
        'You can also use a handy command,': '还可以用一个方便的命令',
        ", to walk through the changes and separate them, even if they're in the same file.":
          '，逐一查看并拆分更改，即使它们都在同一个文件中。',
        'How to Use Git Commit': '如何使用 git commit',
        'Common usages and options for Git Commit': 'git commit 的常见用法和选项',
        ": This starts the commit process, but since it doesn't include a": '：启动提交流程。由于没有指定用于附带提交信息的',
        "flag for the message, your default text editor will be opened for you to create the commit message. If you haven't configured anything, there's a good chance this will be VI or Vim. (To get out, press Esc, then":
          '选项，Git 会打开默认文本编辑器，让你编写提交信息。如果从未配置过，默认编辑器很可能是 VI 或 Vim。（要退出，请按 Esc，再输入',
        ', and then Enter. :wink:)': '，然后按 Enter。😉）',
        ': This starts the commit process, and allows you to include the commit message at the same time.':
          '：启动提交流程，并允许同时附带提交信息。',
        ': In addition to including the commit message, this option allows you to skip the staging phase. The addition of':
          '：除了允许附带提交信息，这个用法还可以跳过暂存步骤。加上',
        "will automatically stage any files that are already being tracked by Git (changes to files that you've committed before).":
          '后，Git 会自动暂存已跟踪的文件，也就是先前提交过的文件里的更改。',
        ': Replaces the most recent commit with a new commit. (More on this later!)': '：替换最近的一次提交。（后面会再介绍！）',
        'To see all of the possible options you have with': '如需了解',
        ', check out': '的所有选项，请参阅',
        "Git's documentation": 'Git 文档',
        'How to Undo Commits in Git': '如何在 Git 中撤销提交',
        'If you are "undoing" a commit that exists on the remote, you could create big problems for your collaborators':
          '撤销远程仓库已有的提交，可能给协作者带来严重问题',
        'Undoing a commit on work that you only have locally is much safer': '撤销仅在本地的提交要安全得多',
        'What can go wrong while changing history?': '修改提交历史可能引发哪些问题？',
        'Changing history for collaborators can be problematic in a few ways. Imagine – You and another collaborator have the same repository, with the same history. But, they make a change that':
          '改写协作中的项目历史可能导致几个问题。假设你和另一位协作者有同一个仓库，且历史相同。但对方做了一项更改，',
        deletes: '删除了',
        'the most recent commit. They continue new commits from the commit directly before that. Meanwhile, you keep working':
          '最近的提交，并从被删除提交的前一次提交继续新建提交。与此同时，你仍然基于',
        "the commit that the collaborator tried to delete. When they push, they'll have to 'force push', which should show to them that they're changing history.":
          '对方试图删除的那次提交继续工作。对方推送时，必须进行强制推送，这应该会提醒他们正在改写历史。',
        'What do you think will happen when you try to push?': '你认为接下来自己推送时会发生什么？',
        'In dramatic cases, Git may decide that the histories are too different and the projects are no longer related. This is uncommon, but a big problem.':
          '在极端情况下，Git 可能会判定两条历史差异过大，两个项目已经没有关联。这很少见，但后果严重。',
        'The most common result is that your': '最常见的结果是你的',
        'would return the "deleted" commit to a shared history. (First, you would':
          '会让“已删除”的提交重新出现在共享历史中。（如果你们在同一分支工作，你需要先执行',
        'if you were working on the same branch, and then merge, but the results would be the same.) This means that whatever was so important to delete is now back in the repository. A password, token, or large binary file may return without ever alerting you.':
          '再合并，但结果相同。）这意味着原本必须删除的内容又回到了仓库。密码、令牌或大型二进制文件都可能悄悄回来，而你完全没有察觉。',
        'is the safest way to change history with Git. Instead of deleting existing commits,':
          '是在 Git 中调整历史的最安全方式。它不会删除已有提交',
        'looks at the changes introduced in a specific commit, then applies the inverse of those changes in a new commit. It functions as an "undo commit" command, without sacrificing the integrity of your repository\'s history.':
          '会查看指定提交引入了哪些更改，再新建一次提交来反向应用这些更改。它相当于“撤销提交”命令，同时保留仓库历史的完整性。',
        "is always the recommended way to change history when it's possible": '在可行的情况下，始终是更改历史的推荐方式',
        'Sometimes, a commit includes sensitive information that actually needs to be deleted.': '有时，提交包含确实需要删除的敏感信息。',
        'is a very powerful command that may cause you to lose work. By resetting, you move the':
          '是一个功能强大的命令，使用时可能导致工作成果丢失。重置会将',
        'pointer and the branch pointer to another point in time – maybe making it seem like the commits in between never happened! Before using':
          '指针和分支指针移到另一个时间点，仿佛中间的提交从未发生过。使用',
        'Make sure to talk with your team about any shared commits': '请务必与团队沟通所有涉及的共享提交',
        'Research the three types of reset to see which is right for you (--soft, --mixed, --hard)':
          '了解三种重置模式，并选择适用的一种（--soft、--mixed、--hard）',
        "Commit any work that you don't want to be lost intentionally – work that is committed can be gotten back, but uncommitted work cannot":
          '提交任何希望保留的工作成果。已提交的更改可以找回，未提交的则无法恢复',
        'Updating Commits With Git Commit Amend': '使用 git commit --amend 修改提交',
        While: '虽然',
        'does change history, it only changes the most recent commit on your current branch. This can be an extremely useful command for commits that:':
          '会改写历史，但只会修改当前分支上最近的一次提交。在以下情况下非常有用：',
        "Haven't been pushed to the remote yet": '提交尚未推送到远程仓库',
        'Have a spelling error in the commit message': '提交信息中有拼写错误',
        "Don't contain the changes that you'd like to contain": '提交遗漏了要包含的更改',
        'Examples of Git Commit': 'git commit 示例',
        'Related commands': '相关命令',
        'is one of the 4 remote operations within Git. Without running': '是 Git 的四种远程操作之一。如果不运行',
        ', your local repository will never be updated with changes from the remote.': '，本地仓库就不会收到远程仓库的更新。',
        "should be used every day you interact with a repository with a remote, at the minimum. That's why":
          '至少应在每天使用带远程仓库的项目时运行一次。因此，',
        'is one of the most used Git commands.': '是最常用的 Git 命令之一。',
        ', a combination of': '结合了',
        ", updates some parts of your local repository with changes from the remote repository. To understand what is and isn't affected by":
          '，用远程仓库的更改更新本地仓库的一部分。要了解',
        ', you need to first understand the concept of remote tracking branches. When you clone a repository, you clone one working branch,':
          '会影响哪些内容，先要理解远程跟踪分支。克隆仓库时，会克隆一个工作分支',
        ', and all of the remote tracking branches.': '以及所有远程跟踪分支。',
        'updates the remote tracking branches.': '会更新远程跟踪分支。',
        'will update your current branch with any new commits on the remote tracking branch.': '会用远程跟踪分支中的新提交更新当前分支。',
        'However, you may want to use': '不过，有时你可能想改用',
        'instead. One reason to do this may be that you expect conflicts. Conflicts can occur in this way if you have new local commits and new commits on the remote. Just like a merge conflict that would happen between two different branches, these two different lines of history could contain changes to the same parts of the same file. If you first operate':
          '。例如，你预计可能会发生冲突。若本地和远程各有新提交，两段不同的历史就可能改动了同一文件的同一处内容，就像合并两个不同分支时一样。如果先运行',
        ", the merge won't be initiated, and you won't be prompted to solve the conflict. This gives you the flexibility to resolve the conflict later without the need for network connectivity.":
          '，Git 不会启动合并，也不会要求立即解决冲突。之后即使没有网络，你也可以在方便时处理这些冲突。',
        'Another reason you may want to run': '还有一个运行',
        'is to update to all remote tracking branches before losing network connectivity. If you run':
          '的理由，是在断网前更新所有远程跟踪分支。若先运行',
        ', and then later try to run': '，再尝试运行',
        'without any network connectivity, the': '且当时没有网络连接，那么',
        'portion of the': '这一步在',
        'operation will fail.': '操作中将会失败。',
        'Common usages and options for': '常见用法和选项',
        ': Update your local working branch with commits from the remote,': '：用远程提交更新本地工作分支，',
        'update all remote tracking branches.': '更新所有远程跟踪分支。',
        ': Fetch': '：获取',
        all: '所有',
        'remotes – this is handy if you are working on a fork or in another use case with multiple remotes.':
          '远程仓库上的更新。处理分叉或其他多个远程仓库的场景时，这个选项很方便。',
        'Working on a Branch': '在分支上工作',
        "If you're already working on a branch, it is a good idea to run": '如果已经在某个分支上工作，最好先运行',
        "before starting work and introducing new commits. Even if you take a small break from development, there's a chance that one of your collaborators has made changes to your branch. This change could even come from updating your branch with new changes from":
          '再开始工作和创建新提交。即使只是短暂离开，协作者也可能已在该分支上做了更改，也可能从下列分支同步了新更改',
        'It is always a good idea to run': '最好运行',
        '– especially before': '尤其是在运行',
        '. Changes that are not committed can be overwritten during a': '之前。未提交的更改可能会在执行',
        '. Or, they can block the': '时被覆盖，也可能阻止',
        'from executing. If you have files that are changed, but not committed, and the changes on the remote also change those same parts of the same file, Git must make a choice. Since they are not committed changes, there is no possibility for a merge conflict. Git will either overwrite the changes in your working or staging directories, or the':
          '阶段运行。若本地文件有未提交的更改，远程更改又涉及同一文件的同一处内容，Git 就必须作出选择。由于本地更改尚未提交，Git 无法通过合并冲突来处理。Git 可能覆盖工作目录或暂存区中的更改，也可能导致',
        'will not complete, and you will not be able to include any of the updates from the remote.':
          '无法完成，从而无法纳入远程的任何更新。',
        Keep: '保持',
        'up to date': '为最新状态',
        "For example, let's say you have cloned a repository. After you clone, someone merges a branch into main. Then, you'd like to create a new branch to do some work. If you create your branch off of":
          '例如，你克隆了一个仓库。之后有人将一个分支合并到 main。你现在想新建分支处理工作。如果你从',
        before: '之前',
        operating: '运行',
        ', your branch will not have the most recent changes. You could accidentally introduce a conflict or duplicate changes. By running':
          '，你的分支就不会包含最新的更改，可能意外引入冲突或重复修改。如果先运行',
        'before you create a branch, you can be sure that you will be working with the most recent information.':
          '再创建分支，就能确保基于最新内容工作。',
        'Undo A': '撤销',
        'To do this, you will need to': '为此，需要运行',
        'to the commit you made': '回到',
        'you merged. You can find this commit by searching the': '合并时创建的那个提交。你可以通过搜索下列日志来找到该提交',
        '. The reflog is a log of every place that HEAD has pointed – every place that you have ever been checked out to. This reflog is only kept for 30 to 90 days, depending on the commit, and is only stored locally.':
          '。引用日志记录 HEAD 曾经指向的所有位置，也就是你曾检出过的位置。它仅保存在本地，并根据不同提交保留 30 至 90 天。',
        "(The reflog is a great reason not to delete a repository if you think you've made a mistake!)":
          '（如果怀疑自己操作失误，请先查看引用日志，保留仓库，以便恢复工作。）',
        Force: '强制',
        'to Overwrite Local Files': '覆盖本地文件',
        'If you have made commits locally that you regret, you may want your local branch to match the remote branch without saving any of your work. This can be done using':
          '如果后悔在本地创建了某些提交，希望本地分支与远程分支一致，可以放弃本地修改并使用',
        '. First, make sure you have the most recent copy of that remote tracking branch by fetching.':
          '。首先执行获取操作，确保远程跟踪分支已更新到最新状态。',
        'ex:': '例如：',
        'Then, use': '接着使用',
        'to move the HEAD pointer and the current branch pointer to the most recent commit as it exists on that remote tracking branch.':
          '，将 HEAD 和当前分支的指针移动到该远程跟踪分支的最新提交。',
        '_Note: You can find the remotes with': '注意：可使用',
        ', and see all available remote tracking branches with': '查看远程仓库，再使用',
        'with Rebase': '并进行变基',
        'You can update your local working branch with commits from the remote, but rewrite history so any local commits occur after all new commits coming from the remote, avoiding a merge commit.':
          '你可以将远程提交更新到本地工作分支，并改写历史，让本地提交全部排在远程的新提交之后，从而避免创建合并提交。',
        'This is done with': '使用以下命令',
        'to see all branches, both the local ones on your machine, and the remote tracking branches stored from the last':
          '查看所有分支，包括本地分支和上次执行以下命令后记录的远程跟踪分支',
        'Git Guide': 'Git 指南',
        'Install Git': '安装 Git',
        'Git Init': 'Git 初始化',
        'Git Clone': 'Git 克隆',
        'Git Add': 'Git 添加',
        'Git Commit': 'Git 提交',
        'Git Remote': 'Git 远程仓库',
        'Git Status': 'Git 状态',
        'Git Pull': 'Git 拉取',
        'Git Push': 'Git 推送',
        'Git Guides': 'Git 指南',
        'Quick links:': '快速链接：',
        'What is Git?': '什么是 Git？',
        'What is Git Written in?': 'Git 是用什么编写的？',
        'Why Use Git?': '为什么使用 Git？',
        Speed: '速度',
        'Merge conflicts': '合并冲突',
        'Cheap branches': '低成本分支',
        'Ease of roll back': '轻松回滚',
        'How Do I Use Git?': '如何使用 Git？',
        'Learning Git Basics': '学习 Git 基础知识',
        'Getting Started With the Git Workflow': '开始使用 Git 工作流',
        'Create a branch': '创建分支',
        'Make changes (and make a commit)': '进行更改（并创建提交）',
        'Push your changes to the remote': '将更改推送到远程仓库',
        'Open a pull request': '创建拉取请求',
        Collaborate: '协作',
        'Merge into main': '合并到 main',
        'Getting Started With GitHub': 'GitHub 入门',
        'Checking for Git': '检查是否已安装 Git',
        'Install Git Using GitHub Desktop': '使用 GitHub Desktop 安装 Git',
        'Install Git on Windows': '在 Windows 上安装 Git',
        'Install Git on Windows through Visual Studio Code': '通过 Visual Studio Code 在 Windows 上安装 Git',
        'What Does git init Do?': 'git init 有什么作用？',
        'How to Use git init': '如何使用 git init',
        'Common usages and options for git init': 'git init 的常见用法和选项',
        'Examples of git init': 'git init 示例',
        'What Does git clone Do?': 'git clone 有什么作用？',
        'How to Use git clone': '如何使用 git clone',
        'Common usages and options for git clone': 'git clone 的常见用法和选项',
        'When do you use git add?': '何时使用 git add？',
        'How to Use git add': '如何使用 git add',
        'Common usages and options for git add': 'git add 的常见用法和选项',
        'Examples of git add': 'git add 示例',
        'How Git Commit Works': 'Git Commit 的工作方式',
        'Committing in two phases': '分两个阶段创建提交',
        'Commits shape history': '提交塑造项目历史',
        'What does Git remote do?': 'Git Remote 有什么作用？',
        'Common git remote commands': 'git remote 常用命令',
        'What is origin?': '什么是 origin？',
        'What is upstream?': '什么是 upstream？',
        'Communicating with the remote': '与远程仓库通信',
        'What Does git status Do?': 'git status 有什么作用？',
        'How to Use git status': '如何使用 git status',
        'Common usages and options for git status': 'git status 的常见用法和选项',
        'Related Terms': '相关术语',
        'What Does git pull Do?': 'git pull 有什么作用？',
        'git pull and git fetch': 'git pull 与 git fetch',
        'How to Use git pull': '如何使用 git pull',
        'What Does git push Do?': 'git push 有什么作用？',
        'How to Use git push': '如何使用 git push',
        'Why can’t I push?': '为什么无法推送？',
        "Why can't I push?": '为什么无法推送？',
        'Check your branch': '检查当前分支',
        'Work was not yet on any branch': '更改尚未位于任何分支上',
        'How to install Git on any OS': '如何在任何操作系统上安装 Git',
        'Sign up': '注册',
        'Everything you need to know about Git, from getting started to advanced commands and workflows.':
          '这里介绍 Git 的基础知识、高级命令和工作流，帮助你全面了解 Git。',
        "Git is a distributed version control software. Version control is a way to save changes over time without overwriting previous versions. Being distributed means that every developer working with a Git repository has a copy of that entire repository – every commit, every branch, every file. If you're used to working with centralized version control systems, this is a big difference!":
          'Git 是一种分布式版本控制软件。版本控制可以随着时间保存更改，而不会覆盖以前的版本。分布式意味着每位使用 Git 仓库的开发者都会拥有整个仓库的副本，包括每次提交、每个分支和每个文件。如果你习惯使用集中式版本控制系统，这会是很大的不同！',
        "Whether or not you've worked with version control before, there are a few things you should know before getting started with Git:":
          '无论你以前是否使用过版本控制，在开始使用 Git 之前，都应该了解以下几点：',
        "Branches are lightweight and cheap, so it's OK to have many of them": '分支轻量且创建成本低，因此可以放心创建多个分支',
        'Git repositories can be connected, so you can work on one locally on your own machine, and connect it to a shared repository. This way, you can':
          'Git 仓库可以彼此连接，因此你可以在自己的计算机上本地工作，并连接到共享仓库。这样你就可以',
        "The tools that make up the core Git distribution are written in C, Shell, Perl, and Tcl. You can find Git's source code on GitHub under":
          'Git 核心发行版中的工具由 C、Shell、Perl 和 Tcl 编写。你可以在 GitHub 上找到 Git 的源代码',
        "Version control is very important – without it, you risk losing your work. With Git, you can make a \"commit\", or a save point, as often as you'd like. You can also go back to previous commits. This takes the pressure off of you while you're working. Commit often and commit early, and you'll never have that gut-sinking feeling of overwriting or losing changes.":
          '版本控制非常重要，否则你可能会丢失工作成果。使用 Git，你可以随时创建“提交”，也就是一个保存点，还可以回到之前的提交。这能减轻工作时的压力。尽早并经常提交，就不必担心覆盖或丢失更改。',
        'There are many version control systems out there – but Git has some major advantages.':
          '当前有许多版本控制系统，而 Git 有几个主要优势。',
        'Speaking of branches, Git offers a lot of flexibility and opportunity for collaboration with branches. By using branches, developers can make changes in a safe sandbox.':
          '说到分支，Git 为协作提供了很大的灵活性。开发者可以在安全的隔离环境中通过分支进行更改。',
        'Instead of only committing code that is 100% sure to succeed, developers can commit code that might still need help. Then, they can push that code to the remote and get fast feedback from integrated tests or peer review.':
          '开发者不必只提交百分之百确定可用的代码，也可以提交仍需完善的代码，再将其推送到远程仓库，通过集成测试或同行评审快速获得反馈。',
        'Without sharing the code through branches, this would never be possible.': '如果不通过分支共享代码，这些协作就无法实现。',
        "If you make a mistake, it's OK! Commits are immutable, meaning they can't be changed. (Note: You can change history, but it will create new replacement commits instead of editing the existing commits. More on that later!) This means that if you do make a mistake, even on an important branch, like main, it's OK. You can easily revert that change, or roll back the branch pointer to the commit where everything was fine.":
          '即使出错也没关系！提交是不可变的，不能直接修改。（注意：你可以改写历史，但这会创建新的替代提交，而不是编辑已有提交，后文会详细介绍。）因此，即使你在 main 这样的重要分支上出错，也可以轻松撤销更改，或将分支指针回退到一切正常的提交。',
        "The benefits of this can't be overstated. Not only does it create a safer environment for the project and code, but it fosters a development environment where developers can be braver, trusting that Git has their back.":
          '这项能力的好处怎么强调都不为过。它不仅让项目和代码更加安全，也让开发者更有信心尝试新想法，因为 Git 可以帮助他们恢复更改。',
        "If you're getting started with Git, a great place to learn the basic commands is the":
          '如果你刚开始学习 Git，可以通过以下资源了解基础命令',
        "It's translated into many languages,": '该指南已翻译成多种语言，',
        'and a great starting place for the fundamentals on the command line.': '是学习命令行基础知识的好起点。',
        "Some of the most important and most used commands that you'll find there are:": '其中最重要、最常用的命令包括：',
        'git init turns any directory into a Git repository.': 'git init 可以将任意目录初始化为 Git 仓库。',
        'git init is one way to start a new project with Git. To start a repository, use either git init or git clone – not both.':
          'git init 是使用 Git 开始新项目的一种方式。要创建仓库，请使用 git init 或 git clone，不要同时使用两者。',
        "Starting a new project can be confusing. Sometimes, it's unclear if you should use git init, git clone, or both.":
          '开始新项目时，有时会让人困惑，不确定应该使用 git init、git clone，还是两者都用。',
        "Your project may already exist locally, but it doesn't have Git yet. git init is probably the right choice for you. This is only run once, even if other collaborators share the project.":
          '你的项目可能已经存在于本地，但尚未使用 Git。此时 git init 通常是合适的选择。即使其他协作者也参与项目，此操作也只需执行一次。',
        'First, initialize the repository.': '首先，初始化仓库。',
        'Once you have initialized the repository, create a remote repository somewhere like GitHub.com.':
          '初始化仓库后，在 GitHub.com 等平台上创建远程仓库。',
        'If the repository already exists on a remote, you would choose to git clone and not git init.':
          '如果远程仓库已经存在，应使用 git clone，而不是 git init。',
        'The git clone command is used to create a copy of a specific repository or branch within a repository.':
          'git clone 命令用于复制指定仓库，或仓库中的特定分支。',
        'Git is a distributed version control system. Maximize the advantages of a full repository on your own machine by cloning.':
          'Git 是分布式版本控制系统。通过克隆在自己的计算机上获取完整仓库，充分发挥它的优势。',
        "When you clone a repository, you don't get one file, as you may in other centralized version control systems. By cloning with Git, you get the entire repository – all files, all branches, and all commits.":
          '克隆仓库时，你得到的不是像集中式版本控制系统那样的单个文件，而是整个仓库，包括所有文件、分支和提交。',
        'The git add command adds new or changed files in your working directory to the Git staging area.':
          'git add 命令会将工作目录中的新文件或已更改文件添加到 Git 暂存区。',
        'git add is an important command – without it, no git commit would ever do anything. Sometimes, git add can have a reputation for being an unnecessary step in development. But in reality, git add is an important and powerful tool. git add allows you to shape history without changing how you work.':
          'git add 是一个重要命令——没有它，git commit 就无法提交任何内容。有人可能觉得 git add 是开发中多余的一步，但实际上它是一个强大而重要的工具，可以在不改变工作方式的情况下塑造项目历史。',
        'git commit creates a commit, which is like a snapshot of your repository. These commits are snapshots of your entire repository at specific times. You should make new commits often, based around logical units of change. Over time, commits should tell a story of the history of your repository and how it came to be the way that it currently is. Commits include lots of metadata in addition to the contents and message, like the author, timestamp, and more.':
          'git commit 会创建一次提交，就像仓库的快照。这些提交记录仓库在特定时间点的完整状态。建议围绕逻辑清晰的更改单元经常创建提交。随着时间推移，提交记录会讲述仓库的历史和演变过程。除了内容和提交说明，提交还包含作者、时间戳等元数据。',
        'Commits are the building blocks of "save points" within Git\'s version control.': '提交是 Git 版本控制中“保存点”的基本组成部分。',
        'There are some operations with git remote, like git remote -v, that you may use occasionally.':
          '你可能偶尔会使用 git remote -v 等 git remote 操作。',
        'But, the concept of a remote within Git is important and powers many of the other operations.':
          '不过，远程仓库是 Git 中的重要概念，也是许多其他操作的基础。',
        'git remote manages the set of remotes that you are tracking with your local repository.':
          'git remote 用于管理本地仓库所跟踪的远程仓库。',
        'git status shows the current state of your Git working directory and staging area.':
          'git status 会显示 Git 工作目录和暂存区的当前状态。',
        "When in doubt, run git status. This is always a good idea. The git status command only outputs information, it won't modify commits or changes in your local repository.":
          '有疑问时就运行 git status，这总是个好习惯。该命令只会输出信息，不会修改本地仓库中的提交或更改。',
        'A useful feature of git status is that it will provide helpful information depending on your current situation. In general, you can count on it to tell you:':
          'git status 会根据当前情况提供有用信息。通常，它会告诉你：',
        'During merge conflicts, git status will also tell you exactly which files are the source of the conflict.':
          '发生合并冲突时，git status 还会准确指出哪些文件存在冲突。',
        "git pull updates your current local working branch and all of the remote tracking branches. It's a good idea to run git pull regularly on the branches you are working on locally.":
          'git pull 会更新当前本地工作分支以及所有远程跟踪分支。建议定期在本地正在使用的分支上运行 git pull。',
        "Without git pull, (or the effect of it,) your local branch wouldn't have any of the updates that are present on the remote.":
          '如果不运行 git pull（或执行相同效果的操作），本地分支就不会包含远程仓库中的更新。',
        'git pull is the most common way to update your repository.': 'git pull 是更新仓库最常见的方式。',
        'git push uploads all local branch commits to the corresponding remote branch.':
          'git push 会将本地分支的所有提交上传到对应的远程分支。',
        'git push updates the remote branch with local commits. It is one of the four commands in Git that prompts interaction with the remote repository. You can also think of git push as update or publish.':
          'git push 会使用本地提交更新远程分支。它是 Git 中会与远程仓库交互的四个命令之一，也可以理解为更新或发布。',
        'Git can be installed on the most common operating systems like Windows, Mac, and Linux. In fact, Git comes installed by default on most Mac and Linux machines!':
          'Git 可以安装在 Windows、Mac 和 Linux 等常见操作系统上。事实上，大多数 Mac 和 Linux 计算机默认已安装 Git！',
        'To see if you already have Git installed, open up your terminal application.': '要检查是否已安装 Git，请打开终端应用程序。',
        'If you\'re on a Mac, look for a command prompt application called "Terminal".':
          '如果使用 Mac，请找到名为“Terminal”的命令行应用程序。',
        'If you\'re on a Windows machine, open the windows command prompt or "Git Bash".':
          '如果使用 Windows，请打开命令提示符或“Git Bash”。',
        "Once you've opened your terminal application, type": '打开终端应用程序后，输入',
        'Once the installer has started, follow the instructions as provided in the Git Setup wizard screen until the installation is complete.':
          '启动安装程序后，按照 Git 安装向导中的说明完成安装。',
        'Open the windows command prompt (or Git Bash if you selected not to use the standard Git Windows Command Prompt during the Git installation).':
          '打开 Windows 命令提示符（如果安装 Git 时选择不使用标准命令提示符，则打开 Git Bash）。',
        "To get started with the GitHub in VS Code, you'll need to create an account and install the GitHub Pull Requests and Issues extension.":
          '要开始在 VS Code 中使用 GitHub，需要创建账户并安装 GitHub Pull Requests and Issues 扩展。',
        'List the current remotes associated with the local repository': '列出与本地仓库关联的远程仓库',
        'Add a remote': '添加远程仓库',
        'Remove a remote': '移除远程仓库',
        'Stage a specific directory or file': '暂存指定目录或文件',
        'Interactively stage hunks of changes': '以交互方式暂存更改块',
        'Create a branch:': '创建分支：',
        'Checkout to that branch:': '切换到该分支：',
        'Change a file or files': '修改一个或多个文件',
        'Save the file or files': '保存文件',
        'Commit the changes:': '提交更改：',
        'Push the changes to the remote branch:': '将更改推送到远程分支：',
        "Check what branch you are currently on with git status. If you are working on a protected branch, like main, you may be unable to push commits directly to the remote. If this happens to you, it's OK! You can fix this a few ways.":
          '使用 git status 检查当前分支。如果你正在使用 main 等受保护分支，可能无法直接向远程推送提交。遇到这种情况也没关系，可以通过几种方式解决。',
        'Git stores changes in SHA hashes, which work by compressing text files. That makes Git a very good version control system (VCS) for software programming, but not so good for binary files like images or videos.':
          'Git 会将更改保存在 SHA 哈希值中，并通过压缩文本文件运作。因此，Git 非常适合用于软件开发的版本控制系统 (VCS)，但不太适合管理图片或视频等二进制文件。',
        'Like we mentioned above, Git uses SHA compression, which makes it very fast.': '如前所述，Git 使用 SHA 压缩，因此速度非常快。',
        "Git can handle merge conflicts, which means that it's OK for multiple people to work on the same file at the same time. This opens up the world of development in a way that isn't possible with centralized version control. You have access to the entire project, and if you're working on a branch, you can do whatever you need to and know that your changes are safe.":
          'Git 能处理合并冲突，因此多人可以同时编辑同一个文件。这让开发工作不再受集中式版本控制的限制。你可以访问整个项目；在分支上工作时，也能放心进行所需修改。',
        'open source as a part of the github/training-kit repository': '作为 github/training-kit 仓库的一部分以开源方式提供',
        "git status: Always a good idea, this command shows you what branch you're on, what files are in the working or staging directory, and any other important information.":
          'git status：随时执行都是好习惯。此命令会显示当前所在分支、工作目录或暂存区中的文件，以及其他重要信息。',
        'git branch: This shows the existing branches in your local repository. You can also use git branch [branch-name] to create a branch from your current location, or git branch --all to see all branches, both the local ones on your machine, and the remote tracking branches stored from the last git pull or git fetch from the remote.':
          'git branch：显示本地仓库中的现有分支。你也可以使用 git branch [branch-name] 从当前位置创建分支，或使用 git branch --all 查看所有分支，包括电脑上的本地分支，以及上次从远程执行 git pull 或 git fetch 时保存的远程跟踪分支。',
        'git checkout [branch-name]: Switches to the specified branch and updates the working directory.':
          'git checkout [branch-name]：切换至指定分支并更新工作目录。',
        'git add [file]: Snapshots the file in preparation for versioning, adding it to the staging area.':
          'git add [file]：为文件建立快照以准备进行版本控制，并将它加入暂存区。',
        'git commit -m "descriptive message": Records file snapshots permanently in the version history.':
          'git commit -m "descriptive message"：将文件快照永久记录在版本历史中。',
        'git pull: Updates your current local working branch with all new commits from the corresponding remote branch on GitHub. git pull is a combination of git fetch and git merge.':
          'git pull：使用 GitHub 上对应远程分支的所有新提交更新当前的本地工作分支。git pull 结合了 git fetch 和 git merge。',
        'git push: Uploads all local branch commits to the remote.': 'git push：将本地分支的所有提交上传至远程。',
        'git log: Browse and inspect the evolution of project files.': 'git log：浏览并检视项目文件的演变历程。',
        'git remote -v: Show the associated remote repositories and their stored name, like origin.':
          'git remote -v：显示关联的远程仓库及其保存名称，例如 origin。',
        'Introduction to GitHub Learning Lab course': 'GitHub Learning Lab 入门课程',
        'The main branch is usually called main. We want to work on another branch, so we can make a pull request and make changes safely. To get started, create a branch off of main. Name it however you\'d like – but we recommend naming branches based on the function or feature that will be the focus of this branch. One person may have several branches, and one branch may have several people collaborate on it – branches are for a purpose, not a person. Wherever you currently "are" (wherever HEAD is pointing, or whatever branch you\'re currently "checked out" to) will be the parent of the branch you create. That means you can create branches from other branches, tags, or any commit! But, the most typical workflow is to create a branch from main – which represents the most current production code.':
          'main 分支通常就称为 main。我们会在另一个分支上工作，以便安全地创建拉取请求并进行修改。首先，从 main 创建分支。分支名称可自行决定，但建议依据分支要处理的功能或特性命名。一个人可以有多个分支，也可以由多人共同协作同一个分支——分支是为了特定用途而设，不是属于某个人。你当前所在的位置（HEAD 指向的位置，也就是当前检出的分支）会成为新分支的来源。因此，你可以从其他分支、标签或任何提交创建分支！不过，最常见的做法是从代表最新正式环境代码的 main 创建分支。',
        'Once you\'ve created a branch, and moved the HEAD pointer to it by "checking out" to that branch, you\'re ready to get to work. Make the changes in your repository using your favorite text editor or IDE.':
          '创建分支并通过「检出」将 HEAD 指标移至该分支后，就可以开始工作。使用你喜爱的文本编辑器或 IDE 修改仓库中的内容。',
        "Next, save your changes. You're ready to start the commit!": '接着保存更改，就可以开始创建提交！',
        "So far, if you've made a commit locally, you're the only one that can see it. To let others see your work and begin collaboration, you should \"push\" your changes using git push. If you're pushing from a branch for the first time that you've created locally, you may need to give Git some more information. git push -u origin [branch-name] tells Git to push the current branch, and create a branch on the remote that matches it with the same name – and also, create a relationship with that branch so that git push will be enough information in the future.":
          '当前为止，如果你只在本地建立了提交，只有你看得到这些内容。若要让其他人看到你的工作并开始协作，请使用 git push「推送」更改。如果是首次推送本地建立的分支，可能需要提供更多信息。git push -u origin [branch-name] 会指示 Git 推送当前分支，并在远程建立同名分支，同时建立跟踪关系；之后只需执行 git push 即可。',
        "By default, git push only pushes the branch that you've currently checked out to.":
          '根据默认，git push 只会推送当前已检出的分支。',
        "Pushing a branch, or new commits, to a remote repository is enough if a pull request already exists, but if it's the first time you're pushing that branch, you should open a new pull request. A pull request is a comparison of two branches – typically main, or the branch that the feature branch was created from, and the feature branch. This way, like branches, pull requests are scoped around a specific function or addition of work, rather than the person making the changes or the amount of time the changes will take.":
          '如果拉取请求已存在，只要将分支或新提交推送至远程仓库即可；如果是首次推送该分支，则应创建新的拉取请求。拉取请求会比较两个分支，通常是 main（或功能分支的来源分支）与功能分支。如此一来，拉取请求就像分支一样，以特定功能或新增工作为范围，而不是以修改者或所需时间为范围。',
        "Pull requests are the powerhouse of GitHub. Integrated tests can automatically run on pull requests, giving you immediate feedback on your code. Peers can give detailed code reviews, letting you know if there are changes to make, or if it's ready to go.":
          '拉取请求是 GitHub 协作的核心。集成测试可在拉取请求上自动执行，让你立即取得代码的反馈。同事也能进行详细的代码审查，指出需要修改之处，或确认内容已准备就绪。',
        'Make sure you start your pull requests off with the right information. Put yourself in the shoes of your teammates, or even of your future self. Include information about what this change relates to, what prompted it, what is already done, what is left to do, and any specific asks for help or reviews. Include links to relevant work or conversations. Pull request templates can help make this process easy by automating the starting content of the body of pull requests.':
          '创建拉取请求时，请提供适当信息。试着站在队友或未来自己的角度思考，说明这项更改的相关内容、原因、已完成和待处理事项，以及需要协助或审查的具体要求，并附上相关工作或讨论的关联。拉取请求范本可自动填入内文起始内容，让流程更轻松。',
        "Once the pull request is open, then the real fun starts. It's important to recognize that pull requests aren't meant to be open when work is finished. Pull requests should be open when work is beginning! The earlier you open a pull request, the more visibility the entire team has to the work that you're doing. When you're ready for feedback, you can get it by integrating tests or requesting reviews from teammates.":
          '拉取请求开启后，真正有趣的协作才开始。请记住，拉取请求不是等工作完成后才开启，而是工作一开始就可以开启！越早开启，团队就越能掌握你的工作进度。准备好取得反馈时，可以集成测试或请队友审查。',
        "It's very likely that you will want to make more changes to your work. That's great! To do that, make more commits on the same branch. Once the new commits are present on the remote, the pull request will update and show the most recent version of your work.":
          '你很可能还会想继续修改，这完全没问题！只要在同一分支上建立更多提交即可。新提交推送至远程后，拉取请求便会更新并显示最新版本。',
        "Once you and your team decide that the pull request looks good, you can merge it. By merging, you integrate the feature branch into the other branch (most typically the main branch). Then, main will be updated with your changes, and your pull request will be closed. Don't forget to delete your branch! You won't need it anymore. Remember, branches are lightweight and cheap, and you should create a new one when you need it based on the most recent commit on the main branch.":
          '你和团队确认拉取请求没有问题后，就可以合并它。合并会将功能分支整合到另一个分支（通常是 main）。接着，main 会包含你的更改，而拉取请求也会关闭。别忘了删除不再需要的分支！分支轻量且建立成本低；下次需要时，请从 main 最新的提交建立新分支。',
        'If you choose not to merge the pull request, you can also close pull requests with unmerged changes.':
          '如果决定不合并拉取请求，也可以直接关闭尚未合并更改的拉取请求。',
        "If you're wondering where Git ends and GitHub begins, you're not alone. They are tied closely together to make working with them both a seamless experience. While Git takes care of the underlying version control, GitHub is the collaboration platform built on top of it. GitHub is the place for pull requests, comments, reviews, integrated tests, and so much more. Most developers work locally to develop and use GitHub for collaboration. That ranges from using GitHub to host the shared remote repository to working with colleagues and capitalizing on features like protected branches, code review, GitHub Actions, and more.":
          '如果你想知道 Git 和 GitHub 各自负责什么，你并不孤单。两者紧密结合，让工作流程更加顺畅。Git 负责底层版本控制，GitHub 则是在此基础上建构的协作平台。拉取请求、评论、审查、集成测试等功能都能在 GitHub 上完成。多数开发者会在本地进行开发，并使用 GitHub 协作；既可以用它托管共享远程仓库，也可以与同事合作并运用受保护分支、代码审查和 GitHub Actions 等功能。',
        'Learn new skills by completing fun, realistic projects in your very own GitHub repository.':
          '在自己的 GitHub 仓库中完成有趣且贴近实务的项目，学习新技能。',
        "Once you've opened your terminal application, type git version. The output will either tell you which version of Git is installed, or it will alert you that git is an unknown command. If it's an unknown command, read further and find out how to install Git.":
          '开启终端应用程序后，输入 git version。输出结果会显示已安装的 Git 版本；如果系统提示这是未知命令，请继续阅读以了解如何安装 Git。',
        "Most versions of MacOS will already have Git installed, and you can activate it through the terminal with git version. However, if you don't have Git installed for whatever reason, you can install the latest version of Git using one of several popular methods as listed below:":
          '大多数版本的 macOS 都已安装 Git，你可以在终端中执行 git version 来启用它。如果因故尚未安装 Git，可以使用下列几种常见方法安装最新版本：',
        'Once the installer has started, follow the instructions as provided until the installation is complete.':
          '安装程序启动后，依照屏幕提示完成安装。',
        'Open the command prompt "terminal" and type git version to verify Git was installed.':
          '开启命令提示符「终端」，输入 git version 以确认 Git 已安装。',
        'Open up a terminal window and install Git using the following command: brew install git.':
          '开启终端窗口，并使用以下命令安装 Git：brew install git。',
        'Once the command output has been completed, you can verify the installation by typing: git version.':
          '命令执行完毕后，输入 git version 即可确认安装结果。',
        'Fun fact: Git was originally developed to version the Linux operating system! So, it only makes sense that it is easy to configure to run on Linux.':
          '小知识：Git 最初是为 Linux 作业系统的版本控制而开发的！因此，在 Linux 上设置 Git 自然也很简单。',
        'You can install Git on Linux through the package management tool that comes with your distribution.':
          '你可以通过 Linux 发行版内建的软件包管理工具安装 Git。',
        "It's a good idea to make sure you're running the latest version. To do so, Navigate to your command prompt shell and run the following command to make sure everything is up-to-date: sudo apt-get update.":
          '建议确认自己使用的是最新版本。请开启命令行 Shell，并执行以下命令确保所有软件包信息皆为最新：sudo apt-get update。',
        'To install Git, run the following command: sudo apt-get install git-all.':
          '若要安装 Git，请执行以下命令：sudo apt-get install git-all。',
        'To install Git, navigate to your command prompt shell and run the following command: sudo dnf install git-all.':
          '若要安装 Git，请开启命令行 Shell 并执行以下命令：sudo dnf install git-all。',
        "To initialize a repository, Git creates a hidden directory called .git. That directory stores all of the objects and refs that Git uses and creates as a part of your project's history. This hidden .git directory is what separates a regular directory from a Git repository.":
          '初始化仓库时，Git 会建立名为 .git 的隐藏目录。此目录会保存 Git 使用的所有对象和引用，并记录项目历史；这个隐藏的 .git 目录正是一般目录与 Git 仓库的区别。',
        'git init: Transform the current directory into a Git repository': 'git init：将当前目录转换为 Git 仓库',
        'git init <directory>: Transform a directory in the current path into a Git repository':
          'git init <directory>：将当前路径中的指定目录转换为 Git 仓库',
        "git init --bare: Create a new bare repository (a repository to be used as a remote repository only, that won't contain active development)":
          'git init --bare：创建新的裸仓库（仅供作为远程仓库使用，不包含实际开发工作）',
        'Then, add the remote URL to your local git repository with git remote add origin <URL>. This stores the remote URL under a more human-friendly name, origin.':
          '接着，使用 git remote add origin <URL> 将远程 URL 加入本地 Git 仓库。这会以更容易辨识的名称 origin 保存远程 URL。',
        'Shape your history into at least one commit by using git add to stage the existing files, and git commit to make the snapshot.':
          '使用 git add 暂存现有文件，再使用 git commit 建立快照，让历史记录至少包含一次提交。',
        'Once you have at least one commit, you can push to the remote and set up the tracking relationship for good with git push -u origin main.':
          '至少建立一次提交后，就可以推送至远程，并使用 git push -u origin main 设置跟踪关系。',
        "Cloning a repository is typically only done once, at the beginning of your interaction with a project. Once a repository already exists on a remote, like on GitHub, then you would clone that repository so you could interact with it locally. Once you have cloned a repository, you won't need to clone it again to do regular development.":
          '通常只会在开始参与项目时复制一次仓库。远程（例如 GitHub）已有仓库时，你可以先复制它，再于本地进行操作。复制完成后，日常开发不必再次复制。',
        'The ability to work with the entire repository means that all developers can work more freely. Without being limited by which files you can work on, you can work on a feature branch to make changes safely. Then, you can:':
          '能够使用整个仓库，代表所有开发者都能更自由地工作。你不受可编辑文件的限制，可以在功能分支上安全地进行修改，接着可以：',
        'later use git push to share your branch with the remote repository': '之后使用 git push 将分支分享至远程仓库',
        'open a pull request to compare the changes with your collaborators': '开启拉取请求与协作者比较更改内容',
        'git clone --mirror: Clone a repository but without the ability to edit any of the files. This includes the refs or branches. You may want to use this if you are trying to create a secondary copy of a repository on a separate remote and you want to match all of the branches. This may occur during configuration using a new remote for your Git hosting, or when using Git during automated testing.':
          'git clone --mirror：复制仓库，但无法编辑任何文件，也包含参照或分支。如果你想在另一个远程建立仓库的副本并保留所有分支，可能会用到此选项，例如设置新的 Git 托管远程，或在自动化测试中使用 Git。',
        'git clone --single-branch: Clone only a single branch': 'git clone --single-branch：只复制单一分支',
        'git clone --sparse: Instead of populating the working directory with all of the files in the current commit recursively, only populate the files present in the root directory. This could help with performance when cloning large repositories with many directories and sub-directories.':
          'git clone --sparse：不递归填入当前提交中的所有文件，只填入根目录中的文件。复制包含许多目录和子目录的大型仓库时，这可能有助于提升性能。',
        'git clone --recurse-submodules[=<pathspec]: After the clone is created, initialize and clone submodules within based on the provided pathspec (or all submodules if no pathspec is given). This may be a good option if you are cloning a repository that you know to have submodules, and you will be working with those submodules as dependencies in your local development.':
          'git clone --recurse-submodules[=<pathspec>]：完成复制后，依据指定的路径规格初始化并复制其中的子模块；若未提供路径规格，则处理所有子模块。如果仓库包含子模块，且你要在本地开发时将它们当作依赖项，这会是合适的选项。',
        "As you're working, you change and save a file, or multiple files. Then, before you commit, you must git add. This step allows you to choose what you are going to commit. Commits should be logical, atomic units of change – but not everyone works that way. Maybe you are making changes to files that aren't logical or atomic units of change. git add allows you to systematically shape your commits and your history anyway.":
          '工作时，你可能会修改并保存一个或多个文件。提交前必须执行 git add，选择要纳入提交的内容。提交应该是合乎逻辑且不可再分的更改单位，但实际工作未必总是如此。即使修改内容并非单一更改单位，仍可通过 git add 有系统地整理提交与历史记录。',
        'git add [filename] selects that file, and moves it to the staging area, marking it for inclusion in the next commit. You can select all files, a directory, specific files, or even specific parts of a file for staging and commit.':
          'git add [filename] 会选取指定文件并将它移至暂存区，标记为下一次提交的内容。你可以选取所有文件、某个目录、特定文件，甚至文件中的特定部分来暂存和提交。',
        'This means if you git add a deleted file the deletion is staged for commit. The language of "add" when you\'re actually "deleting" can be confusing. If you think or use git stage in place of git add, the reality of what is happening may be more clear.':
          '因此，对已删除的文件执行 git add，实际上是将删除操作暂存以供提交。明明是在「删除」，却使用「新增」这个词可能令人困惑；改用 git stage 来理解或操作，或许更容易看出实际作用。',
        'git add <path>: Stage a specific directory or file': 'git add <path>：暂存指定目录或文件',
        'git add -A: Stage all files (that are not listed in the .gitignore) in the entire repository':
          'git add -A：暂存整个仓库中的所有文件（.gitignore 所列文件除外）',
        'git add -p: Interactively stage hunks of changes': 'git add -p：以交互方式暂存更改区块',
        'Staging all available files is a popular, though risky, operation. This can save time, but the risks are two-fold:':
          '一次暂存所有可用文件很常见，但也有风险。虽然可以节省时间，仍有两方面的隐忧：',
        'By staging all available changes, the clarity of your history will likely suffer. Being able to shape your history is one of the greatest advantages of using Git. If your commits are too large, contain unrelated changes, or are unclearly described in the commit message, you will lose the benefits of viewing and changing history.':
          '一次暂存所有更改可能会降低历史记录的清晰度。能够整理历史记录是使用 Git 的主要优势之一。如果提交范围太大、包含不相关的更改，或提交讯息描述不清楚，就无法充分发挥查看和修改历史记录的好处。',
        "By using an option to add all files at once, you may accidentally stage and commit a file. Most common flags don't add files tracked in the .gitignore file. But, any file not listed in the .gitignore file will be staged and committed. This applies to large binary files, and files containing sensitive information like passwords or authentication tokens.":
          '使用一次新增所有文件的选项时，可能会不小心将某些文件暂存并提交。大多数常用选项不会加入 .gitignore 所跟踪的文件，但未列在 .gitignore 中的文件都会被暂存并提交，其中可能包括大型二进制文件，或含有密码、身份验证令牌等敏感信息的文件。',
        'The safest and clearest way to use git add is by designating the specific file or directory to be staged. The syntax for this could look like:':
          '使用 git add 最安全、清楚的方式，是指定要暂存的文件或目录。语法如下：',
        "By using commits, you're able to craft history intentionally and safely. You can make commits to different branches, and specify exactly what changes you want to include. Commits are created on the branch that you've currently checked out to (wherever HEAD is pointing) so it's always a good idea to run git status before making a commit, to check that you're checked out to the branch that you intend to be. Before you commit, you will need to stage any new changes that you'd like to include in the commit using git add [file].":
          '通过提交，你可以有意识且安全地塑造历史记录。你可以在不同分支上创建提交，并明确指定要纳入的更改。提交会建立在当前检出的分支上（也就是 HEAD 指向的位置），因此提交前最好执行 git status，确认当前所在分支正是预期的分支。提交前，也必须使用 git add [file] 暂存想纳入的新更改。',
        "Commits are lightweight SHA hashes, objects within Git. As long as you're working with text files, you won't need to worry about how many files you have, how big they are, or how many commits you make. Git can handle it!":
          '提交是轻量的 SHA 哈希值，也是 Git 中的物件。只要处理的是文本文件，就不必担心文件数量、大小或提交次数，Git 都能应付！',
        "Commits have two phases to help you craft commits properly. Commits should be logical, atomic units of change that represent a specific idea. But, not all humans work that way. You may get carried away and end up solving two or three problems before you remember to commit! That's OK – Git can handle that. Once you're ready to craft your commits, you'll use git add <FILENAME> to specify the files that you'd like to \"stage\" for commit. Without adding any files, the command git commit won't work. Git only looks to the staging area to find out what to commit. Staging, or adding, files, is possible through the command line, and also possible with most Git interfaces like GitHub Desktop by selecting the lines or files that you'd like to stage.":
          '提交流程分为两个阶段，能帮助你妥善创建提交。提交应是代表特定想法、合乎逻辑且不可再分的更改单位，但不是每个人都能如此工作。有时你可能一口气解决了两三个问题才想起要提交，这也没关系，Git 能处理。准备整理提交时，使用 git add <FILENAME> 指定要「暂存」的文件。若没有新增任何文件，git commit 就无法执行。Git 只会从暂存区判断要提交哪些内容。你可以通过命令行暂存文件，也能在 GitHub Desktop 等 Git 介面中选取要暂存的代码行或文件。',
        'Sometimes, you may need to change history. You may need to undo a commit. If you find yourself in this situation, there are a few very important things to remember:':
          '有时你可能需要修改历史记录或撤销提交。遇到这种情况时，请记住以下几点：',
        "Changing history for collaborators can be problematic in a few ways. Imagine – You and another collaborator have the same repository, with the same history. But, they make a change that deletes the most recent commit. They continue new commits from the commit directly before that. Meanwhile, you keep working with the commit that the collaborator tried to delete. When they push, they'll have to 'force push', which should show to them that they're changing history. What do you think will happen when you try to push?":
          '为协作者改写历史可能会造成一些问题。假设你和另一位协作者有相同的仓库及历史记录，但对方删除了最新提交，并从前一次提交继续工作；你却仍以对方试图删除的提交为基础继续工作。对方推送时必须「强制推送」，这表示历史记录已被改写。那么你接着推送时会发生什么事呢？',
        'The most common result is that your git push would return the "deleted" commit to a shared history. (First, you would git pull if you were working on the same branch, and then merge, but the results would be the same.) This means that whatever was so important to delete is now back in the repository. A password, token, or large binary file may return without ever alerting you.':
          '最常见的结果是，git push 会让「已删除」的提交重新回到共享历史记录中。（若你们在同一分支工作，会先执行 git pull 再合并，但结果相同。）这表示原本重要到必须删除的内容又回到仓库，密码、权杖或大型二进制文件甚至可能在毫无提示的情况下重新出现。',
        'git revert is the safest way to change history with Git. Instead of deleting existing commits, git revert looks at the changes introduced in a specific commit, then applies the inverse of those changes in a new commit. It functions as an "undo commit" command, without sacrificing the integrity of your repository\'s history. git revert is always the recommended way to change history when it\'s possible.':
          'git revert 是使用 Git 修改历史记录最安全的方式。它不会删除现有提交，而是找出特定提交引入的更改，并在新提交中套用相反的更改。它就像「撤销提交」命令，不会破坏仓库历史记录的完整性。只要可行，建议一律使用 git revert 修改历史。',
        "If you're changing history and undoing commits, you should know about git reflog. If you get into trouble, the reflog could get you out of trouble. The reflog is a log of every commit that HEAD has pointed to. So, for example, if you use git reset and unintentionally lose commits, you can find and access them with git reflog.":
          '如果要改写历史或撤销提交，应该了解 git reflog。遇到问题时，reflog 可能会帮你脱困。reflog 会记录 HEAD 曾指向的每次提交。例如，若使用 git reset 时不小心遗失提交，可以通过 git reflog 找回并访问它们。',
        "Once you've staged the files that you want to include in your commit, you're ready. Whether you commit in a tool like GitHub Desktop, or through your command line, the commit message is important. Commit messages should be short and descriptive of your change. If you are looking through your repository's history, you'll be guided by the commit messages, so they should tell a story. Commits in the command line can include the message with the following format:":
          '暂存好要纳入提交的文件后，就可以创建提交。无论使用 GitHub Desktop 等工具或命令行，提交讯息都很重要。讯息应简短并清楚描述更改，让浏览仓库历史记录的人能通过提交讯息了解过程。命令行提交讯息可使用以下格式：',
        'Commit messages should be present tense and directive, like the following examples:': '提交讯息应使用现在式并采取指令语气，例如：',
        "If you'd like to include more context in your commit messages, you can also include an extended commit message.":
          '如果想在提交讯息中补充更多背景，也可以使用较长的提交讯息。',
        "If you try running git remote -v in your repositories, you'll probably see something called origin. You may notice origin in many messages from Git. origin is the human-friendly name for the URL that the remote repository is stored at. It's like a key-value pair, and origin is the default.":
          '在仓库中执行 git remote -v 时，你可能会看到名为 origin 的项目。Git 的许多讯息中也会出现 origin。它是远程仓库 URL 的易读名称，类似键值配对，而且是默认名称。',
        'You may need or want to work with multiple remotes for one local repository. This can be common in open source when a contributor needs to create a fork of a repository to have permission to push changes to the remote.':
          '你可能需要或想要让一个本地仓库连线多个远程。在开源项目中，贡献者常会建立仓库的分叉，才能取得向远程推送更改的权限。',
        "In this case, it's common to create and clone a fork. Then, the default remote would be origin, in reference to the fork. To make it easier to pull any changes to update the local copy of the fork from the original repository, many people add the original repository as a remote also. It's typical to name this remote upstream.":
          '此时通常会建立并复制一个分叉，然后将该分叉设为名为 origin 的默认远程。为了方便从原始仓库拉取更改并更新分叉的本地副本，许多人也会将原始仓库加入为另一个远程，通常命名为 upstream。',
        'There are four commands within Git that prompt communication with the remote. Unless you are using one of these four commands, all of your work is only happening locally.':
          'Git 中有四个命令会与远程通讯。除非使用其中一个，否则所有工作都只会在本地进行。',
        'The concept of branches can be confusing once it is combined with the concept of remotes. Git keeps track of the branches that you work on locally, as well as each of the branches in every remote associated with your local repo.':
          '分支和远程的概念结合后可能会令人困惑。Git 会跟踪你在本地工作的分支，以及本地仓库所关联之每个远程中的所有分支。',
        'If you run git branch --all in your repository, you will notice a long list of branches. The branches that (by default) appear in red are the remote tracking branches. These branches are read-only copies of the branches on the remote. These update every time you run git fetch or git pull.':
          '在仓库中执行 git branch --all 时，会看到一长串分支。默认以红色显示的分支是远程跟踪分支，它们是远程分支的唯读副本，每次执行 git fetch 或 git pull 时都会更新。',
        "These don't take up much room, so it's okay that Git does this by default. But, these will stack up over time – they are not deleted automatically.":
          '这些分支不会占用太多空间，因此 Git 默认如此处理并无妨。不过，它们会随时间积累，不会自动删除。',
        'To delete the remote tracking branches that are deleted on the remote, run git fetch --prune. This is safe to do if you are using GitHub, because branches merged via pull requests can be restored.':
          '若要删除远程已不存在的远程跟踪分支，请执行 git fetch --prune。使用 GitHub 时可以安心执行，因为通过拉取请求合并的分支都能还原。',
        'Where HEAD is pointing, whether that is a branch or a commit (this is where you are "checked out" to)':
          'HEAD 当前指向何处，可能是分支或提交（也就是当前「检出」的位置）',
        'If you have any changed files in your current directory that have not yet been committed': '当前目录中是否有尚未提交的已更改文件',
        'If your current local branch is linked to a remote branch, then git status will tell you if your local branch is behind or ahead by any commits':
          '如果当前的本地分支已关联远程分支，git status 会告诉你本地分支落后或超前几个提交',
        'git status: Most often used in its default form, this shows a good base of information':
          'git status：最常以默认形式使用，可提供丰富的基本信息',
        'git status -v: Shows more "verbose" detail including the textual changes of any uncommitted files':
          'git status -v：显示更详细的信息，包括所有未提交文件的文字更改',
        "git pull is one of the 4 remote operations within Git. Without running git pull, your local repository will never be updated with changes from the remote. git pull should be used every day you interact with a repository with a remote, at the minimum. That's why git pull is one of the most used Git commands.":
          'git pull 是 Git 中四种远程操作之一。如果不执行 git pull，本地仓库就不会收到远程更改。只要当天有操作连线远程的仓库，至少应执行一次 git pull，因此它是最常用的 Git 命令之一。',
        "git pull, a combination of git fetch + git merge, updates some parts of your local repository with changes from the remote repository. To understand what is and isn't affected by git pull, you need to first understand the concept of remote tracking branches. When you clone a repository, you clone one working branch, main, and all of the remote tracking branches. git fetch updates the remote tracking branches. git merge will update your current branch with any new commits on the remote tracking branch.":
          'git pull 结合 git fetch 和 git merge，会将远程仓库的更改更新至本地仓库的部分内容。若要了解 git pull 会影响哪些内容，必须先了解远程跟踪分支。复制仓库时，你会取得一个工作分支 main，以及所有远程跟踪分支。git fetch 会更新远程跟踪分支；git merge 则会使用远程跟踪分支上的新提交更新当前分支。',
        "However, you may want to use git fetch instead. One reason to do this may be that you expect conflicts. Conflicts can occur in this way if you have new local commits and new commits on the remote. Just like a merge conflict that would happen between two different branches, these two different lines of history could contain changes to the same parts of the same file. If you first operate git fetch, the merge won't be initiated, and you won't be prompted to solve the conflict. This gives you the flexibility to resolve the conflict later without the need for network connectivity.":
          '不过，你也可能想改用 git fetch，例如预期会发生冲突时。本地和远程都有新提交，且两条不同的历史线修改了同一文件的相同部分，就可能产生冲突。如果先执行 git fetch，就不会立即启动合并，也不会要求你解决冲突。如此一来，你可以稍后再处理冲突，不必维持网路连线。',
        'Another reason you may want to run git fetch is to update to all remote tracking branches before losing network connectivity. If you run git fetch, and then later try to run git pull without any network connectivity, the git fetch portion of the git pull operation will fail.':
          '另一个执行 git fetch 的理由，是在网路中断前更新所有远程跟踪分支。若先执行 git fetch，之后在没有网路时尝试执行 git pull，其中的 git fetch 部分仍会失败。',
        'If you do use git fetch instead of git pull, make sure you remember to git merge. Merging the remote tracking branch into your own branch ensures you will be working with any updates or changes.':
          '如果使用 git fetch 替代 git pull，请记得接着执行 git merge。将远程跟踪分支合并至自己的分支，才能确保纳入所有更新与更改。',
        'git pull --rebase: Update your local working branch with commits from the remote, but rewrite history so any local commits occur after all new commits coming from the remote, avoiding a merge commit.':
          'git pull --rebase：使用远程提交更新本地工作分支，并改写历史，让本地提交排在远程所有新提交之后，避免产生合并提交。',
        'git pull --force: This option allows you to force a fetch of a specific remote tracking branch when using the <refspec> option that would otherwise not be fetched due to conflicts. To force Git to overwrite your current branch to match the remote tracking branch, read below about using git reset.':
          'git pull --force：使用 <refspec> 选项时，如果特定远程跟踪分支因冲突而无法抓取，此选项可强制抓取。若要强制 Git 覆盖当前分支，使其符合远程跟踪分支，请参阅下方 git reset 的说明。',
        'git pull --all: Fetch all remotes – this is handy if you are working on a fork or in another use case with multiple remotes.':
          'git pull --all：抓取所有远程的内容。若你使用分叉或其他有多个远程的情境，这个选项会很方便。',
        "If you're already working on a branch, it is a good idea to run git pull before starting work and introducing new commits. Even if you take a small break from development, there's a chance that one of your collaborators has made changes to your branch. This change could even come from updating your branch with new changes from main.":
          '如果已在某个分支上工作，开始工作并建立新提交前最好先执行 git pull。即使只是暂停开发一小段时间，协作者也可能已修改你的分支，或从 main 更新了新内容。',
        'It is always a good idea to run git status – especially before git pull. Changes that are not committed can be overwritten during a git pull. Or, they can block the git merge portion of the git pull from executing. If you have files that are changed, but not committed, and the changes on the remote also change those same parts of the same file, Git must make a choice. Since they are not committed changes, there is no possibility for a merge conflict. Git will either overwrite the changes in your working or staging directories, or the merge will not complete, and you will not be able to include any of the updates from the remote.':
          '执行 git status 一向是好习惯，尤其是在 git pull 之前。尚未提交的更改可能会在 git pull 时遭到覆盖，也可能阻止 git pull 中的 git merge 执行。如果有已修改但尚未提交的文件，而远程也修改了同一文件的相同部分，Git 就必须做出选择。由于这些更改尚未提交，无法进行合并冲突处理；Git 可能会覆盖工作目录或暂存区中的更改，或让合并无法完成，导致远程更新无法纳入。',
        'If this happens, use git status to identify what changes are causing the problem. Either delete or commit those changes, then git pull or git merge again.':
          '如果发生这种情况，请使用 git status 找出造成问题的更改。删除或提交这些更改后，再次执行 git pull 或 git merge。',
        'Keeping the main branch up to date is generally a good idea.': '通常建议让 main 分支保持在最新状态。',
        'To effectively "undo" a git pull, you cannot undo the git fetch – but you can undo the git merge that changed your local working branch.':
          '若要有效「撤销」git pull，虽然无法撤销 git fetch，但可以撤销已更改本地工作分支的 git merge。',
        'Run git reflog and search for the commit that you would like to return to. Then, run git reset --hard <SHA> to reset HEAD and your current branch to the SHA of the commit from before the merge.':
          '执行 git reflog，找出想要返回的提交。接着执行 git reset --hard <SHA>，将 HEAD 和当前分支重设为合并前提交的 SHA。',
        'If there have been new commits on both your local branch and the remote branch, a merge commit will be created when you git pull. This recursive merge is the default merge style when there are two splits in history being brought together. But, you may want history on a branch to be only one line.':
          '如果本地分支和远程分支都有新提交，执行 git pull 时就会建立合并提交。当两条分岔的历史线重新合并时，默认会使用递归合并方式。不过，你可能希望分支的历史记录维持单一直线。',
        'Using git pull --rebase does not affect the integrity of the changes or the commits, but it does affect how history looks in the commit parent/child relationship.':
          '使用 git pull --rebase 不会影响更改或提交的完整性，但会改变历史记录中提交的父子关系。',
        "By default, git push only updates the corresponding branch on the remote. So, if you are checked out to the main branch when you execute git push, then only the main branch will be updated. It's always a good idea to use git status to see what branch you are on before pushing to the remote.":
          '根据默认，git push 只会更新远程的对应分支。因此，如果执行 git push 时检出的是 main，只有 main 会更新。推送至远程前，最好使用 git status 确认当前所在分支。',
        "After you make and commit changes locally, you can share them with the remote repository using git push. Pushing changes to the remote makes your commits accessible to others who you may be collaborating with. This will also update any open pull requests with the branch that you're working on.":
          '在本地修改并创建提交后，可以使用 git push 将更改分享至远程仓库。推送后，协作者便能访问你的提交；你当前分支上已开启的拉取请求也会一并更新。',
        "As best practice, it's important to run the git pull command before you push any new changes to the remote branch. This will update your local branch with any new changes that may have been pushed to the remote from other contributors. Pulling before you push can reduce the amount of merge conflicts you create on GitHub – allowing you to resolve them locally before pushing your changes to the remote branch.":
          '最佳做法是在推送新更改至远程分支前先执行 git pull，将其他贡献者可能已推送至远程的新更改更新到本地分支。先拉取再推送可以减少在 GitHub 上产生的合并冲突，让你能在推送前先于本地解决冲突。',
        'git push -f: Force a push that would otherwise be blocked, usually because it will delete or overwrite existing commits (Use with caution!)':
          'git push -f：强制推送原本会被阻挡的内容，通常会删除或覆盖现有提交（请谨慎使用！）',
        'git push -u origin [branch]: Useful when pushing a new branch, this creates an upstream tracking branch with a lasting relationship to your local branch':
          'git push -u origin [branch]：推送新分支时很有用，会建立上游跟踪分支，并与本地分支保持关联',
        "git push --tags: Publish tags that aren't yet in the remote repository": 'git push --tags：发布尚未存在于远程仓库的标签',
        'If you are trying to git push but are running into problems, there are a few common solutions.':
          '如果执行 git push 时遇到问题，可以尝试以下几种常见解决方法。'
      }
    ]
  ]
} satisfies PageDictionary

/**
 * 忽略规则：这些区域内的文本属于用户内容或代码，不翻译。
 * - 只忽略整块都是用户内容的元素；含界面文字的容器改为命中其中的内容元素。
 * - 选择器不要依赖会被翻译的祖先属性（aria-label、title 等），翻译后会失配。
 * - 不要命中 relative-time 等时间元素或包含它们的容器，时间由引擎单独翻译。
 * - 优先用 data-testid、itemprop、data-component、href 等语义特征；
 *   React 哈希类名只用前缀匹配：[class*="name__"]。
 * - 只在某类页面出现的规则，优先放进对应词典的 ignore。
 */

/** 跳过子树的标签（大写）；元素自身的可翻译属性仍处理 */
export const IGNORE_TAGS: ReadonlySet<string> = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'TEMPLATE',
  'TEXTAREA',
  'CODE',
  'PRE',
  'KBD',
  'SAMP',
  'VAR',
  'SVG',
  'MATH',
  'CANVAS',
  'IFRAME',
  'OBJECT'
])

/**
 * 跳过标签的放行选择器：命中的元素不按标签跳过，照常遍历子树（子树内再命中忽略规则、跳过标签的仍跳过）。
 * 只写 IGNORE_TAGS 中的标签；放行的元素仍是重新进入区域的边界
 */
export const SKIP_TAG_RELEASE_SELECTORS: readonly string[] = [
  // 提交详情页头：1 parent <sha> commit <sha>（<pre> 只为保留 flex 子项间的空格）
  '[class*="commitBranchContainer__"] > pre',
  // 个人主页活动概览雷达图：标签是界面文字，脚本一次性绘制
  'svg.js-activity-overview-graph',
  // Highcharts 图表（洞察页、规则集仪表板等）：图例、坐标轴标题、提示框（foreignObject 内的 HTML）、
  // 数据点与数据系列的无障碍名称都是界面文字；重绘时引擎按插入的文本重译
  'svg.highcharts-root',
  // 依赖分析的原生安全图表：严重性坐标标签和筛选链接说明属于界面文字。
  'package-dependencies-security-graph [data-graph-name="package-dependencies-security-insights"] > svg',
  // 社区贡献图与讨论浏览量图使用独立 SVG；只放行 GitHub 固定图表容器，用户 SVG 仍跳过
  '#community-insights-contributions svg.viz',
  '#discussion-page-views svg.viz',
  '#discussions-daily-contributors svg.viz',
  '#discussions-new-contributors svg.viz'
]

/** 通用退出标记：其内不翻译，重新进入区域也不越过 */
export const EXIT_SELECTORS: readonly string[] = [
  '[translate="no"]',
  '.notranslate',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  '[data-gcn-ignore]'
]

/**
 * 退出标记用到的属性（class 除外）：引擎观察其变化，元素因此进入忽略区域时还原其中的译文。
 * class 变化太频繁，不观察；由类名决定的忽略（.notranslate、全局与词典的类名规则）在遍历到时才生效
 */
export const EXIT_ATTRIBUTES: readonly string[] = ['translate', 'contenteditable', 'data-gcn-ignore']

/** 纯代码容器：只有代码行，不会有评审线程；重新进入区域不越过，也不在其中查找 */
export const CODE_CONTAINER_SELECTORS: readonly string[] = [
  '.blob-code',
  // 建议块的代码格只有 .blob-code-inner，GitHub 读取其文字生成提交
  '.blob-code-inner',
  '.blob-num',
  '.react-code-lines',
  '.react-code-text',
  '.react-file-line',
  '.js-file-line-container'
]

/** 共用筛选建议的名称节点；不包含说明、计数与查询值。 */
export const FILTER_SUGGESTION_NAME = ':is([class*="displayName__"], [data-component="ActionList.Item.Label"])'

/** 无值、有值是界面操作；其余标签建议只查默认名称表，原文和简繁体无障碍名称均可识别。 */
export const LABEL_SUGGESTION_NAME_SELECTOR =
  'li[role="option"]:is([aria-label$=", Label"], [aria-label$="，标签"], [aria-label$="，標籤"])' +
  ':not([aria-label="No Label, Label"], [aria-label="Has Label, Label"], [aria-label="无标签，标签"], [aria-label="有标签，标签"], [aria-label="無標籤，標籤"], [aria-label="有標籤，標籤"]) ' +
  FILTER_SUGGESTION_NAME

export const ISSUE_TYPE_SUGGESTION_NAME_SELECTOR =
  'li[role="option"]:is([aria-label$=", Type"], [aria-label$="，类型"], [aria-label$="，類型"])' +
  ':not([aria-label="No Type, Type"], [aria-label="Has Type, Type"], [aria-label="无类型，类型"], [aria-label="有类型，类型"], [aria-label="無類型，類型"], [aria-label="有類型，類型"]) ' +
  FILTER_SUGGESTION_NAME

/** 筛选建议复用为作者等动态取值时保持原文；由议题与拉取请求词典按页面启用。 */
export const FILTER_DYNAMIC_SUGGESTION_IGNORE = [
  'Author',
  'Assignee',
  'User',
  'Organization',
  'Repository',
  'Team',
  'Milestone',
  'Project',
  'Branch'
]
  .map(kind => `li[role="option"][aria-label$=", ${kind}"]:not([aria-label^="No "], [aria-label^="Has "]) ${FILTER_SUGGESTION_NAME}`)
  .join(', ')

/**
 * 标签区域：议题标签的名称、说明所在的元素（都在全局忽略列表里，自定义标签名、说明是用户内容）。
 * 区域根（最外层的忽略区域）命中这些选择器、自身不是退出标记时，根里只有一段文字（可套在逐层只有一个元素的包装里，
 * 只有图标的元素不计）、或根里各个标签区域只有一段文字时，按文字所在的最内层标签区域分别匹配：名称区域整段是语言包
 * 名称表（PageDictionary.labels）的原文、说明区域整段是说明表（labelDescriptions）的原文或命中标签正则（labelRegexp）时
 * 照常翻译；其余保持原文、不记未翻译
 */
export const LABEL_NAME_SELECTORS: readonly string[] = [
  // 经典标签（贡献页的 span.IssueLabel 里另有标签链接与说明）、React 标签令牌
  '.IssueLabel',
  '[class*="prc-Token-IssueLabel-"] [class*="prc-Token-TokenTextContainer-"]',
  // 标签页列表行的标签链接（其中是标签令牌；屏幕阅读器读的行标题由 React 读出文字拼行的无障碍名称，不收）
  '[class*="labelRowDescription__"] a[aria-label]',
  // 标签选择器（议题与拉取请求侧栏、新建议题、批量操作、关注设置）中的标签名
  '[class*="labelNameText__"]',
  '[role="option"][data-id^="LA_"] [data-component="ActionList.Item.Label"]',
  // 讨论页的经典标签菜单及搜索建议。建议类型由引擎判断，作者与自定义类别保持原文。
  '.label-select-menu-item .ActionListItem-label',
  '#discussions-search-combobox-results [data-type="filter-item"] .ActionListItem-label',
  // 经典比较页 / 拉取请求侧栏的复选框标签菜单；只处理名称，保留提交给表单的原始值
  '.label-select-menu-item .js-label-name-html'
]

/** 新建议题 / 子议题的标签摘要：多个标签名与剩余数量共用一段文字，不能按单个标签名处理。 */
export const LABEL_SUMMARY_SELECTORS: readonly string[] = [
  '[class*="pickerContentContainer__"]:has([class*="labelDotsContainer__"]) > [class*="title__"] > [class*="prc-Truncate-Truncate-"]',
  '[class*="SharedPicker-module_"][class*="_pickerContentContainer"]:has([class*="LabelDots-module_"][class*="_labelDotsContainer"]) > [class*="SharedPicker-module_"][class*="_title"] > [class*="prc-Truncate-Truncate-"]'
]

/** 标签说明区域：经典标签的提示、React 侧栏标签链接的提示与屏幕阅读器说明、标签页列表行的说明 */
export const LABEL_DESCRIPTION_SELECTORS: readonly string[] = [
  // label-color-* 关联颜色输入框，是固定格式提示；其余 label-* 提示承载用户标签说明。
  'tool-tip[for^="label-"]:not([for^="label-color-"])',
  '[class*="labelDescriptionTooltip__"]',
  '[class*="labelLink__"] > .sr-only',
  '[class*="labelRowDescriptionItemDescription__"]',
  '.label-select-menu-item .ActionListItem-description',
  '[role="option"][data-id^="LA_"] [data-component="ActionList.Description"]'
]

/**
 * 星标列表名称区域：星标页的列表卡片标题、列表页标题，以及星标菜单（存储库页、星标页、列表页的星标按钮）里的
 * 列表名与预置建议项（列表名是用户内容）。菜单有三种：select-panel 版、旧版复选框菜单、React 版 SelectPanel
 * （选项的 data-id 为 list-<编号>）。处理同标签名称区域：整段是预置名称表（PageDictionary.listNames）的原文时
 * 照常翻译，其余保持原文、不记未翻译
 */
export const LIST_NAME_SELECTORS: readonly string[] = [
  '#profile-lists-container a h3',
  '#user-profile-frame .flex-justify-between > h1',
  '[data-target~="user-list-menu.listItems"] .ActionListItem-label',
  '.js-user-list-menu-item ~ .Truncate-text',
  '.js-user-list-menu-item ~ .Truncate > .Truncate-text',
  '[role="option"][data-id^="list-"] [data-component="ActionList.Item.Label"]'
]

/**
 * 议题类型名称区域：议题类型令牌（议题列表行、议题页标题区、侧栏、时间线）、置顶标题栏与悬浮卡片里的类型名
 * （类型由组织定义，类型名是用户内容）。处理同标签名称区域：整段是默认类型名称表（PageDictionary.issueTypes）的原文时
 * 照常翻译，其余保持原文、不记未翻译
 */
export const ISSUE_TYPE_NAME_SELECTORS: readonly string[] = [
  // 经典悬浮卡片（包括发行版等页面）：类型徽章紧随原生 State 组件，正文摘要仍按用户内容保护。
  '.js-hovercard-content .State[data-view-component] + span.d-inline-flex[data-view-component]',
  '[class*="issueTypeTokenContainer__"] [class*="prc-Token-TokenTextContainer-"]',
  '[data-testid="issue-type-container"] [class*="prc-Token-TokenTextContainer-"]',
  '[class*="smallMetadataRow__"] > [class*="smallToken__"]',
  // 侧栏、创建弹窗与项目面板共用的类型选择器；不依赖会被翻译的 aria-label。
  '[role="option"][data-id^="IT_"] [data-component="ActionList.Item.Label"]',
  // 创建弹窗中已选择的类型名（不是带说明的菜单选项）。
  '[class*="pickerContentContainer__"]:has([class*="issueTypeDot__"]) > [class*="title__"] > [class*="prc-Truncate-Truncate-"]',
  '[class*="SharedPicker-module_"][class*="_pickerContentContainer"]:has([class*="_issueTypeDot"]) > [class*="SharedPicker-module_"][class*="_title"] > [class*="prc-Truncate-Truncate-"]'
]

/**
 * 页面脚本把选中项的文字写进表单字段：[选中项, 字段]。点击后字段值仍是选中项当前文字（译文）时写回原文，
 * 保存的仍是原文（选中项照常翻译）
 */
export const PICKED_TEXT_FIELDS: readonly (readonly [item: string, field: string])[] = [
  // 组织资料的位置：选中国家/地区后，页面把选项文字写进隐藏字段 organization[profile_location]
  ['.js-org-country-item', '.js-org-location-input-hidden']
]

/**
 * 标签区域（名称区域与说明区域）、星标列表名称区域与议题类型名称区域：其中的默认标签、预置列表名、默认类型名照常翻译
 */
export const LABEL_SELECTORS: readonly string[] = [
  ...LABEL_NAME_SELECTORS,
  ...LABEL_SUMMARY_SELECTORS,
  ...LABEL_DESCRIPTION_SELECTORS,
  ...LIST_NAME_SELECTORS,
  ...ISSUE_TYPE_NAME_SELECTORS
]

/** 全局忽略选择器：命中元素连同子树、属性都不处理 */
export const IGNORE_SELECTORS: readonly string[] = [
  ...EXIT_SELECTORS,

  // 组织公告：日期说明属于界面，公告正文属于用户内容。
  '.orghead .js-notice .flex-1 > p:not(.f6)',

  // Markdown 渲染内容：README、议题 / 评论正文、Wiki、发行说明
  // （赞助档位上方的自定义金额提示也带这两个类，但文字由 GitHub 生成，不忽略；
  // 市场开发人员协议等 details-dialog 法律文本的正文 .Box-body.overflow-auto、
  // 组织合规页报告说明 .f5.color-fg-muted.mt-2 也是 GitHub 生成的文字，由词典逐段收录）
  '.markdown-body:not(#sponsors-custom-amount-message):not(.Box-body.overflow-auto):not(.f5.color-fg-muted.mt-2)',
  '.markdown-title',
  '.comment-body:not(#sponsors-custom-amount-message):not(.readme-body)',
  // 企业自述文件外层含原生编辑按钮，正文仍由 .markdown-body 忽略；结构条件只检查自述文件，避免普通评论反复还原。
  '.comment-body.readme-body:not(:has(> .Box > ul > li > div > button.js-comment-edit-button))',
  // Copilot 代码块语言名不属于界面操作；Code 等名字也可能与通用词条相同。
  'figure[aria-labelledby] > div[class*="header__"] > span[class*="languageName__"]',

  // 代码与差异
  ...CODE_CONTAINER_SELECTORS,
  // 经典差异视图的差异表格外包着 div.highlight，表内插有行内评审线程；空文件显示界面文字 Empty file.
  '.highlight:not(.empty)',
  '.diff-table',

  // 提交信息
  '.commit-title',
  '.commit-desc',
  '.commit-message',
  '[data-testid="latest-commit-html"]',
  '.react-directory-commit-message',
  '[class*="commitMessage__"]',
  '[class*="commitMessageContainer__"]',
  '[class*="commitMessageText__"]',
  '[class*="commitHashLink__"]',
  // 活动页推送标题中的提交信息（删除分支时标题是界面文字 Deleted branch）
  '[data-testid="push-link"] > [class*="prc-Truncate-Truncate-"]',
  // 拉取请求文件页的提交选择菜单
  'a.select-menu-item[href*="/commits/"] .text-emphasized',
  // 检查运行页头部
  '.check-page-commit-message',

  // React 列表（ListView）条目标题：议题、拉取请求、提交、仓库、标签、工作流运行、证明列表的主体名
  // （照常翻译：GitHub 应用权限选择器里的权限名；证明详情摘要的字段名 Created、Commit 等，该列表含
  // attestation-relative-time 等 data-testid。条件写在祖先列表上：happy-dom 不支持 :not() 内的组合符）
  '[data-listview-component="items-list"]:not(:has([data-testid="attestation-relative-time"], [data-testid="attestation-commit-link"], [data-testid="view-build-summary"])) [data-listview-item-title-container] :is(h1, h2, h3, h4, h5, h6):not(react-partial[partial-name="integration-permission-selector"] *)',

  // 分支、标签名
  '[data-component="BranchName"]',
  '.commit-ref',
  '.branch-name',
  // 比较页：范围选择按钮、示例比较
  '.range-editor .css-truncate-target',
  'a.css-truncate-target[href*="/compare/"]',

  // 文件、目录名（合并显示的空目录路径只忽略路径片段，链接 title 是界面文字）
  '.react-directory-filename-cell a:not(:has([data-testid="path-name-segment"]))',
  '[data-testid="path-name-segment"]',
  '.PRIVATE_TreeView-item-content-text',
  '[data-testid="breadcrumbs-filename"]',
  '[data-testid="breadcrumbs-repo-link"]',
  // 查找文件结果
  '.tree-browser-result',
  // 差异文件头、拉取请求文件树
  '.file-info .Truncate-text',
  'file-tree .ActionList-item-label',
  '[data-filterable-item-text]',
  // 文件树名称截断时的悬停提示（Portal 渲染在树外）
  '[data-testid$="-item-tooltip"]',

  // 用户、团队、仓库等链接名（团队名与词条同名时也不翻译：拉取请求审查摘要的 on behalf of 后的团队列表）
  '.user-mention',
  '.author',
  'a[data-hovercard-type="user"]',
  'span[data-hovercard-type="user"]',
  'a[data-hovercard-type="organization"]',
  'a[data-hovercard-type="team"]',
  'a[data-hovercard-type="repository"]',
  'span[data-hovercard-type="repository"]',
  '[itemprop~="codeRepository"]',
  '[itemprop="description"]',
  '[data-testid="repo-name-wrapper"]',
  '[data-testid="actor-link"]',
  '[data-testid="issue-body-header-author"]',
  // 评论头部的作者（链接与无链接时的名称）
  '[data-testid="avatar-link"]',
  '[data-testid="avatar-name"]',
  '[class*="editorLogin__"]',
  'span[class*="actorLogin__"]',
  'a.assignee',
  // 应用（机器人）账户名
  'a.text-bold[href^="/apps/"]',
  // 组织成员列表中的用户名
  '.member-list-item .css-truncate > .color-fg-default',

  // 个人资料
  '.vcard-fullname',
  '.vcard-username',
  '.user-profile-bio',
  '.vcard-detail .p-org',
  // 名片所在地（本地时间条目也用 .p-label，其中的时间差照常翻译）
  '.vcard-detail:not([itemprop="localTime"]) .p-label',
  // 组织资料头部的所在地（国家名已收入全站 static，不能把用户填的地点译掉）
  '[itemprop="location"]',
  '[itemprop="social"] > a.Link--primary',
  '.user-profile-mini-vcard strong',
  // 活动概览雷达图的说明：含用户名与日期（雷达图按 SKIP_TAG_RELEASE_SELECTORS 放行）
  'svg.js-activity-overview-graph > title',
  // 关注者 / 正在关注列表的简介（div）、公司与所在地（p）；赞助标签页同位置的 span 是赞助时间，照常翻译
  '#user-profile-frame .d-table-cell .color-fg-muted.text-small:not(span)',

  // 置顶仓库
  '.pinned-item-list-item-content .repo',
  '.pinned-item-list-item-content tool-tip',
  '.pinned-item-desc',

  // 置顶议题标题（链接 aria-label 含界面文字，只忽略标题文本）
  '[class*="titleOptionsContainer__"] a > span[data-component="Text"]',

  // 议题标签的名称、说明，星标列表名与议题类型名（默认标签、预置列表名、默认类型名照常翻译，见 LABEL_SELECTORS）
  ...LABEL_SELECTORS,
  // 星标菜单里的列表描述（预置列表没有默认描述）
  '[data-target~="user-list-menu.listItems"] .ActionListItem-description',
  '[role="option"][data-id^="list-"] [data-component="ActionList.Description"]',

  // 主题
  '.topic-tag',
  '[class*="prc-TopicTag-TopicTag-"]',
  'a[data-testid$="-topic-link"]',
  'a[href^="/topics/"] > p',
  'a[href^="/topics/"] h1',

  // 编程语言名（Other 为界面文字）
  '[itemprop="programmingLanguage"]',
  'a:not([href$="l=Other"]) > [itemprop="keywords"]',
  '#languages-menuitems a:not([href*="/unknown"]) .select-menu-item-text',

  // 仓库侧栏（React）：描述、发行版名、赞助者名（描述另按模块类名兜底，不依赖父级结构）
  '[class*="sidebarSection__"] > p[class*="description__"]',
  'p[class*="SidebarAbout-module__description"]',
  '[class*="releaseName__"]',
  '[class*="sponsorName__"]',

  // 发行版：标题、标签名、导航、资源文件名
  'a.Link--primary[href*="/releases/tag/"]',
  '[data-release-anchor] > h2',
  '.Box-body .flex-1 > h1.d-inline',
  'a[href*="/tree/"] > .css-truncate-target > .ml-1',
  'li[data-item-id^="release-"]',
  'a[href*="/releases/download/"]',

  // Actions：工作流名、作业名
  '[class*="MainContent__"] strong',
  '.PageHeader-parentLink > a[href*="/actions/workflows/"]',
  'a.Link--primary.d-block[href*="/actions/runs/"] > span:first-of-type',
  'a[data-component="NavList.Item"][href*="/job/"]',
  'a.Link--secondary[href*="/job/"]',
  '.SideNav-subItem[href*="/job/"]',
  '.SideNav-subItem[href*="check_run_id="]',
  'streaming-graph-job .css-truncate',
  '.jobName-truncation-tooltip',

  // 讨论：标题、分类分组名（分类名与“(category)”无障碍名称由 discussions 词典处理，不忽略）
  '.discussion-title',
  'li.ActionList-item--hasSubItem:has(a[href*="/discussions/categories/"]) > button .ActionList-item-label',

  // 趋势：仓库名与描述、开发者名、热门仓库、公司与所在地
  'article.Box-row > h2',
  'article.Box-row > p',
  'article.Box-row h1',
  'article.Box-row h1 + p',
  'article.Box-row article > h1 + .f6',
  'article.Box-row h4',
  'article.Box-row p.f6.mb-0',
  'article.Box-row .Truncate-text',
  // 探索、主题、集合页的仓库卡片与集合列表
  'article.border.rounded h3.lh-condensed',
  'article.border.rounded p.color-fg-muted.mb-0',
  'article h1.lh-condensed',
  'article.border > .ws-normal.color-fg-muted',
  'article.border-bottom > .col-10',

  // 搜索结果
  '.search-title a',
  '.search-match',

  // 查询框的高亮层与尺寸层：镜像输入框中的查询文字，翻译后与输入错位
  '.QueryBuilder-StyledInputContent',
  '.QueryBuilder-Sizer',
  '.styled-input-content',
  '.styled-input-container > div > [aria-hidden="true"]',
  '[data-testid="quick-search-input-overlay"]',
  // 查询框建议：url-result 标签是条目的 value（查询回显、跳转目标名称）
  '.QueryBuilder-ListWrap [data-type="url-result"] .ActionListItem-label',
  // 快速搜索的最近搜索、按原词搜索：名称即查询
  '[data-testid="quick-search-suggestion"][id*="-option-recent-"] [class*="suggestionName__"]',
  '[data-testid="quick-search-suggestion"][id*="-option-search-plain-"] [class*="suggestionName__"]',
  // 顶部搜索按钮显示当前查询时（占位提示含快捷键 kbd）
  '[class*="searchButton__"] [class*="placeholder__"]:not(:has(kbd))',
  // 评论框的自动补全建议（表情符号名、用户名、问题标题）：React 版建议项、经典版 text-expander 列表
  'li[role="option"][class*="suggestion__"]:not([data-telemetry-action="shared.filter.select_suggestion"])',
  'text-expander [role="listbox"]'
]

/**
 * 忽略区域里由 GitHub 写入的占位文字：区域根命中占位区域、自身不是退出标记、里面只有这一段文字时照常翻译。
 * - Markdown 编辑器的预览窗格（PLACEHOLDER_SELECTOR）：.markdown-body 里只有这一个文本节点。预览为空时是
 *   Nothing to preview，预览请求失败时是 Markdown preview unavailable（用户内容渲染后总有元素）；
 * - 经典评论框的预览区（CLASSIC_PREVIEW_SELECTOR）：脚本用 innerHTML 依次写入 <p>Loading preview…</p>、
 *   <p>Nothing to preview</p>，出错时写入 <p>Error rendering preview</p>。区域里只有这一个不带属性的段落
 *   （其余子节点只有空白文字）、段落里只有一个文本节点（用户内容的段落带 dir="auto"）。
 * - 发行版表单的标签、上一个标签按钮里字段名之后的值（PLACEHOLDER_SELECTOR，见 repository 词典的忽略规则）：
 *   未选择时是 Select tag、Auto，选择后是标签名。
 * - 赞助结账页所选等级的说明（PLACEHOLDER_SELECTOR）：自定义金额时 .markdown-body 里只有 GitHub 写入的一句说明，
 *   维护者编写的等级说明渲染后总有段落元素。
 * - 赞助页等级卡片、结账页所选等级的说明（PLACEHOLDER_LIST_SELECTOR）：等级说明是 GitHub 给的默认回报时，
 *   .markdown-body 里只有一个不带属性的列表，列表里只有一个不带属性的列表项（其余子节点只有空白文字），
 *   列表项里只有一个文本节点。
 * 其他忽略区域（标题、描述、标签名等）里同样的文字是用户内容，保持原文
 */
export const PLACEHOLDER_TEXTS: ReadonlySet<string> = new Set([
  'Nothing to preview',
  'Markdown preview unavailable',
  'Loading preview…',
  'Error rendering preview',
  'Select tag',
  'Auto',
  'Custom amount. A Public Sponsor achievement will be added to your profile.',
  'Get a Sponsor badge on your profile'
])

/**
 * 占位文字所在的区域根：Markdown 编辑器的预览窗格（带哈希类名，或屏幕阅读器播报区域）下的 .markdown-body；
 * 发行版表单的标签、上一个标签按钮里字段名（.fgColor-muted）之后的值（类名有 名称__哈希、模块-module_哈希_名称 两种写法）；
 * 赞助结账页（/sponsors/<名称>/sponsorships）所选等级卡片里的说明
 */
export const PLACEHOLDER_SELECTOR = [
  '[class*="previewViewerWrapper__"] > .markdown-body',
  '[aria-live="polite"] > .markdown-body',
  '[id^="ref-picker-releases-"] [class*="RefSelectorText__"] > span:not(.fgColor-muted)',
  '[id^="ref-picker-releases-"] [class*="_RefSelectorText"] > span:not(.fgColor-muted)',
  '.border.rounded-2 > .markdown-body.comment-body.p-0'
].join(', ')

/** 占位列表项所在的区域根：赞助页（/sponsors/<名称>）的等级卡片、结账页所选等级卡片里的说明 */
export const PLACEHOLDER_LIST_SELECTOR = [
  '.Box-row > .markdown-body.comment-body.p-0',
  '.border.rounded-2 > .markdown-body.comment-body.p-0'
].join(', ')

/** 占位段落所在的区域根：经典评论框（.js-previewable-comment-form）的预览区 .comment-body.markdown-body.js-preview-body */
export const ADVISORY_DESCRIPTION_HINT_SELECTOR =
  'form#new_repository_advisory :is(#description-summary, #description-details, #description-proof_of_concept, #description-impact).markdown-body.note'

/** 这些段落由 GitHub 表单生成，不是公告作者填写的 Markdown。 */
export const ADVISORY_DESCRIPTION_HINTS: Readonly<Record<string, string>> = {
  'description-summary': 'A short summary of the problem. Make the impact and severity as clear as possible.',
  'description-details':
    'Give all details on the vulnerability. Pointing to the incriminated source code is very helpful for the maintainer.',
  'description-proof_of_concept': 'Complete instructions, including specific configuration details, to reproduce the vulnerability.',
  'description-impact': 'What kind of vulnerability is it? Who is impacted?'
}

export const CLASSIC_PREVIEW_SELECTOR = '.js-preview-body, ' + ADVISORY_DESCRIPTION_HINT_SELECTOR

/** CodeMirror 的只读占位小部件；绝不放行 cm-content 中的文件内容。 */
export const EDITOR_CONTENT_SELECTOR =
  '.cm-editor[data-testid="codemirror-editor"] > .cm-scroller > .cm-content[contenteditable="true"][role="textbox"]'
export const EDITOR_PLACEHOLDER_SELECTOR =
  EDITOR_CONTENT_SELECTOR + ' > .cm-line > span.cm-placeholder[contenteditable="false"][aria-hidden="true"]'
export const EDITOR_PLACEHOLDER_TEXT = 'Enter file contents here'

/**
 * 表单空字段：议题表单、讨论表单提交时，GitHub 在正文里给未填的字段写入 _No response_，渲染为字段标题（h3）之后、
 * 只含这一个 <em> 的段落。正文（FORM_BODY_SELECTOR）里结构相同的这段文字照常翻译；
 * 不在正文里、前面不是 h3、段落里还有别的内容时保持原文
 */
export const FORM_BLANK_TEXTS: ReadonlySet<string> = new Set(['No response'])

/** 表单空字段所在的正文 */
export const FORM_BODY_SELECTOR = '.markdown-body'

/** 重新进入区域的容器类：REENTRY_SELECTORS 的目标都是它的直接子元素，引擎先按类名找容器 */
export const REENTRY_CONTAINER_CLASS = 'js-suggested-changes-blob'

/** 子议题树的原生操作提示；只放行按钮关联的固定提示，不翻译整块用户标题。 */
export const SUB_ISSUE_ACTION_TOOLTIP_SELECTOR =
  '[role="tree"] [role="treeitem"] .PRIVATE_TreeView-item-content-text ' +
  ':is([class*="actionBar__"], [class*="SubIssuesActionBar-module_"][class*="_actionBar"]) > button[data-component="IconButton"][aria-haspopup="true"][aria-labelledby] + ' +
  'span[data-component="Tooltip"][popover], ' +
  '[class*="TaskListItem-module_"][class*="_TaskListItemActionsContainer"] > button[data-telemetry-action="shared.task_list.open_options_menu"][aria-describedby] + span[data-component="Tooltip"][popover]'

/** 子议题树中的原生状态图标说明；相邻的议题标题仍受保护。 */
export const SUB_ISSUE_STATUS_SELECTOR =
  '.PRIVATE_TreeView-item-content-text [data-testid="nested-list-item-state-icon"] > :is([class*="LeadingVisual-"], [class*="LeadingVisual-module_"][class*="_visualContainer"]) > span.sr-only'

/** 代码扫描将诊断界面插入代码表格；只重入警报说明，代码行仍整块跳过 */
export const SCANNING_REENTRY_CLASS = 'code-scanning-alert-warning-message'
export const SCANNING_TIMELINE_SELECTOR = '.code-scanning-timeline'
export const SCANNING_REENTRY_SELECTOR = `${SCANNING_TIMELINE_SELECTOR}, .js-file-line-container aside:is(.${SCANNING_REENTRY_CLASS}, :has(> .cs-message.code-scanning-font-size-inherit))`

/** 扫描工具可自定义标题；仅放行已收录的标准诊断标题与 CWE 名称。 */
export const SCANNING_TITLE_SELECTOR =
  'react-partial[partial-name="code-scanning-alert-show-header"] h1.text-wrap-balance > span:first-child'
/** 警报列表标题本身被 ListView 通用忽略规则跳过；只在扫描列表页按已知名称放行。 */
export const SCANNING_LIST_TITLE_SELECTOR =
  '[data-listview-component="items-list"] [data-listview-item-title-container] :is(h1, h2, h3, h4, h5, h6):not(react-partial[partial-name="integration-permission-selector"] *)'
export const SCANNING_TITLES: ReadonlySet<string> = new Set([
  'Unpinned tag for a non-immutable Action or reusable workflow',
  'Application backup allowed',
  'Remote property injection',
  'action functionality is already included by the runner: use gh release in a script step',
  'glob: glob: Denial of Service (DoS) via incomplete traversal cancellation',
  'minimatch: minimatch: Denial of Service via crafted glob pattern expansion',
  'Improper Restriction of Operations within the Bounds of a Memory Buffe ...',
  'Missing origin verification in handler',
  'Missing origin verification in `postMessage` handler',
  'Workflow does not contain permissions',
  'Bad HTML filtering regexp',
  'Incomplete multi-character sanitization',
  'Incomplete URL substring sanitization',
  'Replacement of a substring with itself',
  'Incomplete regular expression for hostnames',
  'Incomplete string escaping or encoding',
  'DOM text reinterpreted as HTML',
  'CWE-23 - Relative Path Traversal',
  'CWE-770 - Allocation of Resources Without Limits or Throttling'
])

/** PR 检查列表中的已知应用检查名称；只完整匹配，不翻译任意工作流或检查名。 */
export const PULL_CHECK_TITLE_SELECTOR = '[data-listview-component="items-list"] [data-listview-item-title-container] > h4'
export const PULL_CHECK_TITLES: ReadonlySet<string> = new Set([
  'Cursor Security Agent: Security Reviewer',
  'GitHub Advanced Security',
  'GitHub Advanced Security / CodeQL',
  'GitHub Advanced Security / Trivy',
  'GitHub Advanced Security / zizmor',
  'Dependabot config file validation'
])

/**
 * 重新进入区域：忽略区域内由 GitHub 生成的界面块，照常翻译（其中再命中忽略规则的仍跳过）。
 * 用户 Markdown 中的 class 会被 GitHub 过滤，无法伪造。
 */
export const REENTRY_SELECTORS: readonly string[] = [
  // 评论中的建议块：标题栏与按钮区（代码表格在 .blob-wrapper 内）
  `.${REENTRY_CONTAINER_CLASS} > :not(.blob-wrapper)`
]

/** 需要翻译的属性 */
export const TRANSLATABLE_ATTRIBUTES: readonly string[] = [
  'aria-label',
  'placeholder',
  'title',
  'data-confirm',
  'data-disable-with',
  'data-copy-feedback',
  'label',
  // React 提示框的可见文字（伪元素 content: attr()）
  'data-visible-text',
  // 脚本交给原生 confirm 的确认文字
  'data-confirm-text',
  'data-confirm-cancel-text',
  'data-warn-unsaved-changes',
  // 表情回应建议：脚本复制到 data-reaction-suggestion-message 后由伪元素显示
  'data-reaction-markup'
]

/**
 * 保持原文的属性：其他扩展按英文属性值选择元素，找不到时会隐藏或改动页面。
 * [元素选择器, 属性名, 原文]：元素命中选择器、属性原文（规范化后）相同时不翻译，已翻译的还原。
 * 只收不显示在页面上的属性
 */
export const KEEP_ORIGINAL_ATTRIBUTES: readonly (readonly [selector: string, attribute: string, source: string])[] = [
  // Refined GitHub（clean-repo-sidebar）：About 标题里没有这个按钮时隐藏整个标题，编辑按钮随之消失
  ['button', 'aria-label', 'Edit repository metadata'],
  // Refined GitHub（show-names）：首页动态卡片里的用户名不加全名
  ['*', 'aria-label', 'card content'],
  // Refined GitHub（no-self-reference）：议题、拉取请求事件区里指向本页的链接不停用
  ['section', 'aria-label', 'Events']
]

/**
 * 镜像文字属性：Primer 用隐藏的粗体伪元素按其值预留宽度，值须随元素文字一起变。
 * 这两个属性另有非界面用途（JSON 数据、表情建议的筛选键），只处理白名单内、值与文字原文相同的元素。
 */
export const MIRROR_ATTRIBUTES: readonly string[] = ['data-content', 'data-text']

/** 镜像文字属性的白名单 */
export const MIRROR_SELECTOR = [
  '[data-component="text"][data-content]',
  '.UnderlineNav-item [data-content]',
  '.SegmentedControl-item .Button-label[data-content]',
  '[class*="SegmentedControl-Text"][data-text]'
].join(', ')

/** value 属性仅在这些 input 类型上翻译 */
export const BUTTON_INPUT_TYPES: ReadonlySet<string> = new Set(['button', 'submit', 'reset'])

/**
 * 属性规则另可改写的属性：href（只按规则改写，不查词典）与 value（只作用于 input）。按钮类型照常（也查词典）；其余类型只改带 disabled 属性的
 * （GitHub 把默认值显示在禁用的输入框里，不会被编辑或随表单提交），只按规则改写，不查词典、不记未翻译，不再禁用时还原原文
 */
export const RULE_ONLY_ATTRIBUTES: readonly string[] = ['href', 'value']

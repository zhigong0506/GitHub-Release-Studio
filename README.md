# GitHub Release Studio

简体中文 | [English](README.en.md)

GitHub Release Studio 是一款 Chromium Manifest V3 扩展（Chrome 120+），在 GitHub 原站提供简体中文界面、Release 附件增强与下载队列，并可选启用 GitHub 国内访问镜像加速。

## 特色功能

- **简体中文界面**：内置 github-chinese 词典；支持中文 README 自动切换与「显示原文 / 显示中文版」切换，可选双语显示（行内 / 括号 / 悬停）与时间本地化。
- **Release 附件增强**：显示附件下载次数，支持按 Windows / macOS / Linux / 安卓 / 未下载筛选、全选与批量下载，并可复制当前 Releases 页面链接。
- **悬浮下载面板**：在 Release 页面右下角提供面板，按平台和未下载筛选、全选当前筛选结果、复制 Releases 链接，并在原站接管 Release 附件区的普通点击。
- **镜像加速（默认关闭）**：一个「GitHub 国内访问」总开关；先测速，再按结果勾选线路授权并设为备用；备用池自动选择延迟最低且探活通过的镜像，失效自动回退；提供检测报告与批量域名权限管理。
- **可靠下载**：支持浏览器原生下载与分片并发下载，按实测带宽分配分片；GitHub 提供 SHA-256 时自动校验；镜像分片失败或被撤销权限时回退官方直连。
- **隐私与安全边界**：Token 仅发送给 GitHub 官方 API；镜像请求匿名且不带 Token / Cookie / Referer，只处理官方匿名接口确认公开且带摘要的小文件；不使用 DNR 全站重定向；登录、密码与非 GET 表单只允许提交到官方站点。

## 安装

1. 从 [Releases](https://github.com/zhigong0506/GitHub-Release-Studio/releases/latest) 下载 `GitHub-Release-Studio-1.1.0.zip` 并解压到固定目录；或本地执行 `npm ci && npm run package` 后使用 `dist/GitHub-Release-Studio-1.1.0/`。
2. 打开 `chrome://extensions/`，开启「开发者模式」，点击「加载已解压的扩展程序」，选择包含 `manifest.json` 的目录。
3. 从工具栏打开扩展，输入 `owner/repo` 或 GitHub 仓库地址，扫描并选择版本与附件；也可在 Release 页面使用右下角悬浮面板。
4. 卸载：在 `chrome://extensions/` 点击「移除」。已下载到磁盘的文件不会删除。

## 权限与凭据

| 权限 | 用途 |
| --- | --- |
| `storage` | 保存设置、下载记录、会话队列与可选 Token。 |
| `downloads` | 创建并管理浏览器下载，跟踪进度、暂停、继续与取消。 |
| `contextMenus`、`notifications`、`alarms` | Release 页面入口、下载完成通知与测速缓存清理。 |
| `scripting` | 仅为已授权且已开启的网页镜像域名注册提示、换站与下载接管脚本。 |
| `webNavigation` | 监听 GitHub 顶层导航失败（如 `ERR_CONNECTION_CLOSED`），仅在已开启镜像且官方匿名 API 确认仓库公开时，将当前标签页自动覆盖为已授权镜像；不监听其他站点。 |
| `offscreen` | 在隐藏文档中下载分片、拼接文件并核对 SHA-256。 |
| GitHub 官方域名 | `github.com` 页面功能，`api.github.com` 元数据，GitHub 附件域名直连下载，`raw.githubusercontent.com` 刷新镜像候选。 |
| 可选 HTTPS 域名 | 按完整 HTTPS Origin 授权。自定义线路可使用 HTTPS 公网 IPv4 与非默认端口（如 `https://1.1.1.1:8092/`），拒绝 HTTP、回环 / 私网 / 保留地址、路径、查询、片段与凭据。 |

公开仓库无需 Token。扫描私有仓库时可在设置页填写具备读取权限的 Personal Access Token；Token 只发送到 GitHub 官方 API，不回显且可随时移除。私有附件下载依赖浏览器在 GitHub 官方站点的登录态，Token 不能替代网页登录。内容脚本无法读取 Token 存储；无法启用可信上下文隔离时扩展拒绝保存 Token。

## 镜像线路

- **默认关闭**：关闭总开关即回到 GitHub 官方直连并中止在途镜像分片；关闭开关不等于撤销已授予的域名权限。
- **先测速再授权**：测速覆盖全部候选线路。未授权线路通过匿名 `no-cors` 请求公开中性目标测首包延迟，界面标为「预检」；已授权线路测真实网页可用性与公开带摘要附件前 256 KiB 的下载带宽。
- **勾选即备用池**：勾选未授权线路后点「授权并设为备用」，一次性申请权限、加入备用池并开启总开关，随后自动补测；只调整已授权线路时点「应用备用选择」。未勾入备用池的线路不会被自动选站使用。
- **自动选站**：网页「自动选择（延迟最低）」只在已启用的备用线路中实时探活，选择延迟最低且探活通过的镜像；下拉框可指定线路优先，失效时回退池内最快可用线路。打开镜像前会探活目标仓库页面，没有可用镜像时直接报错。
- **自动回退与当前页覆盖**：GitHub 顶层导航因连接失败（如 `ERR_CONNECTION_CLOSED`）中断时，若已开启镜像且官方匿名 API 确认仓库公开，自动在同一标签页覆盖为延迟最低的已授权镜像；子框架、登录 / 账号 / 敏感路径、附件下载链接与非 GitHub 地址不处理。手动「打开镜像」在当前标签页就是同一 GitHub 仓库时直接覆盖，否则新建标签页；官方匿名接口不可达或限流时不会把仓库地址发给镜像。
- **镜像下载边界**：只处理官方匿名 API 确认公开、带官方 SHA-256、且不超过 128 MiB 与分片上限的附件。镜像请求不携带 Token、Cookie 或 Referer；镜像运营方仍能看到公开附件地址与连接信息。
- **网页镜像**：已授权且开启后，镜像页显示提示条，支持返回源站、限流换镜像、链接改写与真实点击 Release 附件入队。登录、密码与非 GET 表单只允许提交到官方站点；账号与敏感路径（含编码）不会镜像化，其他仓库链接留在官方站点；换站只保留 GitHub 路径，不转发查询与片段。
- **缓存与权限**：测速缓存按类型自动过期并由后台闹钟清理（网页 10 分钟 / 预检 5 分钟 / 带宽 5 分钟，失败更短）。设置页「高级」可多选授权或撤销；撤销权限会中止该镜像在途分片、移出备用池并回退官方直连。

## 已知限制

- 匿名 API 受限流与网络可达性影响；计数缺失时不显示为 0，原站导航仍可独立使用。
- 只接管 Release 附件区内符合条件的普通点击，不接管源码归档、正文链接或带修饰键的点击；可在设置中关闭「接管 Release 附件点击」。
- 匿名保证仅针对扩展后台的 API 探活、测速与 Range 下载，不代表用户主动打开的第三方镜像页面匿名；镜像页面的链接、表单与脚本仍由第三方站点控制。
- 分片依赖正确的 HTTP Range；不支持时尝试浏览器原生下载。会话队列不跨浏览器重启，原生下载续传取决于浏览器与服务端；`FILE_FAILED` 通常需检查下载目录权限或安全软件。
- 汉化词典不翻译用户发布的正文，也不覆盖所有页面与布局。

## 仓库结构

| 路径 | 说明 |
| --- | --- |
| `extension/src/*.ts`、`types.d.ts` | 扩展源码与共享类型；严格模式 TypeScript，`tsc` 生成同目录 `.js`（产物不入库）。 |
| `extension/` | `manifest.json`、HTML / CSS、图标、`NOTICE.txt` 与第三方许可证。 |
| `integration/`、`vendor/github-chinese/` | 翻译引擎适配层与本地词典核心（MIT）。 |
| `tests/` | `node:test` 自动化测试；`ego-ui.mjs` 为模拟页面冒烟脚本。 |
| `build.mjs`、`package.py` | 翻译脚本打包与扩展发布包生成。 |

## 构建与验证

需要 Node.js 22+ 与 Python 3。在工程目录执行：

```bash
npm ci
npm run typecheck
npm run build
npm test
npm run package
```

`npm run build` 先由 `tsc` 编译 `extension/src/*.ts` 并打包翻译脚本；`npm run package` 会重新构建、测试并生成 `dist/` 下的未打包目录与 ZIP。打包脚本校验清单引用、ZIP 完整性与逐文件一致性。`npm test` 与 `tests/ego-ui.mjs` 使用夹具或模拟 API，不能替代安装后的真实浏览器验收。

## 开源许可

本项目以 [Apache License 2.0](LICENSE) 开源。上游来源、修改范围及第三方许可证见 `NOTICE.txt` 与 `licenses/`。

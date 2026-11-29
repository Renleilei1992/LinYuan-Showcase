# LinYuan-Showcase · 新会话交接

截至 2026-11-28 本轮收尾。该文件提供下一会话的最短工作上下文；事实基准始终是 GitHub main 最新文件和 Actions，不以此文件代替实时检查。

## 本轮已完成的确定事项

1. 用户完成 WOFF2 字体裁剪并上传 GitHub 主分支，文件为 public/fonts/ly-display-v1.woff2（8.52 MiB）；字体上传提交 1d376b9。上传后的 GitHub Actions success。
2. 已有 AGENTS.md；本轮建立 docs/ai/README.md、STATE.md、DECISIONS.md、HANDOFF.md，用于跨会话复原项目现状、架构决策、最新待办。
3. 字体构建检查已建立；后续为解决 Cloudflare Bun 构建失败，调整为 GitHub Actions 独立执行 npm run check:font，生产 npm run build 只运行 Astro。
4. 统一更新 README、字体说明、部署文档及 CHANGELOG，纠正旧版“尚未上传字体”的过期记录。
5. 未向私有 LinYuan UE 项目提交代码；此轮只维护公开网站。

## 还未独立验证的事项

- Cloudflare 线上是否已经同步最新含字体的构建，本轮外部浏览工具无法访问该 Workers 页面，不能把 GitHub Actions 成功等同于线上验证。
- Chrome/Edge Network 中 /fonts/ly-display-v1.woff2 是否 200、Content-Type 是否正确、标题 Computed font-family 实际是否为 LYDisplay。
- 手机屏幕和 PC 屏幕上书法标题是否溢出、是否有缺字、是否存在首屏大文件造成的可见加载延迟。
- FontTools 子集化未用 --site 扫描当前源码。已保留较多常用汉字，但可能遗漏罕见项目专用字。

## 下一会话优先级（建议）

1. 取得负责人最新官网截图，检查字体是否真正显示、首屏布局和响应式显示；有异常直接改 Astro/CSS 并 PR。
2. 评估字体体积和字符覆盖：8.52 MiB 较重，必要时按官网实际标题字集 + GB2312 常用/扩展档重建字体、验证缺字。不得未经请求改动已上传二进制。
3. 若当前官网视觉满意，继续推进角色、建筑/玩法、妖兽 Wiki 的已确认内容和更完整的游戏视觉素材，始终区分概念与实机。

## 开始新会话时可以直接发

“继续 LinYuan-Showcase。请从 GitHub 读取 AGENTS.md、docs/ai/README.md、docs/ai/STATE.md、docs/ai/HANDOFF.md、docs/ai/DECISIONS.md，检查 main 最新提交和 Actions，按 HANDOFF 的优先级继续。不要再重复问已经确定的技术栈、设计方向和字体接入方案；本轮修改结束时同步记忆文档。”

## 收尾核查清单

- 已改动的实际文件和 PR/commit 可在 main 或 PR 中查到。
- CI npm run build、npm run check:font 和 npm run check 三项均通过才写“验证完成”。
- 网站是否真正部署和浏览器是否显示字体，分别记录；不能由 CI 推断。
- 若本次已经合并 main，更新此文件时只更改确实变化的“待验证”项目。


## 追加交接：2026-11-28 Cloudflare 构建故障

- Cloudflare Deployments 截图证实最新构建失败，Astro 自身生成 15 页成功，但在 `bun run build` 结束处 exitCode 1。
- GitHub 使用 Node.js 22 且 CI 成功，Cloudflare 使用 Bun 构建；重点怀疑原 `build = "astro build && node scripts/check-display-font.mjs"` 的后置脚本兼容性。
- 修复方案已作为代码变更提出：生产 build 只做 `astro build`，将字体校验放到 GitHub Actions 的独立 `npm run check:font` 步骤。
- 下一会话第一件事：**检查最新 main HEAD、GitHub Actions 与 Cloudflare Deployments。** 若 Cloudflare 恢复成功，记录首次真实成功的部署版本；如继续失败，获取完整 build log（点击 Download log），定位首次错误，并继续修复。
- 字体文件已存在 GitHub：`public/fonts/ly-display-v1.woff2`，不需要重新裁剪或重新上传。


## 追加交接：Cloudflare 已恢复部署，但展示字体没有生效

用户的 Cloudflare 生产网页再次成功打开；其 Chrome DevTools Network 截图中没有请求 LYDisplay 的 `ly-display-woff2.css` 或 `ly-display-v1.woff2`，只有 Google Fonts。首页有时呈宋体、有时呈 Ma Shan Zheng，表明不能仅凭字体外观判断新 WebFont 已加载。

根因定位到 SiteLayout 通过 `process.cwd()/public/fonts` 的 existsSync 判断是否输出字体 link/class。GitHub 构建和 Cloudflare Workers 适配器环境不同，可能导致漏输出。已实施修复：强制静态引用已有 WOFF2 和 CSS、固定启用 class，并加强 CI HTML 字体引用验证。

新会话最高优先级：确认含修复的 main 已由 Cloudflare 部署，再在 Chrome Network 过滤 `ly-display`，确认 CSS 与 WOFF2 返回 200；选中首页 H1 查看 Computed 的字体与 Rendered Fonts，确认实际为 LYDisplay。若请求仍不存在，核对 Cloudflare 实际绑定的 Git commit 和被访问的 workers.dev 域名是否与当前 GitHub 仓库一致。


## 追加交接：V0.3.5 字体层级（2026-11-28）

- 用户已经确认 LYDisplay 在 Cloudflare 实际生效，且目前主标题字形基本符合预期；V0.3.4 的字体问题已解决。
- 本次按用户同意的方案，把字体层级改为：LYDisplay（少量一级大标题） + LXGW WenKai GB（仙侠副标题/卡片/叙事栏目） + Noto Sans SC（正文和 UI）；Noto Serif SC 保留少量元素。
- 不修改 LYDisplay 原始 8.52 MiB WOFF2；不需要用户额外安装字体，也不需要转换或上传。
- 下一步最高优先级：在 Cloudflare 部署新版后，核对 jsDelivr 霞鹜文楷 GB 的样式表加载、Google Fonts Noto Sans SC 的加载、首页字形层级、移动端断行和页面速度。若 CDN 不可用，考虑回退或自托管开源字体分包。

## 2026-11-30 · 开发日志历史补录

- 本轮补录 12 篇历史开发日志，连同原有 2 篇共 14 篇，覆盖项目起步、地形/防守闭环、结印/光棱塔、敌群、弓手/飞行、火陨石/原创高塔、植被/楼阁、新敌人、八旗投阵与冰雷阵法。
- 内容以游戏工程的真实阶段为依据，文章日期为开发阶段日期（UTC+08），不是伪造的 Git 提交日期。以后继续按里程碑补录，每篇简短说明推进内容及尚未完成的边界；无需逐提交翻译。
- 本轮仅维护公开官网文字与记忆文档。M0 仍未达到外测门槛，不将测试验证当作正式玩法定稿。
- 下一步：确认本次 PR、构建检查和 Cloudflare 部署；打开 /devlog/ 核验 14 篇文章按日期倒序展示、详情页可读；后续按需补充经确认可公开的实机图或视频。

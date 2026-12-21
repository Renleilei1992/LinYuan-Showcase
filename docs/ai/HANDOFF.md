# LinYuan-Showcase · 新会话交接

更新于 2026-12-21（UTC+08）。事实基准始终是 GitHub main、PR 与 Actions；部署以 Cloudflare 实际页面为准。

## 本轮变更

- 基于游戏工程阶段记录，新增 7 篇 12 月公开开发日志（12-01 至 12-21），保留原有 14 篇。文章保持简短纯文字，突出阵法、角色、沉星岛灰盒遭遇、灵塔战斗反馈与飞行体验。
- 仍使用既有 Devlog Markdown 模型，published 为 true，日期按 UTC+08 开发阶段整理。未改 schema、页面、样式、素材、字体与部署配置。
- 游戏 M0 尚未完成；不公开游戏工程源码、原始内部历史、参数、素材原包或未定稿设定。本轮仅维护公开官网。
- 修改前 main HEAD 为 22d9aab96366ab005844df546498c11b55b7af07，既有 GitHub Actions success，无打开的 PR。本轮更新的最终提交、PR 与 CI 结果以 GitHub 实时查询为准；不将 CI 等同于 Cloudflare 部署。

## 本轮 Cloudflare 部署故障修正

- 负责人已确认旧版本虽然生成 34 页但 Wrangler Deploying 失败（Missing entry-point to Worker script or to assets directory），不是开发日志写作或 Astro 构建失败。
- 新增根目录 `wrangler.jsonc` 指向 `./dist`，不引入 Worker 脚本或 SSR adapter。固定 Wrangler 版本，并在 CI 加入无上传 `npm run check:deploy`。实际部署命令保持 `npx wrangler deploy`；旧部署的 dashboard 配置须核对。
- 本轮以 36d0d47 为基线，修正分支及最终合并状态按实时 GitHub 查询。Cloudflare 是否恢复仍需项目负责人或线上页面验证；若失败，核对 Worker 名称（配置值 linyuan-showcase）、根目录、部署命令及首条错误。

## 已知边界与下一步

1. 检查本轮 PR 与 main 的 build、check:font、check、check:deploy；在 Cloudflare 最新部署后打开 /devlog/，确认 21 篇文章倒序展示、详情页正常。
2. 后续按真实开发阶段继续补录，适时配合已经确认可公开的实机截图或视频；概念图、AI 延展和实机必须区分，不直接暴露私有工程素材。
3. 先前用户已确认 LYDisplay 正常加载，字体层级优化已经进入 main；移动端断行、全站字符覆盖与第三方 CDN 实际加载尚未全面核验。如有问题再按 AGENTS.md 和 STATE.md 处理。字体、CDN 及域名不在本轮范围。

新会话先读取 AGENTS.md、docs/ai/README.md、STATE.md、HANDOFF.md、DECISIONS.md，并核对最新 GitHub 和 Cloudflare 状态。

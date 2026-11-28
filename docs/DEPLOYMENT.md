# Cloudflare 静态站部署与回滚

更新：2026-11-28。只记录已经确认的流程，GitHub CI 与 Cloudflare 真实页面分开验证。

## 已知环境

- 公开仓库：Renleilei1992/LinYuan-Showcase，main 分支。
- Astro 7 / Node 22+，静态构建命令 npm run build，产物 dist。
- Cloudflare Workers & Pages 托管：项目负责人此前展示了 V0.2/V0.2.1 的部署截图。
- 原先文档登记的访问地址为 https://linyuan-showcase.renleilei1992.workers.dev/ 。如果后台已改子域名，请以 Cloudflare 当前绑定为准。
- GitHub main 更新后按现有工作流进入部署流程，但 Cloudflare 实际完成情况必须在控制台或访问页确认。

## 字体上传与验证

- 用户已将 public/fonts/ly-display-v1.woff2 上传 main（提交 1d376b9），上传后的 GitHub Actions success。
- 在 Astro 静态构建中，SiteLayout.astro 自动检测并引用字体文件。
- 新增 scripts/check-display-font.mjs，在 npm run build 后验证字体格式、静态复制和 HTML 引用。
- 最新字体 Cloudflare 是否实际加载成功，本轮外部访问无法确认；需要检查 Chrome/Edge 的 Network 200、Computed font-family 和字体视觉效果。

## 发布流程

1. 独立分支修改 + PR，检查公开内容边界与素材来源。
2. npm run build（含字体校验）和 npm run check 成功。
3. 合并 main，确认 main GitHub Actions success。
4. 在 Cloudflare Deployments 确认最新提交对应部署成功。
5. 实地检查首页、世界观、建筑、媒体、Wiki 等页面，尤其手机、图片和字体请求。
6. 发现异常按需要回滚 Cloudflare 上一健康部署，或者 Git revert。

参见 docs/ai/STATE.md、docs/ai/HANDOFF.md、docs/PUBLISHING_POLICY.md。


## 2026-11-28 Cloudflare 构建失败与修复

负责人提供的 Cloudflare Deployments 截图显示：约 19:05（UTC+08）生产构建执行 `bun run build` 时，Astro 已报告“15 page(s) built”与“Complete!”；随后自定义构建命令退出码 1，部署失败。完整失败输出未提供，因此不能将下面的触发原因作为已经证明的事实。

与最后一次正常发布相比，主仓库此前将 `package.json` 的 `build` 改为 `astro build && node scripts/check-display-font.mjs`。GitHub Actions 使用 Node 22，验证通过；Cloudflare 经 Bun 执行，环境差异可能导致构建后的 Node 校验步骤失败。

本次处理：
1. 生产 `npm run build` / `bun run build` 仅执行 `astro build`，恢复最小静态站构建。
2. 字体完整性校验保留为独立 `npm run check:font`，并放入 GitHub Actions 的 build 之后。
3. PR 和 main 的 Actions 必须三项通过：build / check:font / check。
4. Cloudflare 的下一次部署仍需在 Workers & Pages → Deployments 验证成功；若仍失败，请下载并提供**完整构建日志**，尤其 Astro “Complete!” 后的第一条错误，不仅是最后的泛化错误信息。

上传的 WOFF2 为 8.52 MiB，低于 Cloudflare Workers 静态文件单文件 25 MiB 限制，暂不把文件大小当成此次部署失败的原因。

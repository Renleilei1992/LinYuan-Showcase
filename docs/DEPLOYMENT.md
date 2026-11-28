# Cloudflare 静态站部署与回滚

## 当前已确认状态（2026-11-28）

项目负责人确认官网已通过 Cloudflare 公开访问：

https://linyuan-showcase.renleilei1992.workers.dev/

Cloudflare 控制台中使用 Workers & Pages，生产地址为 workers.dev。这可能使用 Cloudflare 新版 Workers 静态站托管界面，而不是传统 pages.dev 域名。请以现有部署工作流为准，不要为了域名后缀不同重建项目。

V0.1 的代码来自 LinYuan-Showcase 的 main 分支。V0.2 的图片已上传到独立 PR 分支，经过 Git Blob SHA 核对和 CI 检查后进入合并部署流程；实际是否已由 Cloudflare 部署需另行确认。

## 发布流程

1. GitHub PR 的网站构建与 Astro 类型检查成功。
2. 素材来源、图像 alt、概念/实机状态、移动端布局都通过审查。
3. 由项目负责人确认页面视觉及版权范围。
4. 合并到 main；等待 Cloudflare 现有 Git 集成自动部署。
5. 打开首页、世界观、建筑、妖兽、媒体、Wiki，确认图像和中文显示正常。
6. 如果构建或实际访问异常，回滚到 Cloudflare 上一可用部署，或 revert 对应 Git 提交。

## 构建参数

- Framework：Astro 静态站。
- Node：22 或满足 package.json engines 的版本。
- Build command：npm run build。
- Output：dist。
- 不需要数据库、登录系统、服务端 API 或 Zero Trust Access。

## 今后可能的增强

- 上线独立域名后设置 astro.config.mjs 的 site 和 sitemap / canonical。
- 首次正式整理依赖时提交 package-lock.json，CI 采用 npm ci。
- CDN / R2 只在图像和视频规模显著增长时考虑。

Cloudflare 官方文档：https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/

# Cloudflare Pages 部署指南

## 现状

代码在网站开发分支中；Cloudflare 账号绑定、网站域名、自动构建和生产发布尚未实施或验证。

## 首次部署（项目负责人操作）

1. 打开 Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git。
2. 选择 GitHub 仓库 Renleilei1992/LinYuan-Showcase，绝不授权公开部署私有 LinYuan 游戏源码。
3. Production branch：main。PR 分支用于预览。
4. Framework preset：Astro。Build command：npm run build。Build output directory：dist。
5. 运行环境使用 Node.js >= 22.12；如平台需要，设置 NODE_VERSION。
6. 部署完成后使用 Cloudflare 提供的 pages.dev 测试地址，检查中文、图像、手机导航、Wiki 详情和 404 页面。
7. 待正式域名确定后配置域名、站点 URL、canonical 和 sitemap，不提前写死测试域名。

纯静态 Astro 无需服务端 Cloudflare adapter。将来若启用服务端渲染、用户注册或 API，需要独立技术评审。

## 发布与回滚

- 通过 feature 分支与 PR 审查后合并 main，再触发生产构建。
- PR 预览不等于正式上线。发生问题时优先回滚到已知可用部署或 revert 提交。
- 新用户首次构建需要 npm install；首次验证后应提交 package-lock.json 并改用 npm ci 进行可复现部署。

官方参考：https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/

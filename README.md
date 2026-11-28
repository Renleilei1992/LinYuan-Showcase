# 临渊封魔录 · LinYuan-Showcase

《临渊封魔录》独立游戏官网与公开资料库，采用 Astro + TypeScript 静态输出，逐步展示修仙守城世界观、阵法防御、角色、妖兽、媒体与开发日志。

**不包含私有 LinYuan 游戏源码或 Git 历史，也不公开第三方供应商资源。**

## 网站入口与状态

- 官网：https://linyuan-showcase.renleilei1992.workers.dev/
- V0.2 / V0.2.1 页面已由负责人截图确认部署；V0.3 字体机制已接入，2026-11-28 字体文件上传 main 且 GitHub CI 成功。Cloudflare 最新字体显示尚待浏览器验收。
- V0.2 为“电影感仙侠游戏官网”升级，首页大画幅、三张剧情式玩法卡、概念图画廊以及塔系视觉方案。8 张 WebP 素材已上传并经过 Git Blob 完整性核对，项目负责人确认官网展示授权。
- 当前所有塔型、阵法/玄渊延展插画均标明“概念”，不可等同于 UE 实机或正式产品设定。

## 技术与启动

- Astro 7 + TypeScript，静态输出。
- MDX 与 Content Collections 管理 Wiki、开发日志。
- CSS 主题为深青、白石与金色，响应式布局。
- Node.js >= 22.12。

    npm install
    npm run dev
    npm run build
    npm run check:font
    npm run check
    npm run preview

构建输出在 dist。GitHub Actions 单独验证 build、check:font 和 check；Cloudflare 的生产构建只运行 Astro。

## 目录

- src/pages：首页、世界观、修行者、妖兽、建筑、媒体、Wiki、开发日志。
- src/content：公开 Wiki 和开发日志，published: false 不会发布。
- src/styles/global.css：全站基础设计；src/styles/cinematic.css：V0.2 电影感主题。
- src/components/CinematicImage.astro：直接引用已上传的 media/v02 WebP，无额外图片替换 JavaScript。
- public/media/v02：V0.2 优化图片；上传记录见 docs/MEDIA_UPLOAD.md。
- docs/ASSET_PROVENANCE.md：图像来源、概念与实机标记及版权状态。
- AGENTS.md：AI 与人工公开协作边界。

## 内容与隐私

只有经过筛选并可以公开的内容才能从私有 LinYuan 项目进入本站。Fab 或其他供应商模型、素材包不开放下载。正式平衡数值注明版本；未定稿内容必须标记 concept/prototype。

## 许可

本站采用分层许可：网站软件代码遵循 [MIT](LICENSE-CODE.md)，原创游戏世界观、文字、角色、图鉴和图像等内容默认保留权利；第三方资源依其自身授权。详见 [LICENSE](LICENSE)、[发布规范](docs/PUBLISHING_POLICY.md) 与 [字体来源](docs/FONT_LICENSES.md)。

## 字体接入（V0.3）

已上传 public/fonts/ly-display-v1.woff2（8.52 MiB，提交 1d376b9）；Astro 静态构建自动将 LYDisplay 应用于主要标题。GitHub Actions 在 npm run build 之后独立执行 npm run check:font，核验字体签名、静态文件及 HTML 引用；浏览器字形效果仍需单独验收。

不再使用之前的 `?font=black-myth` 本机预览模式。详细操作见 [WebFont 接入说明](public/fonts/README.md) 与 [字体方案](docs/FONT_LICENSES.md)。


## AI Agent 与跨会话项目记忆

- 根目录 AGENTS.md 是 ChatGPT / Codex 等 Agent 协作入口。
- docs/ai/README.md 是文档总索引。
- docs/ai/STATE.md 记录目前已验证的状态，docs/ai/DECISIONS.md 记录长期决策。
- docs/ai/HANDOFF.md 是下一会话交接信息，新会话优先阅读。
- 构建命令：npm run build；字体检查：npm run check:font；类型检查：npm run check。GitHub CI 独立运行三项，Cloudflare 只负责 Astro 构建。GitHub 与 Cloudflare 实际部署应分别核验；详见 docs/DEPLOYMENT.md。


## V0.3.5 字体层级

首页游戏主标题与重要一级标题保持本地 LYDisplay；文学化副标题、世界观和卡片标题使用 LXGW WenKai GB（霞鹜文楷 GB）分包字体；正文、导航和按钮使用 Noto Sans SC。少量印刷风格元素保留 Noto Serif SC。无需额外上传字体文件；第三方 CDN 失效时有系统回退。详情见 [docs/FONT_LICENSES.md](docs/FONT_LICENSES.md)。

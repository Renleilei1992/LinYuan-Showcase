# 临渊封魔录 · LinYuan-Showcase

《临渊封魔录》独立游戏官网与公开资料库，逐步展示修仙守城世界观、阵法和防御塔、角色/妖兽图鉴、游戏百科、开发日志及未来游戏影像。

**本仓库不是游戏源码，也不是私有 LinYuan 的镜像。** 网站插画是本站原创 SVG 概念示意，并非 UE5 实机截图。

## 技术

- Astro 7 + TypeScript，静态生成。
- MDX + Content Collections，内容 frontmatter 由 Zod 验证。
- 自定义 CSS 深青、白石、金色视觉语言，响应式布局。
- 规划 Cloudflare Pages + GitHub 持续部署；当前尚未上线。

## 本地运行

Node.js >= 22.12：

    npm install
    npm run dev

构建与检查：

    npm run build
    npm run check
    npm run preview

输出目录为 dist。首版直接通过 GitHub 连接生成，当前执行环境未能安装 npm 依赖，**构建尚未实测通过**。第一次克隆后应执行构建并提交生成的 package-lock.json，锁定依赖。

## 目录与内容

- src/pages：官网页面、游戏百科、开发日志。
- src/content/wiki：Wiki 条目；对应 /wiki/文章ID/。
- src/content/devlog：公开开发日志；对应 /devlog/文章ID/。
- src/content.config.ts：内容校验、发布开关和状态。
- public/illustrations：原创网页 SVG 示意插画。
- src/styles/global.css：视觉主题。
- docs：内容模型、公开范围、安全与部署指南。
- AGENTS.md：ChatGPT 网页端和未来协作者必须遵守的规则。

Wiki 新条目先创建带 published: false 的 Markdown 文件；审核后再改成 true。角色、妖兽、正式数值的结构化合集将在内容达到规模时加入，不提前伪造真实图鉴数据。

## 发布

建议使用 Cloudflare Pages Git 集成；构建命令 npm run build，构建目录 dist。完整步骤参见 docs/DEPLOYMENT.md。

## 许可说明

仓库创建时已有根目录 MIT LICENSE，本次保留。它对游戏世界观、美术素材以及文档的具体授权范围尚待项目负责人确认；不要把第三方资源视作 MIT 可再发行素材。公开之前需特别注意 docs/PUBLISHING_POLICY.md 的版权提醒。私有项目历史和供应商包从未复制进入此网站仓库。

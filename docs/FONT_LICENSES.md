# LinYuan-Showcase 字体体系（V0.3.5，2026-11-28）

## 字体层级

| 用途 | 字体与加载方式 | 说明 |
| --- | --- | --- |
| 品牌主标题、重要一级栏目、页面主标题 | `LYDisplay`：本仓库 `public/fonts/ly-display-v1.woff2` | 主视觉书法风格；字体文件 8.52 MiB，负责人已提交 |
| 仙侠副标题、世界观叙事标题、卡片名称、图鉴分组 | `LXGW WenKai GB`：jsDelivr 分包 CSS | 霞鹜文楷 GB，笔意柔和，符合简体字形；加载不成功时回退系统楷体/思源宋体 |
| 正文、导航、按钮、Wiki 长文 | `Noto Sans SC`：Google Fonts | 无衬线，易读；失败时回退系统中文无衬线 |
| 品牌角标及少量印刷性文字 | `Noto Serif SC`：Google Fonts | 保留书卷感但不作为整页主角 |

## 开源字体来源

- **LXGW WenKai GB / 霞鹜文楷 GB**：SIL OFL 1.1，字体原项目 <https://github.com/lxgw/LxgwWenKaiGB>，分包 WebFont 项目 <https://github.com/CMBill/lxgw-wenkai-gb-web>。
- **Noto Sans SC**：Google Fonts 的 OFL 开源字体，<https://fonts.google.com/noto/specimen/Noto+Sans+SC>。
- **Noto Serif SC**：Google Fonts 的 OFL 开源字体，<https://fonts.google.com/noto/specimen/Noto+Serif+SC>。

第三方分包资源使用固定 CDN 包版本：
`https://cdn.jsdelivr.net/npm/lxgw-wenkai-gb-web@1.522.0/lxgwwenkaigb-regular/result.css`

未使用额外完整的霞鹜文楷 TTF，也不要求负责人再次上传任何字体。Google Fonts / jsDelivr 不能访问时，CSS 自然回退系统字体。默认不直接向公开 GitHub 添加新增字体文件。

## 已提交的本地字体

- 文件：`public/fonts/ly-display-v1.woff2`
- 大小：8,935,480 字节（约 8.52 MiB），上传提交 `1d376b9`。
- @font-face：`public/fonts/ly-display-woff2.css`，在 `src/layouts/SiteLayout.astro` 中直接输出 stylesheet 和 preload。
- 标题层级统一维护于 `src/styles/typography.css`。
- 字体授权由负责人保存；该资源不因网站代码采用 MIT 就自动获得重新分发许可。

## 性能与质量

- LYDisplay 仍采用常用字子集：保留请求 3,929 字，原字体支持 3,927 字；未扫描网站源码，极少数字形可能回退。
- 霞鹜文楷 GB 使用 CSS unicode-range 分包，正文不使用该字体，减少额外请求。
- Noto Sans SC 仅请求常用 400/500/600 字重；如果网络/CDN 较慢，浏览器会切换系统回退字体。
- CI 继续检查 LYDisplay WOFF2 文件、dist 拷贝和首页静态字体引用；新 CDN 字体必须通过浏览器 Network/Rendered Fonts 视觉验收，不能靠 CI 成功推断。
- 页面与设计标准详见 `docs/ai/STATE.md`、`docs/ai/DECISIONS.md`。若将来想减少第三方 CDN 依赖，可再考虑自托管分包字体。

## 重要边界

`?font=black-myth` 本机预览已弃用。网站展示用途与第三方字体各自许可证仍分别适用；中性命名不实现防下载。

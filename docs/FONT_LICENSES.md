# 网站字体方案

LinYuan-Showcase 使用三级排版：

- 品牌大字、重要区块标题、卡片标题：游戏展示字体。
- 一般说明性小标题：Noto Serif SC / 思源宋体同系。
- 正文、导航、按钮、Wiki 长文：系统无衬线字体。

## 字体文件接入（V0.3）

网站代码已实现按文件存在情况自动启用 WebFont，不再依赖带查询参数的本机字体预览。

在 public/fonts 目录提供**其中一种**文件：

- ly-display-v1.woff2（优先）
- ly-display-v1.otf
- ly-display-v1.ttf

Cloudflare / Astro 每次静态构建检查文件是否存在。有文件就启用，缺文件就保持当前开放字体设计；不产生无效的 WebFont 加载请求。

采用此方式之后，开发者不需要修改 CSS 或 Astro 页面。字体接入实现集中在：

- src/layouts/SiteLayout.astro
- src/styles/typography.css
- public/fonts/ly-display-*.css

可用的具体字体文件及其网站发布权限由项目负责人提供和确认。本仓库不附带汉仪黑神话 U 的商业字体二进制文件。

## 开放字体回退

当前后备字体 Ma Shan Zheng 和 Noto Serif SC 通过 Google Fonts 加载，并具有系统字体回退。相关参考：

- Ma Shan Zheng：https://github.com/google/fonts/tree/main/ofl/mashanzheng
- Noto Serif SC：https://fonts.google.com/noto/specimen/Noto+Serif+SC

## 字体使用范围

WebFont 自动应用于官网主标题、首页玩法区块和图鉴卡片标题、世界观栏目标题、Wiki/开发日志文章主标题等；不用于数字、UI 控件、导航、正文。

注意字体文件的可下载和网站嵌入权限可能不同。未经确认的网站许可，不在公开仓库里添加第三方字体二进制文件。

## V0.3.1 中性资源命名

当前项目负责人提供的是 TTF 字体。上传前可将本机字体文件的副本重命名为 `ly-display-v1.ttf`，并上传至 `public/fonts/`。WebFont 的 CSS family 名称为 `LYDisplay`。

资源名去品牌化仅改变文件路径，不会对公开站点的字体数据提供防复制能力；浏览器需要下载 WebFont 才能渲染。具体使用权限以项目负责人取得的许可为准。完整说明见 `public/fonts/README.md`。

# 官方网站 WebFont 接入

字体代码已经实装。构建时会检查 public/fonts 目录里是否有字体文件：

- black-myth-u.woff2（优先，体积小）
- black-myth-u.otf
- black-myth-u.ttf

只需要其中一个。将具备网站使用与分发权限的对应字体文件改为其中一个文件名，放到本目录并提交，Cloudflare 会在下一次构建时自动启用。
多个文件同时存在时，优先顺序为 WOFF2 → OTF → TTF。

如果没有字体文件，网站会继续使用当前开放字体，不会请求不存在的字体文件。

生效范围：首页主标题、重要区块标题、图鉴及 Wiki 标题、卡片标题与页脚短标题。
正文、导航、按钮、Wiki 段落使用原本易读的系统字体。

技术位置：
- src/layouts/SiteLayout.astro：构建时检测是否存在文件。
- src/styles/typography.css：统一应用字体的标题选择器。
- public/fonts/black-myth-*.css：按上传文件的格式引用 WebFont。

本站不提供第三方商业字体文件下载。

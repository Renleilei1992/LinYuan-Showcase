# 官网字体状态与使用范围（2026-11-28）

## 已上传至 GitHub

- 当前字体文件：public/fonts/ly-display-v1.woff2。
- 文件大小：8,935,480 字节，约 8.52 MiB；上传提交 1d376b9。
- 字体 CSS family：LYDisplay；声明文件 public/fonts/ly-display-woff2.css。
- src/layouts/SiteLayout.astro 在静态构建时检测文件；src/styles/typography.css 统一应用到重要标题。
- 项目负责人报告已取得相应的字体授权；具体授权文件未保存在公开仓库，不应由代码 MIT 许可推断字体的再分发范围。

## 样式分层

- 游戏主标题、栏目标题、图鉴/文章标题采用 LYDisplay。
- 导航、按钮和长篇 Wiki 正文保持可读的系统无衬线 / Noto Serif SC 字体。
- 开源回退字体 Ma Shan Zheng 和 Noto Serif SC 通过 Google Fonts 引入；本机和网络加载失败时有系统回退。
- V0.2.2 的本机字体查询参数预览已停用，现采用 V0.3 生产构建接入。

## 字符覆盖与性能

用户在 Git Bash 中执行 FontTools 子集处理：原始 TTF 72.41 MiB，GB2312 常用档基础与仙侠专用字，请求保留 3,929 字，其中 3,927 字由源字体支持。日志显示 Project files scanned: 0，因此并未扫描当前网站源码补字；部分生僻字可能走后备字体。

构建时脚本 scripts/check-display-font.mjs 校验格式和引用，不做全部字形的完整性审计。8.52 MiB 对首屏来说仍较大，后续可以优先优化子集范围、网络传输与缓存。

## 后续替换

文件名约定 ly-display-v1.woff2，可选 .otf/.ttf 后备；替换时先确认授权与字体字符范围，然后 PR、构建、浏览器确认字形。重命名仅改变 URL，不是防下载机制。

详细目录说明见 public/fonts/README.md。

# LinYuan-Showcase · 新会话交接

更新于 2026-12-27（UTC+08）。分支 `feat/hero-slideshow` 基于 main 9a73740（已合并 #16），基线 Actions #36 通过，开始时无打开的 PR。

## 首页概念图轮播

- HeroGallery 保留首页主图，按需加载沉星岛七景。每 7 秒淡入下一幅。手动切图后暂停，支持键盘、触屏与点击图名看原尺寸图。减少动态效果时默认静止。离屏和后台暂停计时。
- 影像馆和轮播共用 src/data/chenxing.ts。沉星岛 01、03、04 已局部修复边角的乱码并在原路径更新，保留 2048 × 1146，未更改另外 4 幅。详见 ASSET_PROVENANCE.md。
- 本地检查包括静态构建、字体、Astro、Wrangler dry-run 及 Chromium 桌面和窄屏交互。手机使用模拟触控，未测真机。
- 合并后分别核对 main Actions 与 https://linyuan-showcase.ly-studio.workers.dev/ ，对照 /media/#chenxing-art 和三个同域 WebP 的实际响应，避免仅据 CI 判断上线状态。

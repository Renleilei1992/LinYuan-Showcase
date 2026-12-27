# LinYuan-Showcase · 新会话交接

更新于 2026-12-27（UTC+08）。分支 `fix/chenxing-concept-cover` 基于 main 58f7176（已合并 #17）。开始时无打开的 PR，GitHub 查询未返回该基线的 Actions 记录。

## 沉星岛勘景封面

- 首页、/world/、/media/ 的 #chenxing 共用《灯引归舟》官网版。入口标注 AI 概念图，点击后在新窗口打开关卡设计预览。独立勘景页、山腰静帧与首页轮播内容保持原样。
- 本地构建 36 页，字体、Astro 检查和 Wrangler dry-run 通过。Chromium 检查桌面和手机宽度的三处入口与新窗口跳转，未测真机。
- 改动前线上 /media/ 仍用山腰图。合并后分别核对 main Actions 和 https://linyuan-showcase.ly-studio.workers.dev/ 的三个入口，验收时检查 #chenxing img 实际加载的 /media/chenxing/concept/beacon.webp，避免与轮播或图集内的同图混淆。

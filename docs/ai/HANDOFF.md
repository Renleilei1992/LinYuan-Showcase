# LinYuan-Showcase · 新会话交接

更新于 2026-12-25（UTC+08）。分支 `feat/chenxing-3d` 基于 main 4c193e0，基线 Actions #32 通过，开始时无打开的 PR。

## 沉星岛关卡设计预览

- 首页、/world/、/media/ 共用 ChenxingPreview，点击山腰图在新标签页打开 /media/chenxing/。保留首页开发近况。静态勘景页置于 public/media/chenxing/，Astro 原样复制，未改变构建或部署配置。
- 公开展示第 06 版模型与静帧，非 UE 实机。后续换版请保留页面顶部标识、全屏与影像馆入口、触屏滚动、失败回退和 Three.js 许可，来源见 ASSET_PROVENANCE.md。勿用未经适配的原始 HTML 直接覆盖。
- 本地 build、check:font、check、check:deploy 通过。Chromium 核对三处入口及桌面与手机宽度，实测全屏进退、视角切换、步行支路、净景恢复、返回影像馆及禁用 WebGL 后打开静帧。未在手机真机上测试。
- 合并与部署以 GitHub 最新 PR、main Actions 以及 https://linyuan-showcase.ly-studio.workers.dev/media/chenxing/ 实际响应为准。核对页面有“关卡设计预览”字样及全屏入口，手机浏览器若未提供全屏接口则保留独立窗口布局。

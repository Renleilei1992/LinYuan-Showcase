# LinYuan-Showcase 字体文件

当前已在 GitHub main 上传 ly-display-v1.woff2（8,935,480 字节、8.52 MiB）。

- font-family：LYDisplay。
- @font-face：ly-display-woff2.css。
- 标题样式：src/styles/typography.css。
- 引用入口：src/layouts/SiteLayout.astro（静态 link + preload，未使用运行时文件检测）。
- 构建校验：scripts/check-display-font.mjs（npm run build 自动执行）。

生产站点已固定引入 ly-display-v1.woff2 和 ly-display-woff2.css。旧的构建时动态选择机制已移除，避免 Cloudflare Workers 与本地构建环境的文件系统路径差异。文件若缺失，字体会通过 CSS 回退到开放字体，但这应被 CI 的字体校验捕获，不应部署。

## 维护/验收

1. 需要更新字体时，使用相应授权允许发布的字体文件及子集，PR 提交。
2. 检查 npm run build 与 npm run check，确认字体签名、copy、HTML stylesheet/class 校验。
3. Cloudflare 发布后，用浏览器 Network 验证字体文件请求返回 200；在 Computed Styles 确认 LYDisplay 真正生效。
4. 检查标题缺字、字重、行高、移动端排版以及首次载入速度；必要时重新生成子集。

资源名称中性化不等于保密，静态字体会被访问者浏览器下载。不要上传不必要的 72.41 MiB 原始 TTF、私有 UE 项目文件或其他第三方原包。

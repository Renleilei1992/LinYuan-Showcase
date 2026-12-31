# LinYuan-Showcase · 当前状态快照

核对日期：2026-12-31（Asia/Shanghai / UTC+08）。
状态来源：GitHub 公开仓库 main、仓库文件树、GitHub Actions；部署外观来自负责人此前提供的网站截图。此处是当前状态，不是不可变历史，发生变更应更新。

## 项目与发布

- 仓库：Renleilei1992/LinYuan-Showcase（公开）。
- 产品：UE5 独立游戏《临渊封魔录》的官网和公开内容资料库，游戏工程为另外的私有仓库 LinYuan。
- 技术：Astro 7 + TypeScript + MDX/Content Collections；Node >= 22.12；静态产物 dist。
- 已有入口：首页、/world/、/characters/、/bestiary/、/buildings/、/wiki/、/media/、/devlog/，以及 Wiki/日志明细页。
- 沉星岛关卡设计预览位于 /media/chenxing/，首页、世界观及影像馆共用 ChenxingPreview。入口复用《灯引归舟》AI 概念图（beacon.webp），标注非 UE 实机。独立静态页内嵌 Three.js 与场景，保留山腰静帧作为加载背景与后备。
- 首页 HeroGallery 轮播原主图与沉星岛七景。与影像馆共用 src/data/chenxing.ts 和站内静态图，01、03、04 已更新为清理边角字样的版本。
- 影像馆共 15 张 WebP。/media/#chenxing-art 展示沉星岛 7 幅 AI 场景概念图，/media/#linyuan-art 保留临渊岛双场景、四塔、阵法与玄渊 8 幅。均非 UE 实机，可点击查看原图。图片由 public/media/ 复制到 dist/media/，使用本站静态路径。
- Cloudflare：项目负责人已通过网站截图确认较早的 V0.2 / V0.2.1 页面部署成功，采用 Workers 静态站部署；main 的 GitHub 推送会进入既有 Cloudflare 构建流程。2026-12-23 核实官网地址为 https://linyuan-showcase.ly-studio.workers.dev/ ，实际域名以后以 Cloudflare 控制台为准。

## 当前字体情况（2026-11-28 已核对）

- main 上已有 public/fonts/ly-display-v1.woff2；对应上传提交 1d376b9ed990bf03ad305e5605c3564ef2b39672（feat: add font files）。
- 实际 Git blob 文件大小 8,935,480 字节，约 8.52 MiB；SHA d557f7dfbef26ba99bf98cc95b784f71d0d26763。
- 用户使用 FontTools 子集化得到文件：原 TTF 72.41 MiB，GB2312 常用档+扩展字符请求 3,929，源字体支持 3,927，源字体本身缺 2 字。用户本次未提供 --site，日志显示 Project files scanned: 0。
- 前端 src/layouts/SiteLayout.astro 构建时检测 public/fonts 下的 .woff2/.otf/.ttf，优先 WOFF2；启用 public/fonts/ly-display-woff2.css 和 body.has-custom-display-font。
- src/styles/typography.css 为 LYDisplay 设置主标题、区块/卡片和文章标题；长段正文、导航和按钮仍使用可读字体。
- 字体文件已进入 main；该上传提交的 GitHub Actions (run 46137702961) 已成功完成。此结论是 CI/build 层面的，不是独立浏览器视觉验收。
- 本轮增加 scripts/check-display-font.mjs，GitHub Actions 在独立 npm run check:font 步骤验证文件签名、dist 复制结果和 HTML 引用；Cloudflare 生产 build 不执行此 Node 校验。
- 字体仅保留常用/项目相关字符，有缺字回退的可能；8.52 MiB 仍是比较重的首屏资源，后续可评估按网页字形范围进一步优化。

## 当前视觉与内容规则

- 主方向：东方仙侠、石柱群山海岛、白石/玉石、深青瓦、古木、克制金饰和青白灵光；偏庄重精简，不做西幻或过度纹样。
- 站点以“电影感概念美术 + 资料阅读”双层结构呈现；主页/世界观偏画面，Wiki/日志偏可读性。
- 游戏设定和原型必须区分 concept / prototype / confirmed；不将四塔火金雷冰视觉方案称作已经实现的四套玩法。
- 网站软件代码使用 MIT（LICENSE-CODE.md），游戏相关原创内容默认保留权利（LICENSE）；第三方内容按其协议。

## 验证状态

| 检查项 | 最近已知结果 |
| --- | --- |
| GitHub font 上传 | main 已存在对应 WOFF2，已核对 blob 大小与名称 |
| 上传提交 CI | GitHub Actions success |
| 字体构建检查脚本 | 已加入本轮代码；以本轮 PR CI 为准 |
| Cloudflare 最新字体版本 | 本轮无法独立访问/核验 Workers 实际返回，待浏览器确认 |
| 桌面与手机端字体视觉 | 仍待新截图验收 |
| 全站字符覆盖 | 未做自动化覆盖测试；子集化本次未扫描网站源码 |

## 接续时注意

不要将旧“未上传字体”“仅本机字体预览”的记载视为最新状态；V0.2.2 本机预览已被 V0.3 正式接入替代。详细下一步见 HANDOFF.md。


## 2026-11-28 Cloudflare 部署事件

- 负责人提供 Cloudflare Deployments 截图：约 19:05（UTC+08）新版部署 FAILED，Astro 已生成 15 个静态页面，随后 `bun run build` 以 exitCode 1 结束。主分支 GitHub Actions 同时为 success，故两套环境结果确实不同。
- 可疑变更：V0.3.2 曾将 `node scripts/check-display-font.mjs` 串入 `build` 脚本；Node 22 CI 通过而 Cloudflare Bun 环境未通过。具体导致 exitCode 1 的内部错误尚未从完整日志证实。
- 修复方向：`build` 恢复为 `astro build`，GitHub Actions 在 build 后单独执行 `npm run check:font`。修复代码是否已合并、main CI 与 Cloudflare 是否恢复，以新会话实际查询的 commit/Actions/Deployments 为准。
- Cloudflare Workers 静态资源单文件限制 25 MiB，当前 8.52 MiB WOFF2 不超限。


## 2026-11-28 WebFont 实际显示故障与修复

- 用户提供两张线上首页截图和 Chrome Network：书法与衬线字体外观交替出现，而 Network 中出现了 Google Fonts 的字体请求，但没有 `/fonts/ly-display-woff2.css` 和 `/fonts/ly-display-v1.woff2` 请求。这证明截图对应的网页没有实际请求 LYDisplay，不能把 CI 成功视为字体已上线。
- 核查源码发现 `SiteLayout.astro` 依赖 `existsSync(join(process.cwd(), 'public', 'fonts', file))` 决定是否输出字体链接和 body 激活 class；该检测受到 Cloudflare 构建/运行工作目录影响。本次修复移除条件路径判断，直接在 HTML 输出静态字体 stylesheet、preload 和 `has-custom-display-font` class。
- GitHub `main` 已存在 8.52 MiB 的 WOFF2，路径正确。修改后 CI 应核对生成 HTML 包含 link/preload 和 CSS class；但 Cloudflare 浏览器 Network 200、Computed font family 以及移动端外观仍必须单独验收。


## V0.3.5 字体层级调整（2026-11-28）

- 用户已经通过 Chrome Network 截图确认 V0.3.4 的 LYDisplay 字体实际加载；浏览器同时请求 `ly-display-woff2.css` 和 `ly-display-v1.woff2`，主标题变为书法字形，Cloudflare 最新版本已经正常部署。
- 用户接受主标题效果，并同意引入更柔和的霞鹜文楷与更清晰的思源黑体/Noto Sans SC 分层；无需用户手动上传或转换字体。
- 目标层级：LYDisplay 用于高优先级大标题；霞鹜文楷 GB 用于副标题、世界观叙事与卡片标题；Noto Sans SC 用于正文/导航/按钮；Noto Serif SC 仅保留少量书卷型印刷字。
- 霞鹜文楷 GB 通过 jsDelivr 的版本固定、Unicode-range 分包 CSS 加载；Google Fonts 载入 Noto Sans SC / Noto Serif SC。第三方 CDN 断连时用系统字体回退。
- 是否已经视觉验收新版本的霞鹜文楷 GB 与 Noto Sans SC：待 Cloudflare 对应提交部署后，在 Chrome Network 和 Rendered Fonts 检查；CI 只能验证 Astro 静态站。

## 2026-11-30 · 历史开发日志补录

- 基于游戏工程提交记录与已验证的阶段文档，新增 12 篇纯文字公开开发日志，覆盖 2026-07-26 至 2026-11-30；保留既有两篇站点/原型方向日志，共 14 篇。
- 日志日期表示实际开发阶段，而非官网文章首次发布日；统一按 UTC+08 的开发日期整理。明确区分原型、探索、阶段验证与待完成内容。
- 使用既有 Devlog Markdown 模型，不改 schema、页面、素材或构建流程。不发布私有源码、原始提交历史、内部文档、未定稿数值或第三方资产。
- 游戏目前仍处 M0 内部原型阶段，尚未达到外测门槛；日志并非正式版本发布记录。本轮 CI 与 Cloudflare 实际部署仍需分别核验。


## 2026-12-21 · 12 月开发日志更新

- 已根据游戏工程截至 12 月 21 日（UTC+08）的阶段验收和实际开发进展整理 7 篇公开日志，涵盖离火坠星阵、沉星岛布局、冰弓手、九旗投阵、沉星岛 V3 双路地面混编守岛、破阵天柱与灵塔音画、万尺一线风声。
- 新旧共 21 篇；沿用 Devlog Markdown、既有降序列表和文章路由。未调整页面、字体或媒体资源及部署配置。
- 游戏仍在 M0 内部灰盒原型阶段，不把局部实机阶段验收视为完整遭遇、外部试玩或正式发行通过。不发布原始内部日志、代码或未定稿平衡参数。
- 更新分支提交后的 CI 与 Cloudflare 线上发布结果分别核实，以 GitHub Actions 和当前线上页面为准。


## 2026-12-21 · Cloudflare 部署失败与修正

- 负责人截图确认 12 月开发日志版本的 Cloudflare Astro build 已成功生成 34 页，但 Wrangler 在 Deploying 阶段因缺少 Worker 入口或静态资源目录失败；GitHub main 36d0d47 和 CI 均成功，失败与日志 Markdown 无关。
- 仓库加入 `wrangler.jsonc`，显式指定 `./dist` 静态资源，保留纯静态 Astro 和既有 404 页面，不依赖自动探测/SSR。Worker 名称采用现有文档的 `linyuan-showcase`，实际项目名仍以后台为准。
- 固定 Wrangler 开发依赖并新增独立 `npm run check:deploy` dry-run，纳入 GitHub CI。生产 build 仍只执行 Astro。
- 线上发布是否恢复以 Cloudflare 最新部署结果和 /devlog/ 页面为准；GitHub 检查不代表生产上传成功。

## 2026-12-23 · 沉星岛试飞与首页近况

- 首页首屏从已发布的 devlog 中按日期倒序取首篇，构建时生成链接，无公开日志时隐藏。沿用现有素材和字体。
- 新增 /devlog/2026-12-22-light-flight/ 和 /wiki/light-flight/，前一篇风声日志链接到试飞记录。合计 22 篇日志、5 篇百科。操作限于内部原型，完整守岛回援仍待验证。
- 本地构建 36 页，字体、Astro 检查和 Wrangler dry-run 通过。已检查静态站内链接及桌面、手机宽度下的首页与文章导航。线上以 Cloudflare 实际响应为准。

## 2026-12-28 · 月夜试飞与装备原型

- 共 26 篇开发日志、5 篇百科。本轮补记 12 月 24 日西峰勘景、26 日风雷翅、27 日听潮弓、28 日沉星岛月夜。大殿仅完成白模检查。月夜已有手动试飞记录，自动进图效果待复验。
- /wiki/light-flight/ 与 12 月 22 日试飞记录均链接月夜新文。首页沿用按日期选取最新日志的逻辑。影像馆和首页轮播未变。

## 2026-12-31 · 潮生剑与风雷翅

- 共 28 篇开发日志、5 篇百科。首页从已发布日志中选取 12 月 31 日《收起风雷翅，踏上潮生剑》。文中链接 12 月 30 日临渊岛御剑试装记录和「万尺一线」原型百科。
- 潮生剑已验证持剑、收放和御剑，近战招式尚未接入。沉星岛试飞覆盖三种飞行方式切换、风雷翅冲刺和收翼翻滚。配图与轮播未变。
- 文章和列表卡片标题采用均衡换行。本地 Astro 构建 42 页，字体、类型、部署配置预检和站内链接检查通过。

# LinYuan-Showcase · Agent 协作与跨会话记忆入口

本文件是仓库级规范，供 ChatGPT / Codex / 其他 Agent 在新会话读取。项目是《临渊封魔录》公开游戏官网，不是私有 UE5 游戏工程 LinYuan 的镜像。

## 新会话阅读顺序（先读，后修改）

1. docs/ai/README.md：文档地图、事实优先级和维护约定。
2. docs/ai/STATE.md：当前已验证的网站版本、字体、部署和已知缺口。
3. docs/ai/HANDOFF.md：最新一轮交接、下一步任务与验收步骤。
4. docs/ai/DECISIONS.md：长期技术与内容决策。
5. 任务对应的源码和 docs/CONTENT_MODEL.md、docs/DEPLOYMENT.md、docs/ASSET_PROVENANCE.md、docs/FONT_LICENSES.md、docs/PUBLISHING_POLICY.md。

仓库中文档不代替实时检查。要改代码先检查 main HEAD、文件内容、PR 和 GitHub Actions；若状态文档与代码冲突，代码与实际检查结果优先，随后修正文档。不要仅凭聊天摘要假定代码已提交或网站已部署。

## 项目边界

- 公开仓库只包含官网 Astro 代码与筛选过的素材、Wiki 和开发日志；私有 LinYuan 游戏工程由单独的工作流维护。
- 禁止从私有工程直接复制 UE 源码、完整未公开设计文档、日志、凭证、个人绝对路径、Fab/第三方素材原包或内部 Git 历史。
- 所有游戏内容区分 concept（概念）、prototype（原型）、confirmed（已确认）。未定稿的角色技能、塔系属性或平衡数值不能包装成实机事实。
- 游戏概念图、AI 延展图和 UE 实机必须明确标注。素材来源参见 docs/ASSET_PROVENANCE.md。
- 本站分层授权：网站源码 MIT（LICENSE-CODE.md）；游戏故事、原创文字、标识、原画等保留权利（LICENSE）；第三方资源各依其授权。

## 技术约束

- Astro 7 / TypeScript / Node 22+；输出为静态 dist。不引入不必要的数据库、账号、React 客户端或复杂服务端。
- src/content.config.ts 是 Wiki / Devlog 数据结构入口；published: false 不生成对外文章。
- src/styles/global.css 为底层样式，src/styles/cinematic.css 为展示主题，src/styles/typography.css 管理标题字体。
- 标题 WebFont 固定为 public/fonts/ly-display-v1.woff2；SiteLayout.astro 直接输出对应 CSS link 与 preload，不使用 existsSync/process.cwd 动态检测，避免 Cloudflare Workers 路径差异。更换字体格式需同时更新 SiteLayout 与 @font-face/测试。普通正文和导航保持易读字体。不要恢复已淘汰的 ?font=black-myth 本机预览。
- npm run build 只执行 Astro 静态构建，保持与 Cloudflare Bun 构建兼容；npm run check:font 单独核验字体文件、dist 复制及引用；npm run check 做 Astro/TS 检查。GitHub Actions 依次运行 build、check:font、check 和 check:deploy，不要把校验脚本再串入生产 build 命令。不得只凭 GitHub CI 成功宣称 Cloudflare 已部署。
- Cloudflare 使用根目录 `wrangler.jsonc` 显式部署 `./dist` 静态资源，不添加 `main` 或 SSR adapter。`npm run check:deploy` 仅执行 Wrangler dry-run；实际发布仍由 Cloudflare Workers Builds 的 deploy command 执行，禁止在普通 CI 中上传生产资源或引入部署凭证。Worker 名称须与现有绑定项目一致。
- 新页面保持响应式、图片 alt、prefers-reduced-motion 与可读性；不因装饰牺牲网页性能。

## 开发与提交

1. 确认 main HEAD / 相关文件 / CI；只改与任务有关的内容。
2. 优先独立分支 + PR，通过构建和内容检查后合并；不得无授权更改用户确认的美术定位、正式故事、域名、商业设置等。
3. 若修改长期架构或规则，更新 docs/ai/DECISIONS.md；若修改当前实现，更新 docs/ai/STATE.md 和 CHANGELOG.md；每轮会话结束，更新 docs/ai/HANDOFF.md。
4. 只记录高密度、可复用、经核对的事实、变更和未解决问题，避免复制整段聊天或无限扩充历史。
5. 变更源码/字体/图片后，检查 build、check、PR 状态和线上可访问性；未能检查的一项标为“待验证”，不猜测。
6. GitHub Actions 成功不等于 Cloudflare Git 集成部署成功，二者分别说明。

## 项目美术方向

东方修仙、石柱群山海岛、白石或玉石、深青瓦、古木与克制金饰，青白色阵法灵光；仙门高阶、庄严、简练、结构清晰。避免西幻式法阵、过多符文、布幔飘带、花瓣/莲花饰与喧宾夺主的装饰。静态建筑需考虑 Blender 参数化与 UE5 场景落地，但本站不替代游戏建模任务。

## Agent 合作风格

优先实际执行、验证与简短交付；必要的风险边界提醒一次并提供可落地替代方案，不要让反复说教阻塞低风险网站任务。用户在独立会话中继续工作时，应先读取 docs/ai/HANDOFF.md，不要求用户重复已记录的信息。

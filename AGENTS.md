# LinYuan-Showcase 协作准则（公开网站）

本仓库是《临渊封魔录》公开游戏官网，不是私有 UE5 项目的镜像。项目负责人和 ChatGPT 网页端维护网站；Codex 继续处理私有 LinYuan 工程。

## 公开内容边界

- 禁止直接复制私有 LinYuan 的完整设计文档、游戏源码、Git 历史、日志、个人文件路径、凭证、未审核概念图或第三方供应商资源。
- 内容必须区分 concept（概念）、prototype（原型）和 confirmed（已确认）。原型数据不是平衡版数值，设计方向不等于承诺实现。
- 新增图片和音视频前，登记来源与许可。Fab 资源的游戏使用许可不代表允许公开分发供应商源文件。
- 首批网站插画是本站原创 SVG 视觉示意，明确不是 UE 实机截图。
- 本站采用分层许可：软件源码按 LICENSE-CODE.md 中的 MIT 授权；原创游戏世界观、美术、媒体、设定及文字按 LICENSE 保留权利。第三方素材与字体仍依各自授权。
- Public 仓库的分支、Pull Request 和 Git 历史也公开。敏感信息不得先提交后删除。

## 技术

- 使用 Astro 7、TypeScript、静态构建，不引入用户登录、数据库或游戏后端。
- 文档使用 Content Collections。Wiki 与日志的内容 schema 在 src/content.config.ts；published: false 的文章不创建公开路由。
- 网站以首页展示为主、百科检索为辅。现阶段不提前引入复杂客户端框架；需要搜索时评估 Pagefind / Starlight。
- 新增页面保持响应式、可访问的 alt 文本和 reduced-motion 支持。
- 网站代码不应依赖私有工程目录或从用户本机读取绝对路径。

## 更新流程

1. 读取当前网站和主题相关的私有主仓库事实，仅抽取准许公开的信息。
2. 核对实现状态、素材授权、剧透与数值版本。
3. 最小化更新对应页面和内容集合，而非复制主仓库文档。
4. 如可运行，执行 npm install、npm run build、npm run check；不能运行时明确写未验证。
5. 开发优先分支 + PR，负责人审核后合并；不在未授权时修改生产部署或许可证。

## 用户保留事项

最终视觉审美、正式故事和数值、素材公开批准、域名、Cloudflare 绑定及后续重大许可证变更由项目负责人决定；本次分层授权调整已获负责人明确允许。

参见 docs/PUBLISHING_POLICY.md 和 docs/ASSET_PROVENANCE.md。

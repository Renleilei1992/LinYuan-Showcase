# AI 项目记忆系统 · LinYuan-Showcase

这里的“记忆”是 Git 仓库中可审查、可版本化的文字文档，不依赖某个聊天会话是否还在上下文里。主要服务 ChatGPT、Codex 及以后接入的 Agent。

## 快速入口

| 文件 | 作用 | 更新频率 |
| --- | --- | --- |
| 根目录 AGENTS.md | Agent 的长期行为边界、入门顺序、技术约束 | 规则变化时 |
| docs/ai/STATE.md | 当前已实现/已验证事实、技术栈、素材、发布状态 | 实质功能/部署状态变化后 |
| docs/ai/DECISIONS.md | 已确认的长期技术与美术取舍及原因 | 新决策产生或被替代时 |
| docs/ai/HANDOFF.md | 上轮做了什么、未做什么、下一步怎样验证 | 每轮重要工作结束时 |
| CHANGELOG.md | 网站版本层面的已完成历史变更 | 每次发布或里程碑 |
| docs/DEPLOYMENT.md | Cloudflare 发布、构建、回滚说明 | 部署方式变化时 |
| docs/CONTENT_MODEL.md | Wiki / Devlog 内容模型 | 内容 Schema 变化时 |
| docs/ASSET_PROVENANCE.md | 美术与媒体来源、概念图/实机分类 | 每次上新素材 |
| docs/FONT_LICENSES.md | 字体来源、格式、回退和使用边界 | 字体资源变化时 |

## 事实优先级

1. 仓库 main 的实际源码、Git tree 和提交历史。
2. GitHub Actions 等可复查的构建结果，以及负责人提供的最新部署截图。
3. docs/ai/STATE.md 的最后核验记录与专业领域文档。
4. docs/ai/DECISIONS.md 中尚未被撤销的约束。
5. 聊天记录、模型记忆、口头计划。

若信息冲突，先核对上层证据，再修订下层文档。推测、未完成事项和已验证事项必须分开。

## Agent 会话收尾规约

- 功能已完成：更新 STATE.md（事实）和 CHANGELOG.md（里程碑）。
- 改变技术选型或设计规则：同步 DECISIONS.md。
- 本轮最后一个提交：更新 HANDOFF.md，列出当前 HEAD/PR、CI、线上是否验证、下一步三个以内高优先级事项。
- 项目文档可能长期被公开访问，勿写私有仓库内部路径、未公开剧情、密钥、账号信息、个人本地路径。
- 不新建重复的状态总表；需要新增内容先判断是否应该落入上述文档或现有 docs 目录。
- Agent 不是自动后台进程：只有在受委托并实际提交后，才写“已完成”。

## 给下一会话的启动提示词

请读取 GitHub 公开仓库 Renleilei1992/LinYuan-Showcase 的 main 分支，先阅读 AGENTS.md、docs/ai/STATE.md、docs/ai/HANDOFF.md 和 docs/ai/DECISIONS.md。核对当前 main HEAD 和 Actions 状态后，继续 HANDOFF 中的最高优先级工作。修改后同步项目记忆文档并创建 PR/验证，不要让我重复此前确认的项目方向。

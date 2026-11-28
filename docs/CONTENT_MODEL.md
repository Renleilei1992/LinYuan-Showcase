# 内容模型

## 首版已实现

- src/content/wiki/*.md → /wiki/文章ID/。
- src/content/devlog/*.md → /devlog/文章ID/。
- src/content.config.ts 使用 glob loader 与 Zod 验证 YAML frontmatter。
- published: false 的条目不会生成对外页面。
- concept / prototype / confirmed 标识内容状态；不能推断为完整游戏版本承诺。
- related 数组仅为待用 ID；**目前尚无自动关联、全文搜索、数值比对和版本 diff**。

Wiki 标准字段：title、description、section、status、published、updated、related。
开发日志字段：title、description、published、date、tag。

## 下一阶段

逐渐增加角色、怪物、建筑、装备等独立数据集合；正式数值统一放在校验过的 JSON + 游戏版本字段中。百科数量达到一定规模后评估 Starlight 或 Pagefind，并考虑视频、高清媒体外部存储。

当前不引入数据库和账号系统，不为尚未验证的概念创建假数值。

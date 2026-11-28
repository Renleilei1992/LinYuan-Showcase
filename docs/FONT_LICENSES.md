# 字体选择与授权（V0.2.1）

## 字体使用层级

| 层级 | 字体 | 用途 |
| --- | --- | --- |
| 主视觉短标题 | Ma Shan Zheng（马善政） | 首页“临渊封魔录”，书法感与笔锋 |
| 栏目、内页标题 | Noto Serif SC | 典籍感、结构清楚的衬线标题 |
| 网站导航、卡片、Wiki 正文 | 系统无衬线字体 | 清晰易读，避免长文书法化 |

- Ma Shan Zheng 是 Google Fonts 发行的开源字体，采用 SIL Open Font License 1.1。原始项目：https://github.com/google/fonts/tree/main/ofl/mashanzheng
- Noto Serif SC 使用开放字体许可证，项目主页：https://fonts.google.com/noto/specimen/Noto+Serif+SC
- 当前通过 Google Fonts CSS 加载（font-display: swap），无法访问字体 CDN 时使用 CSS 系统字体回退。不要把 Google Fonts CDN 加载能力当作中国大陆网络环境下的可用性保证。后续可考虑合法自托管和必要字符子集化。
- 不要把字体文件放进下载链接，不作为游戏自研素材，也不以网站 MIT 代码许可证重新授权字体文件。

## 关于《黑神话：悟空》同款字体

“汉仪黑神话 U”是一套专门开发的中文书法字体。汉仪官方明确区分个人非商用体验和需要购买授权的商业用途，其中网页嵌入可能需要特定许可。

官方字体资料：https://www.hanyi.com.cn/productdetail?id=86870&type=0
官方授权说明：https://www.hanyi.com.cn/law.php/license

本网站没有获取汉仪黑神话的商用及 WebFont 授权，因此不嵌入其文件、不转载字形资源、不盗链第三方托管字体。可以借鉴书法标题的节奏和字重，但应建立 LinYuan 独立的识别度。

## 视觉与性能建议

- 首页大标题：书法展示字体，仅一处，勿用于长文和按钮。
- 中级标题：宋体、留白、适度字距，清楚传达历史与仙门气质。
- 信息密集区域：系统无衬线，正文约 14-16px，并保持足够对比度和行高。
- 发布验证：Windows、移动端、禁用网络字体回退、中文缺字和字体加载布局稳定性。

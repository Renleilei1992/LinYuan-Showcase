# V0.2 图片上传记录（已完成）

2026-11-28，项目负责人已将 8 张 WebP 上传至 `feat/showcase-v02-cinematic`，Git Blob SHA 与原交付包逐项一致。GitHub Actions PR 构建通过。以下仅保留当次操作过程供未来同类素材上架参考，不需要重复上传。

网页代码通过 GitHub App 编辑，当前连接不支持将聊天附件的二进制 WebP 图片直接提交到 GitHub。因此 V0.2 图片文件由项目负责人完成了一次上传；之后日常文案、样式、Wiki 和维护都可以继续由 ChatGPT 网页端处理。

## 交付包

文件名：LinYuan-Showcase-V0.2-media.zip

解压后有：

    public/media/v02/*.webp
    MEDIA_MANIFEST.json

全部 8 张图片压缩后合计约 1.1 MiB。保留 WebP 文件名和路径，不要上传原始多兆 PNG、Fab 原包或 UE 工程文件。

## GitHub 网页端上传步骤

1. 进入仓库 Renleilei1992/LinYuan-Showcase。
2. 将分支从 main 切换到 feat/showcase-v02-cinematic（**不要传到 main**）。
3. 进入 public/media/v02/ 文件夹。该目录包含 README.md，确保路径存在。
4. 点击 Add file → Upload files，将压缩包内 public/media/v02 目录中的 8 个 WebP 文件拖入。
5. 提交到 **feat/showcase-v02-cinematic**，不要创建额外分支。
6. 回到此分支的 Pull Request，检查文件列表包含这 8 个 WebP 和对应源代码变更。

如果 GitHub 网页上传遇到浏览器限制，可在本机 clone 本网站仓库，解压复制到同路径，再 git add/commit/push；无需触碰私有 LinYuan 主工程。

## 审核后合并

- 由项目负责人明确确认 6 张概念图拥有必要的公开网站展示权。
- 检查图片外观是否与实际交付一致，不能误标成 UE 实机。
- 核对 CI build/check 与 Cloudflare 预览效果后再合并 main。
- 如果暂时不确认版权，保持 PR 草稿状态，不把图片加入生产站。

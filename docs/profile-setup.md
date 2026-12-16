# jassdingk 主页动画与统计启用指南

本仓库是 GitHub 个人主页特殊仓库 **`jassdingk/jassdingk`**。推送到 GitHub 后，你的个人主页（`https://github.com/jassdingk`）会自动展示根目录的 `README.md`。

## 一、首次创建并推送仓库

1. 在 GitHub 上新建一个 **Public（公开）** 仓库，名称必须与用户名完全一致：**`jassdingk`**（不要勾选 Initialize with README，保持空仓库）。
2. 在本地目录 `F:\AGY REP\jassdingk` 推送 `main` 分支：

```powershell
cd "F:\AGY REP\jassdingk"
git push -u origin main
```

推送后，顶部打字机标题、个人配图、淡金 + 冰蓝徽章、小狐狸动图、技术栈图标与项目索引会**立即生效**。

## 二、启用贪吃蛇贡献动画（无需额外 Token）

`.github/workflows/snake.yml` 仅使用 GitHub 自动注入的 `GITHUB_TOKEN`：

1. 打开 `https://github.com/jassdingk/jassdingk/actions`。
2. 选择 **Generate contribution snake** → 点击 **Run workflow** 手动触发一次。
3. 运行完成后，`output` 分支会生成淡金配冰蓝配色的 `github-contribution-grid-snake.svg` 与 `github-contribution-grid-snake-dark.svg`，之后每天北京时间 `08:00` 自动更新。

## 三、启用双栏 Metrics 统计图（需配置 classic Token）

`.github/workflows/metrics.yml` 使用 `lowlighter/metrics` 生成左右双栏统计卡片（活动与仓库统计 + 语言分布与 3D 立体贡献日历）：

1. 打开 [GitHub Classic Tokens 页面](https://github.com/settings/tokens) → 点击 **Generate new token (classic)**。
2. **重要**：必须使用 **classic** 令牌（`lowlighter/metrics` 暂不支持 fine-grained token），且 **不要勾选任何 scope**（仅读取公开资料即可）。建议设置 90 天或 1 年有效期。
3. 打开仓库 Secret 设置页面：`https://github.com/jassdingk/jassdingk/settings/secrets/actions` → **New repository secret**：
   - Name：`METRICS_TOKEN`
   - Secret：粘贴刚才创建的 classic 令牌
4. 回到 **Actions** 页面 → 选择 **Generate profile metrics** → 点击 **Run workflow** 手动跑一次。
5. 成功后 `output` 分支会出现 `metrics.left.svg` 与 `metrics.right.svg`，之后每天北京时间 `08:30` 自动更新。

> 两个工作流共用 `profile-artifacts` 并发组，贪吃蛇任务在发布前会先拉取 `output` 分支已有产物再增量提交，不会覆盖 Metrics 图表。

## 四、本地验收测试

无需安装任何第三方依赖，在仓库根目录直接运行：

```powershell
node --test tests/profile.test.mjs
git diff --check
```

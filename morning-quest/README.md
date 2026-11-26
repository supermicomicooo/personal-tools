# 晨间抽卡 · Morning Quest

手机优先的静态 PWA。无需后端、账号、第三方依赖或构建步骤。

## 本地预览（Mac）

解压后直接双击 `index.html` 可以预览抽卡界面。浏览器对本地文件存储的支持可能不同，离线安装功能需要 HTTPS 或 localhost。

也可以在终端进入本目录并运行：

```sh
python3 -m http.server 8000
```

然后在电脑浏览器打开 http://localhost:8000 。按 Ctrl+C 停止服务器。

## 部署到 GitHub Pages

1. 将本目录所有文件上传至已有仓库，例如放到 `morning-quest/` 子目录。保留文件名和相对位置。
2. GitHub 仓库 → Settings → Pages → Build and deployment → Source 选择 Deploy from a branch。
3. 选择实际包含这些文件的分支（通常为 main）和发布目录（如 / (root)），点击 Save。若仓库已有 Pages 设置，不必更改，确保文件位于其发布目录内即可。
4. 部署成功后，访问 `https://你的用户名.github.io/仓库名/morning-quest/`（示例；以 Pages 实际地址为准）。如果将文件放在发布目录根部，省略 `morning-quest/`。
5. iPhone Safari 打开该 HTTPS 页面 → 分享（或更多菜单中的分享）→ 添加到主屏幕 → 若出现“作为网页 App 打开”选项，保持开启 → 添加。
6. 首次需要联网加载完整资源，之后可尝试飞行模式重新打开以检查离线能力。

## 使用方式

- 每天抽 1–3 张即可，当日不会重复抽取；已抽任务可以在记录区补标完成。
- 以设备本地日期为准，每天自动清空上一日的抽卡与完成状态。只保留当日状态，不提供跨日历史统计。
- 哌甲酯是独立固定提醒，不随机抽取，不提供剂量、服药计划、自动通知或补服建议。请按医嘱用药；记录并非医疗级提醒，也不应作为补服判断依据。
- 数据仅存在当前浏览器或主屏幕 Web App 的本地存储中；不同设备或浏览器可能不同步，清除网站数据也可能导致记录丢失。不要将个人用药记录提交到 GitHub。
- 修改卡片：编辑 `app.js` 开头的 `cards` 数组；修改 UI：编辑 `style.css`；修改离线资源后，更新 `sw.js` 的 CACHE 版本（如 morning-quest-v2），以便客户端更新缓存。关闭旧页面再重新打开可以帮助新 Service Worker 生效。

## 文件清单

`index.html` 页面；`style.css` 样式；`app.js` 抽卡与本地数据逻辑；`manifest.webmanifest` 安装信息；`sw.js` 离线缓存；3 张 PNG 桌面图标。

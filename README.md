# Side AI

中文 | [English](README.en.md) · [项目主页](https://wake-c.github.io/zh/projects/side-ai/)

在一个 Chromium 侧边栏中同时使用 Gemini 和 ChatGPT，并为完整版 ChatGPT 与 Gemini 网页提供可拖拽的宽屏宽度控制。直接复用你自己的网页登录态，零 API Key、零构建步骤、零第三方后端。

![Side AI 侧边栏并排预览](docs/screenshot-zh.png)

*中文网页与 Side AI 侧边栏并排预览，底部为真实 42px 工具栏（`Gemini | ChatGPT`、`Page`、`Select`、`Shot`、`Full`、`+` 与新标签页打开），并展示已附加的网页 Markdown 与截图。右侧对话区为脱敏预览界面（v1.3.0 扩展控件文案为英文）。*

## 功能亮点

### 1. 侧边栏（Side Panel）

- **42px 底部工具栏**：紧凑布局，自动适配窄侧边栏宽度与浅色 / 深色主题。
- **`Gemini | ChatGPT` 一键切换**：无需离开当前标签页，即可在 [gemini.google.com](https://gemini.google.com) 与 [chatgpt.com](https://chatgpt.com) 之间切换。
- **新建对话自动附加**：点击 `+` 开启新对话时，自动将当前网页提取为 Markdown 文件，并截取当前可视区域 PNG 一并附加到输入框。
- **手动上下文操作**：
  - **Page** — 将当前网页完整内容提取为 `.md` 文件并附加。
  - **Select** — 将网页中选中的文本（支持输入框与 iframe，自动排除密码框）包裹在 Markdown 代码块中并插入输入框。
  - **Shot** — 截取当前标签页可视区域为 `.png` 文件并附加。
  - **Full** — 通过滚动拼接截取整页 `.png` 长图并附加（同时支持普通页面滚动与内部滚动容器）。
- **按标签页记忆会话 & 弹出为新标签页**：使用内存级 `chrome.storage.session` 记录每个标签页当前使用的服务和会话 URL，关闭标签页后自动清理；也可随时将当前会话弹出到完整浏览器标签页。

### 2. 宽屏宽度控制（Wide-Page Width Control）

完整版 [chatgpt.com](https://chatgpt.com)、[chat.openai.com](https://chat.openai.com) 和 [gemini.google.com](https://gemini.google.com) 默认将正文列限制在较窄的居中区域（约 708–768px）。Side AI 内置轻量宽度控制组件，让表格、代码块与长对话更充分利用屏幕宽度。

![Side AI 宽屏宽度控制预览](docs/screenshot-wide-zh.png)

*完整 ChatGPT 页面右上角展开的悬浮胶囊（基于真实 `wide-page.js` 组件渲染，背景为脱敏预览界面），将正文列、对比表格、代码块与输入框从原生 `768px` 扩展至 `1,031px`（`90%`）。*

- **默认克制隐藏**：平时以 `30px` 半透明小胶囊停靠在页面右上角、顶栏下方——即使设为 `100%` 宽度，也不会遮挡顶栏按钮、回到底部按钮或输入框。
- **悬停或点击展开**：展开后提供 **`Native`**、**`Wide`（80%）**、**`Full`（100%）** 三档预设，以及可拖拽的 **`50%–100%` 滑块**与实时百分比读数；按 `Esc` 或点击外部区域即可收起。
- **布局同步自适应**：同步调整对话列、用户气泡、表格、代码块与输入框宽度，在侧边栏开关和窗口缩放时保持响应式排版，不产生横向滚动条。
- **隔离渲染与主题自适应**：运行在 Shadow DOM 内，仅使用纯 DOM/SVG API（无 `innerHTML`，兼容 Gemini 的 Trusted Types CSP），并自动跟随站点浅色 / 深色主题。
- **跨标签页实时同步**：宽度偏好保存在 `chrome.storage.local`（`sideAiWideWidth`），通过 `chrome.storage.onChanged` 在所有已打开的 ChatGPT 与 Gemini 标签页间实时同步。
- **不影响侧边栏 iframe**：通过 `manifest.json` 的 `"all_frames": false` 与运行时 `window.top !== window.self` 双重校验，严格仅在顶层网页生效。

## 安装与更新（加载已解压扩展程序）

Side AI 是零构建的 Manifest V3 扩展（当前版本：**v1.3.0**）。

1. 选择任意方式获取扩展文件：
   - **下载发布包（推荐）：** 前往 [GitHub Releases](https://github.com/Wake-C/side-ai/releases/latest) 下载 `side-ai-v1.3.0.zip`（或最新 `side-ai-v*.zip`）并解压。
   - **克隆仓库源码：**
     ```sh
     git clone https://github.com/Wake-C/side-ai.git
     ```
2. 打开浏览器扩展管理页面：
   - Chrome / Chromium / Arc：`chrome://extensions`
   - Brave：`brave://extensions`
   - Edge：`edge://extensions`
3. 开启右上角 **开发者模式（Developer mode）**。
4. **首次安装：** 点击 **加载已解压的扩展程序（Load unpacked）**，选择包含 `manifest.json` 的目录。  
   **更新版本：** 覆盖原目录中的文件后，在扩展卡片上点击 **重新加载（Reload）**。
5. 若尚未登录，请在普通标签页中登录 [gemini.google.com](https://gemini.google.com) 和 / 或 [chatgpt.com](https://chatgpt.com)。

### 快捷键

默认开关快捷键为 **`⌘B`**（macOS）或 **`Ctrl+B`**（Windows / Linux）。

若浏览器已占用 `⌘B` / `Ctrl+B`（例如切换书签栏），可在 `chrome://extensions/shortcuts`（或 `brave://extensions/shortcuts`、`edge://extensions/shortcuts`）中重新绑定。

## 隐私与安全

- **零遥测、零第三方服务器**：不含分析统计、不含追踪脚本、不经过任何中转后端，所有逻辑均在浏览器本地运行。
- **发送内容与去向**：仅在开启新对话或点击 **Page**、**Select**、**Shot**、**Full** 时，Side AI 才会读取当前标签页的文本、选区或截图，并直接附加到你自己已登录的 Gemini 或 ChatGPT 网页会话输入框中。所有文件均由你手动点击发送，不会自动提交。
- **仅限扩展自身作用域的嵌入规则**：为在侧边栏中嵌入 Gemini 与 ChatGPT，`background.js` 安装了两条动态 `declarativeNetRequest` 规则，作用域严格限定在 `initiatorDomains: [chrome.runtime.id]` 与 `resourceTypes: ["sub_frame"]`：
  - `gemini.google.com`：仅移除 `X-Frame-Options`（保留 Gemini 原有 `Content-Security-Policy`）。
  - `chatgpt.com`：将 `Content-Security-Policy` 替换为 `frame-ancestors chrome-extension://<this-extension-id>`。
  不影响普通标签页、登录域名与其他任何网站。
- **最小化本地状态**：
  - `chrome.storage.session` — 每个标签页当前使用的服务与会话 URL（仅驻留内存，关闭标签页后自动删除）。
  - `localStorage` — 上次选择的 AI 服务（`gemini` 或 `chatgpt`）。
  - `chrome.storage.local` — 可选的宽屏宽度偏好（`sideAiWideWidth`：`null` 表示 Native，或 `50`–`100`）。

## 浏览器兼容性

Side AI 需要支持 Manifest V3 与 `chrome.sidePanel` API 的 Chromium 内核浏览器（Chromium 114+）：

- **Google Chrome** — 支持
- **Brave** — 支持
- **Microsoft Edge** — 支持
- **Arc / Chromium** — 支持（快捷键与侧边栏行为可能受浏览器自身侧栏设置影响）
- **Firefox / Safari** — 不支持（依赖 Chromium 的 `chrome.sidePanel` 与 `declarativeNetRequest` API）

> **受限页面说明**：浏览器禁止扩展在内部页面（`chrome://`、`edge://`、`brave://`、`about:`）、扩展商店以及未开启“允许访问文件网址”的 `file://` 页面中注入脚本。遇到受限页面时，Side AI 会跳过自动附加，并在手动操作时提示切换到普通网页。

## 许可证

[MIT](LICENSE)

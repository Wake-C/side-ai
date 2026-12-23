<div align="center">
  <img src="icons/icon128.png" width="84" alt="Side AI" />
  <h1>Side AI</h1>
  <p><strong>在一个 Chromium 侧边栏里使用 Gemini 和 ChatGPT，并调节完整网页版正文宽度</strong></p>
  <p>中文 · <a href="README.en.md">English</a> · <a href="https://wake-c.github.io/zh/projects/side-ai/">项目页</a></p>
  <p>
    <a href="https://github.com/Wake-C/side-ai/releases/latest"><img src="https://img.shields.io/badge/version-v1.3.0-1d4ed8?style=flat-square" alt="Version v1.3.0" /></a>
    <img src="https://img.shields.io/badge/platform-Chromium%20MV3-4b5563?style=flat-square" alt="Chromium MV3" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4b5563?style=flat-square" alt="MIT License" /></a>
  </p>
</div>

<p align="center">
  <img src="docs/screenshot-zh.png" alt="Side AI 侧边栏与网页并排预览" />
</p>
<p align="center"><sub>中文网页与侧边栏并排预览，右侧对话区为脱敏界面（v1.3.0 扩展控件文案为英文）</sub></p>

## 功能

- **双模型侧边栏**：在 42px 底部工具栏切换 Gemini 与 ChatGPT，复用现有网页登录态
- **新对话自动附上下文**：点 `+` 新建对话时，自动把当前网页 Markdown 和可视截图放进输入框
- **按需截取内容**：用 `Page`、`Select`、`Shot`、`Full` 附加全文、选中文本、视口截图或整页长图
- **按标签页记住会话**：内存记录每个标签页的服务与对话链接，关标签自动清理，支持弹出新标签
- **网页版宽度调节**：在 ChatGPT 与 Gemini 顶层页面提供预设和 `50%–100%` 滑块，跨标签同步
- **本地运行无后端**：零 API Key、零构建步骤、零统计上报，所有内容只在浏览器内流转

<p align="center">
  <img src="docs/screenshot-wide-zh.png" alt="Side AI 宽屏宽度控制预览" />
</p>
<p align="center"><sub>在完整 ChatGPT 页面右上角展开宽屏胶囊，将正文列从原生 768px 调整为 1,031px（90%），基于真实 <code>wide-page.js</code> 渲染</sub></p>

## 安装

需要支持 `chrome.sidePanel` 的 Chromium 浏览器（114 及以上）。

1. 从 [GitHub Releases](https://github.com/Wake-C/side-ai/releases/latest) 下载 `side-ai-v1.3.0.zip` 并解压，或直接克隆仓库：
   ```sh
   git clone https://github.com/Wake-C/side-ai.git
   ```
2. 打开 `chrome://extensions`（Brave 为 `brave://extensions`，Edge 为 `edge://extensions`），开启右上角开发者模式。
3. 首次安装点击加载已解压的扩展程序，选中包含 `manifest.json` 的目录；更新时替换目录文件后点击重新加载。
4. 在普通标签页登录 [gemini.google.com](https://gemini.google.com) 或 [chatgpt.com](https://chatgpt.com) 即可使用。

默认快捷键为 `⌘B`（macOS）或 `Ctrl+B`（Windows / Linux），冲突时可在 `chrome://extensions/shortcuts` 重新绑定。

<details>
<summary><strong>宽屏宽度控制细节</strong></summary>

- 仅作用于 `chatgpt.com`、`chat.openai.com`、`gemini.google.com` 的顶层网页。通过 `manifest.json` 的 `"all_frames": false` 与运行时 `window.top !== window.self` 双重限制，不影响侧边栏 iframe。
- 平时以 `30px` 半透明胶囊停靠在右上角顶栏下方，悬停或点击展开，支持 `Native`、`Wide`（80%）、`Full`（100%）预设和可拖拽的 `50%–100%` 滑块。按 `Esc` 或点击外部收起。
- 同步调整对话列、用户气泡、表格、代码块和输入框宽度，响应窗口缩放和侧栏开关，不产生横向滚动条。
- 组件挂载在 Shadow DOM 内，仅使用纯 DOM/SVG API（无 `innerHTML`，兼容 Gemini 的 Trusted Types CSP），自动跟随站点浅色 / 深色主题。
- 宽度偏好保存在 `chrome.storage.local` 的 `sideAiWideWidth` 键，通过 `chrome.storage.onChanged` 实时同步到已打开的标签页。

</details>

<details>
<summary><strong>隐私、嵌入规则与本地状态</strong></summary>

- 无分析统计，无追踪脚本，无中转服务器。
- 仅在新建对话或点击 `Page`、`Select`、`Shot`、`Full` 时读取当前标签页内容（选区会自动排除密码框），并附加到你已登录的 Gemini 或 ChatGPT 输入框。不会自动发送，需手动点发送。
- 为在侧边栏加载两个站点，`background.js` 安装了两条动态 `declarativeNetRequest` 规则，严格限定在 `initiatorDomains: [chrome.runtime.id]` 和 `resourceTypes: ["sub_frame"]`：
  - `gemini.google.com`：仅移除 `X-Frame-Options`，保留原有 `Content-Security-Policy`。
  - `chatgpt.com`：将 `Content-Security-Policy` 替换为 `frame-ancestors chrome-extension://<this-extension-id>`。
  - 普通标签页、登录域名和其他站点不受影响。
- 本地仅保存三项状态：
  - `chrome.storage.session`：各标签页当前服务与对话 URL（内存存储，关标签自动删除）。
  - `localStorage`：上次选中的服务名称（`gemini` 或 `chatgpt`）。
  - `chrome.storage.local`：宽屏宽度偏好 `sideAiWideWidth`（`null` 为原生，或 `50`–`100`）。

</details>

<details>
<summary><strong>浏览器兼容与受限页面</strong></summary>

- 支持 Google Chrome、Brave、Microsoft Edge、Arc / Chromium（114+，快捷键与侧栏表现随浏览器自身设置而定）。
- 不支持 Firefox 与 Safari（依赖 `chrome.sidePanel` 和 `declarativeNetRequest` API）。
- 浏览器禁止扩展在内部页面（`chrome://`、`edge://`、`brave://`、`about:`）、扩展商店以及未开启「允许访问文件网址」的 `file://` 页面运行脚本；侧边栏会跳过自动附加，并在手动操作时给出提示。

</details>

## 协议

[MIT](LICENSE)

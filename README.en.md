<div align="center">
  <img src="icons/icon128.png" width="84" alt="Side AI" />
  <h1>Side AI</h1>
  <p><strong>Gemini and ChatGPT in a Chromium side panel, with adjustable width for full web pages</strong></p>
  <p><a href="README.md">中文</a> · English · <a href="https://wake-c.github.io/projects/side-ai/">Website</a></p>
  <p>
    <a href="https://github.com/Wake-C/side-ai/releases/latest"><img src="https://img.shields.io/badge/version-v1.3.0-1d4ed8?style=flat-square" alt="Version v1.3.0" /></a>
    <img src="https://img.shields.io/badge/platform-Chromium%20MV3-4b5563?style=flat-square" alt="Chromium MV3" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4b5563?style=flat-square" alt="MIT License" /></a>
  </p>
</div>

<p align="center">
  <img src="docs/screenshot.png" alt="Side AI side panel beside a webpage" />
</p>
<p align="center"><sub>Side panel beside a webpage with a sanitized assistant preview</sub></p>

## Features

- **Dual-provider panel**: Switch between Gemini and ChatGPT from a 42px bottom dock using your web sessions
- **Auto-attach context**: New chats (`+`) attach the active page as Markdown and a visible-tab screenshot
- **Manual capture actions**: Attach full Markdown (`Page`), selected text (`Select`), viewport (`Shot`), or stitched page (`Full`)
- **Per-tab session state**: Keep provider and chat URL per tab in memory, cleared on close, with pop-out
- **Wide-page width control**: Set `Native`, `80%`, `100%`, or drag `50%–100%` on full ChatGPT and Gemini pages
- **Local, no backend**: Zero API keys, zero build step, and zero telemetry; nothing routes through a server

<p align="center">
  <img src="docs/screenshot-wide.png" alt="Side AI wide-page width control on ChatGPT" />
</p>
<p align="center"><sub>Expanded capsule on a full ChatGPT page widening the column from 768px to 1,031px (90%), rendered with <code>wide-page.js</code></sub></p>

## Install

Requires a Chromium browser with `chrome.sidePanel` (Chromium 114 or later).

1. Download `side-ai-v1.3.0.zip` from [GitHub Releases](https://github.com/Wake-C/side-ai/releases/latest) and unzip it, or clone the repo:
   ```sh
   git clone https://github.com/Wake-C/side-ai.git
   ```
2. Open `chrome://extensions` (`brave://extensions` on Brave, `edge://extensions` on Edge) and enable Developer mode.
3. For a new install, click Load unpacked and pick the folder with `manifest.json`. To update, replace the files and click Reload.
4. Sign in to [gemini.google.com](https://gemini.google.com) or [chatgpt.com](https://chatgpt.com) in a regular tab.

The default shortcut is `⌘B` on macOS or `Ctrl+B` on Windows and Linux. Reassign it at `chrome://extensions/shortcuts` if it conflicts with another command.

<details>
<summary><strong>Wide-page control details</strong></summary>

- Runs only on top-level `chatgpt.com`, `chat.openai.com`, and `gemini.google.com` pages. Both `"all_frames": false` in `manifest.json` and a runtime `window.top !== window.self` check keep side-panel iframes untouched.
- Docks as a `30px` translucent pill below the top-right header. Hover or click to open `Native`, `Wide` (80%), and `Full` (100%) presets plus a draggable `50%–100%` slider. Press `Esc` or click outside to close.
- Widens threads, user bubbles, tables, code blocks, and the composer together while adapting to sidebar toggles and window resizes without horizontal scrollbars.
- Renders inside a Shadow DOM using pure DOM/SVG APIs (no `innerHTML`, compliant with Gemini's Trusted Types CSP) and follows each site's light or dark theme.
- Saves the width in `chrome.storage.local` (`sideAiWideWidth`) and syncs changes across open tabs via `chrome.storage.onChanged`.

</details>

<details>
<summary><strong>Privacy, framing rules, and local state</strong></summary>

- No analytics, no tracking scripts, and no intermediary backend.
- Content is read only on new chats or when you click `Page`, `Select`, `Shot`, or `Full` (selection excludes password fields) and attached to your logged-in Gemini or ChatGPT composer. Nothing submits until you press Send.
- To frame both sites inside the side panel, `background.js` installs two dynamic `declarativeNetRequest` rules scoped to `initiatorDomains: [chrome.runtime.id]` and `resourceTypes: ["sub_frame"]`:
  - `gemini.google.com`: removes `X-Frame-Options` and keeps Gemini's `Content-Security-Policy`.
  - `chatgpt.com`: replaces `Content-Security-Policy` with `frame-ancestors chrome-extension://<this-extension-id>`.
  - Regular tabs, login domains, and other sites are unaffected.
- Local state is limited to:
  - `chrome.storage.session`: per-tab active provider and conversation URL (memory-only, removed on tab close).
  - `localStorage`: last-selected provider (`gemini` or `chatgpt`).
  - `chrome.storage.local`: optional `sideAiWideWidth` preference (`null` for Native, or `50`–`100`).

</details>

<details>
<summary><strong>Browser compatibility and restricted pages</strong></summary>

- Supported on Google Chrome, Brave, Microsoft Edge, and Arc / Chromium (114+). Shortcut and sidebar behavior follow browser settings.
- Not supported on Firefox or Safari (requires `chrome.sidePanel` and `declarativeNetRequest`).
- Browsers block extension scripts on internal pages (`chrome://`, `edge://`, `brave://`, `about:`), extension stores, and `file://` URLs unless file access is enabled. Auto-attach skips those pages, and manual actions show a notice.

</details>

## License

[MIT](LICENSE)

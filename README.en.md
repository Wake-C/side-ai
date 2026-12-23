# Side AI

[中文](README.md) | English · [Project Page](https://wake-c.github.io/projects/side-ai/)

Gemini and ChatGPT in a single Chromium side panel—plus a draggable wide-page width control for full ChatGPT and Gemini web pages. Uses your own web sessions, with zero API keys, zero build step, and zero third-party backend.

![Side AI side-by-side preview](docs/screenshot.png)

*Side panel beside a webpage, showing the 42px bottom dock (`Gemini | ChatGPT`, `Page`, `Select`, `Shot`, `Full`, `+`, and Open in tab) and attached page context. The assistant pane uses a sanitized preview UI.*

## Features

### 1. Side Panel

- **42px bottom dock**: Compact toolbar that adapts to narrow panel widths, with automatic light and dark themes.
- **`Gemini | ChatGPT` switcher**: Switch between [gemini.google.com](https://gemini.google.com) and [chatgpt.com](https://chatgpt.com) without leaving your current tab.
- **Auto-attach on fresh chats**: Opening a new chat (`+`) automatically attaches the active webpage as Markdown and a visible-tab PNG screenshot to the composer.
- **Manual context actions**:
  - **Page** — Extract the active page's full content as a `.md` file and attach it.
  - **Select** — Insert highlighted text from the active page (including inputs and iframes, excluding password fields) wrapped in a Markdown code fence.
  - **Shot** — Capture the visible tab as a `.png` file and attach it.
  - **Full** — Capture a full-page (top-to-bottom) stitched `.png` screenshot and attach it (supports normal page scroll and inner scroll containers).
- **Per-tab continuity & Pop out**: Remembers your active provider and conversation URL per tab in session memory (`chrome.storage.session`), cleared automatically when the tab closes. Pop the active conversation out into a full browser tab at any time.

### 2. Wide-Page Width Control

Full [chatgpt.com](https://chatgpt.com), [chat.openai.com](https://chat.openai.com), and [gemini.google.com](https://gemini.google.com) pages constrain conversations to a narrow centered column (~708–768px). Side AI includes a built-in width control so tables, code blocks, and long threads use your screen cleanly.

![Side AI wide-page width control preview](docs/screenshot-wide.png)

*Expanded top-right floating capsule on a full ChatGPT page (rendered with the actual `wide-page.js` widget on a sanitized preview UI), widening the conversation column, comparison table, code block, and composer from native `768px` to `1,031px` (`90%`).*

- **Zero clutter by default**: Docks as a quiet `30px` translucent pill in the upper-right margin below the header—clear of header buttons, scroll-to-bottom buttons, and the composer even at `100%` width.
- **Hover or click to expand**: Opens into a compact capsule with **`Native`**, **`Wide` (80%)**, and **`Full` (100%)** presets, a draggable **`50%–100%` slider**, and a live percentage readout. Press `Esc` or click outside to collapse.
- **Consistent responsive layout**: Widens conversation threads, user bubbles, tables, code blocks, and the composer together while staying responsive to sidebar toggles and window resizes without horizontal scrollbars.
- **Isolated & theme-adaptive**: Runs inside a Shadow DOM using pure DOM/SVG APIs (zero `innerHTML`, compliant with Gemini's Trusted Types CSP) and automatically follows each site's light or dark theme.
- **Instant cross-tab sync**: Stores your width preference in `chrome.storage.local` (`sideAiWideWidth`) and syncs changes live across open ChatGPT and Gemini tabs via `chrome.storage.onChanged`.
- **Never touches side-panel iframes**: Strictly limited to top-level pages via both `"all_frames": false` in `manifest.json` and a runtime `window.top !== window.self` guard.

## Install / Update (Load Unpacked)

Side AI is a zero-build Manifest V3 extension (current release: **v1.3.0**).

1. Get the extension using either method:
   - **Download a release (recommended):** Grab `side-ai-v1.3.0.zip` (or the latest `side-ai-v*.zip`) from [GitHub Releases](https://github.com/Wake-C/side-ai/releases/latest) and unzip it.
   - **Clone from source:**
     ```sh
     git clone https://github.com/Wake-C/side-ai.git
     ```
2. Open your browser's extensions page:
   - Chrome / Chromium / Arc: `chrome://extensions`
   - Brave: `brave://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode** (top right).
4. **New install:** Click **Load unpacked** and select the folder containing `manifest.json`.  
   **Update:** Replace the files in your unpacked folder and click **Reload** on Side AI.
5. Sign in to [gemini.google.com](https://gemini.google.com) and/or [chatgpt.com](https://chatgpt.com) in a normal browser tab if you are not already signed in.

### Keyboard Shortcut

The default toggle shortcut is **`⌘B`** (macOS) or **`Ctrl+B`** (Windows / Linux).

If your browser already uses `⌘B` / `Ctrl+B` (for example, to toggle the bookmarks bar), reassign it at `chrome://extensions/shortcuts` (or `brave://extensions/shortcuts` / `edge://extensions/shortcuts`).

## Privacy & Security

- **Zero telemetry and zero third-party servers**: No analytics, no tracking, and no intermediary backend. Everything runs locally in your browser.
- **What gets sent, and where**: On fresh chats (or when you click **Page**, **Select**, **Shot**, or **Full**), Side AI extracts the active tab's text, selection, or screenshot and attaches it directly to your own logged-in Gemini or ChatGPT web session. Nothing is sent automatically—files are attached to the composer before you press Send.
- **Extension-scoped framing rules**: To embed Gemini and ChatGPT inside the side panel, `background.js` installs two dynamic `declarativeNetRequest` rules scoped strictly to `initiatorDomains: [chrome.runtime.id]` and `resourceTypes: ["sub_frame"]`:
  - `gemini.google.com`: removes `X-Frame-Options` (preserves Gemini's `Content-Security-Policy`).
  - `chatgpt.com`: replaces `Content-Security-Policy` with `frame-ancestors chrome-extension://<this-extension-id>`.
  Normal tabs, login domains, and other websites are unaffected.
- **Minimal local state**:
  - `chrome.storage.session` — per-tab active provider and conversation URL (memory-only, deleted when the tab closes).
  - `localStorage` — last-selected provider name (`gemini` or `chatgpt`).
  - `chrome.storage.local` — optional wide-page width preference (`sideAiWideWidth`: `null` for Native, or `50`–`100`).

## Browser Compatibility

Side AI requires a Chromium-based browser with Manifest V3 and the `chrome.sidePanel` API (Chromium 114+):

- **Google Chrome** — Supported
- **Brave** — Supported
- **Microsoft Edge** — Supported
- **Arc / Chromium** — Supported (shortcut or side panel behavior may follow browser-specific sidebar settings)
- **Firefox / Safari** — Not supported (requires Chromium `chrome.sidePanel` and `declarativeNetRequest` APIs)

> **Note on restricted pages**: Browsers block extensions from scripting internal pages (`chrome://`, `edge://`, `brave://`, `about:`), extension stores, and `file://` URLs (unless "Allow access to file URLs" is enabled in extension settings). Side AI skips auto-attach on restricted pages and prompts you to switch to a web page on manual actions.

## License

[MIT](LICENSE)

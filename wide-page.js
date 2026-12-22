(() => {
  // Never run inside Side AI side panel iframes or any embedded frame.
  if (window.top !== window.self) return;
  if (globalThis.sideAIWidePage) return;

  const HOST = location.hostname;
  const PROVIDER = HOST === "gemini.google.com"
    ? "gemini"
    : (HOST === "chatgpt.com" || HOST === "chat.openai.com")
      ? "chatgpt"
      : null;
  if (!PROVIDER) return;

  globalThis.sideAIWidePage = true;

  const STORAGE_KEY = "sideAiWideWidth";
  const STYLE_ID = "side-ai-wide-style";
  const HOST_ID = "side-ai-wide-host";
  const MIN_WIDTH = 50;
  const MAX_WIDTH = 100;
  const PRESETS = [
    { id: "native", label: "Native", value: null },
    { id: "wide", label: "Wide", value: 80 },
    { id: "full", label: "Full", value: 100 },
  ];

  // Normalize stored or input width: null means Native, otherwise integer [50, 100].
  function normalizeWidth(raw) {
    if (raw === null || raw === undefined || raw === "" || raw === "native") return null;
    const num = Number(raw);
    if (!Number.isFinite(num)) return null;
    return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(num)));
  }

  function formatLabel(width) {
    return width === null ? "Native" : `${width}%`;
  }

  function buildSiteCss(provider, width) {
    const pct = normalizeWidth(width);
    if (pct === null) return "";

    if (provider === "chatgpt") {
      // Modern ChatGPT (data-codex-window-type="browser") uses CSS vars resolved
      // inside @container/app-shell-main-content and [container-name:thread-content].
      // Clamping to calc(100% - padding*2) prevents overflow on narrow/legacy layouts.
      const pad = "var(--thread-body-inline-padding, 20px)";
      const expr = `max(0px, min(calc(${pct}cqi - ${pad} * 2), calc(100% - ${pad} * 2)))`;
      return `
:root, body, [data-codex-window-type] body {
  --thread-content-max-width: ${expr} !important;
  --thread-content-expanded-max-width: ${expr} !important;
  --thread-content-compact-max-width: ${expr} !important;
  --markdown-wide-block-max-width: ${expr} !important;
}
.turn-action-controls {
  max-width: 100% !important;
}
`.trim();
    }

    // Gemini (Angular) combines CSS custom properties with :not(#_) specificity rules.
    return `
:root {
  --side-ai-wide-width: min(${pct}%, calc(100% - 48px));
}
chat-window,
chat-window-content,
.enable-luminous-content-width-update {
  --bard-chat-window-content-width-default: var(--side-ai-wide-width) !important;
  --bard-chat-window-max-width-default: var(--side-ai-wide-width) !important;
}
.conversation-container:not(#_),
.conversation-container.side-by-side:not(#_) {
  max-width: none !important;
}
.conversation-container user-query:not(#_):not(#__),
.conversation-container model-response-disclaimers:not(#_):not(#__),
.conversation-container .chat-gems-deprecation-banner:not(#_):not(#__),
.conversation-container .turn-navigation-skeleton-inner:not(#_):not(#__),
.conversation-container .response-container-header:not(#_):not(#__),
.conversation-container .response-container-footer:not(#_):not(#__),
.conversation-container .response-footer:not(#_):not(#__),
.conversation-container .imported-chat-label:not(#_):not(#__),
.conversation-container .response-container-content > user-notice:not(#_):not(#__),
.conversation-container .response-container-content > .bot-name:not(#_):not(#__),
.conversation-container .remy-scheduled-task-confirmation-card-container:not(#_):not(#__),
.conversation-container .top-jit-elicitations-slot:not(#_):not(#__),
.zero-state-container:not(#_):not(#__) {
  max-width: var(--side-ai-wide-width) !important;
  width: 100% !important;
  margin-inline: auto !important;
}
.user-query-bubble-with-background:not(.edit-mode):not(#_):not(#__) {
  max-width: min(85%, 100%) !important;
}
.enable-extended-and-xl-grid .md-content > :not(#_):not(#__) {
  max-width: var(--side-ai-wide-width) !important;
}
.enable-extended-and-xl-grid .md-content > response-element:not(#_):not(#__),
.enable-extended-and-xl-grid .md-content > .horizontal-scroll-wrapper:not(#_):not(#__) {
  max-width: 100% !important;
}
.enable-extended-and-xl-grid .md-content > response-element > code-block:not(#_):not(#__) {
  display: block !important;
  max-width: var(--side-ai-wide-width) !important;
  margin-inline: auto !important;
}
.enable-extended-and-xl-grid .table-block.new-table-style .table-content > table:not(#_):not(#__),
.enable-extended-and-xl-grid .table-block.new-table-style.compact-tables table:not(#_):not(#__),
.enable-compact-tables .table-block.new-table-style table:not(#_):not(#__),
.enable-extended-and-xl-grid.enable-compact-tables .md-content table:not(#_):not(#__) {
  max-width: var(--side-ai-wide-width) !important;
  min-width: min(var(--side-ai-wide-width), 100%) !important;
  width: var(--side-ai-wide-width) !important;
  margin-inline: auto !important;
}
.enable-compact-tables .table-block.new-table-style table:not(#_):not(#__) :is(th, td) {
  max-width: none !important;
}
.enable-extended-and-xl-grid .table-block.new-table-style.compact-tables .table-content:not(#_):not(#__) {
  padding-inline: 0 !important;
  overflow-x: auto !important;
}
.enable-extended-and-xl-grid .table-block .table-footer:not(#_):not(#__),
.enable-extended-and-xl-grid .table-block .table-header:not(#_):not(#__) {
  max-width: var(--side-ai-wide-width) !important;
  margin-inline: auto !important;
}
chat-window:not(.full-width-immersive) input-container .input-area-container:not(#_):not(#__),
chat-window:not(.full-width-immersive) .lm-input-redesign .input-area-container:not(#_):not(#__),
chat-window:not(.full-width-immersive) input-container .in-conv-flow-bar:not(#_):not(#__),
chat-window:not(.full-width-immersive) input-container gem-banner:not(#_):not(#__),
chat-window:not(.full-width-immersive) input-container resque-banner:not(#_):not(#__),
chat-window:not(.full-width-immersive) input-container condensed-tos-disclaimer:not(#_):not(#__),
chat-window:not(.full-width-immersive) input-container .hallucination-disclaimer:not(#_):not(#__),
chat-window:not(.full-width-immersive) .chat-container gxu-usage-warning-disclaimer.above-input-area:not(#_):not(#__),
.initial-input-area.lm-input-redesign-ssr:not(.is-embedded) .initial-input-area-container:not(#_):not(#__),
.initial-input-area:not(.is-embedded) .initial-input-area-container:not(#_):not(#__) {
  max-width: var(--side-ai-wide-width) !important;
  width: 100% !important;
}
`.trim();
  }

  function detectDarkTheme() {
    const html = document.documentElement;
    const body = document.body;
    if (PROVIDER === "chatgpt") {
      const dataTheme = html?.getAttribute("data-theme");
      if (dataTheme === "dark") return true;
      if (dataTheme === "light") return false;
      if (html?.classList.contains("dark")) return true;
      if (html?.classList.contains("light")) return false;
    } else {
      if (body?.classList.contains("dark-theme") || html?.classList.contains("dark-theme")) return true;
      if (body?.classList.contains("light-theme") || html?.classList.contains("light-theme")) return false;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function ensureStyleElement() {
    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      // Attach directly to <html> so SPA hydration on <head>/<body> preserves it.
      (document.documentElement || document).appendChild(style);
    }
    return style;
  }

  let currentWidth = null;
  let lastAppliedWidth;
  let saveTimer = null;
  let ui = null;

  function applyWidth(raw, { force = false } = {}) {
    const width = normalizeWidth(raw);
    currentWidth = width;
    if (force || width !== lastAppliedWidth) {
      lastAppliedWidth = width;
      ensureStyleElement().textContent = buildSiteCss(PROVIDER, width);
    }
    if (ui) ui.sync(width);
  }

  function persistWidth(width) {
    const normalized = normalizeWidth(width);
    if (!chrome.storage?.local) return;
    chrome.storage.local.set({ [STORAGE_KEY]: normalized }).catch(() => {});
  }

  function schedulePersist(width) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => persistWidth(width), 150);
  }

  const WIDGET_CSS = `
    :host {
      all: initial;
      position: fixed;
      top: 62px;
      right: 14px;
      z-index: 2147482000;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif;
      font-size: 11.5px;
      line-height: 1;
      -webkit-font-smoothing: antialiased;
      pointer-events: none;
    }

    .capsule {
      --bg: rgba(255, 255, 255, 0.78);
      --bg-solid: rgba(255, 255, 255, 0.94);
      --fg: #181a1f;
      --fg-muted: #5b6370;
      --border: rgba(15, 23, 42, 0.11);
      --seg-bg: rgba(15, 23, 42, 0.055);
      --seg-active: #ffffff;
      --seg-shadow: 0 1px 2px rgba(15, 23, 42, 0.12);
      --track: rgba(15, 23, 42, 0.14);
      --accent: #1d4ed8;
      --thumb: #ffffff;
      --thumb-ring: rgba(15, 23, 42, 0.22);
      --shadow: 0 6px 20px rgba(15, 23, 42, 0.12), 0 1px 2px rgba(15, 23, 42, 0.06);
      --ease-out: cubic-bezier(0.22, 1, 0.36, 1);

      display: inline-flex;
      align-items: center;
      height: 30px;
      max-width: calc(100vw - 28px);
      border-radius: 999px;
      background: var(--bg);
      color: var(--fg);
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      backdrop-filter: blur(14px) saturate(140%);
      -webkit-backdrop-filter: blur(14px) saturate(140%);
      opacity: 0.42;
      pointer-events: auto;
      transition:
        opacity 180ms var(--ease-out),
        background-color 180ms var(--ease-out),
        border-color 180ms var(--ease-out),
        box-shadow 180ms var(--ease-out);
      box-sizing: border-box;
      user-select: none;
    }

    .capsule[data-theme="dark"] {
      --bg: rgba(28, 30, 35, 0.78);
      --bg-solid: rgba(28, 30, 35, 0.94);
      --fg: #e8eaed;
      --fg-muted: #9aa3b2;
      --border: rgba(255, 255, 255, 0.12);
      --seg-bg: rgba(255, 255, 255, 0.08);
      --seg-active: #41444c;
      --seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      --track: rgba(255, 255, 255, 0.18);
      --accent: #93c5fd;
      --thumb: #f8fafc;
      --thumb-ring: rgba(0, 0, 0, 0.45);
      --shadow: 0 8px 24px rgba(0, 0, 0, 0.42), 0 1px 2px rgba(0, 0, 0, 0.3);
    }

    .capsule:hover,
    .capsule[data-open="true"] {
      opacity: 1;
      background: var(--bg-solid);
    }

    .capsule[data-active="true"]:not([data-open="true"]) {
      border-color: color-mix(in srgb, var(--accent) 42%, var(--border));
    }

    .controls {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      overflow: hidden;
      max-width: 0;
      opacity: 0;
      padding-left: 0;
      pointer-events: none;
      transition:
        max-width 220ms var(--ease-out),
        opacity 160ms var(--ease-out),
        padding-left 220ms var(--ease-out);
      white-space: nowrap;
    }

    .capsule[data-open="true"] .controls {
      max-width: calc(100vw - 64px);
      opacity: 1;
      padding-left: 4px;
      pointer-events: auto;
    }

    .presets {
      display: inline-flex;
      align-items: center;
      padding: 2px;
      gap: 1px;
      border-radius: 999px;
      background: var(--seg-bg);
    }

    .preset {
      appearance: none;
      border: 0;
      margin: 0;
      padding: 4px 8px;
      border-radius: 999px;
      background: transparent;
      color: var(--fg-muted);
      font: inherit;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out), box-shadow 140ms var(--ease-out);
    }

    .preset:hover {
      color: var(--fg);
    }

    .preset[aria-pressed="true"] {
      background: var(--seg-active);
      color: var(--fg);
      box-shadow: var(--seg-shadow);
    }

    .divider {
      width: 1px;
      height: 14px;
      background: var(--border);
      flex-shrink: 0;
    }

    .slider-wrap {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      flex-shrink: 0;
    }

    .slider {
      --pct: 0%;
      appearance: none;
      -webkit-appearance: none;
      width: 88px;
      height: 18px;
      margin: 0;
      background: transparent;
      cursor: pointer;
      outline: none;
    }

    .slider::-webkit-slider-runnable-track {
      height: 4px;
      border-radius: 999px;
      background: linear-gradient(
        to right,
        var(--accent) 0%,
        var(--accent) var(--pct),
        var(--track) var(--pct),
        var(--track) 100%
      );
    }

    .slider[data-native="true"]::-webkit-slider-runnable-track {
      background: var(--track);
    }

    .slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 13px;
      height: 13px;
      margin-top: -4.5px;
      border-radius: 50%;
      background: var(--thumb);
      border: 1px solid var(--thumb-ring);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
      transition: transform 120ms var(--ease-out), border-color 120ms var(--ease-out);
    }

    .slider[data-native="true"]::-webkit-slider-thumb {
      opacity: 0.72;
    }

    .slider:hover::-webkit-slider-thumb,
    .slider:active::-webkit-slider-thumb {
      transform: scale(1.1);
      border-color: var(--accent);
    }

    .readout {
      min-width: 38px;
      text-align: right;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--fg);
      font-size: 11px;
    }

    .readout[data-native="true"] {
      color: var(--fg-muted);
      font-weight: 500;
    }

    .toggle {
      appearance: none;
      border: 0;
      margin: 0;
      padding: 0;
      width: 28px;
      height: 28px;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
      background: transparent;
      color: var(--fg-muted);
      cursor: pointer;
      transition: color 140ms var(--ease-out), background-color 140ms var(--ease-out);
    }

    .capsule[data-active="true"] .toggle {
      color: var(--accent);
    }

    .toggle:hover {
      color: var(--fg);
      background: var(--seg-bg);
    }

    .toggle:focus-visible,
    .preset:focus-visible,
    .slider:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 1px;
    }

    .toggle svg {
      width: 14px;
      height: 14px;
      display: block;
    }

    @media (max-width: 480px) {
      .slider {
        width: 64px;
      }
      .preset {
        padding: 4px 6px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .capsule, .controls, .preset, .slider::-webkit-slider-thumb, .toggle {
        transition: none;
      }
    }
  `;

  function mountUi() {
    if (document.getElementById(HOST_ID)) return;
    const host = document.createElement("div");
    host.id = HOST_ID;
    const shadow = host.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent = WIDGET_CSS;

    const capsule = document.createElement("div");
    capsule.className = "capsule";
    capsule.setAttribute("role", "region");
    capsule.setAttribute("aria-label", "Page content width");
    capsule.dataset.open = "false";
    capsule.dataset.active = "false";
    capsule.dataset.theme = detectDarkTheme() ? "dark" : "light";

    const controls = document.createElement("div");
    controls.className = "controls";

    const presetsEl = document.createElement("div");
    presetsEl.className = "presets";
    presetsEl.setAttribute("role", "group");
    presetsEl.setAttribute("aria-label", "Width presets");

    const presetButtons = new Map();
    for (const preset of PRESETS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset";
      btn.textContent = preset.label;
      btn.dataset.preset = preset.id;
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", () => {
        clearTimeout(saveTimer);
        applyWidth(preset.value);
        persistWidth(preset.value);
      });
      presetsEl.appendChild(btn);
      presetButtons.set(preset.id, { btn, value: preset.value });
    }

    const divider = document.createElement("span");
    divider.className = "divider";
    divider.setAttribute("aria-hidden", "true");

    const sliderWrap = document.createElement("div");
    sliderWrap.className = "slider-wrap";

    const slider = document.createElement("input");
    slider.type = "range";
    slider.className = "slider";
    slider.min = String(MIN_WIDTH);
    slider.max = String(MAX_WIDTH);
    slider.step = "1";
    slider.setAttribute("aria-label", "Content width percentage");

    const readout = document.createElement("span");
    readout.className = "readout";
    readout.setAttribute("aria-live", "polite");

    sliderWrap.append(slider, readout);
    controls.append(presetsEl, divider, sliderWrap);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "toggle";
    toggle.setAttribute("aria-label", "Adjust content width");
    toggle.setAttribute("aria-expanded", "false");
    const svgNS = "http://www.w3.org/2000/svg";
    const icon = document.createElementNS(svgNS, "svg");
    icon.setAttribute("viewBox", "0 0 16 16");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "1.5");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    for (const d of ["M5.25 4.75 2 8l3.25 3.25", "M10.75 4.75 14 8l-3.25 3.25", "M2.5 8h11"]) {
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", d);
      icon.appendChild(path);
    }
    toggle.appendChild(icon);

    capsule.append(controls, toggle);
    shadow.append(style, capsule);
    (document.documentElement || document.body).appendChild(host);

    let pinned = false;
    let hovering = false;
    let dragging = false;
    let closeTimer = null;

    function setOpen(open) {
      capsule.dataset.open = open ? "true" : "false";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    function updateOpen() {
      clearTimeout(closeTimer);
      if (pinned || hovering || dragging) {
        setOpen(true);
        return;
      }
      closeTimer = setTimeout(() => {
        if (!pinned && !hovering && !dragging && !shadow.activeElement) {
          setOpen(false);
        }
      }, 220);
    }

    function sync(width) {
      const isNative = width === null;
      const pctValue = isNative ? MIN_WIDTH : width;
      const fill = isNative ? 0 : ((pctValue - MIN_WIDTH) / (MAX_WIDTH - MIN_WIDTH)) * 100;

      capsule.dataset.active = isNative ? "false" : "true";
      slider.value = String(pctValue);
      slider.dataset.native = isNative ? "true" : "false";
      slider.style.setProperty("--pct", `${fill}%`);
      readout.textContent = formatLabel(width);
      readout.dataset.native = isNative ? "true" : "false";
      toggle.title = `Content width: ${formatLabel(width)}`;

      for (const { btn, value } of presetButtons.values()) {
        btn.setAttribute("aria-pressed", value === width ? "true" : "false");
      }
    }

    slider.addEventListener("pointerdown", () => {
      dragging = true;
      updateOpen();
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      updateOpen();
    };
    window.addEventListener("pointerup", endDrag, true);
    window.addEventListener("pointercancel", endDrag, true);

    slider.addEventListener("input", () => {
      const next = normalizeWidth(slider.value);
      applyWidth(next);
      schedulePersist(next);
    });

    slider.addEventListener("change", () => {
      clearTimeout(saveTimer);
      const next = normalizeWidth(slider.value);
      applyWidth(next);
      persistWidth(next);
    });

    toggle.addEventListener("click", () => {
      if (pinned) {
        pinned = false;
        hovering = false;
        setOpen(false);
      } else {
        pinned = true;
        updateOpen();
      }
    });

    capsule.addEventListener("mouseenter", () => {
      hovering = true;
      updateOpen();
    });

    capsule.addEventListener("mouseleave", () => {
      hovering = false;
      updateOpen();
    });

    capsule.addEventListener("focusin", () => {
      updateOpen();
    });

    capsule.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!pinned && !hovering && !dragging && !shadow.activeElement) {
          setOpen(false);
        }
      }, 0);
    });

    document.addEventListener("pointerdown", event => {
      if (!pinned) return;
      if (event.composedPath().includes(host)) return;
      pinned = false;
      hovering = false;
      setOpen(false);
    }, true);

    shadow.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        pinned = false;
        hovering = false;
        dragging = false;
        setOpen(false);
        toggle.focus();
      }
    });

    // Keep widget colors synchronized with the host page's light/dark theme.
    const syncTheme = () => {
      capsule.dataset.theme = detectDarkTheme() ? "dark" : "light";
    };
    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    const observeBody = () => {
      if (!document.body) return;
      themeObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class", "data-theme"],
      });
      syncTheme();
    };
    if (document.body) observeBody();
    else document.addEventListener("DOMContentLoaded", observeBody, { once: true });

    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    colorSchemeQuery.addEventListener?.("change", syncTheme);

    ui = { host, shadow, capsule, slider, readout, toggle, sync };
    sync(currentWidth);
  }

  // Load persisted width as early as possible (minimal/zero FOUC).
  if (chrome.storage?.local) {
    chrome.storage.local.get(STORAGE_KEY).then(data => {
      applyWidth(data?.[STORAGE_KEY]);
    }).catch(() => {});

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local" || !(STORAGE_KEY in changes)) return;
      applyWidth(changes[STORAGE_KEY].newValue);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountUi, { once: true });
  } else {
    mountUi();
  }
})();

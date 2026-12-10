// Hide AI for Artlist – Content script
// Hides AI elements on artlist.io and catches client-side navigation to
// the start page (Next.js switches pages without a reload, which
// declarativeNetRequest never sees).

(() => {
  "use strict";

  const TARGET_URL = "https://artlist.io/royalty-free-music";
  const HIDDEN_ATTR = "data-amd-hidden";
  const STYLE_ID = "amd-hide-style";

  // Subdomains where Artlist runs its AI tools
  // (generators, agent, studio, flows, image editor).
  const AI_SUBDOMAINS = ["toolkit", "studio", "flows", "image-editor", "ai"];

  // First path segment on artlist.io that belongs to AI features
  // (e.g. /ai/image-generator, /ai/agent, /mcp). "ai-…" counts as well.
  const AI_FIRST_SEGMENTS = ["ai", "mcp"];

  // Header dropdowns in the logged-out view that only contain AI tools.
  // "Music" and "Stock Catalog" stay visible.
  const AI_MENU_LABELS = ["Image", "Video", "Voiceover", "Presets", "Studio", "Agent"];

  // Hidden via CSS right away, before the first scan,
  // so nothing flashes up.
  const EARLY_SELECTORS = [
    'a[href^="/ai/"]',
    'a[href^="/ai-"]',
    'a[href="/mcp"]',
    ...AI_SUBDOMAINS.map((s) => `a[href*="//${s}.artlist.io"]`)
  ];

  const CSS = [
    `[${HIDDEN_ATTR}]{display:none !important;}`,
    EARLY_SELECTORS.join(",") + "{display:none !important;}"
  ].join("\n");

  // Areas where a text match like "AI Tools" counts as a menu item.
  const NAV_CONTEXT =
    "header, nav, [role='navigation'], [role='menu'], [role='menubar'], [role='dialog'], aside";

  // Elements checked by their text.
  const CLICKABLE =
    "button, [role='button'], [role='menuitem'], [role='tab'], summary";

  // Upper-case "AI" as a separate word, e.g. "AI Tools", "Try AI Voiceover".
  const AI_WORD = /(^|[^A-Za-z])AI([^A-Za-z]|$)/;
  // Small badges/pills that only say "AI" or "New AI".
  const AI_BADGE = /^(new\s+)?AI$/i;

  const MAX_TEXT_LENGTH = 40;
  const MAX_CLIMB = 5;

  let enabled = false;
  let observer = null;
  let scheduled = false;
  let lastScan = 0;

  // ---------- Helpers ----------

  function isArtlistHome() {
    const host = location.hostname.replace(/^www\./, "");
    return host === "artlist.io" && (location.pathname === "/" || location.pathname === "");
  }

  function redirectIfHome() {
    if (enabled && isArtlistHome()) {
      location.replace(TARGET_URL);
      return true;
    }
    return false;
  }

  // Detects AI links by their address: an AI subdomain (toolkit., studio., …)
  // or a first path segment "ai", "ai-…" or "mcp" (optionally after a
  // language prefix such as /de/).
  function isAiHref(href) {
    if (!href) return false;
    let url;
    try {
      url = new URL(href, location.href);
    } catch {
      return false;
    }
    const host = url.hostname.toLowerCase();
    if (!/(^|\.)artlist\.io$/.test(host)) return false;
    const sub = host.replace(/\.?artlist\.io$/, "").replace(/^www\.?/, "");
    if (sub && AI_SUBDOMAINS.includes(sub.split(".")[0])) return true;

    const segments = url.pathname.split("/").filter(Boolean).map((s) => s.toLowerCase());
    if (segments.length === 0) return false;
    const isAiSegment = (s) => AI_FIRST_SEGMENTS.includes(s) || s.startsWith("ai-");
    if (isAiSegment(segments[0])) return true;
    // Skip a language prefix like /de/ ("ai" itself was already checked above).
    if (/^[a-z]{2}(-[a-z]{2})?$/.test(segments[0]) && segments.length > 1) {
      return isAiSegment(segments[1]);
    }
    return false;
  }

  function ownText(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }

  function isProtected(el) {
    return (
      !el ||
      el === document.documentElement ||
      el === document.body ||
      (/^(MAIN|HEADER|NAV|FOOTER|ASIDE|SECTION)$/.test(el.tagName) && el.querySelectorAll("a").length > 3)
    );
  }

  function hide(el) {
    if (el && !isProtected(el) && !el.hasAttribute(HIDDEN_ATTR)) {
      el.setAttribute(HIDDEN_ATTR, "");
    }
  }

  // Walk up from an AI link and hide the largest ancestor that contains
  // only AI links (e.g. an AI card or a menu entry). Stops as soon as a
  // regular link is included.
  function hideAiContainer(link) {
    let target = link;
    let node = link.parentElement;
    for (let i = 0; i < MAX_CLIMB && node && !isProtected(node); i++) {
      const links = node.querySelectorAll("a[href]");
      const allAi = Array.from(links).every((a) => isAiHref(a.getAttribute("href")));
      if (!allAi || ownText(node).length > 400) break;
      target = node;
      if (node.tagName === "LI") break; // a menu entry is enough
      node = node.parentElement;
    }
    hide(target);
  }

  // ---------- Scan ----------

  function scan() {
    if (!enabled || !document.body) return;

    // 1. Links to AI pages (anywhere on the page)
    document.querySelectorAll("a[href]").forEach((a) => {
      if (!a.hasAttribute(HIDDEN_ATTR) && isAiHref(a.getAttribute("href"))) {
        hideAiContainer(a);
      }
    });

    // 2. Buttons and menu items with "AI" in their text (e.g. "Get AI Credits")
    document.querySelectorAll(CLICKABLE).forEach((el) => {
      if (el.hasAttribute(HIDDEN_ATTR)) return;
      const text = ownText(el);
      if (text.length > 0 && text.length <= MAX_TEXT_LENGTH && AI_WORD.test(text)) {
        const li = el.closest("li");
        hide(li && li.closest(NAV_CONTEXT) ? li : el);
      }
    });

    // 3. Links with "AI" in their text, but only inside navigation/menus,
    //    so song titles in the catalog are never affected.
    document.querySelectorAll(`:is(${NAV_CONTEXT}) a`).forEach((a) => {
      if (a.hasAttribute(HIDDEN_ATTR)) return;
      const text = ownText(a);
      if (text.length > 0 && text.length <= MAX_TEXT_LENGTH && AI_WORD.test(text)) {
        const li = a.closest("li");
        hide(li || a);
      }
    });

    // 4. AI-only dropdowns in the header (logged-out view)
    document.querySelectorAll("header nav button[aria-haspopup]").forEach((btn) => {
      if (AI_MENU_LABELS.includes(ownText(btn))) {
        hide(btn.closest("li") || btn);
      }
    });

    // 5. Small "AI" badges without child elements
    document.querySelectorAll("span, div, small, em, strong, p").forEach((el) => {
      if (el.childElementCount === 0 && !el.hasAttribute(HIDDEN_ATTR) && AI_BADGE.test(ownText(el))) {
        hide(el);
      }
    });
  }

  // Batches many DOM changes into at most one scan every 250 ms.
  function scheduleScan() {
    if (scheduled) return;
    scheduled = true;
    const wait = Math.max(0, 250 - (Date.now() - lastScan));
    setTimeout(() => {
      scheduled = false;
      lastScan = Date.now();
      if (redirectIfHome()) return;
      scan();
    }, wait);
  }

  // ---------- On/off ----------

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  function removeStyle() {
    const style = document.getElementById(STYLE_ID);
    if (style) style.remove();
  }

  function startObserver() {
    if (observer) return;
    observer = new MutationObserver(scheduleScan);
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function enable() {
    enabled = true;
    if (redirectIfHome()) return;
    injectStyle();
    startObserver();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", scan, { once: true });
    } else {
      scan();
    }
  }

  function disable() {
    enabled = false;
    stopObserver();
    removeStyle();
    document.querySelectorAll(`[${HIDDEN_ATTR}]`).forEach((el) => el.removeAttribute(HIDDEN_ATTR));
  }

  function setEnabled(value) {
    if (value) enable();
    else disable();
  }

  // ---------- Start ----------

  window.addEventListener("popstate", () => redirectIfHome());
  window.addEventListener("pageshow", () => redirectIfHome()); // back button / bfcache

  chrome.storage.local.get({ enabled: true }, (data) => {
    setEnabled(data.enabled !== false);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && "enabled" in changes) {
      setEnabled(changes.enabled.newValue !== false);
    }
  });
})();

// ==UserScript==
// @name         Hide AI for Artlist
// @namespace    https://github.com/akrota/hide-ai-for-artlist
// @version      1.2.0
// @description  Hide AI tools on artlist.io and skip straight to the stock music catalog. No AI, just music, SFX and footage.
// @author       Hide AI for Artlist contributors
// @license      MIT
// @homepageURL  https://github.com/akrota/hide-ai-for-artlist
// @supportURL   https://github.com/akrota/hide-ai-for-artlist/issues
// @updateURL    https://raw.githubusercontent.com/akrota/hide-ai-for-artlist/main/userscript/hide-ai-for-artlist.user.js
// @downloadURL  https://raw.githubusercontent.com/akrota/hide-ai-for-artlist/main/userscript/hide-ai-for-artlist.user.js
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAE10lEQVR4nLSXbUxbVRjH/71tb29719IC5X0wVHTL3Jwsxo1FcSYCIVswBpdlUxIgJjNbNE7nYMNMY3QzuPm6jA8Gk8WXuJkZ5sRp4hR8wQWnw80P+2AEgfHSSYGu0Evbi8+54zJub4GSlX9yeu499/T8nnPO85wXE2bI5XLdTdkuSvdRWmUwGMyIgyYnJ4OUXaLUTul9r9d7Wf1mUHOC7yRgPT0LWASREWoeomzv8PDwEfZuZD8EryH4YXo0Ic5SwdS+mjh6LeZ5flKSpBbW89VU0E4feMRZKjyB43AozYVHlljxgz+AnVf/Q0CWw/T9LqPNZqsl+AbEWSrcbTLiq2VpKCS4lQxZIfDoDoVwSQpxxLWwIV+HOEuFp5tNaM5JQQ6v9eWgPD0ta01UeTmbm3jDc3kTTuekItOsdauOcQknRvy4UQt5JoInxNJwa2Mu8nK0bvJQ9T+40jmhg99OPWY9d0fAfyN4+b+DkKfeGZtDDMpON2HlHQJ4M6dJeyuTdXVXWsz4ZlmqDt5GzlfWNYDRsKzClTymsKupdEctLy6wK7na8zXkYE007Hajtl8t18extduDkOEmWFVMI7DpQXvUcsHCYd1qq/K83mbBlzTskfDm0TFsIXg+1eOjBPq8BhQXiBBtxqjfmr4fRfvlMRSKAk5lp0A0aus1Ebyix4PC+0WcOpKNaM4+rwG7n9TOszwVQie/HUHVgR4U2Ww4sTQFFk7b1EdeH6oIXvKAHZ8cXAoLHx01pw9YBQPyV1g1ZS8dHcRtWWa8+FY/yuwiPshMAhfRs8YhH/YMeFFelIBj+zPAcbOH+ZwG7NqapPkz633DyWtgA1fuENGQkaQb1jc9wzh4bRT3LhfQUJeB+daYOQ2o2KRdIp45dFWBVzpF1Kcl6hrfT71uoN6zqCjb6EAsC9ysBuRl88hIuem2Lxzuw6dnR7Ej0Y7XUl2augy4p38IHw77leeFrKyzGlBT5Z5u/Nk3+vBx8wj2JTvwvNupg++g3e1z8viFwplmjYKSDUuUOa9+uVeB11OvI+EhAlb3Mrgf9btTsbnQgYUq6gg8utEOk9GAiroefP2jD++kJ+IJl3YxYjva9p5BfEdLbENdJh4nj7/nTgFnWn24ZQOe3uLCttpunPv1Ohqz3Chz2DTfJVlWltafJQmNr2QpDsfEQpaF7nhgErFKNwWi1YADxzxoOe/H8ShwfziMx2hH+4Xgx1/NnIYzsflnobsQ6Qxw2o34/c9xWt3cKI2A+2gn29w1iLYxCcEQTcG+XgQkWVMnMnRjNoB5MEteT1hZ19kRaqaGQmGUdvbjYmBi+oDJ1HrBr6nHQjc3M/bTPKfCmRy0k7Edbb2oPZl7giEUdw7gLymoa+DoZ0O6MjWEYzaAyUQdaqKer7FaNBV6CV5CB4m/J27AI+P8pz/GMDYe1pQVFyzRTc1sMjidzgscx+VvTxDxbobWgboIWkpz3hcMRYXHQefZCLArky4er9BwF9GwLyKcTf1FdjFZRc8dPBHO0lmOTQE7v22jOB+Rtee3OMPZaXat0jIZ8TpltTNBM69UiyFZlp+j++HbyhkqEAicEwTBR9CHMeWYM0MtzgoQh8HfYy/Thzgyos1qtX4xVcaMSCYDjIiDpq7nHZROU3qKrudn1G//AwAA//91H3ugAAAABklEQVQDADS7yZt9xTOiAAAAAElFTkSuQmCC
// @match        *://artlist.io/*
// @match        *://*.artlist.io/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

// Generated from extension/content.js by scripts/build-userscript.sh.
// Do not edit by hand. To turn it off, disable the script in your
// userscript manager (Userscripts, Tampermonkey, Violentmonkey).

(() => {
  // Stand-in for chrome.storage: a userscript is always "on" while enabled
  // in the manager.
  const chrome = {
    storage: {
      local: { get: (defaults, callback) => callback({ enabled: true }) },
      onChanged: { addListener() {} }
    }
  };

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
})();

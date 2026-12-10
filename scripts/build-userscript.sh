#!/bin/sh
# Builds userscript/hide-ai-for-artlist.user.js from extension/content.js,
# so the userscript and the browser extension always share the same logic.
# Run from the repository root: sh scripts/build-userscript.sh
set -eu

VERSION=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' extension/manifest.json | head -n 1)
ICON=$(base64 < extension/icons/icon-32.png | tr -d '\n')
OUT=userscript/hide-ai-for-artlist.user.js
RAW=https://raw.githubusercontent.com/akrota/hide-ai-for-artlist/main/$OUT

mkdir -p userscript
{
  cat <<HEADER
// ==UserScript==
// @name         Hide AI for Artlist
// @namespace    https://github.com/akrota/hide-ai-for-artlist
// @version      $VERSION
// @description  Hide AI tools on artlist.io and skip straight to the stock music catalog. No AI, just music, SFX and footage.
// @author       Hide AI for Artlist contributors
// @license      MIT
// @homepageURL  https://github.com/akrota/hide-ai-for-artlist
// @supportURL   https://github.com/akrota/hide-ai-for-artlist/issues
// @updateURL    $RAW
// @downloadURL  $RAW
// @icon         data:image/png;base64,$ICON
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

HEADER
  sed 's/^/  /' extension/content.js
  printf '})();\n'
} > "$OUT"

echo "Built $OUT (version $VERSION)"

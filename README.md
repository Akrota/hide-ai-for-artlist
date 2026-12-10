<p align="center"><img src="extension/icons/icon-128.png" width="96" alt=""></p>

# Hide AI for Artlist

**Hide AI tools on artlist.io and skip straight to the stock music catalog. No AI, just music, SFX and footage.**

A small browser extension for Chrome (and Safari). Open `artlist.io` and you land directly in the stock music catalog at [artlist.io/royalty-free-music](https://artlist.io/royalty-free-music) instead of the AI start page. Menu items, buttons, badges and cards for the AI tools are hidden. One click on the toolbar icon turns everything on or off; the badge shows `ON` or `OFF`.

Works in Chrome, Edge, Brave, Arc, Vivaldi and other Chromium browsers. The extension is in English and switches to German automatically when your browser is set to German.

> Unofficial, not affiliated with Artlist. The extension only changes what your own browser displays.

## Install in Chrome (2 minutes)

1. Go to **[Releases](../../releases/latest)** and download `hide-ai-for-artlist-vX.Y.Z.zip`.
2. Unzip it and move the folder to a permanent place (e.g. `Documents`). Don't delete it: Chrome loads the extension from this folder.
3. Open `chrome://extensions` in Chrome.
4. Turn on **Developer mode** (top right).
5. Click **Load unpacked** and select the unzipped folder (the one that contains `manifest.json`).
6. Pin the extension via the puzzle icon in the toolbar.

**Update:** download the new ZIP, replace the old folder with it and click ↻ on the extension in `chrome://extensions`.

## Install in Safari (Mac, with Xcode)

Safari can't load a ZIP; the extension is built once with Xcode as a small Mac app. Requirement: Xcode from the App Store.

```bash
git clone https://github.com/akrota/hide-ai-for-artlist.git
cd hide-ai-for-artlist
xcrun safari-web-extension-converter extension \
  --project-location safari \
  --app-name "Hide AI for Artlist" \
  --bundle-identifier io.github.hideaiforartlist \
  --macos-only --swift --copy-resources --no-open
open "safari/Hide AI for Artlist/Hide AI for Artlist.xcodeproj"
```

In Xcode:

1. Select the project on the left and set your team under **Signing & Capabilities** for both targets (a free Apple ID team is enough for your own Mac).
2. Pick the **Hide AI for Artlist (macOS)** scheme at the top and press **⌘R**. The app launches once and can be closed again.
3. In Safari: **Settings → Advanced → "Show features for web developers"**.
4. **Settings → Developer → "Allow unsigned extensions"**. You need to repeat this after every Safari restart unless the app is signed with a paid Apple Developer account.
5. **Settings → Extensions** → turn on "Hide AI for Artlist" and choose **Always Allow** for `artlist.io`.

## Features

| Feature | How it works |
|---|---|
| On/off with badge | `popup.js` stores `enabled` in `chrome.storage.local` (default: on); `background.js` sets the `ON`/`OFF` badge |
| Redirect only the start page | Dynamic `declarativeNetRequest` rule for `artlist.io` and `artlist.io/` (optionally with `?…`). `/sfx`, `/footage` and song links stay untouched |
| Redirect when clicking the logo | `content.js` catches page changes inside the Next.js app that happen without a reload |
| Hide AI elements | `content.js` with a `MutationObserver`: links to AI subdomains (`toolkit.`, `studio.`, `flows.`, `image-editor.`) and AI paths (`/ai/…`, `/mcp`), buttons and menu items with "AI" in their text, small "AI" badges. Turning the extension off shows everything again |
| English and German | Texts live in `_locales/en` and `_locales/de`; Chrome picks the language of your browser |

## Project structure

```
hide-ai-for-artlist/
├── extension/          ← this folder is the extension
│   ├── manifest.json
│   ├── background.js
│   ├── content.js
│   ├── popup.html
│   ├── popup.css
│   ├── popup.js
│   ├── _locales/       ← en (default) and de
│   └── icons/
├── assets/             ← icon as SVG (large and small size)
├── .github/workflows/release.yml
├── README.md
└── LICENSE
```

## Publishing a new version (maintainers)

1. Bump `version` in `extension/manifest.json`, e.g. to `1.1.1`.
2. Commit and push a matching tag:

```bash
git commit -am "Version 1.1.1"
git tag v1.1.1
git push && git push --tags
```

GitHub Actions then builds the ZIP and attaches it to the release. The tag and the manifest version must match, otherwise the build fails.

## If something is no longer hidden

Artlist changes its site from time to time. New AI subdomains or paths can be added in `extension/content.js` to `AI_SUBDOMAINS` and `AI_FIRST_SEGMENTS`. Issues and pull requests are welcome.

## License

MIT, see [LICENSE](LICENSE).

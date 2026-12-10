<div align="center">

<img src="extension/icons/icon-128.png" width="96" alt="">

# Hide AI for Artlist

**Hide AI tools on artlist.io and skip straight to the stock music catalog.**<br>
No AI, just music, SFX and footage.

![Chrome](https://img.shields.io/badge/Chrome-extension-4285F4?logo=googlechrome&logoColor=white)
![Safari](https://img.shields.io/badge/Safari-userscript-006CFF?logo=safari&logoColor=white)
![Firefox](https://img.shields.io/badge/Firefox-userscript-FF7139?logo=firefoxbrowser&logoColor=white)
![Downloads](https://img.shields.io/github/downloads/Akrota/hide-ai-for-artlist/total?label=downloads&color=2ea043)
![License: MIT](https://img.shields.io/badge/license-MIT-lightgrey)

<a href="https://github.com/Akrota/hide-ai-for-artlist/releases/latest"><img src="assets/download.svg" height="46" alt="Download"></a>

[**Install**](#install) · [**Report a problem**](../../issues)

</div>

---

## What it does

- **Skips the AI start page.** Open `artlist.io` and you land directly in the [stock music catalog](https://artlist.io/royalty-free-music).
- **Hides AI tools.** Menu items, buttons, badges and cards for Artlist's AI features disappear. Music, SFX, footage, templates, LUTs, favorites and downloads stay.
- **One click on/off.** Click the toolbar icon to switch it off and everything is back to normal. The badge shows `ON` or `OFF`.
- **English and German.** The extension follows your browser language.

<p align="center"><img src="assets/popup.png" width="520" alt="The popup with the on/off switch, enabled and disabled"></p>

> [!NOTE]
> Unofficial and not affiliated with Artlist. It only changes what your own browser displays.

## Install

Pick your browser and open the matching section.

| Browser | Method | Time |
|---|---|---|
| Chrome, Edge, Brave, Arc, Vivaldi | Extension | 2 min |
| Safari (Mac, iPhone, iPad) | Userscript via the free *Userscripts* app | 3 min |
| Firefox and others | Userscript via Violentmonkey or Tampermonkey | 2 min |
| Safari, full extension | Build it yourself with Xcode | for tinkerers |

<details>
<summary><b>Chrome, Edge, Brave, Arc, Vivaldi</b></summary>

<br>

1. Go to [**Releases**](../../releases/latest) and download `hide-ai-for-artlist-vX.Y.Z.zip`.
2. Unzip it and move the folder to a permanent place, e.g. `Documents`.
   **Don't delete this folder later:** Chrome loads the extension from it.
3. Open `chrome://extensions`.
4. Turn on **Developer mode** (top right).
5. Click **Load unpacked** and select the unzipped folder (the one that contains `manifest.json`).
6. Pin the extension via the puzzle icon in the toolbar.

**Updating:** download the new ZIP, replace the old folder with it and click ↻ on the extension in `chrome://extensions`.

</details>

<details>
<summary><b>Safari</b> (easy, userscript)</summary>

<br>

Uses the free app [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) from the App Store, which runs small scripts on websites.

1. Install **Userscripts** from the App Store and open it once.
2. In Safari: **Settings → Extensions** → turn on **Userscripts**.
3. Open the [userscript file](https://raw.githubusercontent.com/akrota/hide-ai-for-artlist/main/userscript/hide-ai-for-artlist.user.js) in Safari, click the Userscripts icon in the toolbar and choose **Install**.
4. Open `artlist.io`. If Safari asks, choose **Always Allow on This Website**.

**On/off:** click the Userscripts icon in the toolbar, switch the script off or on, then reload the page.

**Compared to the Chrome extension:** no own icon or `ON`/`OFF` badge, and the AI start page may flash for a split second before the redirect.

<details>
<summary>"Install" doesn't show up?</summary>

<br>

Use one of these two ways instead. Both end up in the same place.

**Option A: put the file into the Userscripts folder**

1. Download `hide-ai-for-artlist.user.js` from the [latest release](../../releases/latest).
2. In Finder press **⇧⌘G** and paste this path (the folder is also shown in the Userscripts app under **Save Location**):
   ```
   ~/Library/Containers/com.userscripts.macos.Userscripts-Extension/Data/Documents/scripts
   ```
3. Drag the downloaded file into that folder.
4. Quit Safari completely (**⌘Q**), open it again and go to `artlist.io`.

**Option B: paste it into the Userscripts editor**

1. Open the [userscript file](https://raw.githubusercontent.com/akrota/hide-ai-for-artlist/main/userscript/hide-ai-for-artlist.user.js), select everything (**⌘A**) and copy it (**⌘C**).
2. In Safari, click the Userscripts icon and choose **Open Extension Page**.
3. Click **+** at the top left and choose **New JS**.
4. Select everything in the editor (**⌘A**), paste (**⌘V**) and click **Save**.

**Done when** "Hide AI for Artlist" shows up in the Userscripts list with its switch turned on.

</details>

</details>

<details>
<summary><b>Firefox and other browsers</b> (userscript)</summary>

<br>

1. Install a userscript manager: [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/).
2. Open the [userscript file](https://raw.githubusercontent.com/akrota/hide-ai-for-artlist/main/userscript/hide-ai-for-artlist.user.js) and confirm **Install**.

Updates are installed automatically by the userscript manager. Switch it on or off via the manager's toolbar icon.

</details>

<details>
<summary><b>Safari, full extension</b> (build with Xcode)</summary>

<br>

Gives you the real extension with icon, popup and badge in Safari. Requires Xcode from the App Store.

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

1. In Xcode, select the project on the left and set your team under **Signing & Capabilities** for both targets. A free Apple ID is enough.
2. Pick the **Hide AI for Artlist (macOS)** scheme at the top and press **⌘R**. The app opens once and can be closed again.
3. In Safari: **Settings → Advanced** → turn on **Show features for web developers**.
4. **Settings → Developer** → turn on **Allow unsigned extensions**.
5. **Settings → Extensions** → turn on **Hide AI for Artlist** and choose **Always Allow** for `artlist.io`.

**Heads-up:** Safari turns off *Allow unsigned extensions* every time it quits, so step 4 has to be repeated after each restart. Only apps signed with a paid Apple Developer account avoid this.

</details>

## Troubleshooting

<details>
<summary>Something AI-related is still visible</summary>

<br>

Artlist changes its site from time to time. Please [open an issue](../../issues) with a screenshot and the page address. If you want to fix it yourself: new AI subdomains or paths go into `AI_SUBDOMAINS` and `AI_FIRST_SEGMENTS` in `extension/content.js`.

</details>

<details>
<summary>The Chrome extension is suddenly gone</summary>

<br>

Chrome loads unpacked extensions from their folder. If that folder was moved or deleted, the extension disappears. Download the ZIP again, unzip it to a permanent place and load it again.

</details>

<details>
<summary>I want the normal Artlist start page back</summary>

<br>

Switch the extension off in its popup (or the userscript in your userscript manager) and reload the page.

</details>

## For developers

<details>
<summary>How it works</summary>

<br>

| Part | Details |
|---|---|
| On/off and badge | `popup.js` stores `enabled` in `chrome.storage.local` (default: on); `background.js` sets the `ON`/`OFF` badge |
| Start page redirect | Dynamic `declarativeNetRequest` rule for `artlist.io` and `artlist.io/` (optionally with `?…`). `/sfx`, `/footage` and song links stay untouched |
| Logo click redirect | `content.js` catches page changes inside the Next.js app that happen without a reload |
| Hiding AI elements | `content.js` with a `MutationObserver`: links to AI subdomains (`toolkit.`, `studio.`, `flows.`, `image-editor.`) and AI paths (`/ai/…`, `/mcp`), buttons and menu items with "AI" in their text, small "AI" badges |
| Languages | `_locales/en` (default) and `_locales/de`, picked by the browser language |
| Userscript | Generated from `extension/content.js` by `scripts/build-userscript.sh`, so both always share the same logic |

</details>

<details>
<summary>Project structure</summary>

<br>

```
hide-ai-for-artlist/
├── extension/          ← the browser extension
│   ├── manifest.json
│   ├── background.js
│   ├── content.js
│   ├── popup.html / popup.css / popup.js
│   ├── _locales/       ← en (default) and de
│   └── icons/
├── userscript/         ← generated userscript for Safari/Firefox
├── scripts/            ← build-userscript.sh
├── assets/             ← icon as SVG, README screenshot
└── .github/workflows/release.yml
```

</details>

<details>
<summary>Publishing a new version</summary>

<br>

1. Bump `version` in `extension/manifest.json`, e.g. to `1.2.1`.
2. Rebuild the userscript: `sh scripts/build-userscript.sh`. It is generated from `extension/content.js`, never edit it by hand.
3. Commit and push a matching tag:

```bash
git add -A && git commit -m "Version 1.2.1"
git tag v1.2.1
git push && git push --tags
```

GitHub Actions then builds the ZIP and attaches it, together with the userscript, to the release. The tag and the manifest version must match, and the userscript must be up to date, otherwise the build fails.

</details>

## License

[MIT](LICENSE). Issues and pull requests are welcome.

<p align="center"><img src="extension/icons/icon-128.png" width="96" alt=""></p>

# Hide AI for Artlist

**Hide AI tools on artlist.io and skip straight to the stock music catalog. No AI, just music, SFX and footage.**
Chrome extension (Manifest V3), also works in Edge, Brave, Arc and Safari.

---

Kleine Browser-Erweiterung für Chrome (und Safari): Wer `artlist.io` öffnet, landet direkt im Stock-Music-Katalog unter [artlist.io/royalty-free-music](https://artlist.io/royalty-free-music). Menüpunkte, Buttons, Badges und Karten zu den KI-Tools werden ausgeblendet. Ein Klick aufs Icon schaltet alles an oder aus; das Badge am Icon zeigt `ON` oder `OFF`.

> Inoffiziell, nicht mit Artlist verbunden. Die Erweiterung ändert nur, was dein Browser anzeigt.

## Installation in Chrome (2 Minuten)

1. Unter **[Releases](../../releases/latest)** die Datei `hide-ai-for-artlist-vX.Y.Z.zip` herunterladen.
2. Die ZIP-Datei entpacken und den Ordner an einen festen Platz legen (z. B. `Dokumente`). Nicht löschen: Chrome lädt die Erweiterung aus diesem Ordner.
3. In Chrome `chrome://extensions` öffnen.
4. Oben rechts **Entwicklermodus** einschalten.
5. **Entpackte Erweiterung laden** klicken und den entpackten Ordner wählen (der Ordner, in dem `manifest.json` liegt).
6. Über das Puzzle-Symbol in der Leiste die Erweiterung anpinnen.

Funktioniert genauso in Edge, Brave, Arc, Vivaldi und anderen Chromium-Browsern.

**Update:** neues ZIP herunterladen, den alten Ordner damit ersetzen und in `chrome://extensions` beim Eintrag auf ↻ klicken.

## Installation in Safari (Mac, mit Xcode)

Safari lädt keine ZIP-Dateien, die Erweiterung wird einmal mit Xcode als kleine Mac-App gebaut. Voraussetzung: Xcode aus dem App Store.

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

1. Links das Projekt wählen, unter **Signing & Capabilities** bei beiden Targets dein Team eintragen (ein kostenloses Apple-ID-Team reicht für den eigenen Mac).
2. Oben das Schema **Hide AI for Artlist (macOS)** wählen und **⌘R** drücken. Die App startet einmal und kann wieder geschlossen werden.
3. In Safari: **Einstellungen → Erweitert → „Funktionen für Webentwickler anzeigen“** aktivieren.
4. **Einstellungen → Entwickler → „Nicht signierte Erweiterungen erlauben“** aktivieren. Das muss nach jedem Safari-Neustart wiederholt werden, solange die App nicht mit einem bezahlten Developer-Account signiert ist.
5. **Einstellungen → Erweiterungen** → „Hide AI for Artlist“ einschalten und für `artlist.io` **Immer erlauben** wählen.

## Funktionen

| Funktion | Umsetzung |
|---|---|
| Ein/Aus mit Badge | `popup.js` speichert `enabled` in `chrome.storage.local` (Standard: an); `background.js` setzt Badge `ON`/`OFF` |
| Weiterleitung nur der Startseite | Dynamische `declarativeNetRequest`-Regel für `artlist.io` und `artlist.io/` (optional mit `?…`). `/sfx`, `/footage`, Song-Links bleiben unberührt |
| Weiterleitung bei Klick aufs Logo | `content.js` fängt Seitenwechsel innerhalb der Next.js-App ab, die ohne Neuladen passieren |
| KI-Elemente ausblenden | `content.js` mit `MutationObserver`: Links, deren erster Pfadteil `ai` oder `ai-…` ist (z. B. `/ai-voiceover`), Buttons und Menüpunkte mit „AI“ im Text, kleine „AI“-Badges. Beim Ausschalten wird alles wieder eingeblendet |

## Projektaufbau

```
hide-ai-for-artlist/
├── extension/          ← dieser Ordner ist die Erweiterung
│   ├── manifest.json
│   ├── background.js
│   ├── content.js
│   ├── popup.html
│   ├── popup.css
│   ├── popup.js
│   └── icons/
├── assets/             ← Icon als SVG (groß und Kleinformat)
├── .github/workflows/release.yml
├── README.md
└── LICENSE
```

## Neue Version veröffentlichen (für Maintainer)

1. `version` in `extension/manifest.json` erhöhen, z. B. auf `1.0.1`.
2. Committen und einen passenden Tag pushen:

```bash
git commit -am "Version 1.0.1"
git tag v1.0.1
git push && git push --tags
```

GitHub Actions baut dann das ZIP und hängt es an das Release. Tag und Manifest-Version müssen übereinstimmen, sonst bricht der Build ab.

## Wenn etwas nicht mehr ausgeblendet wird

Artlist ändert seine Seite gelegentlich. Neue KI-Pfade lassen sich in `extension/content.js` in der Liste `KNOWN_AI_PATHS` ergänzen. Issues und Pull Requests sind willkommen.

## Lizenz

MIT, siehe [LICENSE](LICENSE).

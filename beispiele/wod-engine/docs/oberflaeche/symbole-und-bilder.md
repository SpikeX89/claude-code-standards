# Symbole, Icons und Bilder

> **Maßgeblich** für Zeichen, Icons und Bilddateien. Code: `src/data/uiImages.ts`, `src/data/uiEmojiData.ts` (erzeugt),
> `src/data/conditionIcons.ts`, `src/data/iconCredits.ts`, `src/data/spellIcons.ts`, `assets/`. Stand 0.4.4.219.

## Ein Zeichen je Bedeutung (verbindlich, Paket F 3.1.46)

| Bedeutung | Zeichen | nicht verwenden |
|---|---|---|
| erledigt / ok | ✓ | ✔ ✅ |
| entfernen / Fehler | ✕ | ❌ ✘ (× nur für „Fenster schließen“) |
| Warnung | ⚠ | ⚠️ |
| Info | ℹ | 🛈 |
| Kampf | ⚔ | ⚔️ |
| Gefahr / Fluch | ☠ | |
| Debug (nur Admin) | 🐛 | |
| Bearbeiten | ✎ | |
| Stufenaufstieg | 🎉 | |
| Tiefe | 🌀 | |

Ausnahmen nur `src/data/uiBlocks.ts` (erkennt alte Zeichen), die erzeugte `uiEmojiData.ts` und alte Neuigkeiten in `src/data/news.ts`.
Geprüft von `tests/guiPackageF.test.ts`. In Knöpfen gilt die engere Liste aus [knoepfe.md](knoepfe.md#beschriftung).

## Emojis als Platzhalter

- Menügruppen und Fließtext dürfen Emojis tragen (Identität). Jedes Emoji im Code steht in `src/data/uiEmojiData.ts` – **neu erzeugen mit**
  `npx tsx scripts/uiEmojiScan.mts` (`tests/uiImages.test.ts` meldet fehlende und veraltete).
- Der Admin kann jedes Emoji durch ein Bild ersetzen (Admin › Upload › „Bilder & Emojis“, `/admin/bilder`); `replaceEmojisInHtml` tauscht
  sie beim Ausliefern (nicht in Attributen, Skripten, Formularfeldern, `data-keep-emoji`).

## Icons

| Art | Quelle | Darstellung |
|---|---|---|
| Zustände | Standard-Icons von game-icons.net (CC BY 3.0) in `assets/zustaende/<urheber>/<name>.svg`, Zuordnung `CONDITION_ICONS` | CSS-Maske in der Farbe der Art (Buff `--success`, Debuff `--danger`, Schaden `--warning`, PF-Zustand `--gold`); ein hochgeladenes Icon geht vor |
| Klassenfähigkeiten | Upload im Admin (`/faehigkeit-katalog`), 256 px WebP | im Kampfbericht, Regel-Fenster, Klassenübersicht |
| Zauber (mitgeliefert, 0.4.4.219) | eigene Pixelart je eingebautem Zauber (474 Bilder, Stand 12.11.2026) in `assets/spells/spell-<name>.webp` (Adresse weiter `/assets/spell-<name>.webp`, `src/assetFiles.ts`), Zuordnung `SPELL_ICON_FILES` (`src/data/spellIconFiles.ts`, erzeugt). Rahmen je Schule, Farbe nach Element, Hintergrund nach Wirkungsbereich, Marken für den Rang einer Zauberreihe (römische Zahl mit Strich oben und unten, seit 0.4.4.221/0.4.4.222; „Leichte“ bis „Kritische“ Wunden = I–IV), „Massen-“ und „Mächtig“; Motive nach Name und Buchtext, großteils nach game-icons.net (CC BY 3.0, Nachweis `spellIconCreditsHtml` im Impressum), acht ganz handgezeichnet | Kachel im Zauberbuch (32 × 32 Pixel, ausgeliefert 128 × 128); ein Upload im Zauber-Katalog geht vor |
| Gegenstände, Zauber | Upload im Admin (Item-/Zauber-Katalog), über 2 MB automatisch WebP ≤ 1024 px (`src/imageShrink.ts`) | `iconWithName` (Bild mittig zur ersten Zeile) |
| Systembilder | `assets/` (z. B. `xp.png`, `crystal.png`, `share.png`, Totenköpfe der Schwierigkeiten) | ersetzbar unter „Bilder & Emojis“ (gleiches Format, höchstens Originalgröße) |
| Kopfleiste | SVG im Code (Kacheln), Farben über `style="fill:var(--…)"` bzw. Klasse `tile-ink` | `var()` wirkt nicht in SVG-Attributen |

Größen (Ist-Zustand): Kopfleisten-Symbole 24 px Tippfläche; Zustands-Icons in Berichten etwa 1,4 rem; Totenkopf im Schwierigkeitsknopf
26 × 22 px; Porträts bis 21 rem (Eigenschaften), quadratisch; in „Meine Gruppe“ 128 × 128 px als Ausschnitt (0.4.4.10).

## Bilddateien

- **Neue Spielbilder als WebP, höchstens 256 px** (App-Paket App-1, 0.4.0.43). Ausnahmen: App-Symbole (feste Größen), Hintergründe.
- Jede Bildadresse trägt eine **Version** (`?v=<Prüfsumme>` über `bustAssetUrls`/`assetChecksums`), damit der Browser sie ein Jahr
  zwischenspeichern darf. Neue Bildadressen brauchen das ebenfalls.
- Uploads nur PNG/JPEG/GIF/WebP, an den Bytes erkannt (`src/security.ts`).
- Porträts je Volk × Geschlecht × Klasse (`src/data/portraits.ts`, 512 px WebP). Neue Klasse/neues Volk → Eintrag in `CLASS_NAMES` bzw.
  `RACE_NAMES` (`tests/portraits.test.ts`).
- **Porträt-Ausschnitt „amerikanisch“** für „Meine Gruppe“ (0.4.4.10, Wunsch Wolfgang): quadratisch vom Kopf bis etwa zur Mitte der
  Oberschenkel, 256 px WebP für 128 CSS-Pixel. Adresse `/portraet/<Schlüssel>/ausschnitt?v=<Porträt-Version>.<Ausschnitt-Version>`
  (`portraitCropPath`), berechnet aus dem gespeicherten Bild (`toPortraitCrop`, `src/imageShrink.ts`), je Porträt und Version einmal je
  Prozess, danach aus dem Zwischenspeicher; die App nimmt jeden Ausschnitt in ihren Vorrat. Die Anteile in `PORTRAIT_CROP` (Seite 62 %
  der Bildhöhe, oben 2 %) sind ein **Vorschlag, kalibrierbar** – wer sie ändert, zählt `PORTRAIT_CROP.version` hoch, sonst zeigen Browser
  und App ein Jahr lang den alten Ausschnitt. Ohne Porträt steht der Anfangsbuchstabe des Helden auf einem leeren Feld.
- Fremde Symbole: Bildnachweis in `src/data/iconCredits.ts` eintragen – er steht immer unter dem Impressum.

## Bildstil

Dunkle Fantasy-Optik passend zu „Stein & Gold“; Icons einfarbig (weiß auf transparent) und erst per CSS eingefärbt. Ein verbindlicher
Stil für Porträts und Gegenstandsbilder ist **nicht festgelegt** (offen).

## Zauberbilder erzeugen

Generator in `scripts/zauberbilder/` (0.4.4.219), Schritte nacheinander:

1. `npx tsx scripts/zauberbilder/inventar.mts` – alle eingebauten Zauber mit Schule, Kennwörtern, Wirkungsbereich, erstem Satz des
   Buchtexts und Spieltext nach `daten/zauber.json`.
2. `python3 scripts/zauberbilder/plan.py` – Motiv, Farbverlauf, Hintergrund und Marken je Zauber nach `daten/plan.json`. Korrekturen nach
   der Beschreibung stehen in `OVR`, neue Zauber bekommen ihr Motiv über `daten/familien.json` oder einen Eintrag dort.
3. `node scripts/zauberbilder/raster.mjs` – Silhouetten auf 24 × 24 Pixel (`daten/masken.json`); fehlende SVGs lädt es nach
   `.svg-cache/` (nicht im Repository).
4. `python3 scripts/zauberbilder/render.py <ordner>` – Pixelbilder 32 × 32 als PNG (Bibliothek `pixel.py`).
5. `node scripts/zauberbilder/webp.mjs <ordner>` – `assets/spells/spell-*.webp` und `src/data/spellIconFiles.ts`.

`tests/spellIcons.test.ts` prüft: jeder eingebaute Zauber hat ein eigenes Bild, keine zwei gleich, WebP 128 px, kein verwaistes Bild,
Bildnachweis im Impressum.

---
paths:
  - "src/**"
  - "assets/**"
  - "app/**"
  - "docs/features/README.md"
---

# Checkliste für neue Inhalte

Die Tests schlagen an, wenn etwas fehlt.

- **Neue Klasse oder neues Volk:**
  - Einträge in `CLASS_NAMES`/`RACE_NAMES` (`src/data/portraits.ts`).
  - Je 100 Namen für männlich und weiblich in `src/data/nameSuggestions.ts`.
  - Klassenregister `src/data/classRegistry.ts`.
- **Neuer Zustand mit festem Namen**, nie mit Zahlen im Namen: Eintrag in `CONDITION_ICONS` und die Datei nach `assets/zustaende/`.
  Merker, die ihrem Träger nützen, bekommen `markerBuff: true`.
- **Neue Emojis im Code:** `npx tsx scripts/uiEmojiScan.mts` (`src/data/uiEmojiData.ts`).
- **Neue fremde Symbole:** Bildnachweis in `src/data/iconCredits.ts`.
- **Neuer Zauber:** Pixelbild mit `scripts/zauberbilder/` erzeugen (Ablauf in `docs/oberflaeche/symbole-und-bilder.md`);
  `tests/spellIcons.test.ts` meldet Zauber ohne Bild.
- **Neue Spielbilder:** WebP, höchstens 256 px. Bildadressen tragen eine Version.
- **Neuer Spielbegriff:** Eintrag in `GAME_TERMS`. **Neue Taktik-Aktion:** möglichst ein Eintrag in `combatRules.ts`.
- **Neue Spielseite:**
  - Tutorial-Text in `src/data/tutorialTexts.ts`.
  - Wiki-Link in `PAGE_LINKS` (`src/data/wiki.ts`).
  - Zeile in `docs/features/README.md`.
  - Feedback-Bereich in `src/data/feedbackAreas.ts`.
  - Soll die Seite während der Erstellung erreichbar sein: `creationLockAllows`.
- **Neue Admin-Seite:**
  - In die passende Untergruppe des Admin-Menüs (`adminNavSub`).
  - In das passende Werkzeug von `SUPERUSER_TOOLS`. Was Rechte, Konten oder die ganze Welt betrifft, in `ADMIN_ONLY_PATHS`.
  - Nicht übersetzen.
- **Neuer Dungeon:** braucht `lootTableItemIds` und eine Kalibrierung.
  - Gruppen speichern Dungeons per Index; neue eingebaute Dungeons kommen hinten an `dungeonContent`.
  - Sortieren nur über `sortDungeonsByLevel`.
- **Neue Rezepte:** nie in bestehende Forschungsthemen hängen, sonst verschieben sich deren Knoten. Ab Stufe 3 brauchen sie einen Knoten.
- **Neue Solo-Aktivität:**
  - Eigene Datei unter `src/data/solo/content/`, eingetragen in `SOLO_ACTIVITIES`.
  - `validateSoloActivities` und `tests/soloContent.test.ts` prüfen sie.
  - `@auftraggeber` geht nur bei Fraktionen aus `SOLO_FACTIONS`.
  - Wege mit klarer Tat bekommen eine Verschiebung der Gesinnung (`alignmentShift` am Weg, ±3 bis ±10) und eine Zeile in der Liste in
    `docs/design/kampf/gesinnungen.md` 7.10.
- **Neue noch nicht freigegebene Funktion:** Eintrag in `PREVIEW_FEATURES`. Überall über `previewFeatureAllowed` prüfen.
- **Neuer Premium-Vorteil:** Schlüssel für `hasPremiumBenefit`. **Neue Kristall-Freischaltung:** Eintrag in `CRYSTAL_UNLOCKS`.
- **Neue Heldenfelder,** die einen Umbau überleben sollen: `REBUILD_KEEP_FIELDS`.
- **Kampfkopie eines Helden:** Was sie verändert, gehört in `buildCombatPartyFrom`. Daten aus der DB kommen als Feld in
  `CombatPartyData`.
- **Kampfraster:**
  - Neue Bewegungen nur über `moveOnGrid` mit `pathOpts`/`truncOpts`.
  - Neue Fern- und Zauberziele prüfen `lineOfEffect`.
- **Proben außerhalb des Kampfs** würfeln mit `heroWithSkillGear`, nie mit dem gespeicherten Helden.
- **Klassen-Wahl mit derselben Wirkung wie ein normales Talent:** Eintrag in `CLASS_CHOICE_FEAT_EQUIVALENTS`.
- **Chat-Aktionen,** die andere sofort sehen sollen: `signalChat` mit allen betroffenen Konten aufrufen. Neue Listener der Chat-Leiste
  auf `document`/`window` prüfen `stopped`.
- **Benachrichtigungen:**
  - Jede bekommt ein Ziel (`push.url`), nicht nur den Postfach-Ordner.
  - Meldungen nur für Admins mit `kind: "admin"`.
- **App:**
  - Neue Bildarten mit Version kommen in `STORE_PATH_PATTERN`, `buildStoreList` und `STORE_KIND_LABELS`.
  - Seiten mit Spielstand nie in `READ_PATH_PATTERN`.
- **PDFs** nur über `buildPdf` (`src/export/simplePdf.ts`), keine Bibliothek.
- **Tickets:** Neue Änderungen an Tickets setzen `changed_at = now()`.
- **Gestrichene Gegenstände:** mit Ersatz in `ITEM_DEF_ALIASES` und, nur wenn Bestand betroffen ist, einer einmaligen Startmigration mit Merker (Muster: Git-Stand vor „Variante B“, `migrateRemovedDndWeapons`; Entfernen später laut `docs/entwicklung/betrieb-und-deploy.md`).

---
paths:
  - "src/data/{baseGearRecipes,bestiaryResearch,craftGoods,groupCraftStorage,materials,professionSkills,professionXp}.ts"
  - "src/data/{recipeKnowledge,recipes,research,researchTree,specialMaterials}.ts"
  - "src/data/{itemPricing,itemQuality,jobDurations,guildRecipes,economy}.ts"
  - "src/engine/craft*.ts"
  - "src/pages/handwerk.ts"
  - "src/pages/unterschlupf.ts"
  - "docs/spezifikationen/crafting-system-spec.md"
  - "docs/spezifikationen/handwerk-umbau-spec.md"
  - "docs/plaene/handwerk-umbau-*.md"
  - "docs/spezifikationen/coresystem-spec.md"
  - "docs/plaene/erledigt/gesamt-umsetzungsplan.md"
  - "docs/plaene/erledigt/crafting-*.md"
  - "docs/plaene/erledigt/coresystem-phasenplan.md"
  - "docs/auswertungen/crafting-ist-stand.md"
---

# Laufender Umbau: Coresystem und Crafting

**Seit 0.4.4.154 läuft der Handwerk-Umbau** (neues Crafting-System, Wunsch Wolfgang 06.11.2026):
- Konzept: `docs/spezifikationen/handwerk-umbau-spec.md`. Tranchen, Entscheidungen und Umsetzungsstand:
  `docs/plaene/handwerk-umbau-phasenplan.md`. Datenbestand: `docs/plaene/handwerk-umbau-migrationsliste.md`.
- **Ausgerollt als 0.4.5.0 am 09.11.2026** (Entscheidung Wolfgang 07./08.11.2026: erst, wenn das Crafting-System komplett steht und
  Stufe 20 spielbar ist; Live sprang von 0.4.4.136 auf 0.4.5.0, alle Startläufe dazwischen liefen auf einmal). Jetzt Beobachtungsphase:
  nachsteuern über die Admin-Regler. Neue Handwerks-Änderungen bringen ihre Migration selbst mit. Keine Änderung darf eine Goldquelle
  öffnen: wo neue Formeln auf alte Rezepte treffen, gilt eine Übergangsregel.
- Rezepte je Handwerk: Ziel 90, höchstens 120. Beim Ausrollen ein kostenloser, gleichwertiger Unterschlupf-Umbau.
- Der 60–80-%-Zutatenkorridor gilt auf den **Grundwert** eines Gegenstands; den Magieanteil decken 2–4 seltene Komponenten.
- **Berufe wachsen mit dem Helden** (Entscheidung Wolfgang 07.11.2026): Handwerks- und Sammelstufe höchstens die Heldenstufe. Berufsstufen
  immer über `craftLevelOf`/`gatherLevelOf` (`src/data/professionXp.ts`), Berufs-XP nur über `cappedProfessionXp` buchen.
- Vor jeder Tranche den Phasenplan lesen und den Umsetzungsstand dort nachziehen.
- Rezeptlisten aller Handwerke (freigegeben 07.11.2026): `docs/plaene/handwerk-umbau-rezeptlisten.md`. Nicht von Hand ändern, sondern
  `scripts/rezeptlistenEntwurf.mts` anpassen und neu erzeugen.
- Werte der neuen Gegenstände von Kürschner und Ingenieur (freigegeben 07.11.2026):
  `docs/plaene/erledigt/handwerk-umbau-werte-kuerschner-ingenieur.md`.
- Werte für Tranche 4 (Runenschleifer, Alchemist, Bannschreiber; freigegeben 07.11.2026, Heilerbedarf als Aktion):
  `docs/plaene/erledigt/handwerk-umbau-werte-runenschleifer-alchemist-bannschreiber.md`.
- Tranche 6 (`docs/plaene/handwerk-umbau-werte-nebenberufe.md`) und Tranche 8
  (`docs/plaene/handwerk-umbau-werte-veredelung-unterschlupf.md`) sind freigegeben (08.11.2026, Tranche 8 mit Änderungen, siehe
  Phasenplan). Tranche 7 (`docs/plaene/handwerk-umbau-werte-meisterschaft.md`, zweite Fassung, freigegeben 08.11.2026): 5
  Meisterschaftsstufen nacheinander, nicht an die Heldenstufe gekoppelt.
- Abgeschlossene Pläne liegen in `docs/plaene/erledigt/`, Entschiedenes in `docs/plaene/erledigt/erledigte-punkte.md`.

Das Originalkonzept bleibt Quelle für alles, was der Umbau nicht ändert: die Crafting-Spec
(`docs/spezifikationen/crafting-system-spec.md`, gemeint mit „Crafting-Spec N“ in Code-Kommentaren) und die Coresystem-Spec
(`docs/spezifikationen/coresystem-spec.md`).

- Die maßgebliche Reihenfolge steht in `docs/plaene/erledigt/gesamt-umsetzungsplan.md`. Alle 24 Phasen sind umgesetzt.
- Vor Beginn jeder neuen Phase bzw. jedes Crafting-/Coresystem-Themas den Gesamtplan lesen, nicht aus dem Gedächtnis rekonstruieren.
- Stand der Spec: `docs/plaene/erledigt/crafting-spec-umsetzungsstand.md`. Ist-Stand des Handwerks: `docs/auswertungen/crafting-ist-stand.md`.
- Kanboard „Crafting“: (Kanboard-Adresse entfernt). Ideen stehen im Kanboard-Projekt WoD.
- Bewusst offen laut Spec: numerische Materialmodifikatoren, außer bei den Sondermaterialien.
- Crafting-Ökonomie ist eine Balance-Frage und braucht Wolfgangs Freigabe; Handwerk wird nur über den Unterschlupf besser
  (`CLAUDE.md`, Design-/Balance-Entscheidungen).

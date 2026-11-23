---
paths:
  - "src/data/dungeon*.ts"
  - "src/data/depths.ts"
  - "src/data/customDungeons.ts"
  - "src/engine/dungeonSim.ts"
  - "src/engine/combat*.ts"
  - "src/engine/battleGrid.ts"
  - "scripts/*Sim*.mts"
  - "scripts/calibrateTiers.mts"
  - "scripts/refineCalibration.mts"
  - "docs/inhalte/dungeons/**"
  - "docs/audits/balance-langzeit-audit.md"
  - "tests/sealsDepths.test.ts"
---

# Kalibrierung der Dungeons

Änderungen an der Schwierigkeit sind Balance-Änderungen und brauchen Wolfgangs Freigabe (`CLAUDE.md`, Design-/Balance-Entscheidungen).

- Kalibrierung: Ziel-Siegquoten für 6 Helden sind Normal 90, Schwer 75, Sehr schwer 55, Extrem 40 und Unfair 25 %. Raster und
  Gelände sind an, Gegner-Verhalten ist an.
  - Unfair und Tiefen bekommen danach einmal den Profi-Zuschlag.
  - Tiefen gibt es erst nach Unfair und nur ab Dungeon-Mindeststufe 4.
  - Lohn, Siegel, Stufenabstand und Beute steigen über die ganze Leiter (`tests/sealsDepths.test.ts`).
  - Prüfen mit `scripts/balanceSim.mts`, `calibrateTiers.mts` und `refineCalibration.mts`; allein und kleine Gruppen mit `soloSim.mts`.
  - Tabellen in `src/data/dungeonCalibration.ts`, Stand in `docs/inhalte/dungeons/dungeon-design.md`.
- **Allein bis Stufe 2, ab Stufe 3 nur in der Gruppe** (Entscheidungen Wolfgang 31.10.2026, `docs/entscheidungen/ADR-0024-allein-bis-stufe-2.md`).
  Das Spiel ist gezielt auf Mehrspieler ausgelegt.
  - „Allein“ heißt ohne Premium ein aktiver Held, mit Premium zwei, dazu ein Kampf-Mietling (Start-Platz seit 0.4.4.44,
    `combatOnlyHirelingSlots`).
  - Dungeons bis Mindeststufe 2: ein einzelner Held trifft auf weniger und schwächere Gegner (`soloStartEase`, `SOLO_START_EASE` = 0,5 auf
    Gegnerzahl und Trefferpunkte jedes Gegners, Vorschlag).
  - Dungeons ab Mindeststufe 3: Gegner für mindestens vier Helden (`monsterScaleSize`, `GROUP_DUNGEON_MIN_PARTY`), auch mit Premium
    (Frage D: „genau so“, ab Stufe 3 einfach schwerer). Mitspieler findet man in der Gruppenbörse (`/gruppenboerse`, seit 0.4.4.43).
  - Lauf und Simulation nutzen dieselben Funktionen (`tests/soloAndGroupScaling.test.ts`); die Kalibrierung für 6 Helden berührt beides nicht.
  - Messen mit `scripts/soloSim.mts`; neue Dungeons der Stufen 1 und 2 zusätzlich für einen Helden allein.

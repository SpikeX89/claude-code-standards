# Dokumentationsregeln (verbindlich)

Für alle Entwickler und Programmier-LLMs. Ziel: eine Wahrheit je Thema, aktuell, am Code überprüfbar. Angelegt 0.4.3.6.

## Grundsätze

1. **Eine maßgebliche Quelle je Thema** – siehe Tabelle in [README.md](README.md#maßgebliche-quellen). Andere Stellen verlinken dorthin, statt
   Regeln zu kopieren.
2. **Doku im selben Arbeitsgang wie der Code.** Eine Änderung ist erst fertig, wenn die betroffene Doku stimmt. Wird Doku durch eine Änderung
   falsch, wird sie sofort korrigiert.
3. **Nichts erfinden.** Kennzeichnen, was es ist:
   - *Entscheidung Wolfgang* (mit Version/Fundstelle),
   - *Projektregel* (in `CLAUDE.md`, `.claude/rules/` oder einem Audit festgeschrieben, vom Code/Test durchgesetzt),
   - *Ist-Zustand* (so im Code, nicht ausdrücklich entschieden),
   - *Vorschlag* (Wert, den das Konzept offen lässt),
   - *Offen* (Frage).
4. **Mit dem Code verknüpfen**: Pfade ab Repository-Wurzel in Backticks (`src/engine/combat.ts`), Funktionen/Konstanten mit Namen, Tests nennen.
   Relative Markdown-Links zwischen Dokumenten. Was nicht geprüft werden konnte, als „ungeprüft“ markieren.
5. **Nichts löschen, was nicht gesichert ist.** Veraltetes markieren („veraltet – gültig ist …“) oder nach `docs/archiv/` verschieben.
6. Deutsch, kurze Sätze, Glossar-Begriffe ([entwicklung/konventionen.md](entwicklung/konventionen.md#glossar)).

## Wann was aktualisiert wird

| Änderung | Dokumentation |
|---|---|
| neue UI-Komponente | Abschnitt in [oberflaeche/komponenten.md](oberflaeche/komponenten.md) (Zweck, Aufbau, Zustände, Code-Ort) oder Verweis auf die erweiterte Komponente |
| neuer Knopf-Typ | fachliche Begründung + alle Zustände in [oberflaeche/knoepfe.md](oberflaeche/knoepfe.md); vorher prüfen, ob eine bestehende Variante reicht |
| Farbe, Schrift, Abstand, Radius, Umbruchstelle | Token in `pageStyle`/`themeStyles` (alle vier Designs) **und** [oberflaeche/tokens.md](oberflaeche/tokens.md); Kontrast prüfen |
| neues Interaktionsverhalten (Bestätigung, Laden, Fenster) | [oberflaeche/interaktion.md](oberflaeche/interaktion.md) |
| Architekturänderung (neues Modul, neuer Prozess, neue Abhängigkeit) | [architektur/](architektur/ueberblick.md) prüfen; bei Tragweite ein **ADR** in [entscheidungen/](entscheidungen/README.md) |
| neue Tabelle, neues Datenmodell | [architektur/datenhaltung.md](architektur/datenhaltung.md); Sitzungs-/Geheimnisdaten zusätzlich in die Aufräumliste von `deploy/stable-nach-beta.sh` |
| neue Umgebungsvariable | [entwicklung/konfiguration.md](entwicklung/konfiguration.md) |
| neue Route / Seite | Zeile in [features/README.md](features/README.md); Tutorial-Text in `src/data/tutorialTexts.ts` und Wiki-Link (`PAGE_LINKS` in `src/data/wiki.ts`) |
| geänderte Geschäftsregel (Spielwert, Ablauf) | die Feature-Doku bzw. die Datei unter `docs/design/`/`docs/inhalte/`; Werte als *Vorschlag* oder *Entscheidung* kennzeichnen |
| Entscheidung Wolfgangs | Eintrag in [versionshistorie.md](versionshistorie.md); gilt sie dauerhaft, die Regel in `CLAUDE.md` nachziehen – betrifft sie nur einen Bereich (Oberfläche, neue Inhalte, Deploy, Kalibrierung, Crafting), in der passenden Datei unter `.claude/rules/` (keine Widersprüche dort); bei grundlegender Wirkung ein ADR; offene Frage in [plaene/offene-punkte.md](plaene/offene-punkte.md) schließen |
| Claude-Code-Einrichtung (`.claude/`: Rechte, Hooks, Subagents, Skills, Regeln) | [entwicklung/claude-code.md](entwicklung/claude-code.md); `tests/claudeSetup.test.ts` anpassen |
| Sicherheitsregel | `CLAUDE.md` „Sicherheitsmodell“ (maßgeblich) und [architektur/sicherheit.md](architektur/sicherheit.md) (Verweis) |
| neue Version | `package.json`, Versionsdatei, `CHANGELOG.md` (Spielersprache), technischer Eintrag unten in [versionshistorie.md](versionshistorie.md) |
| neue Doku-Datei | in [README.md](README.md) eintragen |
| Betrieb: `deploy/`, `Dockerfile`, Container, Ports, Umgebungsvariablen, Datenbank-Rollen, neue Tabellen, Branches, Backup | im selben Arbeitsgang die Betriebsdoku im Repository `SpikeX89/WoD-Sourcen` (Stil BHB): `node werkzeuge/doku-erzeugen.mjs <Engine>` laufen lassen (Tabellen, Variablen, Stand, Skripte) und die betroffenen Seiten von Hand nachziehen, dort `CHANGELOG.md` – Regeln in der `CLAUDE.md` dort |
| neue Quelle (PDF, Tabelle) | nur nach `SpikeX89/WoD-Sourcen` (`PDF/<Bereich>/`, `Tabellen/`) und in die Liste `PDF/README.md` dort; **nie** in die Engine (`docs/Source/` steht in `.gitignore`) |

## Vor dem Abschluss prüfen

- Stimmen genannte Dateien, Funktionen und Tests noch? (Suche im Repository.)
- Funktionieren die Links? (Beim Aufbau 0.4.3.6 per Skript geprüft; bei größeren Änderungen wiederholen.)
- Steht dieselbe Regel jetzt an zwei Stellen unterschiedlich? Dann eine Stelle zur Quelle machen, die andere verlinken.
- `npx tsc --noEmit` und `npx vitest run` sind grün (manche Tests lesen Doku-Dateien, z. B. `tests/versionFile.test.ts`).

## Wo neue Dokumente hingehören

| Art | Ordner |
|---|---|
| Wie der Code aufgebaut ist | `architektur/` |
| Wie man am Projekt arbeitet | `entwicklung/` |
| Aussehen und Verhalten der Oberfläche | `oberflaeche/` |
| Grundlegende Entscheidung | `entscheidungen/` (ADR) |
| Spielsystem (Regeln, Mechanik) | `design/kampf/`, `design/items-handwerk/` oder `features/` |
| Inhalte (Dungeons, Quests, Welt) | `inhalte/` |
| Plan, Entscheidungsliste | `plaene/` |
| Betrieb (Kanäle, Container, DB, Deploy, Backup, Runbooks) | Repository `SpikeX89/WoD-Sourcen` |
| Quelldokumente (PDFs, Tabellen) | Repository `SpikeX89/WoD-Sourcen` |
| Prüfbericht | `audits/` |
| Abgleich mit Quellen, Ist-Analyse | `auswertungen/` |
| Veraltetes zur Geschichte | `archiv/` |

---
name: neue-version
description: Neue Version der WoD-Engine anlegen und ausliefern – Versionsnummer, Versionsdatei, CHANGELOG, Versionshistorie, Prüfung, Push auf Arbeitsbranch und main, Betriebsdoku in WoD-Sourcen. Einsetzen, sobald eine Änderung als Version gepusht werden soll.
when_to_use: Wolfgang sagt „pushen“, „neue Version“, „ausliefern“ oder eine Arbeit ist fertig und soll auf main.
---

Version: `0.<Stand>.<Wolfgang>.<Push>`. **Einen Versionssprung macht nur auf ausdrückliches Wort von Wolfgang** (12.11.2026); gewöhnliche Pushes bleiben ohne neue Nummer. Dann zählt nur die letzte Stelle weiter; die zweite und dritte bestimmt Wolfgang.
Auf `modernization` steigt die Version nicht, erst beim Merge nach main (dann +1).

1. **Nummer:** alte Version aus `package.json`, neue = letzte Stelle +1.
2. **package.json und package-lock.json:** `"version"` in `package.json` (Zeile 3) und an beiden Stellen oben in
   `package-lock.json` von Hand ändern. `npm version` geht nicht, vier Stellen sind kein SemVer.
3. **Versionsdatei:** `git mv <alt> <neu>` – die leere Datei im Hauptordner heißt wie die Version.
4. **CHANGELOG.md:** die Zeile `## Unveröffentlicht` oben zu `## <neu> – <TT.MM.JJJJ>` (Datum Wien) machen, sonst neu anlegen; kurze Punkte in Spielersprache, Admin-Punkte mit „(Admin)“.
5. **docs/versionshistorie.md:** unten den technischen Eintrag anhängen: was, warum (Wunsch Wolfgang wörtlich, wenn es einen gibt),
   Funktionen und Dateien, Tests.
6. **Doku:** betroffene Seiten unter `docs/` im selben Arbeitsgang (`docs/dokumentationsregeln.md`).
7. **Prüfen:** Skill `verify`. `tests/versionFile.test.ts` prüft Datei und CHANGELOG.
8. **Commit und Push:** kurze deutsche Commit-Message. Push auf den Arbeitsbranch und auf `main` (Erlaubnis seit 0.4.3.14) – erst
   nach grünem Typecheck, Linter und allen Tests. Danach den CI-Lauf auf GitHub prüfen – solange die GitHub-Prüfung ausgesetzt ist
   (seit 0.4.4.160, Schalter `WOD_CI`), entfällt das.
9. **WoD-Sourcen** (`SpikeX89/WoD-Sourcen`, Arbeitsbranch gleichnamig, immer auch auf `main`):
   - Bei jeder Version: `node werkzeuge/doku-erzeugen.mjs <Pfad zur Engine>` laufen lassen.
   - Hat sich Betriebliches geändert (`deploy/`, `Dockerfile`, Container, Ports, Umgebungsvariablen, Datenbank-Rollen, neue Tabellen,
     Branches, Backup), die Seiten der Betriebsdoku von Hand nachziehen und dort `CHANGELOG.md` ergänzen.
10. **Neuigkeiten** (`/aktuelles`) nur, wenn Wolfgang es ausdrücklich sagt.

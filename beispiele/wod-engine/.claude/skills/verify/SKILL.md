---
name: verify
description: Prüft den Arbeitsstand der WoD-Engine wie die CI – Typecheck, Linter und alle Tests – und meldet das Ergebnis knapp. Vor jedem Commit ausführen; ohne grünes Ergebnis wird nicht committet.
allowed-tools: Bash(node --version) Bash(npx tsc --noEmit) Bash(npm run lint) Bash(npx vitest run) Bash(npx vitest run *)
---

1. `node --version`: erwartet ist Node 26 wie in `.nvmrc` und der CI. Ist es älter, Hinweis geben (in Cloud-Sitzungen stellt der
   SessionStart-Hook `.claude/hooks/session-start.sh` Node 26 bereit).
2. `npx tsc --noEmit`
3. `npm run lint`
4. `npx vitest run` (Zeitgrenze 30 s je Test).
5. Ergebnis in einer Zeile je Schritt: grün oder die erste Fehlermeldung je Fehler mit Datei:Zeile. Bei Rot nicht committen, sondern
   die Ursache beheben und neu prüfen.
6. Haben sich die Zahlen der Testdateien oder Tests geändert, die Stand-Zeile in `CLAUDE.md` und in
   `docs/entwicklung/tests-und-pruefungen.md` nachziehen (dazu `docs/architektur/ueberblick.md` und
   `docs/entwicklung/einrichtung-und-befehle.md`).

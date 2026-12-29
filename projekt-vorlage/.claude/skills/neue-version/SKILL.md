---
name: neue-version
description: Legt eine neue Version an und liefert sie aus – Versionsnummer, Versionsdatei, CHANGELOG, Versionshistorie, Prüfung, Commit und Push. Nur auf ausdrückliches Wort des Auftraggebers.
---

Das Versionsschema steht in `CLAUDE.md` › „Git-Workflow und Versionen“. Nennt der Auftraggeber keine Nummer, frage nach.

1. **Nummer:** `"version"` in `package.json` und an beiden Stellen oben in `package-lock.json` ändern. `npm version` kann nur drei Stellen.
2. **Versionsdatei:** Die leere Datei im Hauptordner mit `git mv <alt> <neu>` umbenennen. Fehlt sie, lege sie neu an.
3. **`CHANGELOG.md`:** `## Unveröffentlicht` wird zu `## <neu> – <TT.MM.JJJJ>`. Darüber kommt ein neues, leeres `## Unveröffentlicht`.
   Schreibe kurze Punkte in Nutzersprache. Punkte zur Verwaltung tragen „(Admin)“.
4. **`docs/versionshistorie.md`:** Technischen Eintrag anhängen: was, warum, Dateien, Tests.
5. **Prüfen:** Skill `verify`. Bei Rot abbrechen.
6. **Commit und Push** nach den Regeln in `CLAUDE.md`. Danach den CI-Lauf prüfen, wenn es einen gibt.

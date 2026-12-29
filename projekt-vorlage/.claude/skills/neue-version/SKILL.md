---
name: neue-version
description: Legt eine neue Version an und liefert sie aus – Versionsnummer, Versionsdatei, CHANGELOG, Versionshistorie, Prüfung, Commit und Push. Nur auf ausdrückliches Wort des Auftraggebers.
---

Das Versionsschema steht in `CLAUDE.md` › „Git-Workflow und Versionen“. Nennt der Auftraggeber keine Nummer, frage nach.

1. **Nummer:** `npm version <neu> --no-git-tag-version` ändert `package.json` und `package-lock.json`. Bei anderem Stack die Versionsangabe des Projekts ändern.
2. **Versionsdatei:** Die leere Datei im Hauptordner mit `git mv <alt> <neu>` umbenennen. Fehlt sie, lege sie neu an.
3. **`CHANGELOG.md`:** `## Unveröffentlicht` wird zu `## <neu> – <TT.MM.JJJJ>`. Darüber kommt ein neues, leeres `## Unveröffentlicht`.
   Schreibe kurze Punkte in Nutzersprache. Punkte zur Verwaltung tragen „(Admin)“.
4. **`docs/versionshistorie.md`:** Technischen Eintrag anhängen: was, warum, Dateien, Tests.
5. **Prüfen:** Skill `verify`. Bei Rot abbrechen.
6. **Commit und Push** nach den Regeln in `CLAUDE.md`. Danach den CI-Lauf prüfen, wenn es einen gibt.

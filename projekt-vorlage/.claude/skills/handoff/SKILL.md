---
name: handoff
description: Übergabe für die nächste Sitzung schreiben – handoff.md im Projekt-Root neu anlegen oder überschreiben (nie anhängen) mit festen Abschnitten. Einsetzen bei „wrap up“, „Übergabe“, „Feierabend“ oder wenn der Kontext knapp wird.
---

`handoff.md` im Projekt-Root komplett neu schreiben, nie anhängen. Knappe Stichpunkte, keine Fließtexte, keine Secrets. Genau diese
Abschnitte in dieser Reihenfolge:

```markdown
## Goal
## Status
## Files in progress
## Failed attempts
## Environment state
## Next step
## Open questions
```

- **Goal:** Auftrag in einem Satz, mit dem Wortlaut des Auftraggebers, wo es zählt.
- **Status:** erledigt mit Commit-Hash, offen, Stand der CI.
- **Files in progress:** Dateien mit nicht committeten Änderungen (`git status --short`), je Datei ein Halbsatz.
- **Failed attempts:** was nicht ging und warum, damit es niemand wiederholt.
- **Environment state:** Branch, Node-Version, laufende Prozesse oder Test-Datenbanken, gesperrte Hosts.
- **Next step:** der eine nächste Schritt, so konkret, dass er ohne Rückfrage startet.
- **Open questions:** Fragen an den Auftraggeber, die eine Entscheidung brauchen.

# .claude/

Einrichtung für Claude Code. Aufbau, Rechte, Hooks, Agents und Skills: `claude-code-standards`, Datei `standards/08-claude-code-einrichtung.md`.

| Ordner | Inhalt |
|---|---|
| `agents/` | ein Agent je Datei |
| `hooks/` | `guard.mjs`, `redact.mjs`, `lint-after-edit.mjs`, `stop-check.mjs`, `session-start.sh` |
| `rules/` | Regeln für einen Bereich, laden sich beim Lesen passender Dateien |
| `skills/` | `verify`, `neue-version`, `abhaengigkeit-aktualisieren`, `handoff`, `modern-web-standards` |

Dazu `settings.json` (Rechte und Hooks). Löschen, sobald die Einrichtung steht.

# .claude/

Einrichtung für Claude Code. Die Hooks brauchen Node ab Version 22, auch in Projekten mit anderer Sprache.

| Pfad | Inhalt |
|---|---|
| `settings.json` | Rechte (erlauben, fragen, sperren) und Anmeldung der Hooks. Die `npm`- und `npx`-Zeilen bei anderem Stack ersetzen. |
| `hooks/config.json` | Alle Projektwerte der Hooks. Nur diese Datei anpassen. |
| `hooks/guard.mjs` | Sperrt Secrets und Überschreiben von `main`. Fragt bei zerstörenden und ausliefernden Befehlen. |
| `hooks/redact.mjs` | Schwärzt Secrets in der Ausgabe von Befehlen. |
| `hooks/lint-after-edit.mjs` | Prüft geänderte Dateien mit ESLint und Shell-Skripte mit `bash -n`. |
| `hooks/stop-check.mjs` | Meldet am Ende eines Zugs Quelltext ohne Test, höchstens einmal. |
| `hooks/session-start.sh` | Nur in der Cloud: Push-Schutz, feste Node-Version, Abhängigkeiten. |
| `agents/` | `security-reviewer` und `architektur-pruefer`. Elf weitere zum Kopieren: `claude-code-standards`, Ordner `agenten/`. |
| `skills/` | `verify`, `spezifikation`, `fehler-beheben`, `regeln-pflegen`, `vor-veroeffentlichung`, `neue-version`, `abhaengigkeit-aktualisieren`, `handoff` |
| `rules/` | Regeln für einen Bereich. Jede Datei braucht `paths:` im Kopf, sonst lädt Claude sie in jeder Sitzung. |
| `tests/` | Prüft diese Einrichtung: `node --test .claude/tests/einrichtung.test.mjs` |

## Felder in `hooks/config.json`

| Feld | Bedeutung |
|---|---|
| `node` | Version und Prüfsummen für Cloud-Sitzungen. Muss zu `.nvmrc` und `Dockerfile` passen. |
| `guard.secretPaths` | Zusätzliche gesperrte Pfade als reguläre Ausdrücke, in Kleinbuchstaben. |
| `guard.deployScripts` | Skripte, vor denen der Wächter fragt. |
| `guard.askCommands` | Weitere Befehle mit Rückfrage: `{ "pattern": "…", "reason": "…" }` |
| `guard.agentWriteScopes` | Schreibbereich je Agent: `dirs`, `files`, `exts`, `denyFiles`, `tmp`, `hint` |
| `lint.files` | Dateien, die ESLint nach einer Änderung prüft. |
| `stop` | Ordner für Quelltext und Tests; `translationCheck` ist ein Befehl als Liste oder `null`. |

## Grenze des Schutzes

Der Wächter prüft den Text eines Befehls. Ein Skript, das selbst eine Secret-Datei öffnet, erkennt er nicht. Lege echte Secrets nicht in den
Projektordner. Nutze zusätzlich die Sandbox von Claude Code oder einen Container.

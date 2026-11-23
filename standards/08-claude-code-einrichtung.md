# 08 Claude-Code-Einrichtung (`.claude/`)

Lauffähige Vorlage: `beispiele/wod-engine/.claude/` und `beispiele/wod-engine/docs/claude-code.md`. Dateinamen und Muster in `settings.json` zuerst dort nachlesen, dann anpassen.

## Aufbau

```
.claude/
  settings.json     Rechte (allow / ask / deny) und Hooks
  hooks/            guard.mjs, redact.mjs, lint-after-edit.mjs, stop-check.mjs, session-start.sh
  agents/           ein Agent je Datei (Name, Beschreibung, Werkzeuge, Modell)
  skills/           verify, neue-version, abhaengigkeit-aktualisieren, handoff, modern-web-standards
  rules/            Regeln für einen Bereich, laden sich beim Lesen passender Dateien (`paths:`)
.githooks/pre-push  sperrt Force-Push und Löschen von main
```

Ein Test (`tests/claudeSetup.test.ts`) prüft die Einrichtung: Hooks, Rechte, Schreibbereiche der Agents.

## Rechte in `settings.json`

- **allow** (ohne Rückfrage): Typecheck, Linter, Tests, `npm ci`, `npm audit`, `npm ls/view/outdated`, `bash -n`, Versionsabfragen, `git add/commit/push/merge/fetch/pull`, GitHub-Werkzeuge.
- **ask** (fragt immer): `git rebase`, `reset --hard`, `clean`, `filter-branch`, `branch -D`, `stash drop`, rekursives Löschen, `docker`, `ssh/scp/rsync`,
  Deploy-Skripte, `npm install/uninstall/update/publish`, `psql`, `dropdb`, `pg_restore`, Admin-Terminal-Befehle.
- **deny** (nie lesen): `.env*`, `secrets/**`, Schlüssel- und Zertifikatsdateien (`*.pem`, `*.key`, `*.p12`, `*.jks`, `*.keystore`, `id_*`),
  `google-services.json`, `.npmrc`, `.netrc`, `.git-credentials`, `.pgpass`, Dateien mit „password/passwort/secret/token“ im Namen,
  `~/.ssh`, `~/.aws`, `~/.config/gh`, `~/.docker/config.json`, `~/.kube`, `~/.claude/.credentials.json`.
- `disableBypassPermissionsMode: "disable"`, `enableAllProjectMcpServers: false`.

## Hooks

| Hook | Ereignis | Aufgabe |
|---|---|---|
| `guard.mjs` | vor Bash, Edit, Write | Sperrt Zugriffe auf Secrets, fragt bei zerstörenden oder ausliefernden Befehlen. Zerlegt Befehle (Ketten, Pipes, `$(…)`, `bash -c`) und erkennt Umwege wie `git -C ../x push` oder `sudo rm -r`. Erzwingt Schreibbereiche der Agents. Stürzt er ab, blockiert der Aufruf (`onFailure: "block"`). |
| `redact.mjs` | nach Bash | Schwärzt private Schlüssel, Token-Formate, Zugangsdaten in URLs, Authorization-Köpfe und `PASSWORD=…` in der Ausgabe. |
| `lint-after-edit.mjs` | nach Edit, Write | Linter für die geänderte Datei im Hintergrund (`asyncRewake`); Fehler wecken Claude. Shell-Dateien: Zeilenenden und `bash -n`. Kein Formatter, wenn Tests Textstücke suchen. |
| `stop-check.mjs` | Zugende | Meldet Quelltext ohne Test und fehlende Übersetzungen, höchstens einmal je Zug. |
| `session-start.sh` | Sitzungsstart | Nur Cloud: feste Node-Version mit geprüfter SHA-256 und `npm ci`, wenn `node_modules` fehlt oder die Lockdatei sich änderte. Schlägt etwas fehl, läuft die Sitzung weiter. |

Regeln für Hooks: nur Node-Bordmittel, lauffähig in der ältesten genutzten Node-Version, keine Netzzugriffe außer dem festen Download, nie Secrets lesen.

## Agents (Dateien in `.claude/agents/`)

`manager`, `leser`, `handwerker`, `uebersetzer`, `messer`, `doku-pfleger`, `inhalt-schreiber`, `test-writer`, `security-reviewer`,
`architektur-pruefer`. Kopfzeilen: `name`, `description` (wann einsetzen), `tools` (so wenig wie möglich), `model`. Nur lesende Agents
bekommen keine Edit-/Write-Werkzeuge. Tabelle und Regeln: siehe 06.

## Skills (`.claude/skills/<name>/SKILL.md`)

| Skill | Aufgabe |
|---|---|
| `verify` | Node-Version prüfen, Typecheck, Linter, Tests; Ergebnis eine Zeile je Schritt; Zahlen der Tests in der Doku nachziehen. |
| `neue-version` | Versionssprung Schritt für Schritt (Nummer, Versionsdatei, Änderungsprotokoll, Historie, Doku, Prüfung, Push, Betriebsdoku). Nur auf Wort des Auftraggebers. |
| `abhaengigkeit-aktualisieren` | Paket, Node, Image oder Action sicher aktualisieren: Release mindestens 14 Tage alt, Quellen geprüft, Lockfile reproduzierbar. |
| `handoff` | Übergabe `handoff.md` für die nächste Sitzung; immer neu schreiben, nie anhängen. |
| `modern-web-standards` | Nur prüfen: Sicherheitsköpfe, Barrierefreiheit, Handy, Bewegung, Formulare, Bilder, Zwischenspeicher. Ändert nichts. |

## Regeldateien (`.claude/rules/`)

Eine Datei je Bereich mit `paths:` im Kopf; Claude lädt sie, sobald eine passende Datei gelesen oder geändert wird. Wer Dateien nur per
Skript ändert, liest die Regeldatei vorher selbst. Neue Regeln für nur einen Bereich kommen dorthin, nicht in `CLAUDE.md`.
Beispiele: `oberflaeche.md`, `neue-inhalte.md`, `deploy-betrieb.md`, `balance.md`, `agenten.md`.

## Git-Schutz für `main`

GitHub schützt `main` ohne bezahlten Plan nicht. Darum sperren zwei Stellen: `guard.mjs` (Force-Push, `--mirror`, `--prune`, Löschen von `main`)
und `.githooks/pre-push` (`git config core.hooksPath .githooks`). Fehler auf `main` werden mit einem neuen Commit behoben.

## Cloud-Sitzungen

- Der Container ist flüchtig: Arbeit gehört in Commits auf den vorgegebenen Arbeitsbranch (und nach Regel auf `main`).
- Kein `gh`; GitHub-Werkzeuge der Sitzung nutzen. Keine Pull-Requests ohne Auftrag.
- Netzwerk nur über die Regeln der Umgebung. Bei gesperrtem Host nicht umgehen, sondern melden.

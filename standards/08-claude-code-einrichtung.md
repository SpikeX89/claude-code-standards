# 08 Claude-Code-Einrichtung (`.claude/`)

Beschreibt die Einrichtung, die jedes Projekt bekommt. Die fertigen Dateien liegen in `projekt-vorlage/.claude/`. Projektwerte stehen nur in
`.claude/hooks/config.json`; die Felder erklärt `.claude/README.md`.

## Aufbau

```
.claude/
  settings.json     Rechte (allow / ask / deny) und Hooks
  hooks/            guard.mjs, redact.mjs, lint-after-edit.mjs, stop-check.mjs, session-start.sh;
                    config.json (Projektwerte), konfiguration.mjs (liest sie)
  agents/           security-reviewer, architektur-pruefer; weitere nach Bedarf
  skills/           verify, spezifikation, fehler-beheben, regeln-pflegen,
                    vor-veroeffentlichung,
                    neue-version, abhaengigkeit-aktualisieren, handoff
  rules/            Regeln für einen Bereich, laden sich beim Lesen passender Dateien (`paths:`)
  tests/            einrichtung.test.mjs
.githooks/pre-push  sperrt Force-Push und Löschen von main
```

Der Test `node --test .claude/tests/einrichtung.test.mjs` prüft die Einrichtung: Hooks, Rechte, Schreibbereiche der Agents, Push-Schutz.
Hooks und Test brauchen Node ab Version 22, auch in Projekten mit anderer Sprache.

## Rechte in `settings.json`

- **allow** (ohne Rückfrage): Typecheck, Linter, Tests, `npm ci`, `npm audit`, `npm ls/view/outdated`, `bash -n`, Versionsabfragen, `git add/commit/push/merge/fetch/pull`, GitHub-Werkzeuge.
- **ask** (fragt immer): `git rebase`, `reset --hard`, `clean`, `filter-branch`, `branch -D`, `stash drop`, rekursives Löschen, `docker`, `ssh/scp/rsync`,
  Deploy-Skripte, `npm install/uninstall/update/publish`, `psql`, `dropdb`, `pg_restore`. Weitere Befehle: `askCommands` in `config.json`.
- **deny** (nie lesen): `.env*`, `secrets/**`, Schlüssel- und Zertifikatsdateien (`*.pem`, `*.key`, `*.p12`, `*.jks`, `*.keystore`, `id_*`),
  `google-services.json`, `.npmrc`, `.netrc`, `.git-credentials`, `.pgpass`, Dateien mit „password/passwort/secret/token“ im Namen,
  `~/.ssh`, `~/.aws`, `~/.config/gh`, `~/.docker/config.json`, `~/.kube`, `~/.claude/.credentials.json`.
- `disableBypassPermissionsMode: "disable"`, `enableAllProjectMcpServers: false`.

## Hooks

| Hook | Ereignis | Aufgabe |
|---|---|---|
| `guard.mjs` | vor Bash, Edit, Write | Sperrt Zugriffe auf Secrets, fragt bei zerstörenden oder ausliefernden Befehlen. Zerlegt Befehle (Ketten, Pipes, `$(…)`, `bash -c`) und erkennt Umwege wie `git -C ../x push` oder `sudo rm -r`. Erzwingt Schreibbereiche der Agents. Stürzt er ab, blockiert der Aufruf (`onFailure: "block"`). Ist `config.json` kaputt, fragt er immer nach. Ein Skript, das selbst eine Secret-Datei öffnet, erkennt er nicht: dafür Sandbox oder Container nutzen. |
| `redact.mjs` | nach Bash | Schwärzt private Schlüssel, Token-Formate, Zugangsdaten in URLs, Authorization-Köpfe und `PASSWORD=…` in der Ausgabe. |
| `lint-after-edit.mjs` | nach Edit, Write | Linter für die geänderte Datei im Hintergrund (`asyncRewake`); Fehler wecken Claude. Shell-Dateien: Zeilenenden und `bash -n`. Ohne installiertes ESLint still. |
| `stop-check.mjs` | Zugende | Meldet Quelltext ohne Test, höchstens einmal je Zug. Fehlende Übersetzungen nur, wenn `translationCheck` gesetzt ist. |
| `session-start.sh` | Sitzungsstart | Nur Cloud: Push-Schutz. Mit `package.json` auch feste Node-Version mit geprüfter SHA-256 und `npm ci`, wenn `node_modules` fehlt oder die Lockdatei sich änderte. Schlägt etwas fehl, läuft die Sitzung weiter. |

Regeln für Hooks: nur Node-Bordmittel, lauffähig in der ältesten genutzten Node-Version, keine Netzzugriffe außer dem festen Download, nie Secrets lesen.

## Agents (Dateien in `.claude/agents/`)

Fertig in der Vorlage: `security-reviewer` und `architektur-pruefer`. Elf weitere liegen zum Kopieren in `agenten/`. Kopfzeilen: `name`, `description` (wann einsetzen), `tools` (so wenig wie möglich), `model`. Nur lesende Agents
bekommen keine Edit-/Write-Werkzeuge. Tabelle und Regeln: siehe 06.

## Skills (`.claude/skills/<name>/SKILL.md`)

| Skill | Aufgabe |
|---|---|
| `verify` | Befehle aus `CLAUDE.md` ausführen (Typecheck, Linter, Tests), bei Änderungen an `.claude/` auch deren Test; Ergebnis eine Zeile je Schritt; Zahlen der Tests in der Doku nachziehen. |
| `spezifikation` | Größere Aufgabe vor dem Bau klären: Fragen, prüfbare Kriterien, Freigabe, Bau in Schritten. |
| `fehler-beheben` | Fehler mit rotem Test nachstellen, Ursache belegen, beheben, grünen Test zeigen. |
| `regeln-pflegen` | Regeln prüfen, kürzen oder in Tests und Hooks verlagern. Ändert erst nach Freigabe. |
| `vor-veroeffentlichung` | Projekt vor dem Release prüfen: Sicherheit, Verhalten, Gerätetest. Ändert nichts. |
| `neue-version` | Versionssprung Schritt für Schritt (Nummer, Versionsdatei, Änderungsprotokoll, Historie, Doku, Prüfung, Push, Betriebsdoku). Nur auf Wort des Auftraggebers. |
| `abhaengigkeit-aktualisieren` | Paket, Node, Image oder Action sicher aktualisieren: Release mindestens 14 Tage alt, Quellen geprüft, Lockfile reproduzierbar. |
| `handoff` | Übergabe `handoff.md` für die nächste Sitzung; immer neu schreiben, nie anhängen. |

## Regeldateien (`.claude/rules/`)

Eine Datei je Bereich mit `paths:` im Kopf; Claude lädt sie, sobald eine passende Datei gelesen oder geändert wird. Wer Dateien nur per
Skript ändert, liest die Regeldatei vorher selbst. Neue Regeln für nur einen Bereich kommen dorthin, nicht in `CLAUDE.md`.
Eine Regeldatei ohne `paths:` lädt Claude in jeder Sitzung. Profile bringen ihre Regeldatei mit (`profile/README.md`).
Typische eigene Dateien eines Projekts: `neue-inhalte.md`, `deploy-betrieb.md`.

## Git-Schutz für `main`

GitHub schützt `main` ohne bezahlten Plan nicht. Darum sperren zwei Stellen: `guard.mjs` (Force-Push, `--mirror`, `--prune`, Löschen von `main`)
und `.githooks/pre-push` (`git config core.hooksPath .githooks`). Fehler auf `main` werden mit einem neuen Commit behoben.

## Cloud-Sitzungen

- Der Container ist flüchtig: Arbeit gehört in Commits auf den vorgegebenen Arbeitsbranch (in Solo-Projekten auch auf `main`).
- Kein `gh`; GitHub-Werkzeuge der Sitzung nutzen. Pull-Requests nach den Git-Regeln (siehe 02).
- Netzwerk nur über die Regeln der Umgebung. Bei gesperrtem Host nicht umgehen, sondern melden.

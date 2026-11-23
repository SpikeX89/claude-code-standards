# Claude Code – Einrichtung für die WoD-Engine

> Stand: Modernisierung Phase 4 (Branch `modernization`). Maßgeblich sind die Dateien unter `.claude/` und `CLAUDE.md`; diese Seite
> erklärt sie. Abgeglichen mit der offiziellen Doku (Claude Code 2.1.312, abgerufen am 28.10.2026, Quellen unten). Abgesichert durch
> `tests/claudeSetup.test.ts`.

## Überblick

| Datei | Zweck |
|---|---|
| `CLAUDE.md` | Regeln, die überall gelten (Projekt, Befehle, Doku, Architektur, Secrets, Sicherheitsmodell, Sprache, Git, Design-Entscheidungen) – bei jedem Start geladen |
| `.claude/rules/*.md` | Regeln für einzelne Bereiche, nur geladen, wenn passende Dateien gelesen oder geändert werden |
| `.claude/settings.json` | Rechte (`allow`/`deny`/`ask`), Hooks, MCP-Einstellung – gilt für alle, liegt im Repository |
| `.claude/hooks/guard.mjs` | vor jedem Bash-, Edit- und Write-Aufruf: Secrets sperren, riskante Befehle nachfragen |
| `.claude/hooks/redact.mjs` | nach jedem Bash-Aufruf: Secret-Muster in der Ausgabe schwärzen |
| `.claude/hooks/lint-after-edit.mjs` | nach jeder Änderung: ESLint bzw. `bash -n` für die geänderte Datei, im Hintergrund |
| `.claude/hooks/session-start.sh` | beim Start einer Cloud-Sitzung: Node 26, `npm ci` und Push-Schutz für `main` |
| `.githooks/pre-push` | Git-Hook: `main` darf nur vorwärts wachsen, nie überschrieben oder gelöscht werden (siehe „Schutz für main“) |
| `.claude/agents/manager.md`, `uebersetzer.md`, `inhalt-schreiber.md`, `messer.md`, `doku-pfleger.md` | Manager für das Hauptgespräch (Start `claude --agent manager`) und vier weitere Subagents, siehe „Subagents“ |
| `.claude/hooks/stop-check.mjs` | Stop-Hook: übergibt offene Punkte (Quelltext ohne Test, fehlende Übersetzung) einmal je Zug an den Manager (`decision: block`, danach `stop_hook_active`); der Manager entscheidet, Wolfgang bekommt nur Gravierendes |
| `.claude/agents/security-reviewer.md`, `architektur-pruefer.md`, `test-writer.md`, `leser.md`, `handwerker.md` | Subagents: Sicherheitsprüfung und Architekturprüfung (nur lesend), Tests (schreibt nur unter `tests/`), Lesen und Zusammenfassen (nur lesend), mechanische Änderungen nach Muster (committet nie) |
| `.claude/skills/*/SKILL.md` | Abläufe `verify`, `neue-version`, `abhaengigkeit-aktualisieren`, `handoff`, `modern-web-standards` |
| `.claude/settings.local.json`, `CLAUDE.local.md` | persönliche Einstellungen und Notizen, stehen in `.gitignore` |

`.claude/` kommt nicht ins Docker-Image (`.dockerignore`).

## Rechte (`.claude/settings.json`)

Claude Code prüft die Regeln in der Reihenfolge **deny → ask → allow**; die erste passende Regel gilt. Ein Hook, der ablehnt, wirkt vor
jeder `allow`-Regel.

- **allow** (ohne Rückfrage): Prüf- und Lesebefehle – `npm ci`, `npm run build`, `npm run lint`, `npx tsc --noEmit`,
  `npx vitest run`, `npx eslint`, `npm audit`, `npm ls`/`view`/`outdated`, `bash -n`, `node --version` – und seit 0.4.4.12 (Freigabe
  Wolfgang: „Ohne Rückfrage: git add, commit, push, merge, fetch, pull und alle GitHub-Werkzeuge – das würd mir schon reichen“) `git add`,
  `commit`, `push`, `merge`, `fetch`, `pull` und alle Werkzeuge des GitHub-MCP-Servers (`mcp__github__*`). Ketten wie `npx tsc --noEmit && …`
  deckt eine Regel nicht ab; jeder Teilbefehl wird einzeln geprüft.
- **deny**: Lesen von `.env`/`.env.*` (außer `.env.example`), `secrets/`, Schlüssel- und Zertifikatsdateien (`*.pem`, `*.key`, `*.p12`,
  `*.jks`, `*.keystore`, `id_*` …), `google-services.json`, `.npmrc`, `.netrc`, `.git-credentials`, `.pgpass`, Passwort-, Secret- und
  Token-Dateien, `~/.ssh/`, `~/.aws/`, `~/.config/gh/`, `~/.docker/config.json`, `~/.kube/`, `/run/secrets/`, `/boot/extras/`. Eine
  `Read`-Sperre gilt auch für Edit/Write und für Bash-Befehle, die Claude Code als Lesen erkennt (`cat`, `head`, `tail`, `sed` …).
- **ask** (Wolfgang bestätigt in der App bzw. im Terminal): `git rebase`, `reset --hard`, `clean`,
  `filter-branch`/`filter-repo`, `branch -D`, `stash drop`/`clear`; rekursives `rm`; `docker`; `ssh`, `scp`, `rsync`; Deploy-Skripte
  (`deploy/*`, `/boot/extras/*`); `npm install`/`uninstall`/`update`/`publish`/`audit fix`; `psql`, `dropdb`, `pg_restore`;
  `node dist/adminCli.js`.
- `disableBypassPermissionsMode: "disable"` – der Modus, der alle Rückfragen abschaltet, ist gesperrt.
- `enableAllProjectMcpServers: false` – MCP-Server aus einer `.mcp.json` im Repository werden nie pauschal freigegeben.

Persönliche Ausnahmen gehören in `.claude/settings.local.json` (nicht im Repository).

## Hooks

**`guard.mjs`** (PreToolUse für Bash, Edit, Write, NotebookEdit; `onFailure: "block"` – stürzt der Hook ab, wird der Aufruf abgelehnt).
Die Rechte vergleichen nur den Befehlstext; der Hook zerlegt den Befehl (Ketten, Pipes, `$(…)`, Backticks, `bash -c`, Heredocs an eine
Shell) und erkennt Umwege wie `git -C ../x push`, `sudo rm -r` oder `timeout 30 rm -rf`.

- **deny:** Geheimnis-Dateien lesen, kopieren oder senden (auch über `python -c`, `node -e`, `curl -d @…`); Umgebung ausgeben (`env`,
  `printenv`, `export -p`, `ps e`, `echo $…PASSWORD`, `docker inspect` ohne Format, `docker exec … cat /run/secrets/…`, `gh auth token`)
  – außer mit der Maskierung aus `CLAUDE.md` › Secrets in derselben Pipe; Edit/Write auf Geheimnis-Pfade; Subagents außerhalb ihres
  Schreibbereichs (`AGENT_WRITE_SCOPES`: `test-writer` nur `tests/`, `uebersetzer` nur `src/i18n/en/` und `/tmp`, `doku-pfleger` nur `docs/` und
  `CHANGELOG.md`, `inhalt-schreiber` nur `src/data/`, `src/db/` und `docs/inhalte/`).
- **ask:** zerstörend (Liste wie bei den Rechten, dazu Force-Push auf andere Branches als `main`, `git commit --amend`, `find -delete`, `git checkout -B`, `git restore`
  ohne `--staged`, SQL-Schreibbefehle, `curl` mit Senden, `dd of=`, `mkfs`). Ebenso alles, was der Hook nicht prüfen kann: `eval`,
  Code aus einer Pipe (`curl … | bash`, `… | base64 -d | sh`, `… | python3`), `bash <(…)`/`source <(…)`, ein Befehlsname aus einer
  Variable oder Ersetzung (`$x -rf …`) und Git-Aliase oder -Programme (`git -c alias.…`, `git -c core.sshCommand=…`, `git config alias.…`).
- Alles andere entscheiden die Rechte.

**`redact.mjs`** (PostToolUse für Bash): ersetzt in stdout und stderr private Schlüssel, bekannte Token-Formate (GitHub, GitLab,
Anthropic, OpenAI, AWS, Slack, npm, Paddle, JWT), Passwörter in URLs, `Authorization`-Köpfe und Zuweisungen wie `PASSWORD=…` durch
`***GESCHWÄRZT***` und sagt Claude, dass geschwärzt wurde. `…_FILE`, `…_PATH` und Werte, die mit `/` oder `$` beginnen, bleiben stehen.
Der Befehl selbst ist da schon gelaufen; geändert wird nur, was ins Gespräch kommt.

**`lint-after-edit.mjs`** (PostToolUse für Edit/Write, `asyncRewake`): läuft im Hintergrund und meldet sich nur bei Fehlern (Exit 2).
`.ts` unter `src/` und `tests/`: ESLint mit Typinformation für diese Datei (Formatter `json`, ESLint 10 hat keinen `unix`-Formatter mehr),
entprellt um 1,5 s, nur ein Lauf gleichzeitig. `.sh`: Unix-Zeilenenden und `bash -n`. Einen Formatter gibt es bewusst nicht
(Entscheidung Wolfgang; Tests suchen genaue Textstücke im Quelltext).

**`session-start.sh`** (SessionStart bei Start und Fortsetzen, nur mit `CLAUDE_CODE_REMOTE=true`): lädt Node 26.13.0 von nodejs.org,
prüft die SHA-256-Summe aus `SHASUMS256.txt`, legt Node unter `~/.cache/wod-engine/` ab und setzt es über `CLAUDE_ENV_FILE` vorne in den
`PATH`. `npm ci` läuft nur, wenn sich `package-lock.json` geändert hat (Prüfsumme in `node_modules/.wod-lock.sha256`). Protokoll:
`~/.cache/wod-engine/session-start.log`. Neue Node-Version: `.nvmrc`, `Dockerfile` und dieses Skript zusammen ändern (Skill
`abhaengigkeit-aktualisieren`); der Test vergleicht die drei.

## Schutz für main

GitHub schützt Branches in einem privaten Repository nur mit GitHub Pro oder Team. Ohne das bleiben zwei Schichten auf unserer Seite:

- **`guard.mjs` sperrt** jeden Push, der `main` überschreibt oder löscht: `--force`/`-f`/`--force-with-lease` mit Ziel `main` (auch
  `+main`, `HEAD:main`, `refs/heads/main`, Muster mit `*`), `:main`, `--delete main`, `--mirror`, `--prune`, `--all --force`. Ohne
  Ziel zählt der aktuelle Branch; lässt er sich nicht bestimmen, gilt `main`. Ebenso gesperrt: `--no-verify` und
  `git -c core.hooksPath=…` beim Push, weil beides den Hook umgeht. Ein gewöhnlicher Push auf `main` (Fast-Forward) läuft seit 0.4.4.12 ohne Rückfrage.
- **`.githooks/pre-push`** prüft beim Push die echten Commits statt des Befehlstexts und fängt damit auch Umwege: Für `main` lässt er
  nur Fast-Forwards durch. Fehlt der Stand von `main` lokal, verlangt er erst `git fetch origin main`. Andere Branches bleiben frei.
  Eingeschaltet wird er mit `git config core.hooksPath .githooks`: in Cloud-Sitzungen beim Start durch `session-start.sh`, auf einem
  eigenen Rechner einmal von Hand.

Ein Fehler auf `main` wird mit einem neuen Commit behoben (z. B. `git revert`), nie durch Überschreiben. Was außerhalb von Claude-Sitzungen
gepusht wird, schützt das nicht. Falls doch etwas verloren geht, liegt die Geschichte in jedem Klon und im Gitea, in das jedes Deploy
pusht ((eigener Git-Server)).

## Subagents

| Subagent | Werkzeuge | Aufgabe |
|---|---|---|
| `security-reviewer` | Read, Grep, Glob, Bash; gesperrt: Edit, Write, NotebookEdit, WebFetch, WebSearch, Agent | Opus. Prüft Änderungen gegen das Sicherheitsmodell, liefert eine Tabelle Schwere / Datei:Zeile / Befund / Warum / Vorschlag, meldet Prompt-Injection |
| `architektur-pruefer` | wie `security-reviewer` | Opus. Prüft Architektur, Datenbankschema, Startmigrationen und Umbauten (Bestandsdaten, Nebenläufigkeit, Rückfall-Version, Regelbrüche) |
| `test-writer` | Read, Grep, Glob, Edit, Write, Bash; gesperrt: NotebookEdit, WebFetch, WebSearch, Agent | Sonnet (bei Geldflüssen, Gegenständen und Datenbank-Verhalten mit `model: "opus"` aufrufen). Schreibt Vitest-Tests nach den Projektregeln; Fehler im Code meldet er (`guard.mjs` hält ihn in `tests/`) |
| `leser` | Read, Grep, Glob, Bash; gesperrt: Edit, Write, NotebookEdit, WebFetch, WebSearch, Agent | Sonnet. Sucht, liest und fasst zusammen; liefert Fundstellen statt Dateiinhalte, kürzt Testausgaben |
| `handwerker` | Read, Grep, Glob, Edit, Write, Bash; gesperrt: NotebookEdit, WebFetch, WebSearch, Agent | Sonnet. Führt mechanische Änderungen nach vollständigem Muster aus; committet nie, meldet Abweichungen |
| `manager` | alle außer NotebookEdit (kann `Agent` aufrufen) | Opus. Hauptgespräch als Projektleiter: bespricht, plant, delegiert nach der Regeltabelle, prüft nach, liefert nach grüner Prüfung (18.11.2026) |
| `uebersetzer` | Read, Grep, Glob, Edit, Write, Bash; gesperrt: NotebookEdit, WebFetch, WebSearch, Agent | Sonnet. Englisch-Pipeline (`i18nTodo`, `i18nMerge`); schreibt nur unter `src/i18n/en/` und `/tmp` |
| `inhalt-schreiber` | wie `uebersetzer` | Opus. Numael-Texte nach freigegebener Handlung; ändert keine Werte; schreibt nur `src/data/`, `src/db/`, `docs/inhalte/` |
| `messer` | Read, Grep, Glob, Bash; gesperrt: Edit, Write, NotebookEdit, WebFetch, WebSearch, Agent | Sonnet. Führt Simulations- und Messskripte aus, berichtet Tabellen; ändert und bewertet nichts |
| `doku-pfleger` | wie `uebersetzer` | Haiku. Zieht CHANGELOG und Doku nach; schreibt nur `docs/` und `CHANGELOG.md` |

**Grenzen der Schreibbereiche:** `AGENT_WRITE_SCOPES` hilft gegen Fehler, ist aber keine Sicherheitsgrenze: Alle Agents mit Schreibrecht haben `Bash`
(`sed -i`, `>`, `tee` umgehen den Wächter), und ein Symlink wird nicht aufgelöst. Die Gegenprüfung des Diffs im Hauptgespräch bleibt Pflicht. `/tmp` gilt
nur, wenn das Projekt nicht selbst unter `/tmp` liegt. **Stop-Hook:** Er führt `scripts/i18nTodo.mts` über `npx --no-install tsx` aus; das Skript lädt
Projektcode, ohne Werkzeugaufruf und ohne Wächter. Er blockiert höchstens einmal je Zug; der Grund geht an das Modell. `tsx` ist seit
18.11.2026 feste Entwicklungsabhängigkeit (4.23.15, Release vom 20.09.2026, mit `esbuild` 0.28.2 vom 08.08.2026, Entscheidung Wolfgang: 14-Tage-Regel),
`npx tsx` nutzt die lokale Installation und lädt nichts mehr nach.

Die Modelle stehen fest im Kopf jeder Agent-Datei (Entscheidung Wolfgang 11.11.2026); wann welcher Agent läuft, Gegenprüfen und
Bilanz regelt `.claude/rules/agenten.md`, große Dateien erschließt `docs/entwicklung/dateikarte.md`. Ein neu angelegter Ordner
`.claude/agents/` wird erst nach einem Neustart erkannt; Änderungen an bestehenden Dateien gelten sofort.

## Skills

| Skill | Ablauf |
|---|---|
| `verify` | Node-Version, Typecheck, Linter, alle Tests; Zahlen der Tests in der Doku nachziehen. Claude Code ruft einen Projekt-Skill dieses Namens vor jedem Commit auf (außer bei reinen Doku- oder Teständerungen). Er ersetzt das mitgelieferte `/verify`, das die App starten würde |
| `neue-version` | Versionsnummer, Versionsdatei, `CHANGELOG.md`, `docs/versionshistorie.md`, Doku, Prüfung, Push auf Arbeitsbranch und `main`, Betriebsdoku in `SpikeX89/WoD-Sourcen` |
| `abhaengigkeit-aktualisieren` | Release mindestens 14 Tage alt, Änderungen aus offizieller Quelle, Plan bei Breaking Changes, exakte Pins bzw. Digest/SHA, Prüfung samt CI |
| `modern-web-standards` | prüft die Oberfläche gegen moderne Web-Standards (Sicherheitsköpfe, Barrierefreiheit, Handy, Bewegung, Formulare, Bilder, App) und meldet Befunde mit Fundstelle; ändert nichts (`/modern-web-standards`) |
| `handoff` | schreibt `handoff.md` im Projekt-Root neu (Goal, Status, Files in progress, Failed attempts, Environment state, Next step, Open questions) |

## Regeln für einzelne Bereiche (`.claude/rules/`)

Eine Regeldatei mit `paths:` lädt Claude Code, sobald eine passende Datei mit Read, Write oder Edit (oder `cat`/`head` auf eine Datei)
angefasst wird – nicht bei `sed -i` oder Heredocs. Wer so arbeitet oder ohne Dateizugriff antwortet, liest die Regeldatei selbst
(steht in `CLAUDE.md`).

| Datei | Inhalt | lädt bei |
|---|---|---|
| `oberflaeche.md` | Oberfläche – feste Regeln (Fixa); maßgeblich bleibt `docs/oberflaeche/` | `src/server.ts`, `src/pages/`, `src/browser/`, UI-Bausteinen, `docs/oberflaeche/` |
| `neue-inhalte.md` | Checkliste für neue Inhalte | `src/`, `assets/`, `app/` |
| `deploy-betrieb.md` | Deploy-Skripte, Pfade auf dem Worknode, Images, CI-Härtetest | `deploy/`, `Dockerfile`, `.dockerignore`, `.github/` |
| `balance.md` | Kalibrierung der Dungeons | Dungeon-, Kampf- und Simulationsdateien |
| `crafting.md` | Laufender Umbau Coresystem und Crafting | Handwerksdateien, Specs und Pläne |

Warum so: Die Doku empfiehlt für `CLAUDE.md` unter 200 Zeilen und Regeln für Teile des Codes in Regeldateien. `CLAUDE.md` hat jetzt
rund 280 statt 385 Zeilen. Das Sicherheitsmodell (gut 100 Zeilen) steht bewusst vollständig in `CLAUDE.md`, weil es überall gilt und
Vorrang vor Spielmechanik hat. Neue Regeln für nur einen Bereich kommen in die passende Regeldatei. Der Test prüft, dass jedes Muster
unter `paths` vorhandene Dateien trifft und dass die Tabelle in `CLAUDE.md` vollständig ist.

## MCP-Server

Entscheidung: **keine `.mcp.json` im Repository.** Der GitHub-MCP-Server kommt aus der Cloud-Umgebung von Claude Code und ist dort auf die
freigegebenen Repositories beschränkt. Seine Werkzeuge laufen seit 0.4.4.12 ohne Rückfrage (`allow`, Freigabe Wolfgang). Ein geklontes Repository kann eigene MCP-Server
nicht selbst freigeben; mit `enableAllProjectMcpServers: false` bleibt das auch so. Kommt doch ein Server dazu: Herkunft und Betreiber
prüfen, Version festlegen, nur die nötigen Rechte bzw. OAuth-Scopes, Eintrag auf dieser Seite.

## Sandbox

Bewusst nicht eingeschaltet. Die Sandbox von Claude Code braucht unter Linux `bubblewrap` und `socat`, die im Cloud-Container fehlen. Die
Cloud-Sitzung läuft ohnehin in einem eigenen, kurzlebigen Container mit der Netz-Richtlinie der Umgebung.

## Restrisiken

- `guard.mjs` ist keine vollständige Shell. `eval`, Code aus einer Pipe, Variablen als Befehlsnamen und Git-Aliase fragen nach; nicht
  erkannt werden Variablen als Dateinamen (`cat "$F"`), Skriptdateien, die erst geschrieben und dann ausgeführt werden, und was
  Interpreter-Code (`python -c`, `node -e`) außer Geheimnis-Pfaden sonst tut. Dann bleiben nur die Rechte und die Rückfrage.
- `redact.mjs` kennt nur bekannte Muster. Ein Secret ohne erkennbares Format kann in einer Ausgabe stehen bleiben.
- Was ein erlaubter Befehl zur Laufzeit tut (z. B. Install-Skripte bei `npm ci`), prüfen die Hooks nicht. Gegen geänderte Pakete
  schützen das Lockfile, `npm audit` und die Scans in `.github/workflows/security.yml`.
- Rückfragen (`ask`) brauchen Wolfgang. Ohne Antwort wartet die Sitzung.

## Quellen

Offizielle Doku von Claude Code, abgerufen am 28.10.2026: [Settings](https://code.claude.com/docs/en/settings),
[Permissions](https://code.claude.com/docs/en/permissions), [Hooks](https://code.claude.com/docs/en/hooks),
[Subagents](https://code.claude.com/docs/en/sub-agents), [Skills](https://code.claude.com/docs/en/skills),
[Memory und Rules](https://code.claude.com/docs/en/memory), [MCP](https://code.claude.com/docs/en/mcp),
[Sandboxing](https://code.claude.com/docs/en/sandboxing).

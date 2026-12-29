# claude-code-standards

Eine Sammlung von Regeln und Vorlagen, damit Claude Code in jedem neuen Projekt von Anfang an gut, sicher und gleichmäßig arbeitet.
Du musst nichts über das Projekt wissen, aus dem sie stammen. Diese Datei erklärt alles von null.

## 1. Worum geht es?

**Claude Code** ist ein KI-Helfer, der in deinem Projekt Dateien liest, Code schreibt, Tests ausführt und Änderungen in Git speichert.
Ohne klare Regeln arbeitet er bei jedem Projekt anders. Er fragt zu viel oder zu wenig, schreibt langen Text, vergisst Tests oder berührt Dinge,
die er nicht berühren soll.

Dieses Repository löst das mit fünf Bausteinen:

| Baustein | Was es ist | Wo |
|---|---|---|
| **Standards** | Neun Regeldateien. Sie sagen, wie Claude schreibt, prüft, sichert, dokumentiert und wie ein Projekt aufgebaut ist. | `standards/` |
| **CLAUDE.md-Vorlage** | Die Datei, die Claude bei jedem Start liest. Sie fasst die Regeln für dein Projekt kurz zusammen. | `CLAUDE.vorlage.md` |
| **Projekt-Vorlage** | Ein fertiges Skelett mit allen Ordnern, Doku-Stubs, der Claude-Einrichtung (`.claude/`) und einem Schutz für `main`. | `projekt-vorlage/` |
| **Agents** | Elf fertige, optionale Agents zum Kopieren, zum Beispiel `test-writer`. | `agenten/` |
| **Profile** | Regeln und Dateien für eine Eigenschaft des Projekts, zum Beispiel `web-ui`, `postgres`, `zahlungen`. | `profile/` |

Die Standards gelten für jede Sprache. Regeln für einen Stack oder eine Funktion stehen in den Profilen (`profile/README.md`).

## 2. Was du brauchst

- Ein **GitHub-Konto** und ein leeres Repository für dein neues Projekt (am besten privat).
- **Claude Code** (Terminal, Desktop-App, Browser unter claude.ai/code oder IDE-Erweiterung) und ein Claude-Konto.
- **Git** auf deinem Rechner, wenn du nicht im Browser arbeitest.
- **Node.js** ab Version 22, weil die Hooks es brauchen. Für das Profil `typescript-node`: Version aus `.nvmrc` und **npm**.

Programmieren musst du nicht können. Du beschreibst, was du willst. Claude schreibt den Code, du entscheidest und prüfst das Ergebnis.

## 3. Schnellstart: ein neues Projekt aufsetzen

1. **Repository holen.** Klone dieses Repository neben dein neues Projekt:
   ```bash
   git clone https://github.com/<dein-konto>/claude-code-standards.git
   ```
2. **Neues Projekt anlegen** und das Skelett hineinkopieren. Der Punkt nach `projekt-vorlage/` ist wichtig: Er nimmt versteckte Dateien mit.
   ```bash
   mkdir mein-projekt && cd mein-projekt
   git init
   cp -r ../claude-code-standards/projekt-vorlage/. .
   cp ../claude-code-standards/CLAUDE.vorlage.md CLAUDE.md
   # je zutreffendem Profil eine Zeile (Auswahl: profile/README.md), zum Beispiel:
   cp -r ../claude-code-standards/profile/typescript-node/. .
   # nach Bedarf weitere Agents (Auswahl: agenten/README.md), zum Beispiel:
   cp ../claude-code-standards/agenten/test-writer.md .claude/agents/
   ```
3. **Push-Schutz einschalten.** Er verhindert, dass `main` überschrieben oder gelöscht wird:
   ```bash
   git config core.hooksPath .githooks
   ```
4. **`CLAUDE.md` anpassen.** Öffne die Datei und ersetze jeden Platzhalter in `<…>`: Projektname, dein Name, Sprache, Solo- oder Team-Projekt, Teststand.
   Streiche, was nicht passt. Sie ist die wichtigste Datei: Claude liest sie bei jedem Start.
5. **`README.md` und `CHANGELOG.md` des Projekts** ausfüllen. Am Anfang genügt je ein Satz.
6. **Claude-Einrichtung anpassen und prüfen.** Die Einrichtung in `.claude/` ist fertig. Passe nur `.claude/hooks/config.json` an, zum Beispiel deine
   Deploy-Skripte. Die Felder erklärt `.claude/README.md`. Danach prüfen:
   ```bash
   node --test .claude/tests/einrichtung.test.mjs
   ```
   Mit dem Profil `typescript-node` prüfst du auch das Projekt. Ändere vorher den Namen in `package.json`:
   ```bash
   npm install && npx tsc --noEmit && npm run lint && npx vitest run
   ```
7. **Ersten Commit und Push** machen:
   ```bash
   git add -A
   git commit -m "Projekt aufgesetzt nach claude-code-standards"
   git remote add origin https://github.com/<dein-konto>/mein-projekt.git
   git push -u origin main
   ```
8. **Claude starten** (im Projektordner `claude`) und sagen, was gebaut werden soll. Claude liest `CLAUDE.md` von selbst.

Fertig. Alles Weitere entsteht im Gespräch mit Claude.

**Hinweis zum Namen:** In `standards/01-zusammenarbeit.md` steht „Wolfgang“ als Beispiel für den Namen des Auftraggebers. Ersetze ihn durch deinen Namen.

## 4. Was im Skelett steckt (`projekt-vorlage/`)

Jeder Ordner enthält eine kurze `README.md`, die seinen Zweck erklärt. Die Übersicht:

| Ordner oder Datei | Zweck |
|---|---|
| `.claude/` | Fertige Einrichtung für Claude Code: Rechte, Hooks, zwei Prüf-Agents, vier Skills, Test |
| `.githooks/pre-push` | Fertiger Schutz: kein Force-Push und kein Löschen von `main` |
| `.github/workflows/` | Prüfläufe (CI) |
| `src/` | Der Code, aufgeteilt in `engine`, `data`, `db`, `pages`, `browser`, `i18n`, `http`, `export`, `models` |
| `tests/` | Alle Tests; `tests/db/` für Tests mit Datenbank |
| `docs/` | Die Dokumentation in festen Ordnern |
| `scripts/`, `deploy/`, `assets/` | Hilfsskripte, Auslieferung, feste Dateien |
| `README.md`, `CHANGELOG.md`, `.gitignore`, `.editorconfig`, `.nvmrc`, `.dockerignore` | Grunddateien |

Die meisten Ordner enthalten zu Beginn nur ihre `README.md`. Lege echte Dateien daneben. Die `README.md` bleibt als Wegweiser stehen, oder du ersetzt sie
durch bessere Doku. Die ganze Struktur mit Regeln steht in `standards/09-ordnerstruktur.md`.

## 5. Die Standards im Überblick

| Datei | Thema in einem Satz |
|---|---|
| `standards/01-zusammenarbeit.md` | Wie Claude mit dir spricht: Anrede, kurze Sätze, erst das Ergebnis, wer was entscheidet |
| `standards/02-arbeitsablauf.md` | Prüfen vor jedem Commit, Git, Versionsnummern, Abhängigkeiten, Deploy |
| `standards/03-sicherheit.md` | Secrets, Zugriff, Eingaben, Nebenläufigkeit, Container |
| `standards/04-design-und-oberflaeche.md` | Tokens, Bedienung, Barrierefreiheit, Texte |
| `standards/05-code-architektur-tests.md` | Befehle, Aufbau des Codes, Migrationen, Tests |
| `standards/06-agenten-und-modelle.md` | Welcher Hilfs-Agent und welches Modell welche Aufgabe übernimmt |
| `standards/07-dokumentation.md` | Doku immer im selben Arbeitsgang nachziehen; wo was steht |
| `standards/08-claude-code-einrichtung.md` | Der Inhalt von `.claude/`: Rechte, Hooks, Agents, Skills |
| `standards/09-ordnerstruktur.md` | Der Ordnerbaum eines neuen Projekts und seine Regeln |

Lies zuerst 01, 02 und 03. Die anderen schlägst du nach, wenn das Thema auftaucht.

## 6. Die wichtigsten Regeln in einfachen Worten

- **Claude spricht dich mit Namen an** und antwortet kurz: erst das Ergebnis, dann nur das Nötige.
- **Nichts wird committet, solange die Prüfung rot ist.** Typecheck, Linter und Tests laufen vor jedem Commit.
- **Du entscheidest** über Versionsnummern, Aussehen, Fachregeln und große Umbauten. Claude schlägt vor und begründet mit Zahlen.
- **`main` ist heilig.** Es wird nie überschrieben oder gelöscht. Fehler werden mit einem neuen Commit behoben.
- **Keine Geheimnisse im Repository.** Passwörter, Schlüssel und Tokens stehen in Dateien außerhalb. Claude fragt nie danach.
- **Doku und Code gehören zusammen.** Jede Änderung zieht die Doku im selben Schritt nach.
- **Pflichtprüfer schauen auf riskante Änderungen,** bevor sie gepusht werden: Sicherheit, Geld, Anmeldung, Datenbank.

## 7. Wörterbuch

| Begriff | Bedeutung |
|---|---|
| **Repository (Repo)** | Ein Ordner mit Code und seiner ganzen Änderungs-Geschichte, gespeichert in Git und meist bei GitHub |
| **Commit** | Ein gespeicherter Stand mit kurzer Beschreibung |
| **Push** | Commits zu GitHub hochladen |
| **Branch** | Eine eigene Linie von Commits. `main` ist die Hauptlinie. |
| **Hook** | Ein kleines Skript, das automatisch vor oder nach einer Aktion läuft (zum Beispiel: Secrets sperren) |
| **Agent / Subagent** | Ein Hilfs-Claude für eine eng begrenzte Aufgabe (lesen, prüfen, übersetzen) |
| **Skill** | Eine feste Arbeitsanweisung, die Claude auf Zuruf ausführt (zum Beispiel `verify`) |
| **ADR** | Eine kurze Datei über eine wichtige Entscheidung: Kontext, Entscheidung, Folgen |
| **Token (Design)** | Ein benannter Wert für Farbe, Schrift oder Abstand, der an einer Stelle steht und überall gilt |
| **CI** | Automatische Prüfung bei GitHub nach jedem Push |

## 8. Häufige Fragen

**Muss ich alles übernehmen?** Nein. Streiche in `CLAUDE.md`, was nicht passt, und lösche Ordner, die du nie brauchst. Behalte die Sicherheits- und
Prüfregeln.

**Was, wenn Regel und Projekt sich widersprechen?** Dann gilt die `CLAUDE.md` des Projekts. Diese Standards sind nur der Start.

**Wo ändere ich die Standards?** In diesem Repository. Danach kopierst du die neue Fassung in laufende Projekte, oder du lässt Claude die Unterschiede
einarbeiten.

**Funktioniert das mit Python oder anderen Sprachen?** Ja. Lass das Profil `typescript-node` weg. Trage die Befehle (Typecheck, Linter, Tests) in
`CLAUDE.md` ein und ersetze die `npm`-Zeilen in `.claude/settings.json`.

**Claude fragt mich dauernd?** Dann fehlt eine Freigabe. Trage sie in `CLAUDE.md` ein (zum Beispiel „committen und pushen ohne Rückfrage, wenn die
Prüfung grün ist“) oder erlaube den Befehl in `.claude/settings.json`.

**Claude kommt nicht an GitHub?** In Cloud-Sitzungen gibt das Repository-Menü dem Projekt Zugriff. Im Terminal brauchst du eine Anmeldung bei GitHub
(`gh auth login` oder ein SSH-Schlüssel). Gib niemals Passwörter oder Tokens in den Chat.

## 9. Teilen und mitmachen

- Das Repository enthält **keine Geheimnisse** und nichts Projektspezifisches. Du kannst es mit Freunden teilen: bei GitHub unter Settings, Collaborators,
  oder als Vorlage-Repository (Settings, „Template repository“).
- Verbesserungen: Branch anlegen, Datei ändern, kurze Commit-Nachricht schreiben. Halte die Regeln kurz, eindeutig und prüfbar.
- Widersprechen sich zwei Stellen, streiche eine. Eine Regel soll nur an einem Ort stehen.

## 10. Reihenfolge zum Einlesen

1. Diese README.
2. `standards/01-zusammenarbeit.md`
3. `standards/02-arbeitsablauf.md`
4. `standards/03-sicherheit.md`
5. `standards/09-ordnerstruktur.md` und `projekt-vorlage/`
6. Der Rest nach Bedarf.

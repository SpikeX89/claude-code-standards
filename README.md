# claude-code-standards

Regeln für die Zusammenarbeit mit Claude Code beim Bau einer App. Sie gelten für alle künftigen Projekte.

## Inhalt

| Datei | Thema |
|---|---|
| `standards/01-zusammenarbeit.md` | Anrede, Sprachstil (ASD-STE100), Effizienz, wer entscheidet, Privates |
| `standards/02-arbeitsablauf.md` | Prüfen vor dem Commit, Git, Versionen, Abhängigkeiten, Deploy |
| `standards/03-sicherheit.md` | Secrets, Besitz, Geld, Nebenläufigkeit, Anfragen, Anmeldung, Container |
| `standards/04-design-und-oberflaeche.md` | Tokens, Handy, Seitenaufbau, Knöpfe, Interaktion, Barrierefreiheit |
| `standards/05-code-architektur-tests.md` | Befehle, Architektur, Migrationen, Tests, Übersetzung, Inhalte |
| `standards/06-agenten-und-modelle.md` | Agent-Tabelle, Modelle, Gegenprüfen, Stop-Hook |
| `standards/07-dokumentation.md` | Doku-Regeln, was wann nachzuziehen ist, Ordnung |
| `standards/08-claude-code-einrichtung.md` | `.claude/`: Rechte, Hooks, Agents, Skills, Regeldateien |
| `standards/09-ordnerstruktur.md` | Ordnerstruktur eines neuen Projekts: Baum, Regeln, Doku-Ordner |
| `CLAUDE.vorlage.md` | Fertige Vorlage für die `CLAUDE.md` eines neuen Projekts |
| `projekt-vorlage/` | Fertiges Skelett: Ordner, Doku-Stubs, `.githooks/pre-push`, Grunddateien |

## Benutzung in einem neuen Projekt

1. `projekt-vorlage/` ins Projekt kopieren (`cp -r projekt-vorlage/. <projekt>/`), danach `CLAUDE.vorlage.md` als `CLAUDE.md` kopieren und die Platzhalter ersetzen. Aufbau: `standards/09-ordnerstruktur.md`.
2. `.claude/` (Rechte, Hooks, Agents, Skills) nach `standards/08-claude-code-einrichtung.md` anlegen.
3. Für jede Sicherheitsregel in `standards/03-sicherheit.md` Code und Test im Projekt benennen.
4. `git config core.hooksPath .githooks` ausführen.

## Hinweise

- Bei Widerspruch gilt die `CLAUDE.md` des jeweiligen Projekts.
- Keine Secrets in dieses Repository.

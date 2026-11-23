# claude-code-standards

Regeln für die Zusammenarbeit mit Claude Code beim Bau einer App. Sie stammen aus dem Projekt „WoD-Engine“ (Wolfgang) und sind für andere Projekte verallgemeinert.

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
| `CLAUDE.vorlage.md` | Fertige Vorlage für die `CLAUDE.md` eines neuen Projekts |
| `beispiele/wod-engine/` | Originaldateien: `CLAUDE.md`, `.claude/`, `.githooks/`, Doku-Regeln, Design-System |

## Benutzung in einem neuen Projekt

1. `CLAUDE.vorlage.md` als `CLAUDE.md` ins Projekt kopieren und die Platzhalter ersetzen.
2. `beispiele/wod-engine/.claude/` und `.githooks/` kopieren; Namen, Pfade und Node-Version anpassen.
3. `beispiele/wod-engine/docs/oberflaeche/` und `dokumentationsregeln.md` nach `docs/` kopieren, wenn das Projekt eine Oberfläche hat.
4. Für jede Sicherheitsregel in `standards/03-sicherheit.md` Code und Test im Projekt benennen.
5. `git config core.hooksPath .githooks` ausführen.

## Hinweise

- Die Beispiele enthalten projektspezifische Namen (Welt, Spielbegriffe). Sie sind Vorlage, keine Pflicht.
- Bei Widerspruch gilt die `CLAUDE.md` des jeweiligen Projekts.
- Keine Secrets in dieses Repository.

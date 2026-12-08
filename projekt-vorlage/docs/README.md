# Dokumentation – Übersicht

Alle Dokumente von <Projektname> nach Zweck. Regeln für Änderungen an der Doku: [dokumentationsregeln.md](dokumentationsregeln.md).
Technische Historie: [versionshistorie.md](versionshistorie.md). Nutzersprache: `../CHANGELOG.md`.

## Maßgebliche Quellen

Bei Widerspruch gilt die Quelle in dieser Tabelle; die andere Stelle wird im selben Arbeitsgang korrigiert.

| Thema | maßgeblich | ergänzend |
|---|---|---|
| Projektregeln für Claude Code, Secrets, Git, Freigaben | `CLAUDE.md`; Bereichsregeln in `.claude/rules/` | [entwicklung/konventionen.md](entwicklung/konventionen.md) |
| Claude-Code-Einrichtung | `.claude/` | [entwicklung/claude-code.md](entwicklung/claude-code.md) |
| Sicherheitsmodell | `CLAUDE.md` („Sicherheitsmodell“) | [architektur/sicherheit.md](architektur/sicherheit.md) |
| Architektur, Module, Datenhaltung | [architektur/](architektur/ueberblick.md) | `CLAUDE.md` („Architektur“) |
| Befehle, Tests, Konfiguration, Betrieb | [entwicklung/](entwicklung/einrichtung-und-befehle.md) | `CLAUDE.md` („Standardbefehle“) |
| Design-System, Oberfläche, Interaktion | [oberflaeche/](oberflaeche/README.md) | |
| Geltende Entscheidungen | [entscheidungen/](entscheidungen/README.md) | [versionshistorie.md](versionshistorie.md) |
| Features | [features/](features/README.md) | |
| Offene Punkte und Entscheidungen dazu | [plaene/offene-punkte.md](plaene/offene-punkte.md) | |

## Ordner

| Ordner | Inhalt |
|---|---|
| `architektur/` | Aufbau des Codes, Module, Datenhaltung, Sicherheit |
| `entwicklung/` | Arbeit am Projekt: Befehle, Konventionen, Tests, Betrieb, Claude-Code-Einrichtung |
| `oberflaeche/` | Aussehen und Verhalten der Oberfläche |
| `entscheidungen/` | ADRs, durchnummeriert |
| `design/`, `features/` | Fachliche Regeln und Features |
| `inhalte/` | Fachliche Inhalte (Texte, Daten, Kataloge) |
| `plaene/` | Pläne und offene Punkte |
| `audits/` | Prüfberichte |
| `auswertungen/` | Abgleiche und Ist-Analysen |
| `wartung/` | Widersprüche, Lücken, Aufräumlisten |
| `archiv/` | Veraltetes |

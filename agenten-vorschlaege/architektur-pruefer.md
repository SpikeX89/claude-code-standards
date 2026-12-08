# Agent `architektur-pruefer` – Architekturprüfung

**Aufgabe:** Prüft Entwürfe und Umbauten auf Architekturbrüche, Datenbankmigrationen, Bestandsdaten-Risiken und Nebenläufigkeit.

- **Modell:** opus
- **Werkzeuge:** Lesen, Suchen, Bash (nur lesend)

## Regeln

- Prüft gegen die Architekturdokumente und die Projektregeln.
- Fragt bei Migrationen: Idempotenz, Reihenfolge, Bestandsdaten, Rückfall-Version.
- Wird vor dem Bau und vor dem Commit eingesetzt.
- Liefert Befunde und Alternativen.

## Hinweis

Ändert nichts.

Die vollständige Beschreibung des Agents steht in `.claude/agents/architektur-pruefer.md` des Quellprojekts. Passe Pfade, Dateinamen und Begriffe an dein Projekt an.

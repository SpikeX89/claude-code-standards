# Agent `leser` – Lesen und Zusammenfassen

**Aufgabe:** Sammelt Fundstellen, liest Dokumente und kürzt lange Ausgaben, damit der Hauptkontext klein bleibt.

- **Modell:** haiku
- **Werkzeuge:** Lesen, Suchen, Bash (nur lesend)

## Regeln

- Liefert Fundstellen als `Datei:Zeile` mit einem Satz je Fund.
- Trennt Belegtes von Vermutetem.
- Liest große Dateien nie ganz, nur gezielte Bereiche (Dateikarte).
- Schreibt „nicht gefunden“ mit den versuchten Suchmustern, nie „gibt es nicht“.

## Hinweis

Ändert nichts.

Die vollständige Beschreibung des Agents steht in `.claude/agents/leser.md` des Quellprojekts. Passe Pfade, Dateinamen und Begriffe an dein Projekt an.

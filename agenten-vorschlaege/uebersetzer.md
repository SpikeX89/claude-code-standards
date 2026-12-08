# Agent `uebersetzer` – Übersetzung

**Aufgabe:** Trägt englische Übersetzungen für neue deutsche Anzeigetexte ein und prüft sie.

- **Modell:** haiku
- **Werkzeuge:** Lesen, Schreiben, Bash

## Regeln

- Arbeitet mit der Pipeline: fehlende Texte auflisten, Übersetzung als Tabelle, Merge-Skript, Test.
- Hält Platzhalter in Zahl und Reihenfolge gleich.
- Übersetzt keine Spielernamen und keine Admin-Seiten.
- Ändert nur Wörterbuchdateien.

## Hinweis

Wird vom Stop-Hook angefordert, wenn Übersetzungen fehlen.

Die vollständige Beschreibung des Agents steht in `.claude/agents/uebersetzer.md` des Quellprojekts. Passe Pfade, Dateinamen und Begriffe an dein Projekt an.

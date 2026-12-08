# Agent `test-writer` – Tests schreiben

**Aufgabe:** Schreibt und ergänzt Tests für eine Änderung: Verhalten, Grenzfälle, Angriffsfälle. Lässt sie laufen.

- **Modell:** sonnet
- **Werkzeuge:** Lesen, Schreiben, Bash

## Regeln

- Schreibt nur im Ordner `tests/` (ein Hook sperrt alles andere).
- Findet ein Test einen Fehler im Code, behebt der Agent ihn nicht. Er meldet ihn mit Datei:Zeile und lässt den Test rot.
- Zufall mit festem Startwert, Zeit als Parameter, kein Netz.
- Keine Secrets in Tests, auch keine echt aussehenden.

## Hinweis

Tests zu Geldflüssen und Datenbank bekommen das stärkere Modell.

Die vollständige Beschreibung des Agents steht in `.claude/agents/test-writer.md` des Quellprojekts. Passe Pfade, Dateinamen und Begriffe an dein Projekt an.

---
name: regeln-pflegen
description: Prüft CLAUDE.md, Regeldateien, Skills und Agents auf Veraltetes, Widersprüche und Länge und schlägt Kürzungen vor. Einsetzen auf Wunsch, nach einem neuen Modell oder wenn Claude eine Regel wiederholt übersieht. Ändert erst nach Freigabe.
---

Claude liest `CLAUDE.md` in jeder Sitzung. Jede überflüssige Zeile schwächt die wichtigen Regeln. Ziel: `CLAUDE.md` unter 200 Zeilen.

1. **Sammeln:** Lies `CLAUDE.md`, `.claude/rules/`, `.claude/skills/` und `.claude/agents/`. Lies `git log --oneline -50` für wiederholte Korrekturen.
2. **Prüfen:** Beantworte je Regel diese Fragen:

   | Frage | Wenn nein oder ja |
   |---|---|
   | Stimmen genannte Pfade, Befehle und Zahlen? | nein: korrigieren |
   | Würde Claude ohne die Regel einen Fehler machen? | nein: streichen |
   | Steht sie an einer zweiten Stelle oder im Widerspruch dazu? | ja: eine Stelle behalten |
   | Gilt sie nur für einen Bereich? | ja: in `.claude/rules/` mit `paths:` |
   | Ist sie ein Ablauf mit mehreren Schritten? | ja: in einen Skill |
   | Kann ein Test, Linter, Hook oder eine Sperre sie erzwingen? | ja: dort umsetzen, Text kürzen |
   | Nennt sie ein Ziel statt einer festen Umsetzung? | nein: Ziel nennen, außer die Umsetzung ist zwingend |

3. **Vorschlagen:** Zeige eine Tabelle: Regel, Fundstelle, Vorschlag, Grund. Sicherheitsregeln streichst du nie ohne Ersatz.
4. **Freigabe:** Warte auf das OK des Auftraggebers.
5. **Umsetzen:** Ändere die Dateien. Führe `node --test .claude/tests/einrichtung.test.mjs` aus. Nenne die Zeilenzahl von `CLAUDE.md` vorher und nachher.
6. **Zurückgeben:** Gilt eine neue Regel für mehrere Projekte, schlage sie für das Repository `claude-code-standards` vor.

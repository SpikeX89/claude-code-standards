---
name: verify
description: Prüft den Arbeitsstand wie die CI – Typecheck, Linter und alle Tests – und meldet das Ergebnis knapp. Vor jedem Commit ausführen; ohne grünes Ergebnis wird nicht committet.
---

1. Führe die Befehle aus `CLAUDE.md` › „Tech-Stack und Standardbefehle“ der Reihe nach aus. Installiere Abhängigkeiten nur, wenn sie fehlen.
2. Hat sich etwas unter `.claude/` oder `.githooks/` geändert: `node --test .claude/tests/einrichtung.test.mjs`.
3. Melde eine Zeile je Schritt: grün oder die erste Fehlermeldung je Fehler mit Datei:Zeile.
4. Bei Rot nicht committen. Behebe die Ursache und prüfe neu. Schwäche, überspringe oder lösche keinen Test.
5. Nennt `CLAUDE.md` einen Teststand, ziehe geänderte Zahlen nach.

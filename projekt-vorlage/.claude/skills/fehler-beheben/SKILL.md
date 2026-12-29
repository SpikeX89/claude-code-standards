---
name: fehler-beheben
description: Behebt einen Fehler mit Nachweis – mit einem roten Test nachstellen, Ursache belegen, beheben, grünen Test zeigen, ähnliche Stellen prüfen. Einsetzen bei Fehlermeldungen, falschem Verhalten und roten Tests.
---

1. **Erfassen:** Notiere erwartetes und tatsächliches Verhalten, die Schritte und die ganze Fehlermeldung. Fehlt etwas davon, sieh in Code und Protokollen nach.
   Frage erst danach.
2. **Nachstellen:** Schreibe einen Test, der wegen dieses Fehlers rot ist. Führe ihn aus und prüfe, dass er aus dem richtigen Grund rot ist.
   Geht kein Test, nenne den Grund und stelle den Fehler mit einem Befehl nach.
3. **Ursache belegen:** Finde die Zeile und den Wert, der den Fehler erzeugt. Behebe die Ursache, nicht das Symptom.
   Scheitern zwei Versuche, höre auf zu ändern. Nimm die Versuche zurück und prüfe die Annahmen neu.
4. **Beheben:** Mache die kleinste Änderung, die die Ursache behebt. Andere Aufräumarbeiten kommen in einen eigenen Commit.
5. **Zeigen:** Der neue Test ist grün. Danach läuft der Skill `verify`.
6. **Ähnliche Stellen:** Suche dasselbe Muster im übrigen Code. Behebe klare Fälle und melde unklare.
7. **Bericht:** Ursache in einem Satz, geänderte Dateien, Name des Tests. Trage den Punkt im `CHANGELOG.md` unter „Unveröffentlicht“ ein, wenn Nutzer den Fehler
   bemerken konnten.

Hat der Fehler Daten beschädigt oder ist er ein Sicherheitsfehler, melde das sofort. Repariere echte Daten nur nach Freigabe.
Schwäche, überspringe oder lösche nie einen Test, damit er grün wird.

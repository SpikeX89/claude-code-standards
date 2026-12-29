---
paths:
  - "src/pages/**"
  - "src/browser/**"
  - "src/server.ts"
  - "docs/oberflaeche/**"
---

# HTML vom Server ohne Framework

Nur zusammen mit dem Profil `web-ui` und nur, wenn das Projekt sich dafür entschieden hat (ADR). Passe `paths:` oben an.

- Der Server erzeugt HTML als Zeichenketten. Kein CSS-Framework, keine Komponentenbibliothek.
- Bausteine sind Funktionen, zum Beispiel für Meldung, Leerzustand, Reiter, Schalter und Fenster.
- Festes CSS und feste Skripte liegen in eigenen Dateien und werden mit Hash in der Adresse ausgeliefert.
- Verhalten hängt an Daten-Attributen und `addEventListener`.
- Werte in Skripten entstehen mit `JSON.stringify(…).replace(/</g, "\\u003c")`.
- Jeder Menübereich hat eine eigene Datei mit einer eigenen Routen-Funktion. Querverweise zwischen Bereichen stehen nur in Funktionen, nie beim Laden.
- Formulare sind normale POST-Formulare und funktionieren ohne JavaScript.
- Einstellungen speichern automatisch: Auswahl sofort, Text kurz nach dem Tippen. Einen Knopf behalten Anlegen, Passwort, Umbenennen, Kaufen und Abschicken.

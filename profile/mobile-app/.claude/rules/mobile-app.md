---
paths:
  - "app/**"
  - "android/**"
  - "ios/**"
  - "lib/**"
  - "**/*.{kt,swift,dart}"
  - "docs/pruefungen/**"
---

# Mobile App

Passe `paths:` oben an die Ordner des Projekts an.

- **Keine Secrets in der App.** Jeder kann die App auslesen. Aufrufe mit geheimen Schlüsseln laufen über den Server.
- Der Server prüft Rechte, Preise und Käufe. Die App zeigt nur an.
- Tokens liegen im sicheren Speicher des Systems (Keystore, Keychain), nie im Klartext.
- Das System kann die App im Hintergrund jederzeit beenden. Eingaben und Position bleiben danach erhalten.
- Jede Netz-Anfrage hat eine Zeitgrenze, eine Fehlermeldung und einen Weg für einen neuen Versuch. Eingaben bleiben erhalten.
- Wiederholte Anfragen legen nichts doppelt an (eindeutiger Schlüssel je Aktion).
- Ein Update übernimmt lokale Daten der alten Version. Die Migration hat einen Test.
- Frage eine Berechtigung erst, wenn der Nutzer die Funktion verwendet. Ohne Berechtigung bleibt die App bedienbar und erklärt, was fehlt.
- Layouts vertragen große Systemschrift, Querformat, geteilten Bildschirm und Aussparungen am Rand.
- Tippflächen: mindestens 48 × 48 dp (Android) oder 44 × 44 pt (iOS). Jedes Bedienelement hat einen Namen für den Screenreader.
- Zeitpunkte in UTC speichern und in der Zeitzone des Nutzers anzeigen. Tagesgrenzen haben einen Test.
- Kann man in der App ein Konto anlegen, kann man es dort auch löschen.
- Vor jeder Veröffentlichung: Skill `vor-veroeffentlichung` und die Tests in `docs/pruefungen/geraetetest.md`.

# 03 Sicherheit (hat Vorrang vor Funktionen)

Diese Regeln gelten für jedes Projekt. Jedes Projekt nennt je zutreffender Regel den Code und den Test. Regeln für Konten, Zahlungen,
Webseiten und Datenbanken stehen in den Profilen (`profile/`).

## Secrets

- Passwörter und Schlüssel stehen in Dateien außerhalb des Repositorys (`…_FILE`-Variablen, `$(cat pfad)`), nie inline in Configs, nie in `process.env`.
- Neue Secret-Dateien kommen in eine zentrale Liste.
- Befehle, die Secrets zeigen könnten, laufen mit Schwärzung (Hook `redact.mjs`). Lesezugriffe auf Secret-Dateien sind gesperrt (`settings.json` und `guard.mjs`).
- Nie nach Secrets fragen. Keine Schlüssel, Keystores oder Dienst-Konfigurationen ins Repository.

## Zugriff

- Zugriff nur über **eine** Zugriffsschicht. Jede Aktion, die eine Ressource per ID nimmt, prüft dort Besitz und Rechte.
- Private Daten eines Besitzers: Fremde bekommen dieselbe Antwort wie bei einer unbekannten ID (im Web 404).
- Gesperrte Ressourcen nie verändern, verbrauchen oder weitergeben.
- Der Server prüft alles. Prüfungen in der Oberfläche sind nur eine Hilfe für den Nutzer.

## Eingaben

- Jede Eingabe von außen hat eine Grenze für Größe, Typ und Wertebereich.
- Eingaben nie ungeprüft in SQL, Shell-Befehle, Dateipfade, HTML oder Adressen einsetzen.
- Fehlermeldungen für Nutzer verraten keine internen Einzelheiten.

## Nebenläufigkeit und Last

- Zusammengehörige Änderungen sind atomar. Zwei gleichzeitige Anfragen dürfen dieselbe Aktion nicht doppelt ausführen.
- Dauerhafter Zustand liegt nicht in Variablen des Prozesses. Im Prozess bleiben nur Zwischenspeicher und Drosseln.
- Öffentliche und teure Aktionen haben eine Begrenzung je Nutzer oder Adresse.
- Abfragen laden gezielt, nie „alles“.

## Personenbezogene Daten

- Nur mit Zweck und Frist speichern. Zugriffe der Verwaltung stehen in einem Protokoll.

## Container und Betrieb

- Container starten ohne root (`USER` im Dockerfile). Passwortdateien sind für diesen Nutzer lesbar.
- Ausnahme: Sind Passwortdateien nur für root lesbar, startet der Prozess als root, liest sie und gibt die Rechte ab. Klappt das nicht, bricht der Start ab.
- Gehärtet laufen lassen (keine neuen Rechte, schreibgeschützt wo möglich). Härtung nicht still abschwächen.

## Prüfen

- Agent `security-reviewer` (nur lesend, Opus) prüft vor jedem Commit zu Zugriff, Zahlungen, Anmeldung, Uploads, Verwaltung, Deploy und Secrets.
- Befunde bestätigt Claude selbst im Code. Der Reviewer ändert nichts.
- Ein Befund „mittel“ oder höher wird vor dem Push behoben.

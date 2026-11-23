---
paths:
  - "deploy/**"
  - "Dockerfile"
  - ".dockerignore"
  - ".github/**"
  - "docs/entwicklung/konfiguration.md"
---

# Deploy-Ziel und Betrieb

Worknode und Containernamen stehen in `CLAUDE.md` (Architektur, Deploy-Ziel), die Härtung im Sicherheitsmodell dort.

- Die Web-Container laufen auf Wiener Zeit (`TZ=Europe/Vienna`).
- Postgres-Passwort: `/boot/extras/wod-engine-db-password.txt`.
- Deploy-Skripte liegen in `deploy/`, auf dem Worknode in `/boot/extras/wod/`. Das ZIP ist
  `/mnt/cache/appdata/wod/upload/WoD-engine-main.zip`. Anleitung: `deploy/README.md`. **Änderungen an den Skripten nur im Repository**,
  mit Unix-Zeilenenden.
- Der Verwaltungs-Container bekommt bei jedem Deploy dasselbe Image wie das Spiel.
- Die Beta bekommt nach einem Stable-Deploy das bisherige Image samt Sicherung.
- Wöchentlich kopiert `deploy/stable-nach-beta.sh` stabil nach Beta, mit Backup. Welche neuen Tabellen in seine Aufräumliste kommen,
  steht im Sicherheitsmodell in `CLAUDE.md` (Anmeldung und Konten).
- Die Workflows unter `.github/` sind seit 0.4.4.160 ausgesetzt: jeder Job trägt `if: ${{ vars.WOD_CI == 'an' || … }}`, auch neue
  (`tests/ciSchalter.test.ts`).
- Die CI (`.github/workflows/ci.yml`, Job „Docker-Image bauen und gehärtet starten“) startet das Image mit denselben `HAERTUNG_OPTS` wie
  `deploy/deploy-kanal.sh`; `tests/securityEdgeCases.test.ts` vergleicht beide. Neue Optionen an beiden Stellen eintragen.
- Speichergrenze für Spiel und Verwaltung: `SPEICHER` (Standard `SPEICHER_STANDARD=1536m`, `0` = ohne, mindestens `512m`), in der CI
  dieselbe. Node nimmt 75 % davon als Heap (`NODE_OPTIONS` im `Dockerfile`). Die Datenbanken bekommen bewusst keine Grenze.
- Ändert sich hier etwas Betriebliches, die Betriebsdoku in `SpikeX89/WoD-Sourcen` im selben Arbeitsgang nachziehen (`CLAUDE.md`,
  Dokumentation).

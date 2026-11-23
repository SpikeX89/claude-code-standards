# 03 Sicherheit (hat Vorrang vor Funktionen)

Verallgemeinert aus dem Sicherheitsmodell der WoD-Engine (Vorlage mit Dateinamen: `beispiele/wod-engine/CLAUDE.md`).
Jedes Projekt legt für jede Regel Code und Test fest und prüft sie vor dem Commit.

## Secrets

- Passwörter und Schlüssel stehen in Dateien (`…_FILE`-Variablen, `$(cat pfad)`), nie inline in Configs, nie in `process.env`.
- Dateien werden gelesen, bevor der Prozess die Rechte abgibt. Neue Secret-Dateien kommen in eine zentrale Liste.
- Befehle, die Secrets zeigen könnten, laufen mit Schwärzung (Hook `redact.mjs`). Lesezugriffe auf Secret-Dateien sind gesperrt (`settings.json` und `guard.mjs`).
- Nie nach Secrets fragen. Keine Schlüssel, Keystores oder Dienst-Konfigurationen ins Repository.

## Gegenstände und Besitz (Beispiel: Spielgegenstände, gilt für jede Ressource mit Besitzer)

- Zugriff nur über **eine** Zugriffsschicht. Jede neue Aktion, die eine Ressource per ID nimmt, prüft Besitz und Rechte dort.
- Gesperrte oder gebundene Ressourcen (im Handel, in Auktion, gebunden, verflucht) nie verbrauchen, verkaufen oder weitergeben.
- Heldenseiten und Besitzerseiten antworten für Fremde mit 404.

## Geld und Werte

- Geld und Punkte nur atomar über eine Buchungsfunktion (`UPDATE … WHERE betrag >= x` oder „beanspruchen per DELETE“). Nie am Objekt,
  nie mit eigenem SQL, nie zwei Schritte lesen-dann-schreiben.
- Verkaufen und Verbrauchen buchen nur, wenn das Löschen die Ressource noch fand.
- Auszahlungen aus gemeinsamen Kassen mit Limit und Protokoll in derselben Transaktion.
- **Jede Bewegung von Geld oder Ressourcen steht in einem Protokoll** (`ledger`, `transfer_log`, `admin_log` mit Vorher/Nachher).
- Beim Bauen neuer Wege: Gibt es eine Schleife „herstellen, verkaufen, wieder herstellen“, die mehr bringt, als sie kostet? Dann ist es ein Fehler.

## Nebenläufigkeit und Last

- Alle Anfragen und Ticks laufen hintereinander unter einer Sperre (Prozess-Sperre plus Datenbank-Sperre, gemeinsam für alle Prozesse).
- Kein Zustand in Variablen des Prozesses. Begrenzer in der Datenbank, Kurzlebiges in einem eigenen Speicher. Im Prozess bleiben nur
  Zwischenspeicher und Drosseln.
- Zwischenspeicher mit Admin-Daten werden beim Speichern zurückgesetzt. Leseabfragen eines Durchgangs werden zwischengespeichert;
  Abfragen mit Nebenwirkung stehen in einer Ausnahmeliste.
- Seiten laden gezielt, nie „alles“.
- Neue Startmigrationen laufen nur im Spielprozess, nicht in der Verwaltung, und tragen einen Merker (einmal ausführen).

## Seiten und Anfragen

- **CSRF:** Jeder POST mit Sitzung braucht Origin/Referer und ein Token. Das Token wird automatisch in jedes Formular gesetzt; Fetch-Aufrufe senden es selbst.
- Body-Limit (64 KB). Weiterleitungen nur über eine Prüfung auf lokale Pfade. Formularzahlen immer mit Grenzen parsen.
- Uploads nur für freigeschaltete Konten, mit Größenlimit; Bildarten an den Bytes erkennen, nicht an der Endung.
- Höchstens 8 wartende Anfragen je Sitzung/Adresse. Zufall im Betrieb nur mit frischem Seed.
- **HTML:** Jede Nutzereingabe wird escaped – auch in Attributen wie `data-confirm`. Werte in Skripten mit `JSON.stringify` und
  `.replace(/</g, "\\u003c")`.
- **CSP:** Jede Antwort hat eine Nonce. Keine Inline-Handler (`onclick=` …); stattdessen Daten-Attribute und `addEventListener`.
  In Seitenskripten nur `var`/`function`; Elemente erst beim Ausführen suchen. Die strenge Regel gilt scharf; ein Schalter zum Testmodus bleibt als Rückfall.
- Meldungen aus Weiterleitungen nur über feste Kennungen (`?fehler=<schlüssel>`), nie freier Text in der Adresse.
- Bei HTTPS sendet der Server `Strict-Transport-Security`.

## Anmeldung und Konten

- Niemand wird über die Website Admin. Admin vergibt nur das Terminal oder die Datenbank.
- Sitzungen laufen begrenzt (30 Tage) und liegen nur als SHA-256 in der Datenbank. E-Mail-Tokens: SHA-256, einmal einlösbar.
- Passwörter: mindestens 10 Zeichen, Groß- und Kleinbuchstaben, Ziffer, nicht der Benutzername, zweimal eingeben. Keine Wortfilter.
- Login-Sperren je Adresse und Name. Captcha serverseitig signiert. Gesperrte Konten verlieren sofort den Zugang.
- Passkeys nur mit öffentlichen Schlüsseln, nur für ihre Domain. „Passwort vergessen“ antwortet für jede Adresse gleich.
- Namen: eindeutig ohne Unterschied von Groß/klein, mit Namensfilter bei neuen Namen.
- Superuser bekommen nur freigegebene Werkzeuge; nie gegen sich selbst, Admins oder andere Superuser.
- Missbrauchsregeln als eigene Datei mit Tests: Limits für neue Figuren, Wartezeiten für Lohn, Kürzung von Beute nach Stufenabstand, Rechte nur weitergeben, wenn man sie selbst hat.
- Personenbezogene Daten (IP-Adressen u. Ä.) nur mit Zweck und Frist speichern; jedes Ansehen im Admin-Protokoll.

## Container und Betrieb

- Container starten als root, lesen Passwortdateien und geben dann die Rechte ab; klappt das nicht, bricht er ab.
- Gehärtet laufen lassen (keine neuen Rechte, schreibgeschützt wo möglich). Härtung nicht still abschwächen.
- Proxy-Variablen (`COOKIE_SECURE`, `TRUST_PROXY`, `TRUSTED_ORIGINS`) bewusst setzen; im LAN ohne `TRUST_PROXY`.

## Prüfen

- Skill/Agent `security-reviewer` (nur lesend, Opus) prüft vor jedem Commit zu Routen, Gegenständen, Geldflüssen, Anmeldung, Secrets.
- Befunde bestätigt Claude selbst im Code. Der Reviewer ändert nichts.
- Ein Befund „mittel“ oder höher wird vor dem Push behoben.

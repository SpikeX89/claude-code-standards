# 02 Arbeitsablauf: Prüfen, Git, Versionen, Deploy

## Vor jedem Commit

- Typecheck, Linter und alle Tests laufen sauber durch (Skill `verify`). Rot = nicht committen, Ursache beheben.
- Wurde etwas an Oberfläche oder Texten geändert: Handy-Ansicht prüfen und die Übersetzung nachziehen (siehe 04 und 05).
- Jede Code-Änderung zieht im selben Arbeitsgang die betroffene Doku nach (siehe 07).
- Pflicht-Review durch einen Security-Reviewer vor Commits zu Routen, Formularen, Geldflüssen, Gegenständen, Anmeldung, Uploads,
  Admin-Werkzeugen, Deploy und Secrets. Befunde werden im Code bestätigt und behoben, bevor gepusht wird.
- Zahlen von Tests und Dateien in der Doku nachziehen, wenn sie sich ändern.

## Git

- Committen und pushen ohne Rückfrage, sobald die Arbeit fertig und die Prüfung grün ist (Freigabe des Auftraggebers).
- Commit-Nachrichten kurz und beschreibend. Fehler mit einem neuen Commit beheben.
- Arbeitsbranch und `main`: Jede fertige Arbeit geht auf den Arbeitsbranch und nach grüner Prüfung auch auf `main`.
- **`main` nie überschreiben oder löschen:** kein Force-Push, kein `--mirror`, kein `--prune`. Ein Hook (`.githooks/pre-push`) und der
  Wächter `guard.mjs` sperren das, weil GitHub `main` ohne Pro nicht schützt.
- Keine Geschichte umschreiben (`rebase`, `reset --hard`, `filter-branch`) ohne Rückfrage. Hat der Push einen Konflikt: holen,
  zusammenführen (`git merge`), erneut pushen.
- Keine Pull-Requests, außer der Auftraggeber verlangt sie.
- Keine Secrets, Schlüssel, Keystores oder `google-services.json` ins Repository.
- Zweites Repository für Quellen und Betriebsdoku: Quellen kommen nie in die Engine.

## Versionen

- Vier Stellen: `0.<Stand>.<Auftraggeber>.<Push>`. **Die Nummer ändert nur der Auftraggeber** („neue Version“).
- Alle anderen Änderungen werden sofort gepusht, ohne Nummer, ohne Versionsdatei, ohne Änderung an `package.json`.
  Ihre Punkte in Nutzersprache stehen im Änderungsprotokoll unter `## Unveröffentlicht`.
- **Standard in jedem Projekt: die Versionsdatei.** Im Hauptordner liegt genau eine leere Datei, die wie die Version heißt (zum Beispiel `0.1.24`).
  Sie zeigt die Version in der Dateiliste, ohne eine Datei zu öffnen. Ein Test prüft: genau eine Datei, Name gleich `version` in `package.json`, Datei leer.
  Das Release-Skript benennt sie um. Ein Projekt ohne diese Datei gilt als unvollständig.
- Ein Versionssprung (Skill `neue-version`):
  1. `package.json` und Lockfile anpassen (bei vierstelliger Version von Hand).
  2. Die leere Versionsdatei im Hauptordner mit `git mv` umbenennen (Release-Skript oder von Hand). Fehlt sie, neu anlegen.
  3. `CHANGELOG.md`: `## Unveröffentlicht` wird `## <Version> – <Datum>`; kurze Punkte in Nutzersprache, Admin-Punkte mit „(Admin)“.
  4. Technischen Eintrag unten in `docs/versionshistorie.md` anhängen.
  5. Prüfen, committen, auf Arbeitsbranch und `main` pushen, Betriebsdoku im zweiten Repository neu erzeugen.
- Neuigkeiten für Nutzer (z. B. `/aktuelles`) nur auf ausdrückliches Wort des Auftraggebers.
- Sicherheitsfehler werden sofort gepusht, mit dem Hinweis dazu.

## Abhängigkeiten

- Neue Pakete und Versionen mindestens 14 Tage alt. Änderungen aus offiziellen Quellen prüfen. Lockfile reproduzierbar (`npm ci`).
- Keine Install-Skripte aus unbekannten Quellen. Ablauf im Skill `abhaengigkeit-aktualisieren`.

## Deploy und Betrieb

- Deployen, Installieren und rekursives Löschen fragen immer nach.
- Kanäle: stabil und Beta. Beta läuft als Rückfall-Version eine Version hinter stabil.
- Container laufen gehärtet. Passwörter kommen aus Dateien (`…_FILE`), nie aus Umgebungsvariablen im Klartext.
- Ändert ein Push etwas Betriebliches (Deploy-Skripte, Docker, Ports, Variablen, Datenbank-Rollen, neue Tabellen, Branches, Backup), wird die
  Betriebsdoku im zweiten Repository im selben Arbeitsgang nachgezogen.
- Neue Tabellen mit Sitzungs-, Geräte- oder Geheimnisdaten kommen in die Aufräumliste des Skripts, das Daten von stabil nach Beta kopiert.

## Sitzungsende

- Am Ende einer größeren Arbeit: kurz melden, welche Aufgaben an welchen Agent gingen, wo von der Tabelle abgewichen wurde und was die
  Gegenprüfung ergab (siehe 06). Skill `handoff` schreibt eine Übergabe für die nächste Sitzung.

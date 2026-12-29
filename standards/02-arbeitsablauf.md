# 02 Arbeitsablauf: Prüfen, Git, Versionen, Deploy

## Aufgabe beginnen

- Kleine Änderung mit klarem Ziel: direkt machen.
- Neue Funktion, Umbau oder unklarer Auftrag: zuerst eine kurze Spezifikation mit prüfbaren Kriterien (Skill `spezifikation`).
- Fehler: zuerst mit einem roten Test nachstellen (Skill `fehler-beheben`).
- Regeln regelmäßig kürzen und Veraltetes streichen (Skill `regeln-pflegen`).

## Vor jedem Commit

- Typecheck, Linter und alle Tests laufen sauber durch (Skill `verify`). Rot = nicht committen, Ursache beheben.
- Zusätzliche Prüfungen der gewählten Profile ausführen, zum Beispiel Handy-Ansicht oder Übersetzung.
- Jede Code-Änderung zieht im selben Arbeitsgang die betroffene Doku nach (siehe 07).
- Pflicht-Review durch einen Security-Reviewer vor Commits zu Zugriff, Formularen, Zahlungen, Anmeldung, Uploads,
  Verwaltung, Deploy und Secrets. Befunde werden im Code bestätigt und behoben, bevor gepusht wird.
- Zahlen von Tests und Dateien in der Doku nachziehen, wenn sie sich ändern.

## Git

- Committen und pushen ohne Rückfrage, sobald die Arbeit fertig und die Prüfung grün ist (Freigabe des Auftraggebers).
- Commit-Nachrichten kurz und beschreibend. Fehler mit einem neuen Commit beheben.
- **Solo-Projekt** (nur der Auftraggeber und Claude): Jede fertige Arbeit geht nach grüner Prüfung ohne Rückfrage auf `main`.
- **Team-Projekt** (weitere Personen ändern Code): Claude pusht nur auf einen Arbeitsbranch und öffnet einen Pull Request. Ein Mensch führt ihn zusammen.
- `CLAUDE.md` nennt die Art des Projekts. Fehlt die Angabe, gilt Team-Projekt.
- **`main` nie überschreiben oder löschen:** kein Force-Push, kein `--mirror`, kein `--prune`. Ein Hook (`.githooks/pre-push`) und der
  Wächter `guard.mjs` sperren das, weil GitHub `main` ohne Pro nicht schützt.
- Keine Geschichte umschreiben (`rebase`, `reset --hard`, `filter-branch`) ohne Rückfrage. Hat der Push einen Konflikt: holen,
  zusammenführen (`git merge`), erneut pushen.
- In Solo-Projekten keine Pull-Requests, außer der Auftraggeber verlangt sie.
- Keine Secrets, Schlüssel oder Keystores ins Repository.

## Versionen

- Drei Stellen nach Semantic Versioning: `<Bruch>.<Funktion>.<Fehlerbehebung>`, Start mit `0.1.0`. **Die Nummer ändert nur der Auftraggeber** („neue Version“).
- Alle anderen Änderungen werden sofort gepusht, ohne Nummer, ohne Versionsdatei, ohne Änderung an `package.json`.
  Ihre Punkte in Nutzersprache stehen im Änderungsprotokoll unter `## Unveröffentlicht`.
- **Standard in jedem Projekt: die Versionsdatei.** Im Hauptordner liegt genau eine leere Datei, die wie die Version heißt (zum Beispiel `0.1.24`).
  Sie zeigt die Version in der Dateiliste, ohne eine Datei zu öffnen. Ein Test prüft: genau eine Datei, Name gleich `version` in `package.json`, Datei leer.
  Das Release-Skript benennt sie um. Ein Projekt ohne diese Datei gilt als unvollständig.
- Ein Versionssprung (Skill `neue-version`):
  1. `package.json` und Lockfile anpassen: `npm version <neu> --no-git-tag-version`.
  2. Die leere Versionsdatei im Hauptordner mit `git mv` umbenennen (Release-Skript oder von Hand). Fehlt sie, neu anlegen.
  3. `CHANGELOG.md`: `## Unveröffentlicht` wird `## <Version> – <Datum>`; kurze Punkte in Nutzersprache, Admin-Punkte mit „(Admin)“.
  4. Technischen Eintrag unten in `docs/versionshistorie.md` anhängen.
  5. Prüfen, committen und nach den Git-Regeln pushen.
- Neuigkeiten für Nutzer nur auf ausdrückliches Wort des Auftraggebers.
- Sicherheitsfehler werden sofort gepusht, mit dem Hinweis dazu.

## Abhängigkeiten

- Neue Pakete und Versionen mindestens 14 Tage alt. Änderungen aus offiziellen Quellen prüfen. Lockfile reproduzierbar (`npm ci`).
- Keine Install-Skripte aus unbekannten Quellen. Ablauf im Skill `abhaengigkeit-aktualisieren`.

## Deploy und Betrieb

- Deployen, Installieren und rekursives Löschen fragen immer nach.
- Vor dem ersten Release und vor jedem App-Store-Upload läuft der Skill `vor-veroeffentlichung`.
- Vor dem Deploy steht fest, wie der Rückweg zur vorigen Version geht.
- Container laufen gehärtet. Passwörter kommen aus Dateien (`…_FILE`), nie aus Umgebungsvariablen im Klartext.
- Ändert ein Push etwas Betriebliches (Deploy-Skripte, Docker, Ports, Variablen, Rollen, Backup), wird die
  Betriebsdoku im selben Arbeitsgang nachgezogen.
- Kopien echter Daten für Tests enthalten keine Sitzungen, Geräte- oder Geheimnisdaten.

## Sitzungsende

- Am Ende einer größeren Arbeit: kurz melden, welche Aufgaben an welchen Agent gingen, wo von der Tabelle abgewichen wurde und was die
  Gegenprüfung ergab (siehe 06). Skill `handoff` schreibt eine Übergabe für die nächste Sitzung.

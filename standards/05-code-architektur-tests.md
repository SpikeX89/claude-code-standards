# 05 Code, Architektur, Tests, Texte

Verallgemeinert aus der WoD-Engine (TypeScript, Node, PostgreSQL, Docker, Vitest). Gilt für Projekte mit diesem Stack; bei anderem Stack die Ideen übernehmen.

## Standardbefehle

```bash
npm ci                   # Abhängigkeiten genau nach package-lock.json
npx tsc --noEmit         # Typecheck
npm run lint             # Linter (ESLint + typescript-eslint)
npx vitest run           # Tests
```

Ein Skill `verify` führt die vier Schritte aus und meldet je Schritt eine Zeile. Die Zeitgrenze je Test ist 30 s. Tests mit Datenbank laufen
gegen eine Wegwerf-Datenbank (eigener Cluster, nicht die echte). Die Zahl der Testdateien und Tests steht in `CLAUDE.md` und wird nachgezogen.

## Architektur

- Ein **Haupt-Router** rendert HTML inline und enthält Seitenrahmen, Menü und die großen Abläufe.
- **Seiten je Menübereich** in `src/pages/<bereich>.ts`, je mit eigener Routen-Funktion, die der Haupt-Router an der alten Stelle aufruft.
  Ein Bereich importiert Hilfen aus dem Haupt-Router; Querverweise zwischen Bereichen stehen nur in Funktionen, nie beim Laden.
  Tests und Skripte importieren nie einen Bereich. Weitere Aufteilung nur auf Freigabe: je Version ein Bereich, nur verschieben, alt/neu vergleichen.
- `src/engine/` Spiellogik, `src/data/` Daten und reine Regeln, `src/db/` **ein Repository je Entität**, `src/i18n/` Übersetzung,
  `src/http/` Kompression und Datenströme, `src/export/` Exporte, `deploy/` Skripte.
- Tests lesen Quelltext nur über einen Helfer (`serverSource()`), nie die Haupt-Datei direkt.
- Eine Anfrage hat einen Kontext (Konto, Pfad, Sprache, Ansicht, Zwischenspeicher) aus einer Datei.
- Zwei Prozesse je Welt: Spiel-Server und Verwaltung (nur Admin-Seiten, nur aus dem LAN), beide unter einer gemeinsamen Datenbank-Sperre.
- Große Dateien nicht mehrfach lesen: eine Dateikarte nennt Abschnitte und Zeilenbereiche. Danach gezielt lesen.
- Eine ADR (Architekturentscheidung) für jede Entscheidung mit Tragweite (neues Modul, neuer Prozess, neue Abhängigkeit).

## Daten und Migrationen

- Ein Repository je Entität; Geld und Ressourcen nur über deren Funktionen (siehe 03).
- Neue Tabellen werden in der Datenhaltungs-Doku beschrieben. Tabellen mit Sitzungs- oder Geheimnisdaten kommen in die Aufräumliste.
- **Startmigrationen:** einmalig (Merker in den Welt-Einstellungen), nur im Spielprozess (`gameOnly`), mit festen IDs statt `LIKE`, idempotent.
  Gestrichene Inhalte mit Ersatz (`…_ALIASES`) und nur bei betroffenem Bestand einer Migration.
- Bestandsschutz: Wer etwas schon nutzt, behält es, wenn eine Regel strenger wird.
- Neue Werte sind als „Vorschlag“ kalibrierbar (Welt-Einstellung) und nicht im Spielertext markiert.

## Tests

- **Jede Änderung am Quelltext hat einen Test** (Verhalten, Grenzfälle, Angriffsfälle). Ein Stop-Hook meldet Quelltext ohne Test.
- Tests zu Geldflüssen und Datenbank-Verhalten mit dem stärkeren Modell schreiben.
- Eigene Tests sichern Regeln ab (Glossar, Farben, Knopfreihen, mobile Ansicht, Übersetzung, Version). Eine neue Projektregel bekommt, wo möglich, einen Test.
- Zufall in Tests mit festem Seed (`Dice(seed)`), im Betrieb nur mit frischem Seed.
- Messskripte für Balance (Siegquoten, Wirtschaft, Dauer) laufen über einen `messer`-Agent und liefern Tabellen, keine Bewertung.
- Rot heißt: Ursache beheben. Einen Test nie überspringen, abschwächen oder löschen, damit er grün wird.

## Mehrsprachigkeit (Deutsch Quelle, Englisch beim Ausliefern)

- Neue Anzeigetexte als **ganze Sätze** schreiben. Mehrzahl über `plural()`. Jeder neue Text braucht eine englische Übersetzung.
- Werkzeuge: `scripts/i18nTodo.mts` (offene Texte), `scripts/i18nMerge.mts` (übernehmen, `--prune` entfernt Verwaiste, Zeile `<id>\t=` ignoriert technische Texte).
- **Spielernamen werden nie übersetzt** (Held, Konto, Gruppe, Rang, Mietling): im HTML über `nameHtml`, in Meldungen über `nameMark`,
  in Kampftexten über `combatName`. Ersatztexte wie „dein Held“ nie markieren.
- **Admin-Seiten werden nie übersetzt.** Push-Texte deutsch schreiben und ins Wörterbuch eintragen.
- Ein Stop-Hook meldet fehlende Übersetzungen; ein Agent `uebersetzer` trägt sie ein.

## Checkliste für neue Inhalte

Die Tests schlagen an, wenn etwas fehlt. Beispiel der WoD-Engine in `beispiele/wod-engine/.claude/rules/neue-inhalte.md`. Allgemein:

- Neue Seite: Tutorial-Text, Wiki-Link, Zeile in der Feature-Übersicht, Feedback-Bereich, Eintrag im Handy-Test.
- Neue Admin-Seite: in die richtige Menügruppe, in die Superuser-Werkzeuge bzw. die Nur-Admin-Pfade; nicht übersetzen.
- Neue Taktik-Aktion/Regel: Eintrag in der Regelübersicht. Neuer Begriff: Eintrag im Begriffsverzeichnis.
- Neue noch nicht freigegebene Funktion: Eintrag in einer Vorschau-Liste und überall über eine Prüfung (`previewFeatureAllowed`) absichern.
- Neue Premium- oder Kristall-Funktion: Schlüssel in der zentralen Liste; Kauf-Links mit Rückweg.
- Neue Benachrichtigung: jede hat ein Ziel (`push.url`). Meldungen nur für Admins mit `kind: "admin"`.
- PDFs nur über den eigenen Erzeuger, keine Bibliothek.

## Spielbalance und Inhalte (für Spiele)

- Größere Balance- und Design-Änderungen nur nach ausdrücklicher Freigabe. Claude liefert Messwerte, Einschätzung und Empfehlung.
- Dungeons und Gegner werden kalibriert (Ziel-Siegquoten je Gruppengröße, Prüfskripte). Neue Dungeons hängen hinten an; Sortieren über eine feste Funktion.
- Keine Gold-Schleifen: Herstellen darf nie mehr bringen als Kaufen plus Verkauf (Händler zahlt für Hergestelltes nur einen Anteil des Grundwerts).
- Neue Texte nutzen die Namen der eigenen Welt; ein Test meldet fremde Namen und Vorlagennamen in sichtbaren Texten.
- Quellen (PDF, Tabellen) liegen im zweiten Repository, nie im Spiel-Repository. Fremdes Regelwerk mit Lizenzvermerk (OGL), eigene Texte.

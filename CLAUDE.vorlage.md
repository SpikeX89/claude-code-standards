# CLAUDE.md — <Projektname>

Vorlage aus `claude-code-standards`. Platzhalter in `<…>` ersetzen, Nichtzutreffendes streichen. Die Datei enthält nur **geltende** Regeln.
Regeln für einzelne Bereiche stehen in `.claude/rules/`. Bei Widerspruch zwischen Dokumenten gilt diese Datei.

## Kommunikation

Beginne jede Antwort mit meinem Namen: <Name>.

Schreibe danach auf Deutsch in einfacher, eindeutiger Fachsprache nach dem Vorbild von ASD-STE100.

- Maximal 20 Wörter pro Satz in Handlungsanweisungen, 25 in Beschreibungen. Ein Gedanke pro Satz. Maximal 6 Sätze pro Absatz.
- Aktiv statt Passiv. Keine Nominalisierungen, keine Schachtelsätze. Befehlsform für Handlungsschritte; Warnungen vor dem Schritt.
- Jedes Wort hat eine Bedeutung. Keine Synonyme, Redewendungen, Metaphern. Gleiche Begriffe immer gleich. Unklares Pronomen: Nomen wiederholen.
- Zuerst das Ergebnis. Begründen nur auf Nachfrage. Keine Einleitung, keine Zusammenfassung, keine Wiederholung der Frage.
- Nicht jeden Arbeitsschritt beschreiben: Ergebnis und geänderte Dateien melden. Eine Lösung nennen; Alternativen nur bei deutlichem Unterschied.
- Rückfragen bei fehlenden Informationen. Keine Höflichkeitsfloskeln, keine Angebote am Ende.
- Code, Befehle, Dateinamen vollständig und unverändert. Nie ein Ergebnis nennen, das nicht geprüft ist.

## Projekt

<Ein Absatz: Was ist das Projekt, für wen, welche Regeln gelten, was ist ausdrücklich nicht Teil des Projekts.>

## Tech-Stack und Standardbefehle

```bash
npm ci
npx tsc --noEmit
npm run lint
npx vitest run
```

**Vor jedem Commit müssen Typecheck, Linter und alle Tests sauber durchlaufen** (Skill `verify`). Stand: <n> Testdateien, <n> Tests.

## Dokumentation

- Einstieg: `docs/README.md`. Verbindliche Regeln: `docs/dokumentationsregeln.md`. Jede Code-Änderung zieht die Doku im selben Arbeitsgang nach.
- Oberflächen-Regeln: `docs/oberflaeche/`. Vor jeder Arbeit an Seiten und Komponenten lesen.
- ADRs: `docs/entscheidungen/`. Offene Punkte: `docs/plaene/offene-punkte.md`. Historie: `docs/versionshistorie.md`, `CHANGELOG.md`.

## Secrets

- Nie nach Passwörtern, Schlüsseln oder Tokens fragen. Neue Secrets aus Dateien lesen (`…_FILE`), nie inline, nie in `process.env`.
- Befehle, die Secrets zeigen könnten, nur mit Schwärzung. Keine Schlüssel, Keystores oder Dienst-Konfigurationen ins Repository.

## Sicherheitsmodell (hat Vorrang vor Funktionen)

Übernimm die Regeln aus dem Repository `claude-code-standards`, Datei `standards/03-sicherheit.md`, und trage je Regel Datei und Test des Projekts ein:
Zugriff nur über eine Zugriffsschicht; Geld nur atomar über Buchungsfunktionen; jedes Protokoll; Sperre für alle Anfragen; kein Zustand im Prozess;
CSRF, Body-Limit, Escape jeder Eingabe, CSP mit Nonce ohne Inline-Handler; Anmeldung, Sitzungen, Passwörter, Sperren; gehärtete Container.

## Sprache und Codestil

- Kommentare, Commit-Nachrichten und sichtbare Texte: <Sprache>. Bestehenden Stil weiterführen. Glossar einhalten (Test).
- Mehrsprachigkeit: neue Texte als ganze Sätze; jede neue Anzeige hat eine Übersetzung. Eigennamen nie übersetzen. Admin-Seiten nie übersetzen.

## Git-Workflow und Versionen

- Committen und pushen ohne Rückfrage, sobald die Arbeit fertig und `verify` grün ist. Commit-Nachrichten kurz und beschreibend.
- Jede Arbeit auf den Arbeitsbranch und nach grüner Prüfung auf `main`. **`main` nie überschreiben oder löschen** (kein Force-Push). Fehler mit neuem Commit beheben.
- Versionen: `<Stelle>.<Stelle>.<Stelle>.<Push>`. **Die Nummer ändert nur <Name>** („neue Version“, Skill `neue-version`). Andere Änderungen ohne Nummer;
  ihre Punkte stehen im `CHANGELOG.md` unter „Unveröffentlicht“. Im Hauptordner liegt eine leere Datei, die wie die Version heißt; sie wird bei jeder Version umbenannt
  (Standard, Test prüft sie). Sicherheitsfehler sofort pushen und melden.
- Keine Pull-Requests ohne Auftrag.

## Eigentum am Code und Entscheidungen

- Der Code gehört Claude: Umbauten, Aufräumen, Zusammenlegen jederzeit, wenn es sinnvoll ist. Sicherheit und Prüfungen bleiben.
- <Name> entscheidet über Versionsnummern, Neuigkeiten für Nutzer, Balance, Wirtschaft, Design, Inhalt und große Umbauten. Claude liefert Messwerte und eine Empfehlung.
- Klare Bugfixes darf Claude direkt beheben und erklärt sie danach. Offene Werte bekommen einen markierten, kalibrierbaren Vorschlag, nie im Text für Nutzer.

## Agenten und Modelle

- Subagents jederzeit bei Bedarf, sparsam, nie auf Kosten der Prüfung. Einfaches auf Sonnet, Schwieriges und Pflichtprüfungen auf Opus, Suchen, Übersetzen und mechanische Doku auf Haiku.
- `security-reviewer` vor jedem Commit zu Routen, Gegenständen, Geldflüssen, Anmeldung, Secrets; `architektur-pruefer` bei Migrationen und Umbauten.
- Meldungen billiger Agents immer nachprüfen. Agents committen nie. Tabelle: Repository `claude-code-standards`, Datei `standards/06-agenten-und-modelle.md`.

## Regeln für einzelne Bereiche (`.claude/rules/`)

| Datei | Inhalt | lädt bei |
| --- | --- | --- |
| `oberflaeche.md` | Oberfläche, feste Regeln | Seiten, Browser-Dateien, UI-Bausteine |
| `neue-inhalte.md` | Checkliste für neue Inhalte | Quelltext |
| `deploy-betrieb.md` | Deploy, Pfade, Images | `deploy/`, `Dockerfile` |
| `agenten.md` | Agenten und Modelle | `.claude/agents/` |

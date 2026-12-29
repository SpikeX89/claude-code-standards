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

<Stack in einem Satz. Die Befehle gelten für das Profil `typescript-node`, sonst ersetzen.>

```bash
npm ci
npx tsc --noEmit
npm run lint
npx vitest run
```

**Vor jedem Commit müssen Typecheck, Linter und alle Tests sauber durchlaufen** (Skill `verify`). Stand: <n> Testdateien, <n> Tests.

## Dokumentation

- Einstieg: `docs/README.md`. Verbindliche Regeln: `docs/dokumentationsregeln.md`. Jede Code-Änderung zieht die Doku im selben Arbeitsgang nach.
- Neue Ordner erst anlegen, wenn es Inhalt gibt. ADRs: `docs/entscheidungen/`. Spezifikationen: `docs/plaene/`. Offene Punkte: `docs/plaene/offene-punkte.md`. Historie: `docs/versionshistorie.md`, `CHANGELOG.md`.

## Secrets

- Nie nach Passwörtern, Schlüsseln oder Tokens fragen. Neue Secrets aus Dateien lesen (`…_FILE`), nie inline, nie in `process.env`.
- Befehle, die Secrets zeigen könnten, nur mit Schwärzung. Keine Schlüssel, Keystores oder Dienst-Konfigurationen ins Repository.

## Sicherheitsmodell (hat Vorrang vor Funktionen)

- Zugriff nur über eine Zugriffsschicht; jede Aktion mit einer ID prüft dort Besitz und Rechte. Der Server prüft alles.
- Jede Eingabe hat Grenzen und kommt nie ungeprüft in SQL, Befehle, Pfade, HTML oder Adressen.
- Zusammengehörige Änderungen sind atomar. Kein dauerhafter Zustand im Prozess.
- Regeln der gewählten Profile: `.claude/rules/`. Code und Test je Regel: `docs/architektur/sicherheit.md`.
- Regeln nur für dieses Projekt: <…>

## Sprache und Codestil

- Kommentare, Commit-Nachrichten und sichtbare Texte: <Sprache>. Bestehenden Stil weiterführen. Gleiche Begriffe gleich benennen; gibt es ein Glossar, gilt es.

## Git-Workflow und Versionen

- Committen und pushen ohne Rückfrage, sobald die Arbeit fertig und `verify` grün ist. Commit-Nachrichten kurz und beschreibend.
- Art: <Solo-Projekt: fertige Arbeit nach grüner Prüfung direkt auf `main` | Team-Projekt: nur Arbeitsbranch und Pull Request>.
- **`main` nie überschreiben oder löschen** (kein Force-Push). Fehler mit neuem Commit beheben.
- Versionen: drei Stellen, zum Beispiel `0.1.0`. **Die Nummer ändert nur <Name>** („neue Version“, Skill `neue-version`). Andere Änderungen ohne Nummer;
  ihre Punkte stehen im `CHANGELOG.md` unter „Unveröffentlicht“. Im Hauptordner liegt eine leere Datei, die wie die Version heißt; sie wird bei jeder Version umbenannt
  (Standard, Test prüft sie). Sicherheitsfehler sofort pushen und melden.
- Solo-Projekt: keine Pull-Requests ohne Auftrag.

## Eigentum am Code und Entscheidungen

- Der Code gehört Claude: Umbauten, Aufräumen, Zusammenlegen jederzeit, wenn es sinnvoll ist. Sicherheit und Prüfungen bleiben.
- <Name> entscheidet über Versionsnummern, Neuigkeiten für Nutzer, Fachregeln, Preise, Design, Inhalt und große Umbauten. Claude liefert Messwerte und eine Empfehlung.
- Klare Bugfixes darf Claude direkt beheben und erklärt sie danach. Offene Werte bekommen einen markierten, kalibrierbaren Vorschlag, nie im Text für Nutzer.

## Abläufe (Skills)

- Größere oder unklare Aufgabe: `spezifikation` vor dem Bau. Kleine Änderungen direkt machen.
- Fehler: `fehler-beheben`, zuerst ein roter Test.
- Vor jedem Commit: `verify`. Vor einem Release: `vor-veroeffentlichung`. Regeln veraltet oder zu lang: `regeln-pflegen`.

## Agenten und Modelle

- Subagents jederzeit bei Bedarf, sparsam, nie auf Kosten der Prüfung. Einfaches auf Sonnet, Schwieriges und Pflichtprüfungen auf Opus, Suchen, Übersetzen und mechanische Doku auf Haiku.
- `security-reviewer` vor jedem Commit zu Zugriff, Zahlungen, Anmeldung, Uploads, Deploy, Secrets; `architektur-pruefer` bei Migrationen und Umbauten.
- Meldungen billiger Agents immer nachprüfen. Agents committen nie. Tabelle: Repository `claude-code-standards`, Datei `standards/06-agenten-und-modelle.md`.

## Regeln für einzelne Bereiche (`.claude/rules/`)

Claude lädt eine Regeldatei, sobald es eine Datei aus ihrem `paths:` liest. Gewählte Profile: <typescript-node, web-ui, …>.
Eigene Bereiche dieses Projekts: <zum Beispiel `neue-inhalte.md`, `deploy-betrieb.md`>.

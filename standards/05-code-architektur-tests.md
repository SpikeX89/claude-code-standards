# 05 Code, Architektur, Tests

Diese Regeln gelten für jede Sprache. Regeln für einen Stack stehen in den Profilen `typescript-node`, `postgres` und `mehrsprachig`.

## Standardbefehle

- `CLAUDE.md` nennt die genauen Befehle für Installation, Typecheck, Linter, Tests und einen einzelnen Test.
- Der Skill `verify` führt sie aus und meldet je Schritt eine Zeile.
- Die Installation folgt genau der Lockdatei.

## Architektur

- Fachlogik ist von Oberfläche, Datenbank und fremden Diensten getrennt und ohne sie testbar.
- Abhängigkeiten zeigen in eine Richtung: Oberfläche → Fachlogik → Datenzugriff. Keine Kreise.
- Dem vorhandenen Muster folgen. Ein zweites Muster braucht einen Grund.
- Die einfachste Lösung wählen, die den Auftrag erfüllt. Keine Abstraktion für einen Bedarf, den es noch nicht gibt.
- Große Dateien nach Bereichen teilen. Beim Verschieben nur verschieben und das Verhalten vorher und nachher vergleichen.
- Eine ADR (Architekturentscheidung) für jede Entscheidung mit Tragweite (neues Modul, neuer Prozess, neue Abhängigkeit).

## Daten und Migrationen

- Eine Migration läuft einmal oder ohne Schaden mehrfach. Sie hat einen Rückweg oder eine Sicherung.
- Die vorige Version der App kann das neue Schema lesen, solange beide laufen können.
- Bestandsschutz: Wer etwas schon nutzt, behält es, wenn eine Regel strenger wird.

## Tests

- **Jede Änderung am Verhalten hat einen Test** (Verhalten, Grenzfälle, Angriffsfälle). Ein Stop-Hook meldet Quelltext ohne Test.
- Tests prüfen Verhalten, nicht den Text des Quellcodes.
- Tests laufen ohne Netz, mit festem Startwert für Zufall und steuerbarer Zeit.
- Tests mit Datenbank laufen gegen eine Wegwerf-Datenbank, nie gegen die echte.
- Eine neue Projektregel bekommt, wo möglich, einen Test.
- Rot heißt: Ursache beheben. Einen Test nie überspringen, abschwächen oder löschen, damit er grün wird.

## Checklisten und Werte

- Braucht eine neue Seite, Funktion oder ein neuer Inhalt mehrere Einträge, steht die Checkliste in `.claude/rules/` des Projekts.
- Größere Änderungen an Fachregeln und Preisen nur nach ausdrücklicher Freigabe. Claude liefert Messwerte, Einschätzung und Empfehlung.
- Werte messen, nicht schätzen. Fremde Inhalte nur mit Lizenzvermerk.

# 07 Dokumentation

Vorlage: `beispiele/wod-engine/docs/dokumentationsregeln.md`. Ziel: eine Wahrheit je Thema, aktuell, am Code überprüfbar.

## Grundsätze

1. **Eine maßgebliche Quelle je Thema.** Eine Tabelle in `docs/README.md` nennt sie. Andere Stellen verlinken, statt zu kopieren.
2. **Doku im selben Arbeitsgang wie der Code.** Eine Änderung ist erst fertig, wenn die betroffene Doku stimmt.
3. **Nichts erfinden.** Jede Aussage trägt ihre Art: *Entscheidung* (wer, wann, Version), *Projektregel* (durchgesetzt von Code oder Test),
   *Ist-Zustand*, *Vorschlag*, *Offen*. Was nicht geprüft wurde, heißt „ungeprüft“.
4. **Mit dem Code verknüpfen:** Pfade ab Wurzel in Backticks, Funktionen und Konstanten mit Namen, Tests nennen, relative Links.
5. **Nichts löschen, was nicht gesichert ist.** Veraltetes markieren („veraltet – gültig ist …“) oder nach `docs/archiv/` verschieben.
6. Kurze Sätze, Glossar-Begriffe.

## Wann was aktualisiert wird

| Änderung | Dokumentation |
|---|---|
| neue UI-Komponente, neuer Knopf-Typ | Oberflächen-Doku (Komponenten, Knöpfe); vorher prüfen, ob eine Variante reicht |
| Farbe, Schrift, Abstand, Umbruchstelle | Token im Code (alle Designs) und Token-Doku; Kontrast prüfen |
| neues Interaktionsverhalten | Interaktions-Doku |
| neues Modul, neuer Prozess, neue Abhängigkeit | Architektur-Doku; bei Tragweite eine ADR |
| neue Tabelle | Datenhaltungs-Doku; Sitzungs-/Geheimnisdaten auch in die Aufräumliste |
| neue Umgebungsvariable | Konfigurations-Doku |
| neue Route oder Seite | Feature-Übersicht, Tutorial-Text, Wiki-Link |
| geänderte Geschäftsregel | Feature- oder Konzept-Doku; Werte als *Vorschlag* oder *Entscheidung* kennzeichnen |
| Entscheidung des Auftraggebers | Versionshistorie; gilt sie dauerhaft, in `CLAUDE.md` bzw. die passende Regeldatei; offene Frage schließen |
| Änderung der Claude-Code-Einrichtung | Einrichtungs-Doku und der Test, der sie prüft |
| Sicherheitsregel | `CLAUDE.md` (maßgeblich) und Sicherheits-Doku (Verweis) |
| neue Version | Versionsdatei, `package.json`, Änderungsprotokoll (Spielersprache), technischer Eintrag in der Versionshistorie |
| neue Doku-Datei | in `docs/README.md` eintragen |
| Betrieb (Deploy, Docker, Ports, Variablen, Rollen, Backup) | Betriebsdoku im zweiten Repository nachziehen |
| neue Quelle (PDF, Tabelle) | nur ins Quellen-Repository, nie ins Projekt |

## Vor dem Abschluss prüfen

- Stimmen genannte Dateien, Funktionen, Tests noch? Funktionieren die Links?
- Steht dieselbe Regel an zwei Stellen unterschiedlich? Dann eine Stelle zur Quelle machen.
- Typecheck und Tests sind grün (manche Tests lesen Doku-Dateien).

## Ordnung

| Art | Ordner |
|---|---|
| Aufbau des Codes | `architektur/` |
| Arbeit am Projekt | `entwicklung/` |
| Aussehen und Verhalten der Oberfläche | `oberflaeche/` |
| Grundlegende Entscheidung | `entscheidungen/` (ADR, durchnummeriert) |
| Spielsystem | `design/`, `features/` |
| Inhalte (Welt, Dungeons, Quests) | `inhalte/` |
| Pläne, offene Punkte | `plaene/` |
| Prüfberichte | `audits/` |
| Abgleiche, Ist-Analysen | `auswertungen/` |
| Veraltetes | `archiv/` |

## Zwei Änderungsprotokolle

- `CHANGELOG.md`: Spielersprache, je Version; Änderungen ohne Versionsnummer stehen unter „Unveröffentlicht“. Admin-Punkte mit „(Admin)“.
- `docs/versionshistorie.md`: technisch, mit Begründung, Dateien, Messungen, Tests. Veraltete Einträge bleiben; bei Widerspruch gilt `CLAUDE.md`.
- `CLAUDE.md` enthält nur **geltende** Regeln. Regeln für einen Bereich stehen in `.claude/rules/`.

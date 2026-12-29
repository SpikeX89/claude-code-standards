# Optionale Agents

Fertige, neutrale Agent-Dateien. Kopiere nur, was das Projekt braucht. Claude lädt die Beschreibung jedes Agents in jeder Sitzung.

```bash
cp ../claude-code-standards/agenten/{leser,test-writer}.md .claude/agents/
```

`security-reviewer` und `architektur-pruefer` liegen schon in `projekt-vorlage/.claude/agents/`.

| Agent | Modell | Aufgabe | Schreibt | Wähle ihn, wenn … |
|---|---|---|---|---|
| [`leser`](leser.md) | haiku | Suchen, lesen, Ausgaben kürzen | nichts | das Projekt groß ist |
| [`handwerker`](handwerker.md) | sonnet | Mechanische Änderungen nach Muster | alles außer Einrichtung | oft viele gleiche Änderungen anfallen |
| [`test-writer`](test-writer.md) | sonnet | Tests schreiben | `tests/` | jedes Projekt mit Tests |
| [`fehlersucher`](fehlersucher.md) | sonnet | Ursache roter Tests finden | nichts | die Testsuite groß ist |
| [`doku-pfleger`](doku-pfleger.md) | haiku | Dokumentation nachziehen | `docs/`, `CHANGELOG.md` | die Doku umfangreich ist |
| [`messer`](messer.md) | sonnet | Messwerte als Tabelle | nichts | es Messskripte gibt |
| [`uebersetzer`](uebersetzer.md) | haiku | Übersetzungen eintragen | `src/i18n/` | Profil `mehrsprachig` |
| [`inhalt-schreiber`](inhalt-schreiber.md) | opus | Texte nach freigegebener Vorgabe | `src/data/`, `docs/inhalte/` | das Projekt viele Inhaltstexte hat |
| [`pruefer-mobil`](pruefer-mobil.md) | sonnet | Handy-Ansicht prüfen | nichts | Profil `web-ui` |
| [`pentester`](pentester.md) | opus | Angriffsversuch auf die lokale Testinstanz | nichts | es eine Testinstanz gibt |
| [`manager`](manager.md) | opus | Hauptgespräch als Projektleiter | alles | mehrere Agents im Einsatz sind |

## Schreibbereiche

Der Wächter `guard.mjs` erzwingt die Schreibbereiche für die Datei-Werkzeuge. Sie stehen unter `agentWriteScopes` in `.claude/hooks/config.json`. Die Bereiche
oben sind schon eingetragen. Liegen die Ordner im Projekt anders, ändere dort und im Agent den Pfad. Bash begrenzt der Wächter nicht.

Regeln für Einsatz und Modelle: `standards/06-agenten-und-modelle.md`.

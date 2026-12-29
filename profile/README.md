# Profile

Der Kern (`standards/` und `projekt-vorlage/`) gilt für jedes Projekt. Ein Profil ergänzt Regeln oder Dateien für eine Eigenschaft des Projekts.
Kopiere nur Profile, die zutreffen:

```bash
cp -r ../claude-code-standards/profile/<name>/. .
```

| Profil | Wähle es, wenn … | Inhalt |
|---|---|---|
| `typescript-node` | das Projekt TypeScript und Node nutzt | Regeln, Pakete, Linter, Tests, Docker, CI |
| `web-ui` | es Webseiten für Menschen hat | Regeln, Skill `modern-web-standards`, Ordner für Oberfläche |
| `mobile-app` | es eine App für Android oder iOS ist | Regeln, Gerätetest mit 25 Punkten |
| `server-html` | der Server HTML ohne Framework erzeugt (mit `web-ui`) | Regeln, Ordner für Seiten |
| `postgres` | es PostgreSQL nutzt | Regeln, Ordner für Datenbank |
| `konten-login` | Nutzer sich anmelden | Regeln |
| `zahlungen` | es Geld, Guthaben oder Bestände bucht | Regeln |
| `mehrsprachig` | die Oberfläche mehrere Sprachen hat | Regeln, Ordner für Wörterbücher |

Die Regeln liegen in `.claude/rules/<profil>.md`. Claude lädt sie, sobald es eine Datei aus `paths:` liest. Passe `paths:` an die Ordner des Projekts an.

## Wohin gehört eine neue Regel?

1. Gilt sie in jedem Projekt? → Kern.
2. Gilt sie in mindestens zwei Projekten mit derselben Eigenschaft? → Profil.
3. Gilt sie nur in einem Projekt? → `CLAUDE.md` oder `.claude/rules/` dieses Projekts, nicht hierher.
4. Kann ein Test, ein Hook oder eine Sperre sie erzwingen? → dort umsetzen und die Regel kurz halten.

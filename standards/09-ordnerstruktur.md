# 09 Ordnerstruktur eines neuen Projekts

Jedes neue Projekt bekommt dieselbe Struktur. Das Skelett liegt als `projekt-vorlage/` in diesem Repository: kopieren, Platzhalter ersetzen, leere Ordner
behalten oder löschen. Vorbild ist ein ausgereiftes Projekt dieses Stacks (TypeScript, Node, PostgreSQL, Docker, Vitest).

## Kopieren

```bash
cp -r claude-code-standards/projekt-vorlage/. <neues-projekt>/
cp claude-code-standards/CLAUDE.vorlage.md <neues-projekt>/CLAUDE.md
cp -r claude-code-standards/profile/typescript-node/. <neues-projekt>/   # je gewähltes Profil eine Zeile, siehe profile/README.md
cd <neues-projekt> && git init && git config core.hooksPath .githooks
```

`projekt-vorlage/.githooks/pre-push` ist der fertige Push-Schutz für `main`. Das Profil `typescript-node` bringt `package.json`, Lockfile, Konfiguration, `Dockerfile`, Workflows, Versionsdatei und einen kleinen Server mit Tests mit. Fast jeder Ordner enthält eine kurze `README.md` mit seinem Zweck; sie hält leere Ordner im Repository und bleibt als Wegweiser stehen.

## Baum

```
<projekt>/
  CLAUDE.md                 Regeln des Projekts (aus CLAUDE.vorlage.md)
  README.md                 Einstieg: Zweck, Schnellstart
  CHANGELOG.md              Nutzersprache je Version; "Unveröffentlicht" oben
  <Versionsdatei>           Pflicht: leere Datei, heißt wie die Version, zum Beispiel 0.1.24 (Regel in 02)
  package.json, package-lock.json, tsconfig*.json, eslint.config.js, vitest.config.ts
  Dockerfile, .dockerignore
  .editorconfig, .gitignore, .nvmrc
  .claude/                  Einrichtung für Claude Code (siehe 08)
    settings.json           Rechte und Hooks
    agents/  hooks/  rules/  skills/  tests/
  .githooks/pre-push        Schutz für main
  .github/workflows/        Prüfläufe (CI, Sicherheitsprüfung)
  src/
    server.ts               Haupt-Router (oder anderer Einstieg)
    requestContext.ts       Kontext einer Anfrage
    browser/                festes CSS und Browser-Skripte
    data/                   Daten und reine Regeln
    db/                     ein Repository je Entität
    engine/                 Fachlogik
    export/                 Exporte (Markdown, PDF)
    http/                   Kompression, Datenströme
    i18n/                   Übersetzung
    models/                 Typen
    pages/                  Seiten je Menübereich, je eine Routen-Funktion
  tests/                    Tests; tests/db/ nur mit Test-Datenbank
  scripts/                  Skripte für Messung, Prüfung, Wartung
  deploy/                   Deploy- und Backup-Skripte mit README
  assets/                   Bilder und feste Dateien
  docs/                     Dokumentation (siehe 07)
```

Je nach Projekt kommen hinzu: `app/` (Hülle für eine mobile App, nicht im Docker-Image), `src/mail/`, `src/payments/`, `src/tools/`.

## Regeln

1. **Neue Ordner und Dateien gehören an den Platz dieser Tabelle.** Passt nichts, entscheidet eine ADR in `docs/entscheidungen/`.
2. **Eine Datei, ein Zweck.** Große Dateien teilt man je Bereich; die Dateikarte in `docs/entwicklung/dateikarte.md` nennt Abschnitte und Zeilen.
3. **Doku spiegelt den Code.** Jeder Ordner unter `src/` hat eine Zeile in `docs/architektur/verzeichnisse-und-module.md`.
4. **Keine Quelldokumente, keine Secrets, keine Build-Ausgabe im Repository.** Quellen liegen außerhalb des Projekts, Secrets in Dateien außerhalb, `dist/` in `.gitignore`.
5. **Tests liegen unter `tests/`** und lesen Quelltext nur über einen Helfer, nie die Haupt-Datei direkt.
6. **Skripte unter `scripts/` importieren keine Seiten.** Seiten importieren Hilfen aus dem Haupt-Router, nur in Funktionen, nie beim Laden.

## Doku-Ordner

| Ordner | Inhalt |
|---|---|
| `architektur/` | Überblick, Module, Datenhaltung, Sicherheit |
| `entwicklung/` | Befehle, Konventionen, Konfiguration, Tests, Betrieb, Claude-Code-Einrichtung, Dateikarte |
| `oberflaeche/` | Tokens, Komponenten, Knöpfe, Interaktion, Layout |
| `entscheidungen/` | ADRs mit Vorlage `ADR-0000-vorlage.md` |
| `design/`, `features/`, `inhalte/` | Fachliche Regeln, Feature-Wegweiser, Inhalte |
| `plaene/` | Pläne und `offene-punkte.md` |
| `audits/`, `auswertungen/`, `wartung/` | Prüfberichte, Abgleiche, Widersprüche und Lücken |
| `archiv/` | Veraltetes (nie löschen, was nicht gesichert ist) |

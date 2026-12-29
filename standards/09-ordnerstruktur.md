# 09 Ordnerstruktur eines neuen Projekts

Ein neues Projekt startet klein. Der Kern liegt in `projekt-vorlage/`. Profile bringen ihre Ordner mit. Alle anderen Ordner entstehen erst, wenn es Inhalt gibt.

## Kopieren

```bash
cp -r claude-code-standards/projekt-vorlage/. <neues-projekt>/
cp claude-code-standards/CLAUDE.vorlage.md <neues-projekt>/CLAUDE.md
cp -r claude-code-standards/profile/typescript-node/. <neues-projekt>/   # je gewähltes Profil eine Zeile, siehe profile/README.md
cd <neues-projekt> && git init && git config core.hooksPath .githooks
```

## Kern (jedes Projekt)

```
<projekt>/
  CLAUDE.md                 Regeln des Projekts (aus CLAUDE.vorlage.md)
  README.md                 Einstieg: Zweck, Schnellstart
  CHANGELOG.md              Nutzersprache je Version; "Unveröffentlicht" oben
  <Versionsdatei>           Pflicht: leere Datei, heißt wie die Version, zum Beispiel 0.1.0 (Regel in 02)
  .editorconfig, .gitignore
  .claude/                  Einrichtung für Claude Code (siehe 08)
  .githooks/pre-push        Schutz für main
  tests/                    Tests, je Thema eine Datei
  docs/
    README.md               Übersicht und maßgebliche Quellen
    dokumentationsregeln.md
    architektur/sicherheit.md   Code und Test je Sicherheitsregel
    entscheidungen/         ADRs mit Vorlage
    plaene/                 Spezifikationen, offene-punkte.md
    versionshistorie.md     technische Historie
```

Das Profil `typescript-node` bringt die Versionsdatei mit. In anderen Projekten legst du sie selbst an.

## Ordner aus Profilen

| Profil | Ordner und Dateien |
|---|---|
| `typescript-node` | `package.json`, Konfiguration, `Dockerfile`, `.dockerignore`, `.nvmrc`, `.github/`, `src/server.ts`, Tests |
| `web-ui` | `docs/oberflaeche/`, `src/browser/` |
| `server-html` | `src/pages/`, `src/http/` |
| `postgres` | `src/db/`, `tests/db/`, `docs/architektur/datenhaltung.md` |
| `mehrsprachig` | `src/i18n/` |
| `mobile-app` | `docs/pruefungen/geraetetest.md` |

## Ordner bei Bedarf

Lege den Ordner mit diesem Namen an, sobald die erste Datei dafür entsteht. Bringt ein Framework eine eigene Struktur mit, gilt die Struktur des Frameworks.

| Ordner | Inhalt |
|---|---|
| `src/engine/` | Fachlogik ohne Oberfläche und Datenbank |
| `src/data/` | Fachdaten, Konstanten, reine Regeln |
| `src/models/` | gemeinsame Typen |
| `src/export/` | Exporte |
| `scripts/` | Skripte für Messung, Prüfung, Wartung |
| `deploy/` | Deploy- und Backup-Skripte |
| `assets/` | Bilder und feste Dateien |
| `docs/architektur/` | Überblick, Module |
| `docs/entwicklung/` | Konfiguration, Betrieb, Test-Datenbank, `dateikarte.md` für große Dateien |
| `docs/features/`, `docs/inhalte/` | Feature-Übersicht, fachliche Regeln und Inhalte |
| `docs/audits/` | Prüfberichte und Auswertungen |
| `docs/archiv/` | Veraltetes |

## Regeln

1. Passt eine Datei in keinen Ordner dieser Listen, entscheidet eine ADR in `docs/entscheidungen/`.
2. Eine Datei hat einen Zweck. Große Dateien teilt man nach Bereichen.
3. Keine leeren Ordner und keine leeren Doku-Dateien auf Vorrat.
4. Keine Quelldokumente, keine Secrets und keine Build-Ausgabe im Repository.
5. Trage jeden neuen Doku-Ordner in `docs/README.md` ein.

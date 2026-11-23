# Oberfläche: Design-System und UI-Regeln

Dieses Verzeichnis ist die **maßgebliche Referenz für Aussehen und Verhalten** der Oberfläche von „Wardens of Dawn“. Wer eine Seite baut
oder ändert, richtet sich danach – auch ein Programmier-LLM, das den bisherigen Chatverlauf nicht kennt.

| Datei | Inhalt |
|---|---|
| [tokens.md](tokens.md) | Farben je Design, Schrift, Abstände, Radien, Schatten, Umbruchstellen |
| [knoepfe.md](knoepfe.md) | Knopf-Varianten, Maße, Zustände, Beschriftung, Bestätigung |
| [komponenten.md](komponenten.md) | Seitenrahmen, Navigation, Formulare, Fenster, Karten, Tabellen, Meldungen, Tooltips, Status |
| [interaktion.md](interaktion.md) | was nach Klicks passiert, Laden, Erfolg, Fehler, Bestätigung, Tastatur, Touch |
| [layout-und-responsive.md](layout-und-responsive.md) | Seitenaufbau, Handy/Tablet/PC, Admin-Abweichungen |
| [symbole-und-bilder.md](symbole-und-bilder.md) | Zeichen-Vokabular, Emojis, Icons, Bilddateien |
| [seitenschema-bestandsaufnahme.md](seitenschema-bestandsaufnahme.md) | Bestandsaufnahme der Listen- und Kartenseiten und das einheitliche Seitenschema (S-1 bis S-5 freigegeben 10.11.2026, Umsetzung in Etappen) |
| [seitenaufbau-begriffe.md](seitenaufbau-begriffe.md) | **Namen der Seitenteile** mit beschrifteten Bildern der vier Seitenarten (Liste, Karten, Baum, Bogen) und der Bausteine – so heißt, was man verbessern möchte |

## Wie das System technisch aufgebaut ist

- **Kein CSS-Framework, keine Komponentenbibliothek.** Der Server erzeugt HTML als Zeichenketten (`src/server.ts`), alle Grundregeln stehen
  im CSS-Block `pageStyle` (dort auch die Tokens in `:root`), die Designs in `themeStyles` (`src/data/themes.ts`). Beides wird als gecachte
  Datei `/static/app.<hash>.css` ausgeliefert. → [ADR-0004](../entscheidungen/ADR-0004-server-html-ohne-framework.md)
- **Bausteine als Funktionen**: `notice`, `emptyState`, `tabBar`, `toggleSwitch` (`src/data/uiBlocks.ts`), dazu Funktionen in
  `src/server.ts` (`pageShell`, `renderItemFilterBar`, `itemPopupLink`, `compactPager`, `boardFormModal` …).
- **Verhalten über Daten-Attribute**, nicht über Inline-Handler (strenge CSP): `data-confirm`, `data-autosubmit`, `data-autosave`,
  `data-keep-view`, `data-keep-fresh`, `data-popup`, `data-live-output`, `data-nav-top` … ausgewertet in `DELEGATED_HANDLERS_JS`. → [ADR-0008](../entscheidungen/ADR-0008-strenge-csp.md)
- Der Admin-**Design-Editor** (`/admin/designs`) kann je Design Variablen, Schriften, Hintergründe und eigenes CSS setzen. Er arbeitet auf
  denselben Tokens.

## Herkunft und Status

Grundlage ist das GUI-UX-Audit ([../audits/gui-ux-audit.md](../audits/gui-ux-audit.md)): Abschnitt I war die „Verbindliche
Designrichtlinie (Vorschlag zur Freigabe)“; Wolfgang hat die Pakete A–G freigegeben und die offenen Punkte K.1–K.5 entschieden, umgesetzt in
3.1.38–3.1.47. Diese Seiten fassen den **heutigen Stand im Code** zusammen und ersetzen Abschnitt I als Nachschlagewerk; das Audit bleibt als
Begründung und Messprotokoll.

Kennzeichnung in diesen Seiten:
- ohne Zusatz = verbindliche Regel (entschieden oder vom Test abgesichert),
- „Ist-Zustand“ = so ist es im Code, ohne ausdrückliche Entscheidung,
- „Offen“ / „Vorschlag“ = nicht entschieden.

## Prüfungen, die die Regeln absichern

| Test | prüft |
|---|---|
| `tests/guiPackageA.test.ts` | Seitenrahmen, ein h1, Design-Variablen, Sperrklinke für feste Farben, Bestätigungsfenster |
| `tests/guiPackageB.test.ts` | Bedeutungsfarben je Design, Kontrast ≥ 4,5 : 1, keine Farbwerte im HTML |
| `tests/guiPackageC.test.ts` | Meldung, Leerzustand, Reiter, Fenster-Baustein, Schriftskala |
| `tests/guiPackageD.test.ts` | Sprunglink, Fokus, Menüknopf, Überschriften, Feldbeschriftungen, Tippflächen |
| `tests/guiPackageF.test.ts` | Zeichen-Vokabular, Knöpfe ohne Emoji, drei Umbruchstellen |
| `tests/guiPackageEG.test.ts` | Tutorial-Kasten, Admin-Menügruppen, Lager-Breiten, Chat-Leiste |
| `tests/noReload.test.ts` | kein Neuladen, Liste der `data-no-stay`-Ausnahmen |
| `tests/glossary.test.ts` | Glossar-Begriffe in allen sichtbaren Texten |
| `tests/keineEntwicklungsnotizen.test.ts` | keine Entwicklungsnotizen in Spielertexten („(Vorschlag)“, TBD, Versionsnummern, Spec, Tranche) |

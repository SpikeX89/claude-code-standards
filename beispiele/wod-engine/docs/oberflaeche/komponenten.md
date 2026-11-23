# Komponenten-Katalog

> **Maßgeblich** für Aufbau und Verhalten der Oberflächen-Bausteine. Knöpfe: [knoepfe.md](knoepfe.md). Werte: [tokens.md](tokens.md).
> Verhalten nach Klicks: [interaktion.md](interaktion.md). Stand 0.4.3.6; Klassen und Funktionen am Code geprüft
> (`pageStyle` in `src/browser/styles.ts`, Funktionen in `src/server.ts`, Bausteine in `src/data/uiBlocks.ts`, Designs in `src/data/themes.ts`).

**Regel:** Gibt es für etwas einen Baustein, wird er benutzt. Eine neue Komponente bekommt hier einen Abschnitt (Zweck, Aufbau, Zustände,
Code-Ort) – oder einen Verweis auf eine bestehende, die sie erweitert.

## Seitenrahmen

| Teil | Code | Regel |
|---|---|---|
| Rahmen | `pageShell(title, body, opts)` | jede Spielseite; setzt `<html lang>`, Design, Menü, Kopfleiste, Tutorial, Chat-Leiste, Werbeplatz, Fußzeile |
| Ansicht | `data-ansicht` am `body` (`requestViewMode()`, seit 0.4.4.56) | `einfach` oder `experte` je Konto (`users.view_mode`); ohne Anmeldung `experte`. Der Austausch ohne Neuladen übernimmt den Wert (`stayFrame`). Gewählt im Willkommensfenster, umschaltbar mit dem Schalter „Expertenansicht“ unter Mein Konto › Interface & Design (der Kurzschalter unten im Menü entfiel mit 0.4.4.124). Taktik und Heldenbogen folgen ihr (seit 0.4.4.57, [Ansichten](#einfache-ansicht-und-expertenansicht)) |
| Spalte neben dem Menü | `.page-col` mit `min-width: 0` | breite Inhalte scrollen **in sich**, nie die Seite |
| Überschrift | `h1.page-title` | genau **ein** h1; Text = Menüpunkt (Glossar) |
| Untertitel | `p.page-subtitle` über `withSubtitle(title, subtitle)` | Held bzw. Gruppe der Seite |
| Stand-Anzeige | `pageShell(…, { status })` → `pageHeadHtml`: `.page-head` mit `.page-status` (seit 0.4.5.9, Seitenschema S-1) | rechts oben neben dem Titel, am Handy darunter: belegte Plätze, Punkte, Fortschritt – überall in derselben Form ([Namen](seitenaufbau-begriffe.md) Nr. 14) |
| Tutorial | Elminthir-Kasten `.tutorial-box`, Texte `src/data/tutorialTexts.ts` | steht **über** der Überschrift; „Tutorial einblenden/ausblenden“; Inhalt nie HTML (eigenes kleines Format) |
| Assistenten-Leiste | `creationWizardBar`, `levelUpWizardBar` (`.wizard-bar`, `.wizard-nav` klebt oben) | Erstellung und Stufenaufstieg |
| Fußzeile | `LEGAL_FOOTER_HTML` (`.legal-footer`) | Impressum · AGB · Datenschutz, klein, mittig |
| Sprunglink | `.skip-link` → `main#inhalt` | erster Tab-Stopp |

## Einfache Ansicht und Expertenansicht

Seit 0.4.4.57 (Plan Phase 2.4–2.5, Audit E.3). Die Ansicht ändert nur Texte und was aufgeklappt ist, nie Werte oder Aktionen. **Die
einfache Ansicht versteckt nichts Spielrelevantes**: Was nur die Expertenansicht zeigt, ist in der einfachen per Antippen oder hinter
„Mehr Werte ▸“ erreichbar.

| Baustein | Code | Regel |
|---|---|---|
| Zwei Textfassungen | `viewText(simple, expert)` (`src/data/uiBlocks.ts`) | beide in der Seite (`.nur-einfach`, `.nur-experte`), der Kurzschalter im Menü wirkt sofort; die einfache Fassung zeigt die Expertenfassung beim Antippen (`.tip`, `data-tip`). Nur für Text im Fluss |
| Mehr Werte | `moreValues(inner, label = "Mehr Werte")` | `details.mehr-werte`: in der Expertenansicht offen, in der einfachen zu; auf/zu gilt nur während des Besuchs (`data-remember-visit`) |
| Klassen von Hand | `.nur-einfach`, `.nur-experte` | ausgeblendet über `body[data-ansicht]`, ohne Wert wie „experte“. `.nur-experte` nur mit Weg aus der einfachen Ansicht in derselben Zeile (`data-tip`, `data-popup`/`data-peek` oder `moreValues`), `.nur-einfach` nur mit Gegenstück (`.nur-experte`, `data-tip` oder `title`); `tests/viewMode.test.ts` prüft alle Dateien unter `src/` |
| Seitenschalter | Taktik (`.tactic-page[data-view]`, Klasse `.expert-only`), Eigenschaften (Übersicht/Heldenbogen, `sheetViewForAccount`) | zuerst die Ansicht des Kontos (Experte → Expertenansicht bzw. Heldenbogen), vom Server vorgezeichnet. Ein Klick auf den Schalter merkt die Wahl im Gerät (`wod-taktik-ansicht`, `wod-eig-ansicht`); solange es sie gibt, steht daneben „wie in meinem Konto“ (`button.view-reset`), das sie löscht. `.expert-only` nur auf der Taktik-Seite |

## Navigation

### Menü links (`renderSidebarNav`)

- 200 px breit (`nav.sidebar`), am Handy ausklappbar über den Menüknopf (Label mit `role="button"`, `aria-expanded`, Escape schließt,
  Wischen nach rechts öffnet, nach links schließt).
- Menügruppen als `<details class="navgroup">` mit Pfeil; **Akkordeon**: je Ebene nur eine Gruppe offen (außer Anzeige „offen“ unter
  „Mein Konto“, `users.nav_mode`: merken/offen/zu). Auf- und Zuklappen weich animiert (`navAnimate`, 220 ms, aus bei reduzierter Bewegung).
- Untergruppen `details.navgroup.navsub` (Admin › Spieler, Welt, Kataloge, Upload, Protokolle, Premium, Verwaltung).
- Aktiver Punkt `a.active` mit `aria-current="page"`, **genau einer** je Seite; Gruppe der aktuellen Seite offen.
- Ohne ausgewählten Helden: heldenbezogene Punkte ausgegraut mit Hinweis (`.nav-disabled`).
- „Mein Konto“ und „Abmelden“ fest unten (`.nav-account`, klebt beim Scrollen); dazwischen seit 0.4.4.56 der Kurzschalter
  „Expertenansicht“ (`navViewSwitch`, `toggleSwitch`, speichert sofort über `/konto/ansicht` und bleibt auf der Seite). Nicht in der
  Verwaltung und nicht im gesperrten Menü der Erstellung.
- Gesperrte Heldenerstellung für Neulinge: eigenes Menü (`renderLockedSidebarNav`).

### Kopfleiste (`#topbar-wrap`, `.hero-topbar`)

- PC: **eine Zeile** (Heldenname mit Auswahlliste `details.hero-pick`, Titel, Gold, Ruhm, XP, Siegel, Kristalle, Kacheln). Text schrumpft
  zuerst, Werte und Knöpfe nie.
- Handy: Name; Titel (eigene Zeile, wenn vorhanden); Werte; Knöpfe.
- Kacheln `topbarTile(...)`: Post, Aufträge, Tausch, Quest-Abstimmung, Admin „A“; grau ohne Neues, mit Zahl (`--badge-bg`, dringend
  `--badge-alert-bg`).
- XP-Leiste darunter (`renderXpBar`, 1,1 rem hoch) zeigt seit 0.4.5.7 (Wunsch Wolfgang) nur die Zahlen: „51.169 / 95.000 XP“ (XP
  innerhalb der Stufe / Spanne bis zur nächsten), in der Prozent-Einstellung „54 %“. Zielstufe, Rest-XP, Gesamt-XP und die nächsten
  Freischaltungen (0.4.4.96, Plan 9.2) stehen im Titel: „Stufe 7 → 8: noch 43.831 XP (… insgesamt) · Mit Stufe 8: …“. Bei möglichem
  Stufenaufstieg gold mit „Stufenaufstieg verfügbar – zum Lehrmeister ›“. Der Text kürzt mit Auslassungspunkten, damit die Leiste
  einzeilig bleibt.
- **Werte erklären sich** (0.4.4.67, Plan 4.4): Gold, Ruhm, XP, Siegel und Kristalle haben je ein Fenster `/kopfleiste/<wert>`
  (`src/data/topbarInfo.ts`: Name, Zweck, Herkunft, Knopf dorthin mit `data-peek-go`). Gold öffnet es überall (`data-popup`), die übrigen
  über `data-explain` nur auf Geräten ohne Mauszeiger (`(hover: none)` in `handlers.ts`) – am PC zeigt der Tooltip die Erklärung, und der
  Link führt wie bisher weiter. Siegel stehen erst ab dem ersten Siegel in der Leiste (`showSealsInTopbar`).

### Seitentitel und „Worum geht es hier?“

- `pageShell` setzt `h1.page-title` (Text des Menüpunkts), darunter den Untertitel (`withSubtitle`: Held bzw. Gruppe).
- Seit 0.4.4.68 (Plan 4.7) folgt auf Seiten mit Tutorial ein Satz „Worum geht es hier?“ (`p.page-purpose`, `PAGE_PURPOSES` in
  `src/data/tutorialTexts.ts`) – nur in der einfachen Ansicht; in der Expertenansicht steht er als Tooltip am Titel.

### Reiter (`tabBar(tabs, label, extra)` in `uiBlocks.ts`)

- Nur für **Unterseiten desselben Bereichs** (Gruppe, Lager/Keller/Gruppenlager, Nachrichten-Ordner, Kampfbericht, Konto, Heldenbogen).
- Seit 0.4.5.9 (Seitenschema S-2) haben Lager, Keller und Gruppenlager die Reiter „🎒 Ausrüstung · 🔨 Handwerkswaren“ (Keller neu:
  `/keller/handwerkswaren`); der Seitentitel bleibt der Menüpunkt („Lager“, „Keller“, „Gruppenlager“). Der Heldenbogen hat die Reiter
  „Heldenbogen · Mein Fortschritt“ (`heroSheetTabs`), „Mein Fortschritt“ ist kein eigener Menüpunkt mehr (Wunsch Wolfgang).
- `nav.tab-bar` direkt unter dem Seitentitel; aktiver Reiter `.button.small` mit `aria-current="page"`, andere `.button.small.alt`.
- Marke im Reiter (z. B. ★) als `span.tab-mark`.
- Seit 0.4.4.126 (Wunsch Wolfgang: „größer, mehr Aufmerksamkeit“): Linie unter der Leiste, Reiter in `var(--fs-md)` fett, mindestens
  40 px hoch, der aktive mit goldenem Balken unten.

### Sprungleiste (`nav.jump-bar`)

Für lange Seiten (Zauberkunde je Grad, Welt-Einstellungen): Links auf Abschnitte derselben Seite.

### Blättern (`compactPager`)

Erste/letzte Seite, Nachbarn, „…“, ‹ ›. Nicht bedienbare Knöpfe `.button.is-disabled` + `aria-disabled`. Bei langen Listen oben **und**
unten.

## Formulare und Eingaben

| Element | Aussehen | Regeln |
|---|---|---|
| Textfeld, Zahl, Passwort, Suche, Textbereich | `--field`, Rahmen 1 px `--border`, Radius `--r-sm` (4 px), `padding: 0.3rem 0.4rem`, Schrift der Seite | am Handy mind. 40 px hoch, 16 px Schrift |
| Auswahlliste `select` | wie Textfeld, **mind. 12 rem breit** (`select.narrow` nur für die Seitengröße 20/50/100) | gleich breit auf allen Seiten (Wunsch Wolfgang 3.1.28) |
| Kästchen, Optionsfeld | `accent-color: var(--gold)`, 1,15 rem, in Tabellen 1,5 rem | die **Beschriftung ist Teil der Tippfläche** (Label umschließt das Feld) |
| Schalter (Ein/Aus) | `toggleSwitch({...})` in `uiBlocks.ts` → `input.switch` mit `role="switch"`, links aus, rechts an (Gold) | **nur** für Einstellungen, die etwas ein- oder ausschalten; Auswahl aus mehreren bleibt Kästchen. Ein aus-Schalter wird nicht gesendet – Formulare nennen ihre Schalter im Feld `toggleKeys` |
| Suchfeld als Lupe | `input[type="search"].lupe` | klein, öffnet sich beim Antippen auf volle Breite |
| Schieberegler | `input[type="range"]` mit `data-live-output` (+ `data-live-labels`) | z. B. Sammelzug-Dauer |
| Heldenname mit Vorschlägen | `heroNameInput(...)` (Kombinationsfeld, `role="combobox"`, Liste `ul.name-suggest-list`) | Pfeiltasten, Enter, Escape |
| Name mit „Zufall“ | `nameFieldWithDice(...)`, Knopf `data-random-name` | ohne JavaScript ausgeblendet |
| Datei | `label.button` mit verstecktem `input[type=file]`; Bilder auch per Ablegen (`data-image-drop`) | nur PNG/JPEG/GIF/WebP, an den Bytes geprüft |

Regeln für alle Felder:
- **Jedes Feld ist beschriftet** (`<label>` oder `aria-label`). `autoLabelFields` ergänzt fehlende Namen aus Spalte/Zeile, ist aber nur
  Notnagel (`tests/guiPackageD.test.ts`).
- Beschriftung **über** dem Feld (Richtlinie I.5); in Tabellenzeilen die Spaltenüberschrift.
- Zahlen prüft der Server immer selbst (`parseBoundedInt`), nie nur der Browser.
- **Fehler** zeigt der Server als Meldung (`notice("error", …)`) an der Aktion bzw. oben im Formular; Felder behalten ihren Inhalt (Speichern
  ohne Neuladen). Es gibt keine feldgenaue rote Markierung (Ist-Zustand).
- Automatisch speichernde Formulare (`data-autosave`, `data-autosubmit`) haben **keinen** Speichern-Knopf; einen gibt es nur in `<noscript>`.

## Fenster und Dialoge

Es gibt vier Arten. Alle: Titel per `aria-labelledby`, Fokus springt hinein und beim Schließen zurück, Tab bleibt im obersten Fenster
(`topModal`), **Escape**, „×“, „Schließen“ und **Klick daneben** schließen, die Android-Zurück-Taste schließt (Verlaufs-Eintrag,
`pushBackLayer`).

| Art | Klasse / Code | Zweck | Breite |
|---|---|---|---|
| **Fenster in der Seite** (Peek) | `.peek`, `openPeek`/`window.wodPeek`, ausgelöst von `data-popup`-Links | Gegenstände, Zauber, Regeln, Klassenübersicht, Wiki – **immer zuerst hier**, „↗ Eigenes Fenster“ öffnet das Popup | 34 rem, `data-peek="wide"` 64 rem |
| **Bestätigung / Hinweis** | `.wod-dialog`, `window.wodConfirm`, `window.wodAlert` | Rückfragen vor Aktionen | 26 rem |
| **Formular-Fenster vom Server** | `.board-modal` (z. B. `boardFormModal` Bestellen) | Eingaben über einer Liste, ohne JavaScript nutzbar | 30 rem |
| **Ergebnisfenster** | `.board-modal.result-dialog`, `resultDialogHtml`/`renderResultDialog` + Speicher `resultDialogs` | Ergebnis einer Aktion an Gegenständen (Schätzen, Entzaubern, Kauf …) und des Stufenaufstiegs; optional Liste (`lines`, `ul.result-lines`), Abschnitt „Neu für dich“ (`news`, seit 0.4.4.96) und eigener Knopftext (`button`, z. B. „Weiter zu Fertigkeiten“, dann normaler statt kleiner Knopf) | 30 rem |

Fixum (0.4.0.49): **jedes Infofenster öffnet in der Seite**, mit Knopf für ein eigenes Fenster – nie als aufgeklappter Text.

## Karten und Container

| Baustein | Klasse | Regeln |
|---|---|---|
| Karte | `.sheet` | `--panel`, Rahmen `--card-border`, Radius 6 px, Innenabstand 1 rem, Schein `--card-glow`; Titel `h3` in `--gold-bright` |
| Karte der Seitenart B | `card(o)`, `cardGrid(cards)`, `finishedCards(cards, summary)` in `uiBlocks.ts` (0.4.5.13) | Aufbau fest: Kopf (`icon`, `title`, `badges` rechts als `.ui-card-badge`) · `text` · `body` · `reward` · Fuß unten rechts (`action`, sonst `locked` als „🔒 Grund“, Sperrgrund in eigenem `span`, damit er übersetzt wird); `done` gestrichelt, Erledigtes über `finishedCards` eingeklappt am Ende; Raster `.tw-cards` (höchstens 3 Spalten, am Handy eine). Solo, Bestiarium, Gruppenbörse, Mietlinge |
| Legende der Bäume | `treeLegend(labels, note)`, `treeRowClass(state)`, `TreeState` in `uiBlocks.ts` (0.4.5.14) | vier Zustände `done` · `open` · `ready` · `locked` in fester Reihenfolge und Farbe (Gold, Grün, Grün gestrichelt, grau), Worte je Baum; Knoten `.rt-node.rt-…`, Tabellenzeilen `tr.rt-row-…` mit Randstrich links. Forschung, Meisterschaft, Talente, Pfad der Meisterschaft |
| Kartenraster | `.sheets` | `grid`, `repeat(auto-fit, minmax(260px, 1fr))`, Abstand 1 rem; Dungeons 280 px, Helden 300 px |
| Landkarte (Skizze) | `figure.nargard-map` mit Inline-SVG (seit 0.4.4.99, Karte von Nargard) | Farben nur über Klassen `.nm-…` in `pageStyle` (Meer `--surface-alt`, Land `--panel-light`, Wald `--success`, Moor `--info`, Stadt `--gold`, Portal `--skill`), nie als `fill=`; `role="img"` mit `title`; Breite 100 % bis 640 px |
| Gleich hohe Karten | `subgrid` (Dungeon-Karte, Unterschlupf), Spalten-Flex (Heldenkarte) | Knöpfe/Abstimmung unten auf gleicher Höhe |
| Hervorgehobene Karte | `.dungeon-next`, `.hero-active` | 4 px `--gold-bright` + Schein; alle anderen 1 px `--card-idle-border` |
| Auswahlkarten | `.pick-grid` + `.pick-card` | Volk/Klasse/Prestige; **höchstens 3 Spalten**; Zusatzzeile unter dem Namen `.pick-note` (Klasse: Rolle · Schwierigkeit), Zwischenüberschrift zwischen zwei Rastern `h3.pick-subhead` (Premium-Völker) |
| Empfehlung zum Übernehmen | `.rec-box` mit `p.rec-line` (je Vorschlag ein `span.rec-item`) und einem Knopf `button.small.alt` | Erstellung (0.4.4.61): der Knopf füllt nur die Felder der Seite, gespeichert und geprüft wird wie sonst; Talente als `section.rec-feats` „Für dich empfohlen“ über den Kategorien |
| Spielstil-Karte | `dl.playstyle` + `p.playstyle-lead` / `p.playstyle-line` | im Kasten der Erstellung (0.4.4.59): Begriffe links, Text rechts; Alltagssprache oben, die Fachwerte darunter über `moreValues` |
| Aufklappbereich | `<details>` | merkt offen/zu im Browser (Ausnahmen `data-no-remember`, `data-remember-visit` = nur während des Besuchs) |
| Gefahrenzone | `.danger-zone`, im Spiel über `dangerZone(id, title, body)` in `uiBlocks.ts` (0.4.5.15) | am Seitenende, für zerstörende Admin-/Konto-Aktionen; im Spiel „Konto löschen“ (Mein Konto › Sicherheit) und „Gruppe verlassen“ (Meine Gruppe › Einstellungen), Überschrift `h2` als Name des Abschnitts |
| Auftragskacheln | `.job-slots` (`renderJobSlots`, `jobCardHtml`) | höchstens 3 je Zeile; freie/fehlende Plätze gestrichelt mit Erklärung |

## Tabellen, Listen, Filter

| Baustein | Regeln |
|---|---|
| `.feat-table` | Standardtabelle: Kopf in `--gold`, Zeilen mit 1 px `--border`; breite Tabellen scrollen in sich (`display:block; overflow-x:auto` bzw. `.table-scroll`) |
| Handy-Karten `mobile-cards` | breite Tabellen werden am Handy zu Karten (eine je Zeile, Zellen mit Beschriftung); abschaltbar mit `no-cards` |
| Gruppenliste `.group-hero-table` | „Meine Gruppe“: links der Porträt-Ausschnitt mit 128 × 128 (`.gh-portrait`, ohne Bild der Anfangsbuchstabe, 0.4.4.10), ein Klick zeigt das Heldenprofil; am PC steht es senkrecht mittig in der Zeile (0.4.4.22), die übrigen Zellen oben. Der Porträtrahmen fasst die Zeile ein (`gh-frame`), nicht das Bild; der Porträt-Hintergrund (seit 0.4.4.45, `has-backdrop bg-…`) liegt als Innenrand um das Bild. Am Handy steht das Porträt links in der Karte, Name, Position und Bemerkung daneben ([symbole-und-bilder.md](symbole-und-bilder.md#bilddateien)) |
| Sortieren | Spaltenkopf als Link (`itemSortHead`), zweiter Klick dreht; weitere Teile der Adresse (Reiter, Häkchen) gibt das letzte Argument mit (seit 0.4.5.10). Gegenstandslisten mit festen Spalten Name · Art · Stufe · (Anzahl) · Preis · Aktion: Lager-Familie, Tross, Händler, Kaufgesuch, Siegelmeister, Katalog des Auftragsbretts, Debug-Lager, Markthalle und Auktionshaus (dort zusätzlich „Spieler“/„Verkäufer“ und „Restzeit“: `ItemSort` `verkaeufer`/`zeit`, Felder `seller`/`timeLeftMs` am Eintrag, die Suche findet auch den Spieler; 0.4.5.11). Werkstatt (Rezept, Rezeptkategorie, Stufe, Ergebnis; `recipeOrderParam`) und Sammeln (Rohstoff, Stufe, Vorrat; `sortGatherRows`) mit eigenen Ordnungen, ebenfalls mit Richtung (0.4.5.12). Admin-Listen per Skript (`sortable-th`) |
| Stapeln | gleiche Gegenstände als eine Zeile mit Anzahl (`stackIdenticalItems`) |
| Verkaufs-Tabelle | `sellTable`: Spaltenbreiten über `<colgroup>` (auch die eingeklappten „weiteren Einträge“ stehen gleich), Häkchen und Knopf links in der letzten Spalte; im Spaltenkopf „Alle auswählen“ je Abschnitt (`sellPickAll`, nur mit JavaScript, am Handy als Zeile unter der Abschnittsleiste, nicht bei Angelegtem; 0.4.4.22) |
| Lager-Raster | `storageList` für Ausrüstung und Handwerkswaren, seit 0.4.5.9 (Seitenschema) mit festen Spalten Name · Art · Stufe · Anzahl · Preis · Menge · Verschieben nach (· Anbieten im Keller); jede Spalte mit Wert sortiert über ihren Kopf (`itemSortHead`, neu `stufe` = Mindeststufe), die Auswahl „Ordnung“ entfällt dort (`orderSelect: false`). Am PC feste Spalten (`table-layout: fixed`, Breiten über `<colgroup>`: `sc-name`, `sc-stufe`, `sc-anzahl`, `sc-stueck`, `sc-ziel`, `sc-akt`); schmale Fenster scrollen im Rahmen. |
| Item-Filterleiste | `renderItemFilterBar(...)` in `.item-filter`: Suche, Kategorie-Chips, Unterzeilen „↳ …“, Häkchen, „Weitere Filter“ (zu, bis etwas gesetzt ist; darin u. a. „Platz“). Mit `collapsed` steckt die Leiste in `details.if-wrap` „Filter“: seit 0.4.5.9 (Seitenschema S-3) überall zu Beginn offen, ein gesetzter Filter hält sie offen, der Zustand bleibt je Seite gemerkt (0.4.4.120). Die Auswahl „Ordnung“ gibt es seit 0.4.5.12 nicht mehr (S-4): jede Liste sortiert über ihre Spaltenköpfe, ein verstecktes Feld trägt die Sortierung weiter (`orderValue` für eigene Ordnungen wie die der Werkstatt). Der Rahmen „Filter“ ist als `filterBarFrame` auch für eigene Leisten nutzbar (Sammeln). Die Suche geht nur über den freien Platz der Zeile auf, auf dem Handy hat sie eine eigene Zeile. |
| Chips | `.if-chip` (Pille, `--r-pill`): aktiv gold mit `--on-accent`; leer gestrichelt; Unter-Chips `.if-sub` |
| Gegenstands-Link | `itemPopupLink`/`iconWithName` (`.icon-name`): Bild + Name, öffnet das Fenster; Qualität in der Qualitätsfarbe |
| Gesperrt | `.locked`: gedämpfte Schrift (nicht Deckkraft), Grund steht in der Zeile; Bilder graustufig |
| Nicht tragbar | `.item-unwearable` (rot), Grund im Tooltip |

## Meldungen und Rückmeldungen

| Baustein | Code | Regeln |
|---|---|---|
| **Meldung** | `notice(kind, html)` in `uiBlocks.ts` (im Server als `uiNotice` importiert) | Arten `error` (✕, `role="alert"`), `success` (✓), `warning` (⚠), `info` (ℹ) mit `role="status"`; Rahmen links 4 px in der Bedeutungsfarbe, unsichtbare Art für Bildschirmleser. **Keine** eigenen roten Absätze für Meldungen. Blendet das Seitenskript eine Meldung erst bei Bedarf ein (versteckt im HTML), bekommt sie `className: LIVE_NOTICE_CLASS` (`data/uxRecording.ts`), damit sie in der Aufzeichnung für Nutzertests nicht als gezeigt zählt (seit 0.4.4.61) |
| **Fehlermeldung „Was – Warum – Was tun“** | `src/data/errorMessages.ts`: `notEnoughGold`, `notEnoughTreasuryGold`, `notEnoughFame`, `notEnoughGroupFame`, `notEnoughCrystals`, `notEnoughXp`, `missingGroupRight(groupPermissionLabels.…)`, `ITEM_GONE` (seit 0.4.4.89) | was fehlt, mit den Zahlen („du hast 138, es kostet 200“), und wie es weitergeht; je Fassung ein ganzer Satz mit Platzhaltern (Englisch). Neue Meldungen zu Gold, Ruhm, Kristallen, XP, Gruppenrechten und verschwundenen Gegenständen nur hierüber |
| **Leerzustand** | `emptyState(text, { href, label })` | ein Satz, was fehlt, + ein Knopf zum nächsten Schritt; gestrichelt, grau, **nie rot**; so breit wie der Text, mindestens 24rem (0.4.4.127) |
| Speicher-Hinweis | `#stay-toast` (`stayToast`; für Seitenskripte, die selbst speichern, `window.wodToast(text, fehler)` seit 0.4.3.14) | unten mittig: „✓ Gespeichert“ (1,4 s), „⏳ Einen Moment …“ (ab 0,7 s), Fehler rot 6 s |
| Ergebnis einer Aktion | Ergebnisfenster (siehe Fenster) | statt einer eigenen Ergebnisseite |
| Ereignisse | Postfach (`sendEvent`), Push | Absender „System“; Ordner nach Art |

## Hilfetexte und Tooltips

| Art | Code | Regeln |
|---|---|---|
| Abkürzung | `<abbr title>` automatisch für Tabellenköpfe (`src/data/abbreviations.ts`) | gepunktet unterstrichen |
| Hinweis mit Text | `.tip[data-tip]`, `.stat-eff[data-tip]` und im Heldenbogen jedes `[data-tip]` (Kürzel, Rechnungen, seit 0.4.3.14); schwebend über allem: `.tip-float` (Skript) | per Darüberfahren **und** Antippen/Fokus (`tabindex`) |
| Herleitung von Werten | `statBracket` → `[Wert]` mit Rechnung im Tooltip | Eigenschaften, Heldenprofil |
| Spielbegriffe | `linkGameTerms` (`src/engine/termLinks.ts`), `a.term-link` gepunktet | öffnen die Erklärung als Fenster (`/regel/<Name>`); hat der Eintrag eine einfache Fassung (`GAME_TERMS[].simple`, seit 0.4.4.87), zeigt die einfache Ansicht sie zuerst und den Text für Experten unter „Genauer“ (`ruleTextHtml`) |
| Grund eines grauen Knopfs | `title` am Knopf | Pflicht |
| Eine Figur spricht | `div.merchant-voice` mit `q` (seit 0.4.4.97, Händler von Lethe) | kursiv, klein; Text ohne eigene Anführungszeichen – die setzt der Stil je Sprache („…“ bzw. “…”), damit die Übersetzung den ganzen Satz kennt. Name darüber als `.merchant-keeper` in Gold |

## Status, Abzeichen, Fortschritt

| Element | Regeln |
|---|---|
| Zahlen-Abzeichen | rund, `--badge-bg`, dringend `--badge-alert-bg`, Text `--badge-text` |
| Qualität | `qualityBadge`, Farbe `--q-…` |
| Sockel | `socketSquares`: leer grau, gefüllt in der Farbe der Wirkung |
| Fortschritt | XP-Leiste (`renderXpBar`), Auftragsbalken mit Countdown (`jobCardHtml` + `jobTimerScript`), Bau im Unterschlupf (`.sh-build`) |
| Zustands-Icons | Standard-Icons als CSS-Maske in der Farbe der Art (`src/data/conditionIcons.ts`), Tooltip mit Name und Wirkung |
| Online-Punkt im Chat | grün online, `--caution` „abwesend“ (30 min ohne Klick) |

## Weitere feste Bausteine

- **Chat-Leiste** (`renderChatDock`, Skript `CHAT_DOCK_JS`): unten rechts, Fenster je Gruppe/Direktgespräch, verkleinerbar. Auf einer anderen Seite klappen offene Fenster ein, die Reiter bleiben (0.4.4.11, `wodChatPage`).
- **Rundgang-Karte** (`#tour-coach`, Skript `window.wodTour`): Einführung für Neulinge (`renderOnboarding`) und Rundgänge der Neuerungen
  (`featureTourCoach`). Die Karte steht unten neben dem Menü, blättert mit „Zurück“/„Weiter“, hebt das Ziel jedes Schritts hervor
  (`.tour-focus`); „Verstanden“ bzw. ▾ verkleinert sie zur Leiste `.tour-pill`.
  - **Schritte nach Seite:** `ifPresent` (`data-if-present`) zeigt einen Schritt nur, wenn sein Ziel da ist; `ifAbsent`
    (`data-if-absent`, 0.4.4.84) nur, wenn ein anderes Element fehlt – im Einführungs-Dungeon entfallen so „Ein Wurf“ und „Ende des Raums“
    zugunsten der einzelnen Würfe (`data-tour="einf-…"`).
  - **Erstes Fenster** (0.4.4.34, Wunsch Wolfgang): Hat die Seite mehrere Schritte, steht der erste Schritt als Fenster in der
    Bildschirmmitte (`.tour-intro`) über einem Schleier (`.tour-veil`). Es ist in Elminthirs Rot abgesetzt (`--elminthir`,
    `--elminthir-ink`, siehe [tokens.md](tokens.md)) und zeigt sein Bild wie der Tutorial-Kasten (`.tour-portrait`).
  - „Weiter“, ein Klick auf den Schleier oder Escape führen zum zweiten Schritt; dann sitzt die Karte wieder unten. „Zurück“ auf den
    ersten Schritt zeigt wieder das Fenster.
  - Seiten mit nur einem Schritt (Hinweise der Einführung auf anderen Seiten, z. B. „Als Nächstes: Taktik im Kampf“) bleiben unten.
  - Das Fenster gibt es nur auf Karten mit `data-tour-intro` (0.4.4.35). Rundgänge der Neuerungen haben es immer.
  - In der Einführung kommt es dort, wo ein Abschnitt anfängt (`TourPage.intro` in `src/data/onboarding.ts`):
    - Heldenerstellung: nur bei „Willkommen!“ (Entscheidung Wolfgang: „nur beim ersten Schritt“). Die weiteren Seiten der Erstellung
      beginnen gleich mit der Karte unten.
    - Kampfbericht: nur auf dem Bericht, nicht auf den Reitern Statistik und Gegenstände.
  - Das Neuerungs-Fenster und die Frage „Hast du schon einmal gespielt?“ (`.tour-ask`) bleiben gold (Entscheidung Wolfgang 0.4.4.35).
  - Vor der Frage steht seit 0.4.4.65 der Kasten „Worum geht es?“ (`.tour-about`, Plan 4.1): drei Sätze zu Gruppe, Kämpfen nach
    der Taktik und dem Takt der Läufe (wie eingestellt). Wird das Fenster höher als der Bildschirm, scrollt es (`max-height`).
  - Ebene 1000 wie `.board-modal`: Ein Ergebnisfenster steht darüber, Menüknopf, Menü, Kopfleiste und Chat liegen darunter.
    Bestätigungen und Infofenster liegen ohnehin höher. Tab bleibt im Fenster (`topModal`, `aria-modal`).
  - **Kontexthilfen** (0.4.4.69, Plan 5.1/5.5, `src/data/areaTours.ts`, Karte `areaTourCoach`): ein Schritt im Format der
    Tutorial-Texte – Elminthirs Satz kursiv, höchstens fünf Punkte. Auch der einzelne Schritt steht als Fenster in der Mitte
    (`data-tour-single-intro`). „Später“ (`data-tour-later`), ein Klick daneben oder Escape verkleinert zur Leiste „Hilfe ▴“,
    „Verstanden“ beendet (`POST /rundgang/gesehen`). Fokus liegt auf „Verstanden“.
  - **Je Seitenaufruf höchstens ein Fenster** (Audit D.2): Einführung, dann Neuerung, dann Kontexthilfe (`renderFeatureNotice`). Eine
    Kontexthilfe, die der Spieler selbst geöffnet hat, steht vor dem Fenster einer Neuerung; von selbst startet sie nie neben einem
    Ergebnisfenster.
  - **Aufgaben** (0.4.4.70, Plan 5.1/5.2, `TourTask` in `src/data/onboarding.ts`): Ein Schritt mit `aufgabe` (Klick, Änderung, Seite)
    zeigt seine Anweisung im Schritt (`p.tour-task`, goldener Rand) und in der Leiste „Probier es aus“ (`.tour-try`) statt „Weiter“, bis
    der Spieler es getan hat; danach ein grüner Satz (`p.tour-task-done`, ✓) und wieder „Weiter“. Erledigt merkt sich die Sitzung je
    Schritt. Fehlt das Ziel (oder was `wenn` verlangt), entfällt die Aufgabe – ein Rundgang blockiert nie. Mit offener Aufgabe nie das
    Fenster in der Mitte.
  - **Wege am Ende** (`.tour-choices`, Audit T4): statt eines Abschluss-Knopfs mehrere, jeder beendet den Abschnitt und führt auf seine
    Seite; dort sagt ein Ergebnisfenster „Hier bist du richtig“.
  - **Rundgänge mit Anlass** (0.4.4.71, Plan 5.3, `anlass` in `AreaTour`): Bereichs-Rundgänge mit mehreren Schritten laufen über
    dieselbe Karte wie die Kontexthilfen. Der Rundgang „Stufenaufstieg“ (`/charaktere/:id/aufstieg`) kommt beim ersten Besuch des
    Lehrmeisters; sein letzter Schritt ist die Aufgabe „Aufsteigen“, der Aufstieg selbst schließt ihn ab (ohne „Verstanden“). Unter
    „Hilfe“ steht ohne Anlass statt „Ansehen“, wann er kommt („Beim nächsten Stufenaufstieg“).
  - **Rundgänge mit Auslöser** (0.4.4.72, Plan 5.4, `ausloeser` in `AreaTour`): Sie kommen von selbst nur, wenn die Seite den Auslöser
    meldet (`pageShell(…, { tourOccasions })`), z. B. „Lager fast voll“ ab 80 % belegter Plätze. Ansehen über „?“ und „Hilfe“ geht
    immer; unter „Hilfe“ steht unter dem Namen, wann er von selbst kommt.
  - **Handlung schließt ab** (`completeAreaTourByAction`): Ist der letzte Schritt eine Handlung, nach der die Seite ihr Ergebnis zeigt
    (Aufsteigen, Verkaufen, Sammeln, Herstellen, Abstimmen in der Questreihe, der erste beendete Solo-Auftrag), schließt die Handlung den laufenden Rundgang ab – ohne
    „Verstanden“. Ein Titel dafür steht als Zeile bei diesem Ergebnis. Zeilen in `doneLines` (seit 0.4.4.75) kommen nur dazu, wenn die
    Handlung den Rundgang wirklich abschließt – die Rückmeldung beim ersten Mal, z. B. „Deine Stimme zählt. Der Schritt wird am …
    aufgelöst und steht danach im Tagebuch.“
  - **Ergebnis neben der Aktion:** Bleibt die Seite nach dem Abschicken stehen (Fixum „kein Springen“), gehört die Erfolgsmeldung neben
    den Knopf, nicht oben auf die Seite – dort sähe man sie nicht. Beispiel: das Ergebnis einer Wahl im Stimmzettel der Questreihe (seit
    0.4.4.75). Fehler außerhalb des Bildes kommen ohnehin zusätzlich unten als Hinweis.
  - **Ergebnisfenster des Stufenaufstiegs** (0.4.4.71, Audit T5): über den Zeilen mit den Zahlen ein Satz in Worten, was jetzt besser
    ist (`levelUpPlainSentence`, `src/data/levelUpSummary.ts`), z. B. „Wolfhart hat jetzt 22 statt 13 Trefferpunkte und trifft etwas
    öfter.“ Ganze Sätze je Fall, damit die Übersetzung sie kennt. Schließt der Aufstieg den letzten Rundgang ab, steht der Titel
    „Wissbegierig“ als Zeile im selben Fenster – nie ein zweites Fenster. Unter den Zahlen steht seit 0.4.4.96 (Plan 9.2) der Abschnitt
    „Neu für dich“ (`news`, `h3.result-news-head` + `ul.result-news`): neue Klassenmerkmale, ein Gefährte, Freischaltungen im Spiel und
    Dungeons, die jetzt zur Stufe passen (`src/data/levelMilestones.ts`).
- **„?“ am Seitentitel** (`.page-title-row`, `form.tour-restart`, `.tour-restart-btn`, 0.4.4.69): auf Seiten mit Kontexthilfe rechts
  neben der Überschrift, auf ihrer Grundlinie, rund wie das „i“ der Gegenstände (28 px). Startet die Hilfe neu (`POST /rundgang/start`).
  Der Titel selbst bleibt ein reines `h1` mit dem Text des Menüpunkts; die Zierlinie liegt in der Zeile frei unter dem Text, damit das
  „?“ direkt am Wort steht. Nicht während der Einführung und nicht in der gesperrten Heldenerstellung.
  - Seiten ohne Kontexthilfe, aber mit dem Rundgang einer Neuerung (`FEATURE_NOTICES`, `tourPath`, heute der Nebelmarkt), bekommen
    dasselbe „?“; es startet den Neuerungs-Rundgang (`POST /neuerung/tour`, ohne Heldenwechsel). Seit 0.4.4.246 (Wunsch Wolfgang: „das
    ? neben der Überschrift gefällt mir besser“) gibt es auf keiner Spielseite mehr einen Knopf „Rundgang starten“; unter „Hilfe“ heißt
    der Knopf je Zeile „Ansehen“, für Kontexthilfen wie für Neuerungen.
- **Besser im Lager** (`.inventory-upgrade`, 0.4.4.73, Plan 5.4): unter einem Platz im Inventar, wenn im Lager oder Keller etwas klar
  Besseres liegt (`gearUpgradeForSlot`: kein Wert sinkt, mindestens einer steigt, der Held beherrscht es). ▲, der Name als Item-Link und
  was es bringt („+1 RK“). Der Platz trägt dann `data-tour-upgrade-select` – Ziel der Aufgabe im Rundgang „Neue Beute anlegen“.
- **Dein nächster Schritt** (`.next-steps`, 0.4.4.66, Plan 4.2): Kasten über den Neuigkeiten für neue Konten, bis zu drei Karten
  (`.next-step-card`: ein Satz, darunter ein kleiner Knopf, Knöpfe unten bündig) im Raster `repeat(auto-fit, minmax(14rem, 1fr))`.
- **Werbeplatz** (`aside#ad-slot`): Werbe-Namen nur am Platz selbst, nie an `html`/`body`/`main` (Werbeblocker blenden sonst die Seite aus).
- **Plakette der Gruppe** (`src/data/groupPlaque.ts`).
- **Schlachtfeld** im Kampfbericht (`src/engine/battlefieldMap.ts`, SVG, Farben über `--bf-c`).
- **Kopfzeile im Kampfbericht** (`.sheet.report-headline`, 0.4.4.76, Plan 6.1): über den Reitern Statistik, Gegenstände, Bericht. Der
  Ausgang fett in der Farbe des Ergebnisses (`var(--success)`/`var(--danger)`), dahinter der Satz zum ausgewählten Helden; jeder Satz
  ein eigenes Element, damit die Übersetzung ihn ganz findet. Ziel des Einführungsschritts „Auf einen Blick“ (`data-tour="bericht-kopfzeile"`).
- **Würfe zum Antippen** im Kampfbericht (`.cr-roll.tip`, 0.4.4.77, Plan 6.2): Die Waffe einer Angriffszeile trägt die Erklärung des Wurfs
  als `data-tip` (ganzer Satz aus `attackRollTip`), dazu `tabindex="0"`, damit Antippen am Handy das Fenster öffnet. Wert und RK stehen in
  `.nur-experte`, ohne Waffennamen zeigt die einfache Ansicht „Angriff“. Ziel des Einführungsschritts „Ein Wurf“.
- **Würfe in Proben** (`.cr-check.tip`, 0.4.4.91, Plan 6.2): `markRollChecks` markiert beim Anzeigen „Zähigkeit 14 gegen SG 12“ und
  Ähnliches. In der einfachen Ansicht zeigt CSS statt der Zahlen nur `data-simple` (Schrift 0, `::before`), mindestens 1,5 rem breit.
  Antippen zeigt den Satz aus `rollCheckTip`. Englisch: Wort-Baustein, im Satz über die Zahlen gefunden (ADR-0010).
- **„Was hätte geholfen?“** (`.sheet.report-insights`, 0.4.4.78, Plan 6.3): Kasten mit Überschrift (`h3`) und Liste, höchstens fünf
  Zeilen, auf „Statistik“ und der ersten Seite des Berichts. Nach einem Sieg „Was noch besser ginge“.
- **Menü, das mitwächst** (0.4.4.81, Plan 7.1): Menüpunkte mit `nav-locked` (gesperrt, Grund als `title`) blendet die einfache Ansicht
  aus, ganze Gruppen mit `navgroup-locked` ebenso; `body.nav-alle` („Alle Menüpunkte zeigen“, Knopf `data-nav-all`) zeigt sie ausgegraut.
  „Neu“ steht als `span.nav-new` hinter dem Namen.
- **Die Taktik in Sätzen** (`section.tactic-summary#taktik-klartext`, 0.4.4.79, Plan 6.4): unter „Heilen“ auf der Taktikseite. Je Abschnitt
  ein einleitender Satz (`p`), darunter die Einträge – nummeriert (`ol`), wo die Reihenfolge zählt (Vorrunde, Runde), sonst `ul`. Je Eintrag
  die Aktion fett, Auslöser davor (Heilstufen), Zusätze als eigene ganze Sätze in `.ts-detail`. `data-keep-fresh`: nach dem Speichern aktuell.

## Offene Punkte

- Feldgenaue Validierung (rote Felder, Text unter dem Feld) gibt es nicht. Ob gewünscht: offen.
- Die vier Fensterarten sind technisch getrennt; die Richtlinie I.5 schlägt **einen** Fenster-Baustein vor (nicht umgesetzt, Verhalten ist
  aber angeglichen).

### Proportionen (0.4.4.127)

- Hinweise (`uiNotice`) und Leerzustände sind so breit wie ihr Text (`fit-content`), nie Balken über die ganze Seite.
- Ein Kasten mit nur einer Zeile bekommt `.sheet-fit`.
- Felder füllen ihre Spalte, ragen aber nie über den Kasten hinaus: im Flex-Container `min-width: 0`.
- Zahlenpaare wie „0 / 5“ brechen nicht um.

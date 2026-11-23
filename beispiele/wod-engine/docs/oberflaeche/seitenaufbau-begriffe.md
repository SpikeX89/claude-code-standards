# Seitenaufbau – Namen der Teile

**Stand:** 0.4.5.8 (10.11.2026). Wunsch Wolfgang: „ein Template mit der richtigen Benennung, damit ich endlich weiß, wovon ich rede, wenn
ich Dinge verbessern möchte“. Die Bilder zeigen die vier Seitenarten so, wie sie **nach dem Umbau** des Seitenschemas aussehen sollen
(freigegeben 10.11.2026, [seitenschema-bestandsaufnahme.md](seitenschema-bestandsaufnahme.md)). Jede Nummer im Bild steht hier mit ihrem
Namen.

Wer etwas ändern möchte, nennt Seite und Teil, z. B. „Lager, Statuszeile“ oder „Forschung, Knoten ‚gesperrt‘“.

| Bild | Seitenart | Beispiel |
|---|---|---|
| [1-liste.jpg](seitenschema-vorschau/1-liste.jpg) | A · Liste – und der Rahmen jeder Seite | Lager |
| [2-karten.jpg](seitenschema-vorschau/2-karten.jpg) | B · Karten | Taten & Werke |
| [3-baum.jpg](seitenschema-vorschau/3-baum.jpg) | C · Baum | Forschung |
| [4-bogen.jpg](seitenschema-vorschau/4-bogen.jpg) | D · Bogen | Heldenbogen |
| [5-bausteine.jpg](seitenschema-vorschau/5-bausteine.jpg) | Bausteine auf allen Seiten | Meldungen, Knöpfe, Fenster |

Die Bilder sind eine Vorschau mit dem echten Spiel-CSS, keine fertige Seite. Neu gegenüber heute sind vor allem die Stand-Anzeige (14),
die Reiter statt eigener Seiten (15) und das Sortieren nur über die Spaltenköpfe (27).

## Rahmen (auf jeder Seite, Bild 1)

| Nr. | Name | im Code | Was es ist |
|---|---|---|---|
| 1 | Hauptmenü | `nav.sidebar` | Menü links; am Handy hinter ☰ |
| 2 | Menügruppe | `details.navgroup` | aufklappbar; der aktive **Menüpunkt** ist gold |
| 3 | Kopfleiste | `.hero-topbar` | Leiste oben über jeder Seite |
| 4 | Heldenauswahl | `details.hero-pick` | Name ▾ wechselt den aktiven Helden, dahinter der Titel |
| 5 | Werte der Kopfleiste | `.hero-topbar-stats` | Gold, Ruhm, XP, Siegel, Kristalle – je ein Erklärfenster |
| 6 | Kacheln | `topbarTile` | Aufträge, Nachrichten, Tausch … mit **Zahl-Abzeichen** |
| 7 | XP-Leiste | `renderXpBar` | Fortschritt in der Stufe, z. B. „51.169 / 95.000 XP“ |
| 8 | Tutorial-Kasten | `.tutorial-box` | Elminthir erklärt die Seite, ein- und ausblendbar |
| 12 | Fußzeile | `.legal-footer` | Impressum · AGB · Datenschutz |

## Seitenkopf (jede Seite)

| Nr. | Name | im Code | Was es ist |
|---|---|---|---|
| 9 | Seitentitel | `h1.page-title` | immer der Name des Menüpunkts |
| 10 | Hilfe-Knopf „?“ | `.tour-restart-btn` | startet die Kontexthilfe der Seite |
| 11 | Untertitel | `withSubtitle` | Held bzw. Gruppe, um die es geht |
| 13 | Worum-Satz | `.page-purpose` | „Worum geht es hier?“ – nur in der einfachen Ansicht |
| 14 | Stand-Anzeige (neu) | `pageStatus` | immer rechts oben, gleiche Form: Plätze, Punkte, Fortschritt |
| 15 | Reiter | `tabBar` | Teile einer Seite, z. B. „Ausrüstung · Handwerkswaren“ |

## A · Liste (Bild 1)

Lager, Keller, Gruppenlager, Tross, Händler, Markthalle, Auktionshaus, Kaufgesuch, Siegelmeister, Auftragsbrett, Werkstatt, Sammeln.

| Nr. | Name | im Code | Was es ist |
|---|---|---|---|
| 16 | Filterleiste | `renderItemFilterBar` | überall dieselbe; zu Beginn offen, Zustand je Seite gemerkt |
| 17 | Suchfeld | `.if-search` | sucht im Namen |
| 18 | Kategorie-Chips | `.if-chip` | Hauptkategorien mit Anzahl |
| 19 | Unterzeile „↳“ | `.if-level` | Unterfilter, eingerückt (Herkunft, Art, Beruf …) |
| 20 | Weitere Filter | `details.if-more` | seltene Filter, eingeklappt |
| 21 | Statuszeile | `.if-status` | Treffer und „Filter zurücksetzen (n)“ |
| 22 | Blätterleiste | `renderPaginationControls` | Seiten der Liste, oben und unten |
| 23 | Tabelle | `.feat-table` | feste Spalten: Name · Art · Stufe · Anzahl · Preis · (eigene Spalten) · Aktionen |
| 24 | Zeile | `tr` | ein Gegenstand bzw. ein Stapel |
| 25 | Gegenstandsname | Link → Infofenster | Farbe = Qualität; Klick öffnet das Infofenster |
| 26 | Aktionsspalte | rechts, bündig | Knöpfe immer rechts, untereinander auf einer Linie |
| 27 | Spaltenkopf (sortierbar) | `itemSortHead` | Klick sortiert, zweiter Klick dreht ▲▼ – ersetzt die Auswahl „Ordnung“ |

## B · Karten (Bild 2)

Taten & Werke, Solo, Bestiarium, Gruppenbörse, Gefährten.

| Nr. | Name | im Code | Was es ist |
|---|---|---|---|
| 30 | Kartenraster | Raster (`grid`) | Karten nebeneinander, am Handy untereinander |
| 31 | Karte | `.sheet` | ein Eintrag: Auftrag, Gegner, Gruppe … |
| 32 | Kartenkopf | `h3` + Abzeichen | Titel links, Abzeichen rechts |
| 33 | Abzeichen | Marke | kurze Einordnung: Stufe, Art, Fraktion |
| 34 | Kurztext | `p` | ein bis zwei Sätze |
| 35 | Fortschrittsbalken | Balken | wie weit die Aufgabe ist |
| 36 | Lohnzeile | Lohn | Gold · XP · Ruhm, immer in dieser Reihenfolge |
| 37 | Knopf unten rechts | `.button.small` | die eine Aktion der Karte |
| 38 | Sperrgrund | 🔒 | statt Knopf: warum es noch nicht geht |
| 39 | Erledigt-Bereich | `details` | Erledigtes eingeklappt am Ende |

## C · Baum (Bild 3)

Forschung, Meisterschaften, Talente.

| Nr. | Name | im Code | Was es ist |
|---|---|---|---|
| 40 | Legende | `.rt-legend` | dieselben vier Zustände in jedem Baum |
| 41 | Baum | `.rt-scroll` | scrollt seitlich, Ziehen mit der Maus |
| 42 | Ebenenkopf | `.rt-era` | Spaltenüberschrift: Stufe der Knoten darunter |
| 43 | Knoten „erforscht“ | `rt-done` | goldener Rahmen, Linie dahinter gold |
| 44 | Knoten „jetzt erforschbar“ | `rt-open` | grüner Rahmen, Knopf unten |
| 45 | Knoten „Zutaten fehlen“ | `rt-ready` | grün gestrichelt, Grund unten |
| 46 | Knoten „gesperrt“ | `rt-locked` | grau, 🔒 mit dem fehlenden Vorgänger |
| 48 | Infofenster | `.peek` | öffnet in der Seite; „↗ Eigenes Fenster“ und „×“ |

Zwischen den Knoten liegen die **Verbindungslinien** (`.rt-lines`): grau offen, gold erledigt.

## D · Bogen (Bild 4)

Heldenbogen, Unterschlupf, Mein Konto, Meine Gruppe.

| Nr. | Name | im Code | Was es ist |
|---|---|---|---|
| 50 | Abschnitt | `section.sheet` | Kasten mit eigener Überschrift |
| 51 | Abschnittsüberschrift | `h2` | gliedert den Bogen |
| 52 | Feld mit Beschriftung | `label` + Feld | speichert sofort, ohne Speichern-Knopf |
| 53 | Speicher-Meldung | `uiNotice("success")` | erscheint neben dem Feld, die Seite springt nicht |
| 54 | Schalter | `toggleSwitch` | Ein/Aus-Einstellung (links aus, rechts an) |
| 55 | Wertetabelle | `.feat-table` | Werte mit Steigern-Knöpfen |
| 56 | Steigern-Knöpfe − / + | `.button.small.alt` | ändern einen Wert um eins |
| 57 | „Mehr Werte ▸“ | `moreValues` | Zahlen für Experten, eingeklappt |
| 58 | Gefahrenbereich | ganz unten | Endgültiges steht immer ganz unten |
| 59 | Gefahr-Knopf | `.button.danger` | rot, mit Bestätigungsfenster |

## Bausteine (Bild 5)

| Nr. | Name | im Code | Was es ist |
|---|---|---|---|
| 60 | Erfolgsmeldung | `uiNotice("success")` | ✓ grün – etwas hat geklappt |
| 61 | Hinweis | `uiNotice("info")` | ℹ – gut zu wissen |
| 62 | Warnung | `uiNotice("warning")` | ⚠ – Achtung, bald ein Problem |
| 63 | Fehlermeldung | `uiNotice("error")` | ✕ rot – „Was – Warum – Was tun“ |
| 64 | Hauptknopf | `.button` | die wichtigste Aktion (gold) |
| 65 | Nebenknopf | `.button.alt` | weitere Aktionen, auch inaktive Reiter |
| 66 | Kleiner Knopf | `.button.small` | in Zeilen, Karten und Tabellen |
| 67 | Gefahr-Knopf | `.button.danger` | löschen, aufgeben – immer mit Bestätigung |
| 68 | Gesperrter Knopf | `disabled` | grau; der Grund steht daneben oder im Tooltip |
| 69 | Leerzustand | `emptyState` | was fehlt und der nächste Schritt als Knopf |
| 70 | Infofenster | `data-popup` / `wodPeek` | öffnet in der Seite, nie als aufgeklappter Text |
| 71 | Bestätigungsfenster | `wodConfirm` / `data-confirm` | „Wirklich …?“ mit Abbrechen |
| 72 | Qualitätsfarben | `itemQualityColors` | Farbe des Gegenstandsnamens: Minderwertig bis Artefakt |

Weitere Namen, die oft fallen: **Tooltip** (Text beim Darüberfahren, `title`), **Fenster** = Infofenster, **Rundgang** (Kontexthilfe mit
Schritten), **Einfache Ansicht / Expertenansicht** (Umschalter im Menü, `viewText`).

## Wie die Bilder entstehen

`scripts/seitenschemaVorschau/gen.mts` baut die Seiten aus `pageStyle` und den Bausteinen aus `src/data/uiBlocks.ts` nach und setzt die
Nummern; `scripts/seitenschemaVorschau/shot.mjs` fotografiert sie mit Playwright (Breite 1280 px, `DSF=2` für scharfe Bilder) und setzt
Seite und Legende mit `sharp` übereinander. Im Projektordner:

```bash
npx tsx scripts/seitenschemaVorschau/gen.mts /tmp/vorschau
node scripts/seitenschemaVorschau/shot.mjs /tmp/vorschau
```

Ändert sich der Seitenaufbau, werden die Bilder neu erzeugt (als JPEG nach `seitenschema-vorschau/`) und die Tabellen hier nachgezogen.

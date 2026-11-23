# Seitenschema – Bestandsaufnahme und Vorschlag

**Stand:** 0.4.5.6 (10.11.2026). Anlass ist Wolfgangs Frage vom 09.11.2026: „warum nicht die Menüs untereinander, also z. B. sämtliche
Lager und so weiter gleich aufgebaut sind? zumindest nach demselben Schema, sondern gefühlt jedes Menü für sich ohne System“.

**Status:** S-1 bis S-5 freigegeben am 10.11.2026 („unbedingt der einheitliche Seitenaufbau!“), jeweils wie vorgeschlagen. Umsetzung in
Etappen, zuerst die Listen. Wie die Seiten danach aussehen und wie ihre Teile heißen: [seitenaufbau-begriffe.md](seitenaufbau-begriffe.md).
Der Heldenbogen bleibt, wie er ist: Wolfgang hat am 18.11.2026 den Entwurf im Schema „Bogen“ mit dem heutigen Bogen verglichen und den heutigen vorgezogen.

**Stand der Umsetzung:**

- L1 Lager, Keller, Gruppenlager (0.4.5.9): Reiter „Ausrüstung · Handwerkswaren“ (Keller neu), Stand-Anzeige rechts oben, Filter offen
  und gemerkt, Spalten Name · Art · Stufe · Anzahl · Preis · Aktionen, Sortieren nur über die Spaltenköpfe.
- L2 Tross (0.4.5.10): Reiter „Im Tross · Aus dem Lager“ statt zweier Tabellen untereinander, Filterleiste, Spalten Name · Art · Stufe ·
  Anzahl · Preis · Aktion, Plätze in der Stand-Anzeige.
- L3 Händler, Kaufgesuch, Siegelmeister, Auftragsbrett (0.4.5.10): Spalten Name · Art · Stufe · Preis (Siegelmeister: Siegel) · Aktion,
  Sortieren über die Spaltenköpfe, Gold bzw. Siegel in der Stand-Anzeige; der Katalog des Auftragsbretts zeigt den Filter offen.
- L4 Markthalle, Auktionshaus (0.4.5.11): der eigene Marktfilter mit Kategorienbaum entfällt, beide nutzen die gemeinsame Filterleiste
  (offen, Qualität, Preis, „nur verwendbare“, „mit der Ausrüstung vergleichen“; die Suche findet auch Spieler). Spalten Name · Art ·
  Stufe · Preis bzw. Gebot · Spieler bzw. Verkäufer (· Restzeit) · Aktion, alle sortierbar; „Alle / Angebote / Gesuche“ als Reiter, Gold
  in der Stand-Anzeige. „Stufe“ ist wie überall die Mindeststufe (vorher die Rezept- bzw. Sammelstufe).
- L5 Werkstatt, Sammeln (0.4.5.12): Werkstatt mit eigenen Spalten Rezeptkategorie und Stufe; Rezept, Rezeptkategorie, Stufe und Ergebnis
  (Wert) sortieren über die Köpfe, ein zweiter Klick dreht; Filter offen. Sammeln im selben Rahmen „Filter“ (`filterBarFrame`), Rohstoff,
  Stufe und Vorrat sortierbar; die Verarbeitungen bleiben fest geordnet (erst Veredeln, dann Weiterverarbeiten). Die Auswahl „Ordnung“
  ist damit aus der gemeinsamen Filterleiste ganz entfernt (auch im Debug-Lager). Die Listen sind fertig.
- B Karten (0.4.5.13): gemeinsamer Baustein `card()` mit `cardGrid()` und `finishedCards()` (`src/data/uiBlocks.ts`): Kopf mit Bild,
  Titel und Abzeichen rechts, Kurztext, Inneres, Lohnzeile, unten rechts der Knopf bzw. „🔒 Grund“. Solo-Aufträge (erledigte eingeklappt
  am Ende), Bestiarium (Sammelkarten), Gruppenbörse (Gruppen und Helden als Karten statt Tabellen) und Mietlinge (Angebote und
  angeworbene) nutzen ihn; Taten & Werke war die Vorlage und bleibt mit ihren eigenen Teilen (Fortschritt, Abgeben).
- C Bäume (0.4.5.14): gemeinsame Legende `treeLegend()` mit den vier Zuständen erledigt · jetzt möglich · es fehlt noch etwas ·
  gesperrt (gleiche Reihenfolge und Farben, die Worte je Baum: erforscht/jetzt erforschbar/Zutaten oder Gold fehlen; gekauft/jetzt
  kaufbar/XP fehlen; voll/jetzt steigerbar/kein freier Punkt). Forschung und Meisterschaft: Reiter ganz oben, vor Labor und laufenden
  Aufträgen. Talente und Pfad der Meisterschaft: Zeilen tragen den Zustand als Randstrich links (`treeRowClass`); die Anzeige-Auswahl der
  Talente nutzt dieselben Worte („Jetzt kaufbar“, „XP fehlen“ neu).
- D Bögen (0.4.5.15, ohne Heldenbogen – Wunsch Wolfgang, er überlegt sich dafür noch etwas): Mein Konto zeigt „Angemeldet als …“ als
  Stand rechts oben, „Konto löschen“ über den gemeinsamen Baustein `dangerZone()`. Meine Gruppe: „Gruppe verlassen“ in derselben
  Gefahrenzone als Letztes der Einstellungen. Unterschlupf: die Gruppenkasse als Stand rechts oben, Abschnitte „Werkstätten“ und
  „Ausbauten“ mit `h2`. Bearbeitet wird auf allen drei schon im Feld (`data-save-auto`). Damit ist das Seitenschema außer dem
  Heldenbogen umgesetzt.

---

## 1. Warum es so aussieht

- Die Seiten sind über rund 300 Versionen einzeln entstanden, jede mit ihrem eigenen Wunsch. Gemeinsame Bausteine kamen später dazu:
  Filterleiste (3.1.15), Reiter (`tabBar`), Leerzustand (`emptyState`) und Meldungen (`uiNotice`). Ältere Seiten wurden nur teilweise
  umgestellt.
- Gleiche Aufgaben haben dadurch verschiedene Lösungen. Es gibt drei verschiedene Filterleisten, zwei Arten zu sortieren und drei Stellen
  für Aktionen.
- Teils ist schon viel gemeinsam: Lager, Handwerkslager, Keller, Gruppenlager und Gruppenhandwerkslager laufen durch dieselbe Funktion
  (`renderStoragePage` in `src/pages/lager.ts`). Die Unterschiede dort sind gewollte Schalter, die aber nirgends begründet stehen.

## 2. Bestandsaufnahme: Seiten mit Gegenstandslisten

| Seite | Filter | eingeklappt? | Sortieren | Aktionen | Besonderheit |
|---|---|---|---|---|---|
| Lager | Gegenstandsfilter | ja (gemerkt) | Spaltenköpfe (Gegenstand, Art, Anzahl, Preis) und Auswahl | je Zeile: Menge, „Verschieben nach“; Handwerks-Aktionen im Fenster | Handwerkswaren auf eigener Seite (Handwerkslager) |
| Handwerkslager | Gegenstandsfilter | ja | wie Lager | wie Lager | eigene Seite |
| Keller | Gegenstandsfilter | ja | wie Lager | wie Lager, dazu Spalte „Anbieten“ | Handwerkswaren **auf derselben Seite** unter „🔨 Handwerkswaren“ |
| Gruppenlager | Gegenstandsfilter | **nein** (ausgeklappt) | wie Lager | wie Lager; Entnahme nur mit Recht | Handwerkswaren auf eigener Seite (Gruppenhandwerkslager) |
| Tross | **keiner** | – | **keins** | je Zeile | Tabelle „Gegenstand, Anzahl“ ohne Art und Preis |
| Händler (Kaufen) | Gegenstandsfilter mit Preis | nein | Auswahl | Kaufen je Zeile | – |
| Markthalle (Basar) | **Marktfilter** (Suche + Qualität) | nicht einklappbar | Spaltenköpfe | je Zeile | eigene Filterleiste `ah-filter` |
| Auktionshaus | Marktfilter | nicht einklappbar | Spaltenköpfe | je Zeile | wie Markthalle, mit Restzeit |
| Kaufgesuch suchen | Gegenstandsfilter | nein | Auswahl | je Zeile | – |
| Siegelmeister | Gegenstandsfilter | nein | Auswahl | je Zeile | – |
| Werkstatt | Gegenstandsfilter + Rezeptart | **nicht einklappbar** | eigene Auswahl (Stufe, Name, Kategorie, Wert) | eigene Spalten rechts (0.4.5.1) | Rezepte statt Gegenstände |
| Sammeln | **eigene kleine Leiste** (Suche, 2 Häkchen) | nicht einklappbar | fest „Stufe, dann A–Z“ | Regler + Knopf in der Zeile | – |
| Auftragsbrett (Katalog) | Gegenstandsfilter | nicht einklappbar | Auswahl | je Zeile | – |
| Nebelmarkt, Ruhm-Shop, Schwarzes Brett | **keiner** | – | keins | je Zeile | kurze Listen |

**Abweichungen, die man als Spieler merkt:**
1. **Handwerkswaren:** dreimal getrennt (Lager, Gruppenlager), einmal zusammen (Keller).
2. **Filter offen oder zu:** Lager und Keller eingeklappt, Gruppenlager und Händler offen, Werkstatt und Markt gar nicht einklappbar.
3. **Drei Filterleisten:** Gegenstandsfilter, Marktfilter (Markthalle, Auktionshaus), Sammeln-Filter.
4. **Sortieren:** in den Lagern und im Markt über Spaltenköpfe, sonst über eine Auswahlliste, beim Sammeln gar nicht.
5. **Spalten:** gleiche Dinge stehen in verschiedener Reihenfolge und mit verschiedenen Namen (Anzahl/Stück/Menge, Preis/Gold/Wert).
6. **Tross:** sieht aus wie eine Tabelle aus einer anderen Zeit (kein Filter, keine Art, kein Preis).

## 3. Weitere Seitenarten (kurz)

- **Karten:** Taten & Werke, Solo, Bestiarium, Gruppenbörse, Gefährten. Meist `.sheet`-Karten mit eigener Anordnung je Seite; die
  Reihenfolge von Titel, Text, Lohn und Knopf ist nicht überall gleich.
- **Bäume:** Forschung, Meisterschaft, Talente. Forschung und Meisterschaft teilen den Baum, Talente haben einen eigenen.
- **Bögen:** Heldenbogen, Unterschlupf, Mein Konto, Gruppe. Aufbau je Seite eigen, aber meist Abschnitte mit `h2`.

## 4. Vorschlag: vier Seitenarten mit festem Aufbau

**A. Liste** (alle Lager, Handel, Werkstatt, Sammeln, Siegelmeister, Auftragsbrett, Tross)

1. Titel, Held bzw. Gruppe als Untertitel, ein Satz „Worum geht es hier?“.
2. Kopfzeile mit Stand (z. B. Plätze belegt, Gold, Stufe) – immer rechts oben, gleiche Form.
3. Reiter, falls die Seite Teile hat (z. B. „Ausrüstung | Handwerkswaren“) – **statt** getrennter Seiten.
4. Eine Filterleiste für alles: Gegenstandsfilter mit Suche; „Weitere Filter“ eingeklappt. Eingeklappt-Zustand für **alle** gleich
   (Vorschlag: offen, Zustand je Seite gemerkt).
5. Tabelle mit festen Spalten in fester Reihenfolge: Name · Art · Stufe · Anzahl · Preis · (seitenspezifische Spalten) · Aktionen. Jede
   Spalte mit Wert ist per Kopf sortierbar; die Auswahlliste fällt weg.
6. Aktionen immer rechts in eigenen Spalten, untereinander bündig (wie Werkstatt seit 0.4.5.1).
7. Leerzustand über `emptyState`, Blättern unten.

**B. Karten** (Taten & Werke, Solo, Bestiarium, Gruppenbörse, Mietlinge): Karte = Titel · Kurztext · Werte/Lohn · Knopf unten rechts; Erledigtes
eingeklappt am Ende (wie Taten & Werke seit 0.4.5.3).

**C. Baum** (Forschung, Meisterschaft, Talente): gleiche Legende, gleiche Zustände (gesperrt, bereit, offen, erledigt), Reiter oben.

**D. Bogen** (Heldenbogen, Unterschlupf, Konto, Gruppe): Abschnitte mit `h2`, Bearbeiten direkt im Feld (speichert sofort), Gefährliches
unten.

Umsetzung als eigener Plan in Etappen, je Seitenart eine Version, zuerst die Listen (größter Gewinn, die Lager teilen sich schon fast
alles). Ein Test prüft danach, dass jede Listenseite die gemeinsamen Bausteine nutzt.

## 5. Fragen an Wolfgang (entschieden 10.11.2026: alle wie vorgeschlagen)

| Nr. | Frage | Vorschlag |
|---|---|---|
| S-1 | Vier Seitenarten (Liste, Karten, Baum, Bogen) mit festem Aufbau wie in Abschnitt 4? | ja |
| S-2 | Handwerkswaren: überall als Reiter auf derselben Seite (statt eigener Seite bzw. Zwischenüberschrift im Keller)? | ja, Reiter „Ausrüstung · Handwerkswaren“ |
| S-3 | Filterleiste: überall gleich, und zu Beginn offen oder zu? | überall gleich, offen, je Seite gemerkt |
| S-4 | Sortieren nur noch über die Spaltenköpfe, die Auswahlliste „Ordnung“ fällt weg? | ja (Werkstatt behält „Rezeptkategorie“ als Spalte) |
| S-5 | Reihenfolge: zuerst alle Listen, danach Karten, Bäume, Bögen? | ja |

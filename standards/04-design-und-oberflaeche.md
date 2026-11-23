# 04 Design und Oberfläche

Verallgemeinert aus dem Design-System der WoD-Engine. Die vollständige Vorlage mit Tokens, Knöpfen, Komponenten und Seitenaufbau
steht in `beispiele/wod-engine/docs/oberflaeche/`. Vor jeder Arbeit an Seiten und Komponenten lesen.

## Aufbau des Design-Systems

- **Kein CSS-Framework, keine Komponentenbibliothek** (ADR „Server-HTML ohne Framework“). Der Server erzeugt HTML als Zeichenketten.
- Festes CSS und feste Browser-Skripte liegen in eigenen Dateien (`styles.ts`, `handlers.ts`) und werden als gecachte Dateien mit
  Hash ausgeliefert. Seitenbezogenes bleibt inline; was je Seite laufen soll, kommt in `window.pageInit`.
- **Bausteine als Funktionen:** Meldung (`uiNotice`), Leerzustand (`emptyState`), Reiter (`tabBar`), Ein/Aus (`toggleSwitch`),
  Fenster, Blätterer. Neue UI-Teile erweitern einen Baustein, statt ein zweites Muster zu bauen.
- Verhalten über **Daten-Attribute**, nicht über Inline-Handler (CSP): `data-confirm`, `data-autosave`, `data-keep-view`, `data-popup` …

## Tokens: Farben, Schrift, Abstände

- Im HTML stehen **keine Farbwerte**, nur `var(--…)`. Ein Test hält das fest; die Zahl fester Farben darf nur sinken.
- Schriftgrößen nur als `var(--fs-…)`. Abstände aus `--sp-1 … --sp-6`. Radius von Knöpfen und Feldern `var(--r-sm)`.
- Ein neues Token braucht Werte in **allen Designs** und eine Zeile in der Token-Doku.
- Jede Schriftfarbe hat in jedem Design mindestens **4,5 : 1** Kontrast auf Seitengrund, Karte, heller Fläche und Zebra (ein Test rechnet nach).
- Bedeutung nie nur über Farbe: Symbol oder Text dazu.
- Mehrere Designs (hell und dunkel) laufen über dieselben Tokens; eigene Designs setzen nur abweichende Variablen.
- Datumsanzeigen mit ausdrücklicher Zeitzone (`Europe/Vienna`).

## Umbruchstellen und Handy

- Nur drei Umbruchstellen: `max-width: 768px` (Handy), `min-width: 769px`, `max-width: 1100px`. Ein Test prüft das.
- Handy ≤ 768 px: Menü über einen Knopf, Knöpfe ≥ 40 px hoch, Kartenraster einspaltig, Tabellen als Karten oder in sich scrollend.
  Nie die ganze Seite seitlich scrollen.
- **Eingabefelder haben am Handy mindestens 16 px Schrift** (sonst zoomt iOS hinein). Eine Regel am Ende des Handy-Blocks setzt das für alle Felder.
- **Mobile Ansicht ist Pflicht:** Ein Browser-Test baut Seiten bei 360 und 390 px auf und meldet Überstand nach rechts, waagerechtes
  Scrollen und Tippflächen unter 24 px. Jede neue Seite mit eigenem Aufbau bekommt dort einen Eintrag. Vor dem Commit Handy-Ansicht ansehen.
- Höhe mit `dvh` und Rückfall auf `vh`. Bewegung entfällt bei `prefers-reduced-motion: reduce`. `color-scheme` je Design setzen.
- Feste Leisten unten (Chat, Werbung, Toast) dürfen Inhalt nicht verdecken und nicht über der eingeklappten Chat-Leiste schweben.
- Lange Auswahlnamen brechen auf zwei Zeilen um (`appearance: base-select`), nie ein Querbalken.

## Seitenaufbau

- Je Seite genau **ein `h1`**; der Seitentitel ist der Text des Menüpunkts, Held bzw. Gruppe stehen als Untertitel.
- Vier Seitenarten mit festem Aufbau: Liste, Karten, Baum, Bogen. Die Teile heißen überall gleich.
- Listen: Reiter statt eigener Seiten, Filterleiste überall gleich (offen, je Seite gemerkt), Sortieren über die Spaltenköpfe.
- Der erste Inhaltsblock beginnt in der ersten Bildschirmhöhe. Lange Seiten bekommen Abschnitte zum Aufklappen oder eine Sprungleiste.
- Aktionen in Tabellen stehen untereinander in eigenen Spalten; fehlt ein Feld, bleibt die Zelle leer.
- Abkürzungen in Tabellenköpfen bekommen `<abbr>`; in Überschriften und Erklärtexten ausschreiben.
- Admin-Seiten dürfen dichter sein, nie schwächer abgesichert. Sie werden nie übersetzt.

## Knöpfe

- Es gibt **eine** Klasse `.button` mit Varianten: Haupt, `.alt` (Neben), `.danger`, `.next-section`, `.small`. Keine seitenbezogenen Knopf-Stile.
- Beschriftung ist ein **Verb**, das die Aktion nennt. Kein Emoji im Knopf (Ausnahmen: Pfeile, ✎, ✕, 🎉, 🐛, 🌀).
- Ein grauer Knopf erklärt im `title`, **was fehlt**. Nie stumm deaktivieren.
- **Knopfreihen:** Knöpfe nebeneinander sind gleich groß – alle normal oder alle `small`.
- **Nichts versetzt:** Knöpfe in Zeilen und Zellen haben unten keinen Außenabstand. Neue Zeilen-Klassen mit Knöpfen kommen in die Regel
  in `pageStyle` (Ausrichtungs-Test).
- In Fenstern rechtsbündig, „Abbrechen“ links von der Bestätigung. In Karten stehen Knöpfe unten.
- Echte `<button>` für Aktionen, `<a class="button">` nur für Navigation. Ein Knopf nur mit Symbol braucht `aria-label`.
- Fehlen Kristalle oder Premium: ein Link zum Kauf mit Rückweg, nie ein nackter Link.

## Interaktion

- **Kein Neuladen, kein Springen:** Kaufen, Auswählen und Festlegen laden nie neu. Der Knopf steht danach an derselben Stelle.
  Normale POST-Formulare ohne `form.submit()`, `location.href =`, `location.reload()`; stattdessen die Helfer `wodSubmit`/`wodNav`.
  Kein `scrollIntoView` nach dem Speichern; `focus` nur mit `preventScroll`.
- **Keine Speichern-Knöpfe:** Formulare, die etwas ändern, speichern automatisch (`data-save-auto`): Auswahl sofort, Text 1,2 s nach dem Tippen.
  Ausnahmen mit Knopf, benannt nach der Aktion: Neues anlegen, Passwort, Umbenennen, Kaufen/Verkaufen, Abschicken.
- **Infofenster** öffnen als Fenster in der Seite mit „↗ Eigenes Fenster“, nie als aufgeklappter Text.
- **Bestätigungen** nur über `data-confirm` bzw. `wodConfirm`/`wodAlert`, nie `confirm()`/`alert()`. Der Bestätigungsknopf nennt die Aktion.
  Bestätigt wird, was Geld ausgibt, löscht, zurücksetzt, verkauft oder für alle gilt. Endgültige Massen-Aktionen verlangen ein eingetipptes Wort.
  Kein Bestätigen für harmlose, umkehrbare Aktionen.
- Ergebnisse als Meldung neben der Aktion oder als Fenster in der Seite, nicht als eigene Ergebnisseite.
- Fehler als `uiNotice("error", …)` an der Aktion; Formularinhalte bleiben erhalten. Fehlt Geld, ein Recht oder ein Gegenstand:
  Text nach „Was – Warum – Was tun“. Der Server prüft alles; der Browser schaltet nur vorab grau.
- Laden: kein Spinner. Dauert eine Anfrage über 0,7 s, steht unten „Einen Moment …“. Ein zweiter Klick während der Anfrage zählt nicht.
- Fenster schließen mit Escape, „×“, „Schließen“, Klick auf den Hintergrund und (Android) Zurück. Schließen einer Bestätigung gilt als Abbrechen.
- Animation nur kurz und funktional. Seitenwechsel ohne Überblendung.

## Barrierefreiheit

- Neue Felder direkt beschriften (`<label>` oder `aria-label`). Überschriften lückenlos.
- Tippflächen mindestens 24 × 24 px, Knöpfe am Handy ≥ 40 px.
- Sichtbarer Fokusrahmen überall (2 px), Sprunglink „Zum Inhalt springen“ als erster Tab-Stopp. Alles per Tastatur erreichbar.
- Tooltips öffnen auch per Antippen.

## Zeichen, Bilder, Texte

- Zeichen-Vokabular: ✓ erledigt, ✕ entfernen/Fehler, × schließen, ⚠ und ⚔ ohne Bunt-Variante. Neue Emojis im Code per Scan prüfen.
- Spielbilder: WebP, höchstens 256 px, Bildadressen tragen eine Version. Fremde Symbole mit Bildnachweis.
- **Keine Entwicklungsnotizen für Nutzer:** „(Vorschlag)“, „TBD“, Versionsnummern, „Spec“, „Tranche“ und Debug-Hinweise stehen im Code-Kommentar
  oder nur hinter einer Admin-Prüfung, nie in sichtbaren Texten (Test).
- Einfache Ansicht und Expertenansicht: zwei Fassungen eines Textes (`viewText`), Werte nur für Experten über „Mehr Werte ▸“.
- Glossar einhalten (Test): ein Begriff heißt überall gleich. Spielernamen werden nie übersetzt.
- Werbe-Namen nur am Werbeplatz selbst, nie an `html`, `body`, `main` oder Menü.

## Prüfungen, die diese Regeln absichern

Eigene Tests je Regelgruppe: feste Farben, Kontrast, Schriftskala, Umbruchstellen, Knopfreihen, Ausrichtung, Neuladen, Glossar,
Entwicklungsnotizen, Fehlertexte, Kaufwege, mobile Ansicht. Eine neue Regel ohne Test ist unvollständig.

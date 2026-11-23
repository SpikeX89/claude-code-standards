# Knöpfe (verbindliche Spezifikation)

> **Maßgeblich** für alle Knöpfe. Code: Regeln `a.button, button.button, label.button, summary.button, span.button` in `pageStyle`
> (`src/browser/styles.ts`) und `:is(a, button, label, summary, span).button…` in `themeStyles` (`src/data/themes.ts`); Bestätigung über
> `confirmOpts`/`wodConfirm` in `DELEGATED_HANDLERS_JS` (`src/browser/handlers.ts`). Werte: [tokens.md](tokens.md). Stand 0.4.3.24, am Code geprüft.

## Grundsatz

Es gibt **eine** Knopf-Klasse `.button` mit wenigen Varianten. Keine seitenbezogenen Knopf-Stile, keine Inline-Farben
(`tests/guiPackageA.test.ts`). Ein Knopf ist immer `.button` – egal ob `<button>`, `<a>`, `<label>` (Datei-Upload) oder `<summary>`
(Aufklapp-Knopf) oder `<span>` (nicht bedienbarer Blätter-Knopf, aktuelle Seitenzahl). Klassenreihenfolge: `button` · Variante · Größe,
z. B. `class="button alt small"`. Ein Knopf mit `hidden` ist immer unsichtbar (seit 0.4.3.24; vorher setzte `.button` die Anzeige zurück).

## Varianten

| Variante | Klasse | Zweck | Beispiele im Spiel |
|---|---|---|---|
| **Hauptknopf** (primär) | `.button` | die Hauptaktion eines Formulars oder einer Karte | „Speichern“, „Herstellen“, „Kaufen“, „Abstimmen“ |
| **Nebenknopf** (sekundär) | `.button.alt` | Nebenaktion, Navigation, inaktive Reiter | „Zurück“, „Abbrechen“, „Etwas bestellen“, Reiter |
| **Gefahr** (destruktiv) | `.button.danger` | löscht, entfernt, setzt zurück, ist nicht umkehrbar | „Löschen“, „Konto löschen“, „Design löschen“ |
| **Weiter in einen neuen Bereich** | `.button.next-section` | führt in einen anderen Abschnitt (nur Einführung, Ende der Heldenerstellung) | „✓ Held abschließen – weiter: Taktik im Kampf“ |
| **Klein** (Größe) | `.small` | in Tabellen, Reitern, Leerzuständen, dichten Karten | „Anbieten“, Reiter der `tabBar` |
| **Nicht bedienbar (Link)** | `.button.is-disabled` + `aria-disabled="true"` | Blätter-Knöpfe auf der ersten/letzten Seite | „‹“, „›“ im Blätterer |
| **Schwierigkeit** (fachlich) | `.button.diff-btn` | Abstimmknopf je Schwierigkeit mit Totenkopf-Bild | Dungeon-Karte |
| **Textknopf** | `button.link-button` | Aktion, die wie ein Link aussieht | einzelne Aktionen in Listen |

`.button.alt` ist auch der **Reiter-Stil**: `tabBar()` (`src/data/uiBlocks.ts`) setzt den aktiven Reiter als `.button.small` (Hauptfarbe,
`aria-current="page"`), alle anderen als `.button.small.alt`. Die Leiste macht sie größer als andere kleine Knöpfe (`komponenten.md`).

Alle Knöpfe haben `line-height: 1.3` (0.4.4.126): `<a>`- und `<button>`-Knöpfe nebeneinander sind gleich hoch.

Tertiäre Knöpfe (reiner Text ohne Rahmen) gibt es als Variante nicht; dafür werden Links oder `link-button` genutzt.

## Aussehen

| Eigenschaft | Hauptknopf | Nebenknopf `.alt` | Gefahr `.danger` | `next-section` |
|---|---|---|---|---|
| Hintergrund | `--btn-bg` (Verlauf je Design) | `--panel-light` | `--danger-bg` | `--gold` |
| Text | `--btn-text` | `--gold-bright` (Pergament `#5c3812`) | `--badge-text` (weiß) | `--on-accent`, **fett** |
| Rahmen | 1 px `--btn-border` | 1 px `--border` | 1 px `--danger-border` | `--gold-bright`, dazu Schein `0 0 0 2px --gold-bright, 0 0 10px --gold` |
| Hover | `--btn-bg-hover` | `--hover` | `--danger-bg-hover` | `--gold-bright` |

Maße (alle Varianten gleich):

| Eigenschaft | normal | `.small` |
|---|---|---|
| Innenabstand | `0.55rem 1.2rem` | `0.3rem 0.7rem` |
| Schrift | `--fs-md`, Schriftfamilie der Seite | `--fs-sm` |
| Eckenradius | `--r-sm` (4 px, seit 0.4.3.9, siehe [tokens.md](tokens.md#formen-und-schatten)) | `--r-sm` |
| Außenabstand | `0 0.5rem 1rem 0` (rechts und unten); in Zeilen und Tabellenzellen unten `0` (siehe Positionierung) | `0` |
| Mindesthöhe am Handy (≤ 768 px) | 40 px | 36 px |
| Mindestbreite | keine (außer `diff-btn` 11 rem bzw. Handy 10 rem, Bestätigungsfenster 6,5 rem) | – |

Am Handy werden `a.button`/`label.button`/`span.button` zu `inline-flex` mit zentriertem Text (0.4.1.18), damit Link-Knöpfe gleich aussehen
wie `<button>`.

## Zustände

| Zustand | Umsetzung |
|---|---|
| Normal | wie oben |
| Hover | Hintergrund wechselt auf die Hover-Farbe der Variante |
| Fokus | globaler Fokusrahmen `:focus-visible { outline: 2px solid var(--gold-bright); outline-offset: 2px }` – nie entfernen |
| Gedrückt (`:active`) | **nicht eigens gestaltet** (Ist-Zustand; offen, siehe unten) |
| Deaktiviert (`<button disabled>`) | Deckkraft 0,4, Mauszeiger `not-allowed`. Der **Grund steht im `title`** (z. B. „Es fehlen: 3 Eisenbarren“) |
| Deaktiviert (Link) | `.is-disabled` + `aria-disabled="true"`: Deckkraft 0,45, nicht klickbar (`pointer-events: none`) |
| Laden | kein Spinner am Knopf. Formulare gehen per fetch („Speichern ohne Neuladen“); ein zweiter Klick auf denselben Knopf während der Anfrage zählt nicht; dauert es über 0,7 s, erscheint unten „⏳ Einen Moment …“ (`stayToast`). Siehe [interaktion.md](interaktion.md#laden) |
| Erledigt | nach dem Speichern steht der Knopf an derselben Bildschirmstelle; „✓ Gespeichert“ unten bei Auswahlfeldern |

## Beschriftung

- **Verb**, das die Aktion nennt: „Speichern“, „Verkaufen“, „Herstellen“, „Bestellen“ (Glossar beachten: *Herstellen*, nicht *Craften*;
  *anlegen*, nicht *ausrüsten* – [../entwicklung/konventionen.md](../entwicklung/konventionen.md#glossar)).
- **Kein Emoji im Knopf.** Erlaubt sind nur: `⬆ ⬇ ↩ ↺` (Pfeile), `✎` (bearbeiten), `✕` (entfernen), `🎉` (Stufenaufstieg), `🐛` (Debug,
  nur Admin), `🌀` (Tiefe) – geprüft von `tests/guiPackageF.test.ts`. Bild-Symbole (Teilen, Heldenwechsel, Kristall) sind keine Emojis
  und erlaubt.
- Preise und Kosten dürfen im Knopf stehen („Umbauen für 25 Kristalle“, „Auffüllen (12 Gold)“).
- Ein grauer Knopf erklärt im `title`, **was fehlt** – nie stumm deaktivieren.
- **Kristalle und Premium** (Fixum 0.4.4.64, Plan 3.8, Entscheidung Wolfgang Nr. 10): Fehlen Kristalle oder Premium, steht neben dem
  grauen Knopf der Weg zum Kauf – `crystalShopLink(label, anchor)` (`src/server.ts`) mit Abschnitt „kaufen“, „premium“, „paesse“ oder
  „buendel“ im Kristallshop. Der Link trägt die angezeigte Seite als Rückweg (`zurueck`, geprüft von `shopReturnPath` in
  `src/data/creationPremium.ts`: nur lokale Spielseiten, nie Shop, Abmelden, Konto löschen, Verwaltung, Schnittstellen). Der Shop zeigt
  oben „Zurück zur vorigen Seite“ und reicht den Rückweg durch alle Käufe und die Kasse weiter. `crystalActionForm` und
  `crystalChargeForm` nutzen den Baustein; nackte Kauf-Links meldet `tests/purchaseLinks.test.ts`.

## Bestätigung

- Jede Bestätigung läuft über `data-confirm="Frage"` am Formular, Knopf oder Link. Es öffnet sich das Fenster in der Seite (`wodDialog`),
  **nie** `confirm()`/`alert()` des Browsers (im Quelltext verboten, `tests/dialogZweihaender.test.ts`).
- Der Bestätigungsknopf **nennt die Aktion**: `data-confirm-ok="Umbauen"`, sonst der Knopftext ohne führende Zeichen, über 32 Zeichen
  „Bestätigen“.
- **Gefahr-Optik** im Fenster: `data-confirm-danger` (ausdrücklich), Klasse `.danger` oder ein Verb aus `DANGER_WORDS` (löschen, entfernen,
  zurücksetzen, verlassen, verkaufen, entzaubern, auflösen, entlassen, stornieren, ablehnen, verwerfen, abbrechen, austreten, kündigen).
  Dann steht der Fokus auf „Abbrechen“ – Enter bricht ab.
- `data-confirm-if="feld"`: nur fragen, wenn das Feld gesetzt ist (z. B. „An alle Konten“).
- **Endgültige Massen-Aktionen** (Welt zurücksetzen, Konto löschen, Konto wie neu): zusätzlich ein Wort eintippen (`ZURÜCKSETZEN`,
  `LÖSCHEN`, Benutzername), der Server prüft es.

## Knopfreihen

**Knöpfe, die nebeneinander in einer Reihe stehen, sind gleich groß:** alle normal oder alle `.small`. Verschieden große Knöpfe in einer
Reihe (Beispiel: „Los geht’s“ normal, „Offenen Versuch aufgeben“ `small`, Angeln 0.4.6.5) sehen wie ein Fehler aus und kommen nicht vor.
Welche Größe: die Reihe richtet sich nach dem größten Bedarf – steht ein Hauptknopf der Seite darin, sind alle normal; steht sie in einer
Tabellenzelle, Karte oder Leiste, sind alle `small`. `tests/knopfreihen.test.ts` liest die Seiten und meldet jede Reihe mit gemischter
Größe; eine Ausnahme gibt es nicht. Eine eigene Tabelle oder CSV dafür ist nicht nötig, die Größen stehen im Abschnitt „Aussehen“.

## Positionierung

- Knöpfe eines Formulars stehen **unter** den Feldern, links beginnend, Abstand untereinander `--sp-2` (bzw. der Außenabstand des Knopfs).
- In Fenstern (`.wod-dialog-buttons`, `.board-modal-actions`) **rechtsbündig**, „Abbrechen“ links von der Bestätigung.
- In Karten (`.sheet.hero-card`, `.sheet.dungeon-card`) stehen die Knöpfe **unten** (`margin-top: auto`), damit sie in einer Reihe auf
  gleicher Höhe liegen.
- In Tabellen eine eigene Knopfspalte ohne Überschrift. Ausnahme ist das Lager-Raster: Dort steht der Knopf ohne JavaScript seit 0.4.4.22 in der Zelle „Verschieben nach“, mit JavaScript verschiebt schon die Auswahl. Die Auswahl steht seit 0.4.4.36 leer; wer ohne JavaScript ohne Ziel drückt, bekommt „Wähle zuerst aus, wohin der Gegenstand soll.“
- **Nichts versetzt** (0.4.3.24, Wunsch Wolfgang: „auf allen Seiten Buttons, Zeilen, Leisten nicht versetzt, außer dort, wo es ausdrücklich
  gewünscht ist“): Knöpfe in einer Zeile mit anderem (Flex-Zeile, Tabellenzelle) haben unten **keinen** Außenabstand, sonst stehen sie in
  mittig ausgerichteten Zeilen 8 px zu hoch. Die Regel in `pageStyle` gilt für Zeilen mit `style="display:flex"`/`inline-flex`, `td`/`th`
  und die Bausteine `.levelup-banner`, `.wizard-nav`, `.crystal-action`, `.friend-request-row`, `.wiki-search`, `.design-actions` – auch für
  den Knopf in einem Formular darin. **Eine neue Zeilen-Klasse mit Knöpfen kommt in diese Liste**, sonst den Zwischenraum über `gap` und
  `margin: 0` am Knopf. Kacheln einer Reihe (Hochladen im Admin) schieben ihr Formular mit `margin-top: auto` nach unten.
- Geprüft wird mit `scripts/alignAudit.mts` im Browser: Bedienelemente nebeneinander, Flex-/Grid-Zeilen, Tabellenzellen, Knöpfe ohne
  Abstand übereinander, Knöpfe und Überschriften nebeneinanderstehender Karten.

## Barrierefreiheit

- Echte `<button>` für Aktionen, `<a class="button">` nur für Navigation (GET). Ein `<label class="button">` nur für Datei-Upload.
- Tippfläche ≥ 24 × 24 px überall, am Handy ≥ 40 px hoch (`tests/guiPackageD.test.ts`).
- Ein Knopf nur mit Symbol braucht `aria-label`.
- Tastatur: Enter/Leertaste lösen aus; im Bestätigungsfenster Escape = Abbrechen, Tab bleibt im Fenster.

## Richtig / falsch

| Richtig | Falsch |
|---|---|
| `<button class="button danger" data-confirm="Rune entfernen?">Rune entfernen</button>` | `<button style="background:#8a3a3a">Löschen</button>` |
| `<a class="button small alt" href="/marktplatz">Zum Marktplatz</a>` | `<button onclick="location.href='/marktplatz'">` (Inline-Handler verboten, CSP) |
| `<button class="button" disabled title="Es fehlen 200 Gold">Kaufen</button>` | grauer Knopf ohne Grund |
| „Herstellen“ | „🔨 Craften!“ |
| Gefahr nur mit `.danger` | eigene rote Klasse je Seite |

## Offene Punkte (nicht entschieden)

- **Gedrückt-Zustand** (`:active`) ist nicht gestaltet. Vorschlag: Hintergrund wie Hover, ohne Verschiebung.
- `.button` nutzt in `pageStyle` noch `--green`; wirksam ist überall `--btn-bg` aus `themeStyles`. Aufräumen wäre rein technisch.

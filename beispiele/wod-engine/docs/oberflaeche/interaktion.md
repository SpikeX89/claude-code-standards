# Interaktionsregeln

> **Maßgeblich** dafür, wie die Oberfläche auf Eingaben reagiert. Code: `DELEGATED_HANDLERS_JS` (Klick-, Formular- und Fensterlogik),
> `PAGE_TRACKER_JS` (räumt Seiten-Listener ab) in `src/browser/` (`handlers.ts`, `pageTracker.ts`). Tests: `tests/noReload.test.ts`, `tests/softSave.test.ts`,
> `tests/dialogZweihaender.test.ts`, `tests/guiPackageD.test.ts`. Stand 0.4.3.6 (Dateien seit 0.4.3.10).

Herkunft: Die meisten Regeln sind **Entscheidungen Wolfgangs** (Versionsangabe in Klammern), die übrigen sind als „Projektregel“ gekennzeichnet.

## Keine Speichern-Knöpfe

**Fixum (0.4.4.6, Wolfgang):** „Ich möchte keine Speichern-Buttons mehr haben in WoD. Alles soll sofort gespeichert werden, wenn man etwas
geändert hat.“ Gilt für alles, was noch kommt.

- Formulare, die Einstellungen oder Texte **ändern**, tragen `data-save-auto` (Skript in `src/browser/handlers.ts`): Auswahl, Häkchen und
  Optionsfelder speichern sofort, Text- und Zahlenfelder 1,2 s nach dem letzten Tastendruck und beim Verlassen des Feldes, ein noch
  wartender Text beim Verlassen der Seite per `sendBeacon`. Dieselbe Änderung geht nie zweimal raus.
- Der bisherige Knopf bleibt im HTML mit `data-save-btn` – als Auslöser (sein `name`/`value`/`formaction` geht mit) und als Rückfall ohne
  JavaScript; mit JavaScript blendet `html.save-js` ihn aus.
- Formulare, die nur Auswahlfelder haben, können weiter `data-autosave` nutzen (älter, nur Auswahl/Häkchen/Zahl).
- **Ausnahmen mit Knopf:** Aktionen, die etwas **neu anlegen** oder ausdrücklich bestätigt werden müssen – Neues anlegen (neue Klasse, neuer
  Dungeon, neue Neuigkeit, Profil anlegen), Passwort ändern, Umbenennen (Name muss frei sein, kann Kristalle kosten), Datensatz als JSON
  überschreiben, Kaufen/Verkaufen, Abschicken einer Nachricht oder eines Feedbacks. Sie heißen nach ihrer Aktion, nicht „Speichern“.

## Nach einem Klick: kein Neuladen, kein Springen

**Fixum (0.4.0.45, Wolfgang):** „keine Seite soll neu geladen werden, wenn man etwas kauft, auswählt oder festlegt … man soll immer dort
bleiben, wo man war.“ → [ADR-0007](../entscheidungen/ADR-0007-kein-neuladen.md)

So funktioniert es:
1. Jedes normale **POST-Formular** geht per fetch an den Server (`wodSubmit`). Kommt dieselbe Seite zurück, tauscht das Skript nur
   Kopfleiste (`#topbar-wrap`), Menü, `main` und `#page-extra` aus (`stayApply`).
2. Der geklickte Knopf bzw. das geänderte Feld steht danach **an derselben Bildschirmstelle** (`stayAnchorOf`/`stayFindAnchor`), die Seite
   hält ihre Höhe, bis die Bilder geladen sind (`stayHoldHeight`).
3. Führt die Antwort auf eine **andere Seite** (z. B. Dungeon betreten → Kampfbericht), tauscht das Skript den Inhalt trotzdem aus, legt einen
   Verlaufs-Eintrag an und beginnt **oben**. Das ist der einzige Fall, in dem nach oben gesprungen wird. `data-nav-top` erzwingt „oben“
   (Kampfbericht-Seiten, Assistenten).
4. **Filter und Blättern** (GET-Formulare, Links mit anderer Abfrage derselben Seite) laden ebenfalls ohne Neuladen (`navGo`), Zurück/Vor
   funktionieren.
5. Ganz neu lädt die Seite nur, wenn sich die gecachten Dateien (CSS/JS) geändert haben oder `data-no-stay` gesetzt ist.

Regeln für neue Formulare:
- normales POST-Formular im HTML, **kein** `data-no-stay`. Ausnahmen nur: Anmeldung, Registrierung, Passwort/Passkey, Bezahlen, Konto löschen,
  einzelne Admin-Werkzeuge (`tests/noReload.test.ts` hält die Liste).
- kein `form.submit()`, `location.href = …`, `location.reload()` in Seitenskripten – stattdessen `wodSubmit`/`wodNav`.
- kein `scrollIntoView` nach dem Speichern; `focus()` nur mit `preventScroll`.
- `data-autosave`: speichert jede Auswahl sofort. `data-keep-view`: speichert im Hintergrund, ohne den Inhalt auszutauschen (Taktik,
  Zauberbuch) – was sich ändern soll, macht das Seitenskript selbst. Ausnahme `data-keep-fresh` (0.4.4.79): Ein Kasten mit diesem
  Merkmal und einer `id` kommt auch dann aus der neuen Seite (die Taktik in Sätzen); das geänderte Feld bleibt an seiner Bildschirmstelle. `data-autosave-wait="feld"`: erst speichern, wenn das Feld belegt ist.
- Seitenskripte nur mit `var`/`function` (sie laufen nach jedem Speichern erneut), Elemente erst beim Ausführen suchen; Dokument- und
  Fenster-Listener räumt `PAGE_TRACKER_JS` ab. Was auf **jeder** Seite laufen soll, gehört in `window.wodPageInit`.
- **Kein Merker am `window` für „Listener schon angemeldet“ in Seitenskripten:** Der Seiten-Tracker räumt die Listener beim Austausch der
  Seite ab, der Merker bliebe stehen, und nach dem ersten Speichern lief nichts mehr. So fehlten bis 0.4.4.31 beim Verkaufen das Häkchen
  im Spaltenkopf und der Sammelverkauf, sobald die Seite einmal ohne Neuladen ausgetauscht war. Listener, die auf mehreren Seiten oder
  dauerhaft gebraucht werden, gehören einmal in `src/browser/handlers.ts` (z. B. `wodSellSync` seit 0.4.4.32), das Herrichten der
  Inhalte in `window.wodPageInit`.

## Start

- Der erste Aufruf einer Browser- oder App-Sitzung auf der Startseite „/“ führt zu den **Neuigkeiten** (`/aktuelles`, 0.4.4.13).
  Ein Sitzungs-Cookie (`wod_begonnen`) merkt den Beginn; ein Link aus einer Benachrichtigung öffnet weiter seine eigene Seite.

## Laden

- Kein Spinner. Dauert eine Anfrage länger als **0,7 s**, erscheint unten „⏳ Einen Moment …“.
- Ein zweiter Klick auf denselben Knopf während der Anfrage zählt nicht; mehrere Änderungen hintereinander laufen der Reihe nach, angezeigt
  wird nur das letzte Ergebnis.
- Lange Vorgänge im Spiel sind **Aufträge mit Uhr** (Sammeln, Herstellen, Forschung, Bau): Karte mit Countdown und Balken; bei 0 holt die
  Seite sich selbst neu (`jobTimerScript` → `wodNav`).

## Rückmeldung nach Erfolg

| Situation | Rückmeldung |
|---|---|
| Auswahlfeld/automatisches Speichern | „✓ Gespeichert“ unten (`#stay-toast`, 1,4 s) |
| Aktion mit sichtbarem Ergebnis | die Seite zeigt den neuen Stand an derselben Stelle (Zahl, Zeile, Knopf) |
| Aktion mit Text-Ergebnis an Gegenständen (Schätzen, Entzaubern, Abschreiben, Kauf/Verkauf) | **Ergebnisfenster** in der Seite (`resultDialogs.put` + `withResultParam`, Fixum 3.2.20) – keine eigene Ergebnisseite |
| Stufenaufstieg (Klasse gewählt) | direkt der nächste Schritt des Assistenten (meist Fertigkeiten), darüber das Ergebnisfenster mit den Änderungen und „Weiter zu …“ (`levelUpTargetAfterClass`, 0.4.3.8, Wunsch Wolfgang) |
| Längere Meldung zur Seite | `notice("success", …)` oben bzw. an der Aktion |
| Etwas, das später fertig wird | Ereignis im Postfach (Ordner je Art) und ggf. Push mit Ziel (`push.url`) |

## Fehler

- Der Server prüft **alles** selbst (Rechte, Besitz, Mengen, Preise). Der Browser darf nur vorab grau schalten.
- Fehler kommen als `notice("error", …)` (`role="alert"`, wird vorgelesen) an der Aktion bzw. oben. Liegt die Meldung außerhalb des Bildes,
  erscheint unten ein Hinweis (Fixum 0.4.0.45).
- Formularinhalte bleiben erhalten (kein Neuladen).
- Meldungen bestehen aus festen Texten; Spielereingaben darin immer über `escapeHtml`. Fehlertexte aus Weiterleitungen nur über feste
  Kennungen (`?fehler=<schlüssel>`), nie freier Text in der Adresse.
- Netzfehler beim Speichern: Toast rot (6 s). In der App ohne Netz: Seite „Keine Verbindung“ bzw. gespeicherter Lesestand.

## Bestätigung und unumkehrbare Aktionen

- Bestätigt wird, was **Gold, Kristalle, Siegel oder Ruhm ausgibt**, was **löscht, entfernt, zurücksetzt, verkauft, zerlegt** oder **für
  alle** gilt. Mechanik und Gefahr-Optik: [knoepfe.md](knoepfe.md#bestätigung).
- Unumkehrbar (Auswahl): Gegenstand verkaufen/entzaubern, Konto löschen, Held umbauen, Welt zurücksetzen, Ruhm in die Gruppenkasse
  einzahlen, Kristalle ausgeben, Rune oder Stein entfernen (Gefahr-Rückfrage seit 0.4.0.3). Der Bestätigungstext sagt das ausdrücklich.
- Endgültige Massen-Aktionen verlangen ein eingetipptes Wort.
- Kein Bestätigen für harmlose, umkehrbare Aktionen (Filter, Sortierung, Aufklappen, Taktik ändern).

## Dialoge schließen

Escape, „×“, „Schließen“, Klick auf den abgedunkelten Hintergrund und die Zurück-Taste (Android) schließen jedes Fenster. Bei Bestätigungen
gilt Schließen als **Abbrechen**. Der Fokus geht auf das auslösende Element zurück. Ungespeicherte Eingaben in Formular-Fenstern gehen
dabei verloren (keine Rückfrage – Ist-Zustand).

## Tastatur

- Erster Tab-Stopp „Zum Inhalt springen“; sichtbarer Fokusrahmen überall (2 px `--gold-bright`).
- Alle Aktionen sind mit Tab + Enter/Leertaste erreichbar; Menüknopf am Handy mit Enter/Leertaste, Escape schließt.
- In Fenstern bleibt Tab im obersten Fenster.
- Zusätzliche Kürzel: ←/→ blättern in Bearbeitungsseiten der Kataloge und in der geöffneten Nachricht (nicht in Eingabefeldern, nicht bei
  offenem Fenster); ↑/↓ auf dem Griff verschieben Taktik-Zeilen, Escape bricht ab.
- Überschriften lückenlos (`normalizeHeadingOutline` gibt übersprungenen Ebenen ein `aria-level`).

## Touch und kleine Bildschirme

- Tippflächen ≥ 24 × 24 px überall, Knöpfe am Handy ≥ 40 px hoch, Eingaben 16 px Schrift.
- Tooltips öffnen auch per Antippen (Fokus), nicht nur per Darüberfahren.
- Menü per Wischen (rechts auf, links zu; nicht vom äußersten Rand – Zurück-Geste – und nicht in waagerecht scrollenden Bereichen).
- Taktik-Zeilen per Ziehen am Griff (Pointer Events, Rand scrollt mit).
- Breite Tabellen als Karten (`mobile-cards`) oder in sich scrollend; nie die ganze Seite seitlich.
- Am Handy ist im Chat immer nur ein Fenster offen.
- Wechsel auf eine andere Seite klappt offene Chat-Fenster ein; Speichern auf derselben Seite lässt sie offen (0.4.4.11).

## Animation

Nur kurze, funktionale Bewegungen (Menü auf/zu 220 ms, Schalter 0,15 s, Toast-Einblendung). Alle sind bei
`prefers-reduced-motion: reduce` aus. Seitenwechsel ohne Überblendung (Entscheidung 0.4.1.16: „die Seiten sollen immer gleich geladen werden“).

## Offene Punkte

- Rückfrage beim Schließen eines Formular-Fensters mit ungespeicherten Eingaben: nicht entschieden.
- Ladeanzeige am Knopf selbst (statt Toast): nicht entschieden.

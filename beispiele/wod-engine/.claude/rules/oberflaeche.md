---
paths:
  - "src/server.ts"
  - "src/pages/**"
  - "src/browser/**"
  - "src/data/uiBlocks.ts"
  - "src/data/ads.ts"
  - "src/data/webApp.ts"
  - "src/data/newsFeedback.ts"
  - "src/engine/characterSheet.ts"
  - "docs/oberflaeche/**"
  - "tests/noReload.test.ts"
  - "tests/alignment.test.ts"
---

# Oberfläche – feste Regeln (Fixa)

Ausführlich in `docs/oberflaeche/`.

- **Kein Neuladen, kein Springen** (Fixum 0.4.0.45): Kaufen, Auswählen und Festlegen laden nie neu.
  - Nach dem Speichern steht der geklickte Knopf bzw. das Feld an derselben Bildschirmstelle.
  - Neue Formulare sind normale POST-Formulare ohne `form.submit()`, `location.href =` und `location.reload()`. Stattdessen `wodSubmit`/`wodNav`.
  - Kein `scrollIntoView` nach dem Speichern; `focus` nur mit `preventScroll`.
  - Ergebnisse als Meldung neben der Aktion oder als Fenster in der Seite (`resultDialogs.put` + `withResultParam`).
  - Oben beginnt nur eine wirklich andere Seite.
  - `data-no-stay` nur bei Anmeldung, Registrierung, Passwort/Passkey, Bezahlen, Konto löschen und einzelnen Admin-Werkzeugen
    (`tests/noReload.test.ts`).
- **Keine Speichern-Knöpfe** (Fixum 0.4.4.6): Formulare, die etwas ändern, bekommen `data-save-auto`.
  - Auswahl speichert sofort, Text 1,2 s nach dem Tippen.
  - Der Knopf bleibt nur als `data-save-btn` für den Fall ohne JavaScript.
  - Ausnahmen mit Knopf, benannt nach der Aktion: Neues anlegen, Passwort, Umbenennen, JSON überschreiben, Kaufen/Verkaufen, Abschicken.
  - `data-keep-view` speichert, ohne den Inhalt auszutauschen.
- **Infofenster** (Fixum 0.4.0.49): Jedes Infofenster öffnet als Fenster in der Seite (`data-popup`/`wodPeek`) mit „↗ Eigenes Fenster“.
  Nie als aufgeklappter Text.
- **Bestätigungen und Hinweise** nur über `wodConfirm`/`wodAlert` bzw. `data-confirm`, nie `confirm()`/`alert()`.
- **Bausteine:**
  - Meldungen nur über `uiNotice(kind, html)`. Fehlt Gold, Ruhm, Kristalle, XP, ein Gruppenrecht oder ist ein Gegenstand weg: Text aus
    `src/data/errorMessages.ts` („Was – Warum – Was tun“, `tests/errorMessages.test.ts`).
  - Leerzustände über `emptyState`.
  - Reiter über `tabBar`.
  - Ein/Aus-Einstellungen nur als `toggleSwitch`.
  - Einfache Ansicht/Expertenansicht: zwei Fassungen über `viewText`, Werte nur für Experten über `moreValues` („Mehr Werte ▸“).
    `.nur-einfach`/`.nur-experte` von Hand nur mit Weg aus der einfachen Ansicht (`tests/viewMode.test.ts`).
  - **Kristalle und Premium** (Fixum 0.4.4.64): Knöpfe und Links, die Kristalle oder Premium brauchen, führen zum Kauf mit Rückweg –
    nur über `crystalShopLink` (nutzen auch `crystalActionForm`/`crystalChargeForm`; in der Erstellung „Weiter mit Premium“). Nie ein
    nackter Link auf `/kristalle…` als Kaufweg (`tests/purchaseLinks.test.ts`); „Was Premium bringt“ darf als Info auf `/premium` zeigen.
- **Farben, Schrift, Abstände:**
  - Im HTML keine Farbwerte, nur `var(--…)` aus dem Design. Gefahr-Knöpfe nur über `class="button … danger"`.
  - Schriftgrößen nur als `var(--fs-…)`, Radius von Knöpfen und Feldern `var(--r-sm)`.
  - Umbruchstellen nur `max-width: 768px`, `min-width: 769px`, `max-width: 1100px`.
- **Zeichen:**
  - ✓ erledigt, ✕ entfernen/Fehler, × schließen, ⚠ und ⚔ ohne Bunt-Variante.
  - Knopfbeschriftungen ohne Emoji. Ausnahmen: Pfeile, ✎, ✕, 🎉, 🐛, 🌀.
- **Positionierung:** Knöpfe in Zeilen und Zellen ohne Außenabstand unten. Neue Zeilen-Klassen mit Knöpfen kommen in die Regel in
  `pageStyle` (`tests/alignment.test.ts`).
- **Knopfreihen:** Knöpfe nebeneinander sind gleich groß, alle normal oder alle `small` (`docs/oberflaeche/knoepfe.md`, `tests/knopfreihen.test.ts`).
- **Mobile Ansicht ist Pflicht** (Entscheidung Wolfgang 12.11.2026): `tests/mobilAnsicht.test.ts` baut Seiten mit eigenem Aufbau bei 360 und
  390 px in Chromium auf und meldet Überstand nach rechts, waagerechtes Scrollen und Tippflächen unter 24 px. Neue Seiten mit eigenem Aufbau
  (aus importierbaren Bausteinen, nie `server.ts`) kommen als Eintrag in `SEITEN`; vor dem Commit zusätzlich Handy-Ansicht prüfen.
  **Eingabefelder haben am Handy mindestens 16 px Schrift** (sonst zoomt iOS beim Antippen hinein, die Seite verrutscht, die Tastatur geht
  mehrfach auf): Eine Regel am Ende des Handy-Blocks in `styles.ts` setzt das für alle Felder mit `!important`; der Test meldet jedes Feld darunter.
  Neue Feldart oder Feldklasse: als Muster in den Eintrag „Eingabefelder“ in `SEITEN`. Das Feld verliert den Fokus erst, wenn die Tastatur
  zuvor nachweislich offen war (`handlers.ts`, `kbOpen`).
- **Barrierefreiheit:**
  - Neue Felder direkt beschriften (`<label>` oder `aria-label`).
  - Je Seite genau ein `h1`; Seitentitel = Text des Menüpunkts, Held bzw. Gruppe als Untertitel (`withSubtitle`).
  - Tippflächen mindestens 24 px.
- Karten, die ein Optionsfeld direkt in einem `label` tragen, brauchen eine eigene `align-items`-Angabe.
- **Werbeplatz:** Werbe-Namen (`ad-…`, `has-ad`, `[data-ad]`) nur am Werbeplatz selbst, nie an `html`, `body`, `main` oder Menü.
- **Keine Entwicklungsnotizen für Spieler** (0.4.5.17): „(Vorschlag)“, „TBD“, Versionsnummern, „Spec“, „Tranche“ und Debug-Hinweise
  stehen im Code-Kommentar oder nur hinter `isAdmin`/`debugAllowed`, nie in Texten, die Spieler sehen
  (`tests/keineEntwicklungsnotizen.test.ts`).
- Keine Prozentbreiten an Zellen automatisch breiter Tabellen.
- Datumsanzeigen mit ausdrücklicher Zeitzone (`Europe/Vienna`).

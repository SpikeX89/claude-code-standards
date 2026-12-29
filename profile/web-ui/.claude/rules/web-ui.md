---
paths:
  - "src/**/*.{html,css,tsx,jsx,vue,svelte,astro}"
  - "src/pages/**"
  - "src/browser/**"
  - "docs/oberflaeche/**"
---

# Web-Oberfläche

Passe `paths:` oben an die Ordner des Projekts an.

- **Umbruchstellen** stehen an einer Stelle. Neue Umbruchstellen nur mit Grund.
- **Handy ist Pflicht:** Jede neue Seite bei 360 und 390 px Breite prüfen. Die Seite scrollt nie seitlich. Tabellen werden zu Karten oder scrollen in sich.
- Eingabefelder haben am Handy mindestens 16 px Schrift, sonst vergrößert iOS die Seite.
- Tippflächen mindestens 24 × 24 px, Knöpfe am Handy mindestens 40 px hoch. Höhen mit `dvh` und Rückfall auf `vh`.
- Feste Leisten verdecken keinen Inhalt.
- **Kontrast:** Text mindestens 4,5 : 1 in jedem Design. `color-scheme` je Design setzen.
- Je Seite genau ein `h1`, Überschriften lückenlos, `<html lang>` gesetzt, Sprunglink zum Inhalt.
- `<button>` für Aktionen, `<a>` nur für Navigation. Ein Knopf nur mit Symbol braucht `aria-label`.
- Knöpfe in einer Reihe sind gleich groß. Es gibt eine Knopf-Klasse mit Varianten, keine Stile je Seite.
- Fenster schließen mit Escape und einem sichtbaren Knopf. Der Fokus bleibt im Fenster und kehrt danach zurück. Kein `alert()` und kein `confirm()`.
- `prefers-reduced-motion` gilt für jede Animation.
- Nach dem Speichern springt die Seite nicht. Ein zweiter Klick während der Anfrage zählt nicht.
- Bilder tragen Breite, Höhe und einen Alternativtext. Feste Dateien haben eine Version in der Adresse.

## Sicherheit im Browser

- Jede Nutzereingabe wird escaped, auch in Attributen und Skripten.
- Strenge CSP mit Nonce oder Hash. Keine Inline-Handler (`onclick=`).
- Jede zustandsändernde Anfrage mit Sitzung hat CSRF-Schutz.
- Weiterleitungen nur auf geprüfte lokale Pfade. Meldungen aus der Adresse nur über feste Kennungen, nie als freier Text.
- Anfragen haben ein Größenlimit. Uploads haben ein Größenlimit; die Art wird am Inhalt erkannt, nicht an der Endung.
- Bei HTTPS sendet der Server `Strict-Transport-Security`.
- Persönliche Antworten tragen `Cache-Control: private, no-store`. Ungeprüfte Köpfe beeinflussen keine zwischengespeicherte Antwort.
- WebSocket-Verbindungen prüfen `Origin` und verlangen eine gültige Sitzung.

---
name: modern-web-standards
description: Prüft die Oberfläche der WoD-Engine gegen moderne Web-Standards – Sicherheitsköpfe, Barrierefreiheit, Handy-Ansicht, Bewegung und Farbschema, Formulare, Bilder, Zwischenspeicher, App-Hülle – und meldet Befunde mit Fundstelle. Einsetzen, wenn Wolfgang „moderne Web-Standards“ prüfen lassen will. Ändert nichts.
allowed-tools: Read Grep Glob Bash(npx vitest run tests/mobilAnsicht.test.ts) Bash(npx vitest run tests/noReload.test.ts)
---

Dieser Skill prüft nur. Er ändert keine Datei. Er meldet Befunde, Wolfgang entscheidet danach, was umgesetzt wird.

Zuerst lesen: `docs/oberflaeche/README.md` und `.claude/rules/oberflaeche.md`. Diese Regeln gelten vor jeder allgemeinen Empfehlung.
Große Dateien über `docs/entwicklung/dateikarte.md` suchen, nicht ganz lesen.

## Prüfpunkte

1. **Sicherheitsköpfe und Skripte**
   - Jede Antwort hat eine CSP mit Nonce. Keine Inline-Handler (`onclick=` …). Fundstelle: `src/server.ts` (Suche nach `Content-Security-Policy`).
   - Weitere Köpfe: `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy`, Rahmenschutz (`frame-ancestors`).
   - Cookies: `HttpOnly`, `SameSite`, `Secure` (Schalter `COOKIE_SECURE`).
2. **Semantik und Barrierefreiheit**
   - Je Seite genau ein `h1`, Sprache im `<html lang>`, Sprungmarke zum Inhalt (`#inhalt`).
   - Felder mit `<label>` oder `aria-label`. Fenster mit `role="dialog"` und `aria-modal`, Fokus bleibt im Fenster.
   - Tippflächen mindestens 24 px. Sichtbarer Fokus (`:focus-visible`). Kontrast in allen vier Designs.
3. **Handy und Anpassung**
   - `viewport`-Meta, keine waagerechte Scrollleiste, Umbruchstellen nur `768px` und `1100px`.
   - Eingabefelder mit mindestens 16 px Schrift. Höhen mit `dvh` statt nur `vh`.
   - Test laufen lassen: `npx vitest run tests/mobilAnsicht.test.ts`.
4. **Bewegung und Farbschema**
   - Jede Animation hat eine Regel für `prefers-reduced-motion`.
   - `prefers-color-scheme` und `color-scheme` passen zu den vier Designs (`themeStyles`).
5. **Formulare und Eingabe**
   - `autocomplete`, `inputmode`, `enterkeyhint` bei Anmelde- und Zahlenfeldern.
   - POST mit CSRF-Token, kein `form.submit()`, `wodSubmit` und `wodNav` nutzen (`tests/noReload.test.ts`).
6. **Bilder und Zwischenspeicher**
   - Spielbilder als WebP, höchstens 256 px. Feste Dateien unter `/static/…` mit Version und langem `Cache-Control`.
   - Kompression der Antworten (`src/http/`). Große Bilder mit `loading="lazy"` und Breite und Höhe.
7. **App und Offline**
   - Manifest, Symbole, `theme-color`. Dienst-Skript nur, wenn vorhanden und dokumentiert.
   - Capacitor-Hülle: `app/` nicht im Docker-Image.
8. **Moderne Browser-Funktionen**
   - Nur nutzen, wenn alle Ziel-Browser sie können (Android-Chrome, Samsung Internet, iOS-Safari). Beispiele: `:has()`, `dvh`, `color-mix()`, Container-Abfragen.
   - Jede neue Funktion braucht einen Rückfall ohne die Funktion.

## Ausgabe

- Eine Tabelle je Prüfpunkt: **ok**, **Befund** oder **nicht prüfbar**, jeweils mit `Datei:Zeile`.
- Befunde nach Schwere sortieren: Sicherheit zuerst, dann Barrierefreiheit, dann Handy, dann Rest.
- Zu jedem Befund einen Vorschlag in einem Satz und den Aufwand (klein, mittel, groß).
- Befunde, die das Sicherheitsmodell in `CLAUDE.md` berühren, deutlich markieren.
- Keine Änderung, kein Commit. Wolfgang gibt Befunde einzeln frei.

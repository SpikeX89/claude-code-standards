---
name: modern-web-standards
description: Prüft die Oberfläche gegen moderne Web-Standards – Sicherheitsköpfe, Barrierefreiheit, Handy-Ansicht, Bewegung, Formulare, Bilder und Zwischenspeicher – und meldet Befunde mit Fundstelle. Einsetzen, wenn der Auftraggeber die Web-Standards prüfen lassen will. Ändert nichts.
---

Dieser Skill prüft nur. Lies zuerst `docs/oberflaeche/` und `.claude/rules/web-ui.md`. Diese Regeln gelten vor allgemeinen Empfehlungen.

1. **Köpfe und Skripte:** CSP, `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy`, `frame-ancestors`. Cookies mit `HttpOnly`, `SameSite`, `Secure`.
2. **Barrierefreiheit:** Überschriften, Beschriftungen, Fokus, Tastatur, Kontrast in jedem Design, Fenster mit `role="dialog"` oder `<dialog>`.
3. **Handy:** `viewport`, kein seitliches Scrollen bei 360 und 390 px, Tippflächen, Schriftgröße der Felder. Im Browser prüfen, nicht nur im Code.
4. **Bewegung und Farbschema:** `prefers-reduced-motion`, `prefers-color-scheme`, `color-scheme`.
5. **Formulare:** `autocomplete`, `inputmode`, `enterkeyhint`, Fehlermeldungen am Feld.
6. **Bilder und Zwischenspeicher:** Größe, Format, `loading`, Breite und Höhe, `Cache-Control`, Kompression.
7. **Neue Browser-Funktionen:** Unterstützung in den Ziel-Browsern und Rückfall prüfen.

Ausgabe: Tabelle je Prüfpunkt mit **ok**, **Befund** oder **nicht prüfbar** und `Datei:Zeile`. Sortiere Befunde nach Schwere, Sicherheit zuerst. Nenne je Befund
einen Vorschlag und den Aufwand (klein, mittel, groß). Ändere nichts.

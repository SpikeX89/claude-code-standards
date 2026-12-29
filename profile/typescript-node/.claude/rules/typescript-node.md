---
paths:
  - "src/**"
  - "tests/**"
  - "scripts/**"
  - "package.json"
---

# TypeScript und Node

- `npm ci` installiert genau nach `package-lock.json`. Versionen stehen exakt in `package.json`, ohne `^`.
- Importe tragen die Endung `.js` (NodeNext).
- Jeder `async`-Aufruf hat `await`, `void` oder `catch`. Der Linter prüft das.
- Tests liegen unter `tests/`, je Thema eine Datei. Tests mit Datenbank liegen unter `tests/db/` und laufen nacheinander.
- Die Zeitgrenze je Test ist 30 s. Keine Wartezeiten mit `sleep`.
- Seiten und Skripte tun beim Laden nichts. Der Start läuft nur, wenn die Datei direkt aufgerufen wird.

## Sicherheit

- Tokens und Codes entstehen mit `crypto.randomBytes` oder `crypto.getRandomValues`, nie mit `Math.random`.
- Geheimnisse vergleicht `crypto.timingSafeEqual` über gleich lange Werte, zum Beispiel Hashes.
- Eingaben aus JSON gegen ein Schema prüfen. Unbekannte Schlüssel und `__proto__` ablehnen, bevor Objekte zusammengeführt werden.
- Keine verschachtelten Wiederholungen in regulären Ausdrücken für Nutzereingaben. Die Länge vorher begrenzen.
- Nutzereingaben nie in den Text einer Vorlage, in `eval` oder in `new Function` einsetzen.
- Verschlüsseln nur mit AES-GCM oder einer gepflegten Bibliothek. XML nur ohne DTD und externe Entities lesen.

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

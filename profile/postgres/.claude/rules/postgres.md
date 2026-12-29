---
paths:
  - "src/db/**"
  - "**/migrations/**"
  - "**/*.sql"
  - "tests/db/**"
---

# PostgreSQL

- SQL nur mit Parametern (`$1`), nie mit zusammengesetzten Zeichenketten.
- Ein Repository je Entität. SQL für eine Entität steht nur dort.
- Zusammengehörige Änderungen laufen in einer Transaktion. Statt lesen und dann schreiben: `UPDATE … WHERE …` mit Bedingung und die Zahl der Zeilen prüfen.
- Migrationen laufen genau einmal (Merker in der Datenbank) und nur in einem Prozess. Sie nutzen feste IDs, kein `LIKE`.
- Migrationen auf großen Tabellen sperren nicht lange: `CREATE INDEX CONCURRENTLY`, Änderungen in kleinen Schritten.
- Neue Tabellen stehen in der Datenhaltungs-Doku. Fremdschlüssel, eindeutige Schlüssel und Prüfungen sichern Regeln in der Datenbank.
- Die App nutzt eine Rolle mit wenigen Rechten, nie den Superuser.
- Mehrere Prozesse teilen Sperren und Begrenzer über die Datenbank, nicht über Variablen.
- Greift ein Client direkt auf die Datenbank zu (zum Beispiel Supabase), hat jede Tabelle Row-Level Security mit Regeln und Tests.
- Views über Tabellen mit Row-Level Security tragen `security_invoker = true` (ab Version 15).

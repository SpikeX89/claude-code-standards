---
paths:
  - "src/**"
---

# Zahlungen, Guthaben und Bestände

- Beträge sind ganze Zahlen in der kleinsten Einheit (Cent) oder `numeric`, nie Gleitkommazahlen.
- Buchungen laufen nur über eine Buchungsfunktion, nie mit eigenem SQL.
- Buchungen sind atomar: `UPDATE … WHERE betrag >= x` und die Zahl der Zeilen prüfen. Nie lesen und dann schreiben.
- Jede Bewegung steht in einem Protokoll, in derselben Transaktion.
- Doppelte Anfragen und wiederholte Webhooks buchen nur einmal (eindeutiger Schlüssel).
- Webhooks prüfen die Signatur. Preis und Menge kommen vom Server, nie aus dem Browser.
- Verkaufen und Verbrauchen buchen nur, wenn das Löschen die Ressource noch fand.
- Kein Ablauf bringt durch Wiederholung mehr, als er kostet.
- Tests decken gleichzeitige Anfragen, Abbruch und Rückzahlung ab.
- Zurückgehen und erneut kaufen ergibt eine Abbuchung und eine Freischaltung.
- Wiederherstellen, Kündigung und Rückerstattung ändern die Freischaltung richtig und haben Tests.
- Preise und Rabatte sind wahr. Ein Rabatt nennt seinen echten Grund und seine Bedingung.

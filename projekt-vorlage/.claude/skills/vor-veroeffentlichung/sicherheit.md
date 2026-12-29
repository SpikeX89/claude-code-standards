# Sicherheitspunkte vor der Veröffentlichung

## Teil 1: häufige Fehler (immer prüfen)

| Punkt | Prüfe |
|---|---|
| Fremde IDs | Jede Aktion mit einer ID prüft Besitz und Rechte auf dem Server. |
| Schlüssel im Client | Kein geheimer Schlüssel in App, Browser-Code, Repository oder Git-Geschichte. |
| Offene Datenbank | Greift der Client direkt zu, hat jede Tabelle Zugriffsregeln. Test- und Standardzugänge sind weg. |
| Injection | SQL, Shell-Befehle und Dateipfade enthalten keine ungeprüften Eingaben. |
| XSS | Nutzereingaben sind in HTML, Attributen und Skripten escaped. |
| Webhooks | Jeder Webhook prüft die Signatur und bucht nur einmal. |
| Abrufe durch den Server (SSRF) | Vom Nutzer bestimmte Adressen erreichen keine internen Dienste. |
| Begrenzung | Anmeldung, Mailversand und teure Aktionen (zum Beispiel KI-Aufrufe) sind je Nutzer und Adresse begrenzt. |
| Fehler und Protokolle | Antworten zeigen keine Stacktraces. Protokolle enthalten keine Tokens oder Passwörter. |

## Teil 2: besondere Angriffe (nur bei passender Technik)

| Technik | Angriff | Schutz |
|---|---|---|
| HTTP/2 | Rapid Reset (CVE-2023-44487) | Webserver und Proxy aktuell halten |
| Proxy vor dem Server | Request Smuggling | Proxy und Server aktuell halten; widersprüchliche Längen ablehnen |
| Proxy vor dem Server | Gefälschtes `X-Forwarded-For` | Kopf nur vom eigenen Proxy annehmen |
| Cache oder CDN | Cache Poisoning | Ungeprüfte Köpfe nicht verwenden; persönliche Antworten mit `Cache-Control: private, no-store` |
| SAML | Gefälschte Antwort | Gepflegte Bibliothek; Signatur genau der gelesenen Assertion prüfen |
| GraphQL | Viele Anmeldeversuche über Aliase | Aliase und Komplexität begrenzen; Versuche je Operation zählen |
| 2FA | Code zweimal verwenden | Benutzte Codes sperren; Versuche begrenzen |
| JWT | Algorithmus austauschen | Erlaubten Algorithmus am Server festlegen; `none` ablehnen |
| Reguläre Ausdrücke | ReDoS | Verschachtelte Wiederholungen vermeiden; Länge der Eingabe begrenzen |
| Öffentliche Namen | Ähnliche Unicode-Zeichen | Zeichensatz einschränken und mit NFKC normalisieren; NFKC allein genügt nicht |
| PostgreSQL mit RLS | View umgeht RLS | `security_invoker = true` (ab Version 15) |
| Tokens | Vorhersagbarer Zufall | Kryptografischer Zufall, nie `Math.random` |
| Vergleich von Geheimnissen | Zeitmessung | Zeitkonstant vergleichen |
| Eigene Verschlüsselung | Padding Oracle | AES-GCM oder fertige Bibliothek; eine einheitliche Fehlermeldung |
| JavaScript | Prototype Pollution | Eingaben gegen ein Schema prüfen; `__proto__`, `constructor`, `prototype` ablehnen |
| Server-Vorlagen | Template Injection | Eingaben nur als Daten übergeben, nie in den Vorlagentext |
| XML | XXE | DTD und externe Entities abschalten |
| WebSocket | Hijacking durch fremde Seite | `Origin` prüfen; Token verlangen |

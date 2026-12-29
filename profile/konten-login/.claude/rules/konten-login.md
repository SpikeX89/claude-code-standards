---
paths:
  - "src/**"
---

# Konten und Anmeldung

- Verwaltungsrechte vergibt nur das Terminal oder ein anderer Verwalter mit diesem Recht. Niemand erweitert die eigenen Rechte.
- Sitzungen laufen ab und sind widerrufbar. Sitzungs-Token und E-Mail-Token liegen nur gehasht in der Datenbank. E-Mail-Token gelten einmal und kurz.
- Passwörter liegen nur mit einem Passwort-Verfahren (Argon2id, scrypt oder bcrypt) in der Datenbank.
- Passwörter: mindestens 10 Zeichen, Groß- und Kleinbuchstaben, Ziffer, nicht der Benutzername.
- Sperren gegen Raten je Adresse und Name. Gesperrte Konten verlieren sofort den Zugang.
- „Passwort vergessen“ und Registrierung verraten nicht, ob ein Konto besteht.
- Cookies mit `HttpOnly`, `Secure` und `SameSite`. Nach der Anmeldung entsteht eine neue Sitzung.
- Passkeys: Der Server speichert nur öffentliche Schlüssel und prüft die Domain.
- Benutzernamen sind eindeutig ohne Unterschied von Groß- und Kleinschreibung.
- Proxy-Köpfe gelten nur, wenn der Proxy ausdrücklich eingestellt ist.
- Aktionen der Verwaltung stehen in einem Protokoll mit Vorher und Nachher.
- Leerzeichen im Passwort sind erlaubt und werden nicht abgeschnitten. Ein Passwort nur aus Leerzeichen ist ungültig.
- Sichtbare Namen haben einen eingeschränkten Zeichensatz und werden mit NFKC normalisiert. NFKC allein verhindert keine ähnlichen Zeichen.
- Ein 2FA-Code gilt einmal. Versuche sind begrenzt.
- JWT: Der Server legt den Algorithmus fest und lehnt `none` ab. SAML und OAuth nur mit gepflegter Bibliothek.
- Die Begrenzung zählt jeden Anmeldeversuch, auch mehrere in einer Anfrage (GraphQL-Aliase, Stapel).
- Die E-Mail eines fremden Anbieters kann eine Relay-Adresse sein. Nie als Anzeigenamen verwenden.
- Konto löschen entfernt oder anonymisiert die Daten. Eine neue Anmeldung mit derselben E-Mail beginnt leer.

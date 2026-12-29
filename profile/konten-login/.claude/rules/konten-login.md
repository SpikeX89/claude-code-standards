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

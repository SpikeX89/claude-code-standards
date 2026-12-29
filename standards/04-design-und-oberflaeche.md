# 04 Design und Oberfläche

Diese Regeln gelten für jedes Projekt mit Oberfläche. Regeln für Webseiten stehen im Profil `web-ui`, Regeln für HTML vom Server ohne
Framework im Profil `server-html`.

## Design-System

- Vor dem ersten Entwurf eine Richtung festlegen: Zielgruppe, Stimmung, wichtigste Aktion, Markenfarbe. Ohne Richtung nachfragen.
- Jede Dekoration hat einen Zweck.
- Farben, Schriftgrößen, Abstände und Umbruchstellen stehen an **einer** Stelle als Tokens. Im übrigen Code stehen keine festen Werte.
- Ein neues Token braucht Werte in allen Designs und eine Zeile in der Token-Doku.
- Neue Teile erweitern einen vorhandenen Baustein, statt ein zweites Muster zu bauen.
- Tokens, Bausteine und Seitenaufbau sind unter `docs/oberflaeche/` beschrieben, sobald es sie gibt. Vor jeder Arbeit an der Oberfläche lesen.

## Bedienung

- Die Beschriftung einer Aktion ist ein Verb, das die Aktion nennt.
- Eine gesperrte Aktion erklärt, **was fehlt**. Nie stumm sperren.
- Fehlt eine Voraussetzung, führt ein Weg zur Lösung und zurück.
- Bestätigt wird, was Geld ausgibt, löscht, zurücksetzt oder für alle gilt. Die Bestätigung nennt die Aktion und was verloren geht. Harmlose, umkehrbare Aktionen brauchen keine.
- Fehlermeldungen folgen dem Muster „Was – Warum – Was tun“ und stehen bei der Aktion. Eingaben bleiben erhalten.
- Eine Aktion verändert die Stelle nicht, an der der Nutzer gerade arbeitet.

## Barrierefreiheit

- Maßstab ist WCAG 2.2, Stufe AA.
- Bedeutung nie nur über Farbe: Symbol oder Text dazu.
- Alles ist per Tastatur erreichbar. Der Fokus ist sichtbar. Jedes Feld hat eine Beschriftung.
- Animation ist kurz, hat einen Zweck und entfällt, wenn der Nutzer weniger Bewegung wünscht.

## Texte

- Ein Begriff heißt überall gleich (Glossar).
- **Keine Entwicklungsnotizen für Nutzer:** „(Vorschlag)“, „TBD“ und Debug-Hinweise stehen im Code-Kommentar, nie in sichtbaren Texten.
- Datumsanzeigen nennen oder nutzen eine ausdrückliche Zeitzone.
- Fremde Bilder und Symbole nur mit Lizenz und Bildnachweis.

## Prüfen

Eine neue feste Regel zur Oberfläche bekommt einen Test, wenn er möglich ist.

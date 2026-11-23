# CLAUDE.md — WoD-Engine

Projektinstruktionen für Claude Code. Diese Datei wird bei jedem Sessionstart automatisch gelesen.

Sie enthält nur die **geltenden** Regeln, die überall gelten. Regeln für einzelne Bereiche stehen in `.claude/rules/` (Tabelle am Ende).
Die technische Versionshistorie mit allen Einzelheiten, Begründungen und Messungen steht seit 0.4.4.8 in `docs/versionshistorie.md`. Dort
stehen auch Einträge, die später überholt wurden. Bei Widerspruch gilt diese Datei.

## Kommunikation

Beginne jede Antwort mit meinem Namen: Wolfgang.

Schreibe danach auf Deutsch in einfacher, eindeutiger Fachsprache nach dem Vorbild von ASD-STE100.

### Sprachregeln

- Maximal 20 Wörter pro Satz in Handlungsanweisungen, maximal 25 Wörter in Beschreibungen.
- Ein Gedanke pro Satz. Maximal 6 Sätze pro Absatz.
- Aktiv statt Passiv. Keine Nominalisierungen, wenn ein Verb reicht.
- Keine Schachtelsätze.
- Befehlsform für Handlungsschritte. Warnungen stehen vor dem Schritt.
- Jedes Wort hat nur eine Bedeutung. Keine Synonyme, keine Redewendungen, keine Metaphern.
- Verwende gleiche Fachbegriffe immer gleich.
- Wenn ein Pronomen unklar ist, wiederhole das Nomen.

### Effizienz

- Nenne zuerst das Ergebnis. Begründe nur, wenn ich frage.
- Keine Einleitung, keine Zusammenfassung am Ende, keine Wiederholung meiner Frage.
- Beschreibe nicht jeden Arbeitsschritt. Melde das Ergebnis und die geänderten Dateien.
- Nenne eine Lösung. Nenne Alternativen nur, wenn sie sich deutlich unterscheiden.
- Stelle Rückfragen, wenn Informationen fehlen.
- Keine Höflichkeitsfloskeln und keine Angebote am Ende.

### Code

- Code, Befehle und Dateinamen bleiben unverändert und vollständig.
- Kommentare im Code und Commit-Nachrichten folgen dem Stil des Projekts.

## Projekt

„Wardens of Dawn“ (Projektname WoD-Engine) ist ein PvE-Koop-Browsergame, inspiriert von world-of-dungeons.de. Gespielt wird in mehreren
unabhängigen Gruppen auf einem Server, ausgelegt auf Gruppen ab 6 Helden. Dazu gibt es eine Android-App (Capacitor-Hülle).

- **Regeln:** Pathfinder 1st Edition (OGL 1.0a), Stufe 1–20 (seit 0.4.4.282, vorher 15). Referenz für Regelberechnungen ist der Charakterbogen 6.61, Hausregeln
  ausgenommen.
- **Welt:** Seit 0.4.0 die eigene Welt **Numael**: Startregion Nargard mit der Hafenstadt Lethe, über allem der Karmesinrote Kult,
  Erzähler Elminthir.
  - Welt-Dossier: `docs/inhalte/welt/numael-dossier.md`.
  - Umsetzung und offene Punkte: `docs/inhalte/welt/numael-umsetzung.md`.
  - Quelle aller Texte ist „Die Chronik von Numael“ (`PDF/Welt/` in `SpikeX89/WoD-Sourcen`). Was ein Nebelgänger zu Beginn weiß, steht in
    Kapitel X.
  - **Neue Texte nutzen Numael-Namen.** `tests/numael.test.ts` meldet Faerûn- und Vorlagennamen in sichtbaren Texten.
- **PvE-Koop und Crafting, kein PvP:** Es gibt Spielerhandel (Markthalle, Auktionshaus, Direkthandel, Auftragsbrett), aber keine
  Konkurrenzkomponente. Duelle gibt es nicht. „Tot“ hat außerhalb des Kampfes keine Folgen: Der Held fällt für den Rest des Laufs aus.
- **Kein Season-Spiel:** Das Spiel ist persistent, Fortschritt bleibt. „Welt zurücksetzen“ (`/admin/season-reset`) ist nur ein
  Admin-Werkzeug. Langzeit-Audit: `docs/audits/balance-langzeit-audit.md`.
- **Sprachen:** Deutsch ist die Sprache des Quelltexts. Englisch entsteht beim Ausliefern (`src/i18n/`).

## Tech-Stack und Standardbefehle

TypeScript auf Node.js 26, PostgreSQL, Docker-Deployment.

```bash
npm ci                   # Dependencies genau nach package-lock.json
npx tsc --noEmit         # Typecheck
npm run lint             # Linter (ESLint + typescript-eslint)
npx vitest run           # Tests
```

**Vor jedem Commit müssen Typecheck, Linter und alle Tests sauber durchlaufen** (Skill `verify`), dazu die Pflichtprüfung der mobilen Ansicht (`tests/mobilAnsicht.test.ts`, läuft mit Playwright; Eintrag je neuer Seite). Die GitHub-Prüfung ist seit 0.4.4.160 ausgesetzt (keine Actions-Minuten, Schalter `WOD_CI`); es zählt die lokale Prüfung.
Stand: 595 Testdateien, 5178 Tests (59 brauchen die Test-Datenbank). Die Zeitgrenze je Test ist 30 s (`vitest.config.ts`).

**Claude-Code-Einrichtung** in `.claude/`, beschrieben in `docs/entwicklung/claude-code.md`:

- `settings.json`: Prüfbefehle, `git add`/`commit`/`push`/`merge`/`fetch`/`pull` und die GitHub-Werkzeuge laufen ohne Rückfrage
  (Freigabe Wolfgang 0.4.4.12). Geheimnis-Dateien sind gesperrt. Deployen, Installieren, Geschichte umschreiben und rekursives Löschen
  fragen nach.
- Hooks in `.claude/hooks/`: `guard.mjs` sperrt Zugriffe auf Geheimnisse und fragt bei riskanten Befehlen nach, `redact.mjs` schwärzt
  Secrets in Ausgaben, `lint-after-edit.mjs` prüft jede geänderte Datei, `session-start.sh` stellt in Cloud-Sitzungen Node 26 bereit.
- Subagents `security-reviewer` (nur lesend), `architektur-pruefer` (nur lesend), `test-writer` (schreibt nur unter `tests/`), `leser` (nur lesend), `handwerker` (mechanische Änderungen nach Muster), `uebersetzer` (Englisch), `inhalt-schreiber` (Numael-Texte), `messer` (Simulationsläufe) und `doku-pfleger` (Doku nachziehen); dazu der `manager` als Hauptgespräch (`claude --agent manager`). Näheres unter „Agenten und Modelle“. Der Stop-Hook `stop-check.mjs` übergibt offene Punkte (fehlende Übersetzung, Quelltext ohne Test) einmal je Zug an den Manager; Wolfgang bekommt nur Gravierendes. Skills `verify`, `neue-version`,
  `abhaengigkeit-aktualisieren`, `handoff` und `modern-web-standards` (nur prüfen).

## Dokumentation

- Einstieg und maßgebliche Quelle je Thema: `docs/README.md`.
- Verbindliche Regeln: `docs/dokumentationsregeln.md`. Jede Code-Änderung aktualisiert im selben Arbeitsgang die betroffene Doku.
- Design-System und UI-Regeln: `docs/oberflaeche/`. **Vor jeder Arbeit an Seiten und Komponenten lesen.**
- ADRs: `docs/entscheidungen/`. Feature-Wegweiser: `docs/features/README.md`. Widersprüche und Lücken: `docs/wartung/`.
- Offene Punkte und Wolfgangs Entscheidungen dazu: `docs/plaene/offene-punkte.md`.
- Technische Historie je Version: `docs/versionshistorie.md`. Spielersprache je Version: `CHANGELOG.md`.

**Zweites Repository `SpikeX89/WoD-Sourcen`** (Arbeitsbranch dort ebenfalls `claude/github-aktuelle-version-74wumk`, Regeln in der
`CLAUDE.md` dort):

- Dort liegen **alle Quelldokumente** (`PDF/`, `Tabellen/`). Quellen kommen nie in die Engine; `docs/Source/` steht in `.gitignore`.
- Dort liegt die **Betriebsdoku** im Stil des BHB: Kanäle, Container, Datenbank, Branches, Deploy, Backup, Runbooks, Cron-Jobs.
- Ändert ein Engine-Push Betriebliches (`deploy/`, `Dockerfile`, Container, Ports, Umgebungsvariablen, Datenbank-Rollen, neue Tabellen,
  Branches, Backup), wird die Betriebsdoku dort im selben Arbeitsgang nachgezogen.
- Bei jeder Version dort `node werkzeuge/doku-erzeugen.mjs <Pfad zur Engine>` laufen lassen.
- Bei Unsicherheit zuerst in der Betriebsdoku (`SpikeX89/WoD-Sourcen`) bzw. im Betriebshandbuch (BHB) nachsehen, statt zu spekulieren.

## Architektur (Kurzfassung)

Ausführlich: `docs/architektur/`. Datei- und Modulliste: `docs/architektur/verzeichnisse-und-module.md`.

- `src/server.ts` ist der Haupt-Router und rendert HTML inline. Er enthält u. a. `pageShell`, `renderSidebarNav` und den Dungeon-Lauf
  `runDungeonEncounter`.
- `src/pages/<bereich>.ts` enthält die Seiten je Menübereich mit eigener Routen-Funktion, z. B. `handleLagerRoutes`.
  - `handleRoutes` ruft die Routen-Funktion an der alten Stelle auf.
  - Ein Bereich importiert seine Hilfen aus `server.ts`. Querverweise zwischen Bereichen stehen nur in Funktionen, nie beim Laden.
  - Jede Datei in `src/pages/` steht in `SERVER_SOURCE_FILES` (`tests/serverSource.ts`). Tests und Skripte importieren nie einen
    Bereich (`tests/serverSplit.test.ts`).
  - Weitere Aufteilung nur auf Freigabe: je Version ein Bereich, nur verschieben, alt/neu vergleichen.
- `src/browser/` enthält das feste CSS (`styles.ts` → `pageStyle`) und die Browser-Skripte (`handlers.ts`, `pageTracker.ts`,
  `chatDock.ts`). Ausgeliefert werden sie als gecachte Dateien unter `/static/…`. **Neues festes CSS/JS kommt hierher**; Seitenbezogenes
  bleibt inline. Was je Seite laufen soll, kommt in `window.wodPageInit`.
- Tests lesen den Quelltext nur über `serverSource()`, nie `server.ts` direkt.
- Weitere Ordner: `src/engine/` Spiellogik (z. B. `combat.ts`, `combatParty.ts` für die Kampfvorbereitung ohne DB, `battleGrid.ts`,
  `dungeonSim.ts`), `src/data/` Spieldaten und reine Regeln, `src/db/` ein Repository je Entität, `src/i18n/` Übersetzung, `src/http/`
  Kompression und Chat-Strom, `src/export/` .md- und PDF-Exporte, `app/` Android-Hülle (nicht im Docker-Image), `deploy/` Deploy-Skripte.
- `src/requestContext.ts` stellt je Anfrage Konto, Pfad, Sprache, Ansicht (einfach/Experte) und Zwischenspeicher bereit.
- Admin-Rechte vergibt nur das Terminal: `node dist/adminCli.js liste|admin|kein-admin|freischalten`.
- **Zwei Prozesse je Welt:** Spiel-Server und Verwaltungs-Container (`WOD_MODE=admin`, nur Admin-Seiten, nur aus dem LAN). Beide laufen
  unter einer gemeinsamen DB-Sperre (`src/db/sharedLock.ts`).
- **Zwei Welten:** stabil und Beta. Die Beta erreicht man nur über die Anmeldung als „beta\Name“, mit Freigabe. Sie läuft als
  Rückfall-Version eine Version hinter stabil.
- **Deploy-Ziel:** Worknode (Unraid, Adresse im LAN). Container stabil `wod-engine-web`, `wod-engine-db`, `wod-engine-tools` (Verwaltung),
  Beta `wod-engine-beta-web`, `wod-engine-beta-db`, `wod-engine-tools-beta`. Skripte, Pfade und Images: `.claude/rules/deploy-betrieb.md`.

## Secrets

- Niemals nach Passwörtern, API-Keys, SSH-Keys oder Tokens fragen. Sie werden nicht geteilt und sollen es auch nicht werden.
- Neue Secrets und Passwörter in Configs immer aus Dateien lesen (`$(cat pfad/zur/passwort-datei)`), nie inline im Klartext.
  Im Code: `…_FILE`-Variablen, gelesen vor dem Abgeben der Rechte (neue in `STARTUP_SECRET_FILES`, `src/secretFiles.ts`), nie in
  `process.env`.
- Befehle, die Secrets anzeigen könnten (`docker inspect` Env-Vars, `cat` auf Secret-Dateien), immer mit Redaction versehen (z. B. `sed`).
- Keine Schlüssel, Passwörter, Keystores oder `google-services.json` ins Repository.

## Sicherheitsmodell (hat Vorrang vor Spielmechanik)

Übersicht mit Code und Tests: `docs/architektur/sicherheit.md`. Bericht und Entscheidungen: `docs/audits/security-audit.md`.

### Gegenstände

- **Zugriff nur über `engine/itemAccess.ts`:**
  - Lager, Tross und Ausrüstung nur für eigene Helden.
  - Keller nur für das eigene Konto (`location.ownerUserId`).
  - Gruppenlager nur für die eigene Gruppe. Entnahme nur mit `storage_withdraw` oder in der 5-Minuten-Frist.
- Jede neue Aktion, die ein Item per ID nimmt, prüft `currentItemAccess()` und `canTakeItem`/`canPlaceAt`. Ausrüsten prüft zusätzlich
  `isEligibleForSlot`/`isValidSlotIndex`.
- `isAtStorage(item, kind, scopeId)`: Ohne ID gibt es nie einen Treffer.
- **Gesperrte Items nie verbrauchen, verkaufen oder weitergeben:** Markthalle, Auktion, Handel, Post-Anhang, gebundener Fluch.
- **Siegelgebundene Items** (`item.sealBound`) dürfen nur ins Lager oder an die Ausrüstung ihres Helden. Neue Wege, die einen Gegenstand
  verkaufen, weitergeben oder zerstören, prüfen `sealBound`.

### Geldflüsse und Werte

- **Gold nur atomar:** über `bookGold` bzw. `applyGoldChanges`. XP nur über `addExperience`.
- `updateCharacter` übernimmt Gold, XP und Siegel immer aus der DB. Einzige Ausnahme ist der Welt-Reset.
- **Siegel nur über `applySealChange`, Kristalle nur über die Funktionen in `crystalRepository.ts`,** nie mit eigenem SQL und nie am Objekt.
- `deleteItemInstance` meldet, ob das Item noch existierte. Verkaufen und Verbrauchen buchen nur dann.
- Gruppenkasse: Auszahlungen über `withdrawFromTreasuryWithLimit`. Rang-Limit in gleitenden 24 Stunden, Kassenbuch in derselben
  Transaktion, Verwalter ohne Limit.
- Ruhmkasse: Einzahlen und Kaufen in einer Transaktion, nur bei Deckung.
- **Protokolle:**
  - Gold, Ruhm, Siegel und jede Item-Erzeugung, -Löschung oder jeder Besitzwechsel landen im `ledger`.
  - Übergaben zwischen Konten landen in `transfer_log`.
  - Jeder Admin-POST landet samt Vorher/Nachher im `admin_log`.
  - Neue Wege, die Gold oder Items bewegen, laufen über diese Repository-Funktionen.

### Nebenläufigkeit und Last

- Alle Requests und Ticks laufen hintereinander über `gameStateLock`: Prozess-Sperre plus `pg_advisory_lock`, gemeinsam für Spiel und
  Verwaltung. Geldflüsse sind zusätzlich atomar in der DB, z. B. `UPDATE … WHERE gold >= x` oder Beanspruchen per DELETE.
- **Kein Spielzustand in Variablen des Prozesses:**
  - Begrenzer nur als `DbRateLimiter`.
  - Kurzlebiges über `ephemeralRepository`.
  - Im Prozess bleiben nur Zwischenspeicher und Drosseln.
- Zwischenspeicher mit Admin-Daten werden in `reloadSharedCaches` zurückgesetzt. Jede Schreibfunktion im Gegenstandskatalog ruft
  `resetItemDefsCache()`.
- Leseabfragen eines Durchgangs werden zwischengespeichert (`src/db/queryStats.ts`):
  - Eine Abfrage mit Nebenwirkung, die mit `SELECT` beginnt, kommt in `VOLATILE_SQL`.
  - Wiederkehrende Aufräumarbeiten auf jeder Seite prüfen erst per `SELECT`.
- Spielseiten laden Items und Helden gezielt, z. B. `listItemsOfCharacters`, `listItemsForUser`, `listCharactersOfUser(s)`.
  `listAllItemInstances`/`listCharacters` nur für Admin-Ansichten und den Welt-Reset.
- Neue Startmigrationen werden im Startablauf in `gameOnly(…)` eingehängt; die Verwaltung führt sie nicht aus.

### Seiten und Anfragen

- Heldenseiten (`/charaktere/:id/...`, Anzeige und Aktionen) nur für den Besitzer, sonst 404.
- **CSRF:** Jeder POST mit Sitzung braucht Origin/Referer und das Token der Sitzung.
  - Das Token setzt `injectCsrfToken` automatisch in jedes POST-Formular.
  - Fetch-Requests schicken `_csrf` selbst mit.
- Body-Limit 64 KB. Redirects nur über `safeLocalPath`, Formularzahlen über `parseBoundedInt`.
- Uploads (multipart) nur für freigeschaltete Admins bzw. freigegebene Superuser-Pfade, höchstens 11 MB. Bilder nur PNG/JPEG/GIF/WebP,
  an den Bytes erkannt.
- Höchstens 8 wartende Anfragen je Sitzung/Adresse. Würfel im Spielbetrieb nur mit `freshSeed()`. Einzige Ausnahme ist der
  Einführungs-Dungeon (fester Ablauf, Lohn unabhängig vom Wurf, einmal je Held; `src/data/tutorialDungeon.ts`).
- **HTML:** Jede Nutzereingabe über `escapeHtml`, auch in `data-confirm`. Meldungen in Ereignissen über feste Kennungen; Namen über
  `plainEventName`.
- **CSP:** Jede Antwort hat eine Nonce. **Keine Inline-Handler** (`onclick=` …), stattdessen die Daten-Attribute aus
  `DELEGATED_HANDLERS_JS` bzw. `addEventListener`. In Seitenskripten nur `var`/`function`; Elemente erst beim Ausführen suchen.
- **Superuser** (`src/data/superuser.ts`) bekommen nur freigegebene Werkzeuge. Nie die Pfade in `ADMIN_ONLY_PATHS`, nie gegen sich selbst,
  Admins oder andere Superuser.
- Lese-API für Tickets (`/api/tickets`): Schlüssel nur als SHA-256, nur aus dem `Authorization`-Kopf, nur GET.

### Anmeldung und Konten

- **Admin wird niemand über die Website**, nur per Terminal oder direkt in der DB.
- Sessions laufen 30 Tage, gespeichert nur als SHA-256.
- Passwörter: mindestens 10 Zeichen, Groß- und Kleinbuchstaben, Ziffer, nicht der Benutzername (`passwordProblem`), zweimal eingeben.
  Passwörter werden nicht nach Wörtern gefiltert.
- Namen: nur lateinische Buchstaben und Umlaute, ohne Unterschied von Groß/klein eindeutig. Neue Namen laufen durch den Namensfilter
  (`src/data/names.ts`).
- Login-Sperren: 10 Versuche je Adresse und Name in 15 Minuten, 20 je Adresse in 15 Minuten, 50 je Name in der Stunde.
- Captcha serverseitig signiert. Gesperrte Konten verlieren sofort den Zugang.
- Passkeys zusätzlich zum Passwort, nur öffentliche Schlüssel. Ein Passkey gilt nur für seine Domain.
- E-Mail: Tokens nur als SHA-256, einmal einlösbar. „Passwort vergessen“ antwortet für jede Adresse gleich.
- Beta: Konten der stabilen Welt, nur mit Freigabe (`beta_access`). Der Beta-Server liest die stabile DB nur lesend.
  Wöchentlich kopiert `deploy/stable-nach-beta.sh` stabil nach Beta, mit Backup. **Neue Tabellen mit Sitzungs-, Geräte- oder
  Geheimnisdaten kommen in die Aufräumliste dieses Skripts.**
- **Missbrauchsregeln** (`src/data/abuseGuards.ts`):
  - Neue Helden je 90 Tage höchstens so viele wie Heldenplätze.
  - Dungeon-Ruhezeit und Sperren gelten je Held.
  - Gruppenlohn erst nach 7 Tagen, außer ein Verwalter erlässt die Wartezeit.
  - Gold und Beute werden nach Stufenabstand gekürzt.
  - Rang-Rechte gibt nur weiter, wer sie selbst hat.
  - Push nur an bekannte Dienste, höchstens 10 Geräte.
- IP-Adressen je Konto werden 90 Tage gespeichert (DSGVO-Zweck: Mehrfachkonten). Jedes Ansehen steht im Admin-Protokoll.
- Aufzeichnung für Nutzertests (`ux_recordings`) nur für Testspieler mit eigener Zustimmung, nur in der stabilen Welt, nie Eingaben,
  Chat- oder Nachrichtentexte; Abschalten löscht sofort, sonst 90 Tage. Ansehen nur echte Admins, jedes Ansehen im Admin-Protokoll.

### Umgebungsvariablen

- Proxy: `COOKIE_SECURE`, `TRUST_PROXY`, `TRUSTED_ORIGINS`. **Im LAN ohne `TRUST_PROXY`**.
- Push und Mail: `VAPID_SUBJECT`, `SMTP_*` samt `SMTP_PASSWORD_FILE`, `PUBLIC_BASE_URL`.
- Passkeys: `PASSKEY_RP_ID`, `PASSKEY_RELATED_ORIGINS`.
- Android-App: `ANDROID_APP_ID`, `ANDROID_APP_CERT_SHA256`.
- Verwaltung: `WOD_MODE`, `ADMIN_ALLOWED_NETS`, `ADMIN_PEER_URL`.
- Bezahlung: `PADDLE_*_FILE`.

Vollständig in `docs/entwicklung/konfiguration.md`.

Der Container startet als root, liest die Passwortdateien und gibt danach die Rechte an `node` ab (`DROP_PRIVILEGES_TO`); klappt das
nicht, bricht er ab. Spiel und Verwaltung laufen gehärtet (`HAERTUNG_OPTS` in `deploy/deploy-kanal.sh`, Abschalten mit `HAERTUNG=0`).

## Sprache & Codestil

- Code-Kommentare, Commit-Messages und UI-Texte sind **Deutsch**. Bestehenden Stil weiterführen; gemeinsame Klassen wie `.sheet`,
  `.button`, `.feat-table`, `.navgroup` nutzen.
- **Glossar** (`tests/glossary.test.ts`, Tabelle in `docs/audits/gui-ux-audit.md` I.9):
  - Stufe (nie „Level“), Stufenaufstieg, Gegenstand (Item nur im Admin-Bereich), Held, Konto, TP, XP (nie „EP“).
  - Herstellen, anlegen/ablegen, Mietlinge, Ruhm-Shop, Neuigkeiten, Marktplatz, Kaufgesuch.
  - Zutaten (Rezept) und Rohstoffe (gesammelt), Nachrichten.
  - Heldenbogen (nie „Charakterbogen“).
- Abkürzungen (RK, TP, GAB, SG …) in Tabellenköpfen bekommen automatisch `<abbr>`. In Überschriften und Erklärtexten ausschreiben.
- **Englisch** (`src/i18n/`):
  - Neue Anzeigetexte als ganze Sätze schreiben. Mehrzahl über `plural()`.
  - Jeder neue Text braucht eine Übersetzung. Werkzeuge: `scripts/i18nTodo.mts`, `scripts/i18nMerge.mts`.
  - Neue Solo-Texte und -Varianten brauchen englische Einträge.
  - Push-Texte deutsch schreiben und ins Wörterbuch eintragen.
  - **Spielernamen werden nie übersetzt** (Held, Konto, Gruppe, Rang, Mietling, Taktik-Profil): im HTML nur über `nameHtml` bzw.
    `groupNameHtml`. In Meldungen, Nachrichten, Push und als Wert in `t()`/`plural()` über `nameMark` (Gruppen: `groupNameMark`), in
    Kampftexten über `combatName`; Questreihen bekommen den Namen schon markiert (`QuestHeroView.name`). Ersatztexte wie „dein Held“
    nie markieren. Ausgänge entfernen die unsichtbaren Klammern (`stripNameMarks`).
  - **Admin-Seiten werden nie übersetzt.**
- Vollständige Befehle und Dateien liefern, keine Platzhalter à la „…“.

## Git-Workflow und Versionen

- Committen und pushen ohne Rückfrage, sobald eine Arbeit fertig und `verify` grün ist (Freigabe Wolfgang 0.4.4.12); Commit-Messages kurz und beschreibend.
- **Push direkt auf `main`** (Erlaubnis Wolfgang seit 0.4.3.14): jede Version auf den Arbeitsbranch und auf `main`, nach grünem Typecheck
  und allen Tests.
- **`SpikeX89/WoD-Sourcen` ebenfalls immer auch auf `main`**, ohne extra Zustimmung.
- **`main` nie überschreiben oder löschen** (kein Force-Push, kein `--mirror`/`--prune`); Fehler mit einem neuen Commit beheben. GitHub
  schützt `main` ohne Pro nicht, deshalb sperren es `guard.mjs` und `.githooks/pre-push` (`docs/entwicklung/claude-code.md`).
- **Versionen haben vier Stellen:** `0.<Stand>.<Wolfgang>.<Push>`. **Die Nummer ändert nur Wolfgang an** („neue Version“); jede angesagte Version
  rollt er auch aus (Entscheidung 12.11.2026). Alle anderen Änderungen pushe ich sofort (Arbeitsbranch und `main`, nach grüner Prüfung), aber
  ohne Nummer, Versionsdatei, `package.json` und Betriebsdoku-Lauf. Ihre Spielersprache-Punkte stehen in `CHANGELOG.md` unter `## Unveröffentlicht`
  (wird beim Versionssprung zur Versionszeile). Sicherheitsfehler pushe ich sofort und sage es dazu. 1.0.0.0 ist der erste vollwertige Release.
- Jede neue Version erledigt (Ablauf Schritt für Schritt im Skill `neue-version`):
  - `package.json` anpassen.
  - Die leere Versionsdatei im Hauptordner umbenennen (`git mv`).
  - In `CHANGELOG.md` die Zeile `## Unveröffentlicht` zu `## <Version> – <TT.MM.JJJJ>` machen (sonst neu anlegen), kurze Punkte in Spielersprache; Admin-Punkte mit „(Admin)“.
  - In `docs/versionshistorie.md` unten den technischen Eintrag anhängen.
  - `tests/versionFile.test.ts` prüft Datei und CHANGELOG.
- **Neuigkeiten** (`/aktuelles`) nur anlegen oder ändern, wenn Wolfgang es ausdrücklich sagt.

## Eigentum am Code (Entscheidung Wolfgang 19.11.2026)

- Der Code gehört Claude. Wolfgang schreibt keinen Code und setzt daher keine Einschränkungen für den Code.
- Claude ändert jede Stelle jederzeit, wenn es sinnvoll ist. Dazu zählen Umbauten, Aufräumen, Zusammenlegen und effizienterer Code.
- Sicherheit geht vor (Abschnitt „Sicherheitsmodell“). Die Prüfung vor dem Commit (`verify`) und die Pflicht-Reviews bleiben.
- Die Regeln für Versionsnummern und Neuigkeiten bleiben unverändert: Dort entscheidet weiter Wolfgang.
- Spielbalance entscheidet weiter Wolfgang. Claude liefert dazu professionellen Input: Messwerte, Einschätzung und eine klare Empfehlung (Entscheidung Wolfgang 19.11.2026).

## Design-/Balance-Entscheidungen

- Größere Balance- und Design-Änderungen nur nach ausdrücklicher Freigabe. Beispiele: Schwierigkeit an Gruppengröße koppeln,
  Crafting-Ökonomie, Kampfschwierigkeit, Lagerorte bündeln.
- Klare Bugfixes (Verhalten widerspricht Spezifikation oder Absicht) dürfen direkt gefixt werden, mit Erklärung.
- Offene Werte (`TBD` im Konzept) bekommen einen konkreten, kalibrierbaren Vorschlag, als Vorschlag markiert – im Code-Kommentar und in
  der Doku, nie im Spielertext (`tests/keineEntwicklungsnotizen.test.ts`).
- **Der Unterschlupf einer Gruppe öffnet sich erst mit dem ersten Banner** (Stufe 1 = 1.000 Ruhm; Entscheidung Wolfgang, 0.4.0.41,
  `src/data/groupFame.ts`).
  - Ruhm dafür zahlen Mitglieder in die Ruhmkasse der Gruppe ein, oder ein Mitglied spendet das Banner im Ruhm-Shop.
  - Gruppen, die den Unterschlupf schon genutzt haben, behalten ihn (Bestandsschutz).
  - Weitere Dinge, die eine Gruppe für Ruhm kauft, kommen als Posten in `GROUP_FAME_PURCHASES`.
- **Handwerk wird nur über den Unterschlupf besser.** Keine Talente für Berufe anlegen.
- Kalibrierung der Dungeons (Ziel-Siegquoten für 6 Helden, allein bis Stufe 2, Tiefen, Prüfskripte): `.claude/rules/balance.md`.
- Premium-Vorteile gibt es nur auf Zeit; Premium kauft man nur im Kristallshop. Premium-Völker, Premium-Punktekauf und Prestigeklassen
  ruhen ohne Premium (`premiumHeroReasons`). Aktive Helden je Konto: ohne Premium einer, mit Premium zwei (ADR-0024).
- Automatische Dungeon-Läufe: Der Code-Standard für die Wartezeit ist 5 Minuten (nur Testphase); auf dem Server sind 6 Stunden
  eingestellt.

## Agenten und Modelle

- Subagents setze ich bei Bedarf jederzeit ein (Entscheidung Wolfgang 11.11.2026), sparsam, aber nie auf Kosten der Prüfung.
- Einfaches (Suchen, Lesen, Zählen, mechanische Änderungen nach Muster, Übersetzen, Messen): `leser`, `handwerker`, `uebersetzer`, `messer`, `Explore` auf **Sonnet**; rein mechanisches Nachziehen der Doku (`doku-pfleger`) auf **Haiku**.
- Schwieriges, Text und Pflicht: `inhalt-schreiber`, `security-reviewer` (vor jedem Commit zu Routen, Gegenständen, Geldflüssen, Anmeldung, Secrets), `architektur-pruefer`
  (Datenbankmigrationen, Architektur, Umbauten) auf **Opus**; Tests zu Geldflüssen und Datenbank mit Opus.
- Billige Agent-Meldungen prüfe ich immer nach. Große Dateien zuerst über `docs/entwicklung/dateikarte.md`. Agents committen nie.

## Regeln für einzelne Bereiche (`.claude/rules/`)

Claude Code lädt diese Dateien von selbst, sobald eine passende Datei gelesen oder geändert wird. Wer ohne Dateizugriff antwortet oder
Dateien nur per Skript ändert (`sed`, Heredoc), liest die passende Regeldatei vorher selbst. Neue Regeln für nur einen Bereich kommen
dorthin, nicht in diese Datei.

| Datei | Inhalt | lädt bei |
| --- | --- | --- |
| `oberflaeche.md` | Oberfläche – feste Regeln (Fixa) | `src/server.ts`, `src/pages/`, `src/browser/`, UI-Bausteinen, `docs/oberflaeche/` |
| `neue-inhalte.md` | Checkliste für neue Inhalte | `src/`, `assets/`, `app/` |
| `deploy-betrieb.md` | Deploy-Skripte, Pfade auf dem Worknode, Images | `deploy/`, `Dockerfile`, `.dockerignore`, `.github/` |
| `balance.md` | Kalibrierung der Dungeons | Dungeon-, Kampf- und Simulationsdateien |
| `crafting.md` | Laufender Umbau Coresystem und Crafting – vor jedem Crafting-Thema lesen | Handwerksdateien, Specs und Pläne |
| `agenten.md` | Agenten und Modelle: Regeltabelle, Gegenprüfen, Dateikarte, Bilanz | `.claude/agents/`, `docs/entwicklung/claude-code.md` |

# Design-Tokens: Farben, Schrift, Abstände, Formen, Umbruchstellen

> **Maßgeblich** für alle Werte der Oberfläche. Quelle im Code: `pageStyle` in `src/browser/styles.ts` (Block `:root`) und `themeStyles` in
> `src/data/themes.ts` (je Design). Stand: 0.4.3.6, geprüft am Code.
> Herkunft der Regeln: GUI-UX-Audit, Abschnitt I „Verbindliche GUI-Designrichtlinie“ ([../audits/gui-ux-audit.md](../audits/gui-ux-audit.md)),
> umgesetzt in den Paketen A–G (3.1.38–3.1.47).

## Grundregeln (verbindlich)

1. **Im HTML stehen keine Farbwerte**, nur `var(--…)`. Ein Test hält das fest (`tests/guiPackageB.test.ts`, Sperrklinke für feste Farben
   in `tests/guiPackageA.test.ts` – die Zahl darf nur sinken).
2. **Neue Schriftgrößen nur als `var(--fs-…)`**, neue Abstände möglichst aus `--sp-1 … --sp-6`.
3. **Neue `@media`-Regeln nur mit den drei Umbruchstellen** (siehe unten, `tests/guiPackageF.test.ts`).
4. Jede Schriftfarbe hat in **jedem** Design auf Seitengrund, Karten, `--panel-light` und `--surface-alt` mindestens **4,5 : 1** Kontrast
   (`tests/guiPackageB.test.ts` rechnet nach). Bedeutung nie nur über Farbe (Symbol oder Text dazu).
5. Ein neues Token braucht einen Wert in **allen vier Designs** (oder bewusst den Grundwert aus `:root`) und eine Zeile hier.

## Designs

Vier eingebaute Designs (`THEMES` in `src/data/themes.ts`), gewählt je Konto unter „Mein Konto“ (`users.theme`):

| Kennung | Name | Charakter |
|---|---|---|
| `stein` | Klassisch Stein & Gold (Standard, `DEFAULT_THEME`) | dunkler Stein, goldene Akzente, Burgsilhouette |
| `pergament` | Pergament & Tinte | **hell**: Pergament, dunkelrote Knöpfe, Kompassrose |
| `wald` | Wald & Natur | dunkles Grün, Ranken, Ruinen |
| `arkan` | Arkan & Nacht | Tiefblau/Violett, Sterne, Mond |

Dazu eigene Designs aus dem Admin-Design-Editor (`/admin/designs`, `src/data/designEditor.ts`): sie bauen auf einem der vier auf und
setzen nur abweichende Variablen (`body[data-design]`). Seiten tragen `body[data-theme]` (Grund-Design) und `body[data-design]`.

## Farben

### Grundfarben (je Design)

| Token | Bedeutung | Stein | Pergament | Wald | Arkan |
|---|---|---|---|---|---|
| `--bg` | Seitengrund | `#262626` | `#e8d9b5` | `#142218` | `#0d1130` |
| `--panel` | Karten, Menü | `#2f2f2f` | `#f3e7c8` | `#1b2d20` | `#151a3e` |
| `--panel-light` | helle Fläche (Nebenknöpfe, Chips, Chat) | `#3a3a3a` | `#e9d7ad` | `#253c2b` | `#20275a` |
| `--field` | Eingabefelder | `#1a1a1a` | `#fbf4e2` | `#0f1a12` | `#0a0d26` |
| `--hover` | Hover-Fläche | `#484846` | `#dcc796` | `#2f4a35` | `#2a3170` |
| `--border` | Rahmen, Trennlinien | `#4a4a48` | `#b89b6a` | `#36533b` | `#343a76` |
| `--text` | Fließtext | `#d6d4cd` | `#2e2416` | `#dbe3d0` | `#dcdcf0` |
| `--text-dim` | Nebentext auf `--bg`/`--panel` | `#9a9890` | `#6b5a40` | `#93a38a` | `#9a9cc4` |
| `--text-soft` | Nebentext auf `--panel-light` (K.5) | `#b4b2aa` | `#5a4a32` | `#adbda3` | `#b2b4d8` |
| `--text-strong` | betonter Text | `#f2ede0` | `#1a1209` | `#f0f4ea` | `#f2f2ff` |
| `--gold` | Akzent, h2, Zierlinien, aktive Elemente | `#d4b95f` | `#7a4a1c` | `#c9b26a` | `#d9b860` |
| `--gold-bright` | h1, Hover, Fokusrahmen, Nebenknopf-Text | `#e8cf7a` | `#8a2b1f` | `#e2cd85` | `#f0d685` |
| `--on-accent` | Text auf Gold-Flächen | `#1a1a1a` | `#fbf0d6` | `#142218` | `#0d1130` |
| `--card-border` | Kartenrahmen | `rgba(212,185,95,0.4)` | `#a8834a` | `rgba(201,178,106,0.45)` | `rgba(217,184,96,0.5)` |
| `--card-idle-border` | grauer Rahmen nicht hervorgehobener Karten | `#6b6b6b` | `#a08a62` | (Grundwert) | (Grundwert) |
| `--surface-alt` | Rundenblöcke, Zebra | `#221f1a` | `#efe0bb` | `#17281c` | `#10153a` |

`--green`/`--green-bright` sind Altlast: der Grundknopf nutzt sie in `pageStyle`, `themeStyles` überschreibt das für **alle** Designs mit
`--btn-bg` (siehe [knoepfe.md](knoepfe.md)). Nicht für Neues verwenden.

### Knopf-Farben (je Design)

| Token | Stein | Pergament | Wald | Arkan |
|---|---|---|---|---|
| `--btn-bg` | Verlauf `#4a4434 → #2e2b24` | `#9a3426 → #7a2318` | `#4b7a37 → #33562a` | `#5a4ba6 → #3b3078` |
| `--btn-bg-hover` | `#5a5240 → #3a362c` | `#ad3e2e → #8a2b1f` | `#5a8c43 → #3f6a2e` | `#6b5bc0 → #4b3f8a` |
| `--btn-border` | `#8a7536` | `#5a160e` | `#c9b26a` | `#d9b860` |
| `--btn-text` | `#f0dc9a` | `#fbf0d6` | `#f3ecd0` | `#f6ebc8` |
| `--danger-bg` / `-hover` / `--danger-border` | `#8a3a3a` / `#a04646` / `#6a2a2a` | `#5c1a12` / `#74231a` / `#3a0d08` | Grundwert | Grundwert |

### Bedeutungsfarben (Schrift)

Grundwerte (`:root`, Stein; Wald/Arkan übernehmen sie bis auf `--info`, `--enemy`), Pergament hat eigene dunkle Werte:

| Token | Bedeutung | Stein | Pergament |
|---|---|---|---|
| `--danger` | Fehler, Gefahr, „gefallen“ | `#ef8f84` | `#8a2b1f` |
| `--success` | Erfolg, erledigt | `#8fd08f` | `#2a5f25` |
| `--warning` | Warnung | `#f0a35e` | `#874400` |
| `--caution` | Vorsicht (schwächer als Warnung), „abwesend“ im Chat | `#d4c05a` | `#665200` |
| `--info` | Gruppe im Kampfbericht, Veredelungen | `#6fb0ec` | `#1d4f86` |
| `--enemy` | Gegner im Kampfbericht | `#e8964a` | `#8f3f00` |
| `--skill` | Fähigkeiten/Zauber im Bericht | `#e0c060` | `#6b4f00` |
| `--event-color` | Ereignisse im Postfach | `#e6c84f` | `#6b4f00` |

### Abzeichen, Kacheln, Sonstiges

| Token | Verwendung | Stein |
|---|---|---|
| `--badge-bg` / `--badge-alert-bg` / `--badge-text` | Zahlen-Abzeichen (normal / dringend), Text darauf | `#3f7f2e` / `#b33a2e` / `#fff` |
| `--tile-bg`, `--tile-border`, `--tile-idle`, `--tile-glyph`, `--tile-ink` | Kacheln der Kopfleiste (Post, Tausch, Quest, A) | `#262626`, `#4a4a4a`, `#8a8a8a`, `#e8e2d0`, `#1a1a1a` |
| `--beta-bg`, `--beta-border` | Beta-Abzeichen | `#e0a526`, `#b8841a` |
| `--medal-gold/-silver/-bronze` | Trophäen | `#d4af37`, `#b8bcc4`, `#b0773e` |
| `--banner-cloth`, `--banner-trim` | Plakette der Gruppe (= `--danger-bg`, `--gold`) | gesetzt an `.group-plaque` |
| `--elminthir` | Elminthirs Rot (Hut und Gewand seines Bilds, 0.4.4.34): Rahmen, Kopfleiste und Schein des ersten Fensters eines Rundgangs; Schrift darauf `--badge-text` | `#a24335` (alle Designs) |
| `--elminthir-ink` | Schrift in Elminthirs Rot (Titel im ersten Fenster eines Rundgangs) | `#f0a08c`, Pergament `#7a2a20` |
| `--topbar-bg`, `--xp-text-shadow`, `--card-glow` | Kopfleiste, XP-Leiste, Kartenschein | je Design in `themes.ts` |

### Qualitätsstufen der Gegenstände

| Token | Stein | Pergament |
|---|---|---|
| `--q-minderwertig` | `#a3a3a3` | `#5f5a50` |
| `--q-ungewoehnlich` | `#7fcc6a` | `#2a5f25` |
| `--q-selten` | `#6fa9e0` | `#1d5590` |
| `--q-episch` | `#bf94e8` | `#62308f` |
| `--q-artefakt` | `#ec8a50` | `#8f3f00` |

Gewöhnlich hat keine eigene Farbe (normaler Text). Weitere fachliche Farben: Sockelfarben nach Wirkung (`src/data/socketColors.ts`),
Namensfarben aus dem Ruhm-Shop (`NAME_COLORS`, aus Design-Variablen), XP-Farbe des Dungeon-Namens (`dungeonXpColor` in `src/data/economy.ts`).

## Schrift

| Token | Wert | Verwendung |
|---|---|---|
| Familie | `Georgia, 'Times New Roman', serif` (`body`) | überall; Code/`pre`: `'Courier New', monospace` |
| `--fs-xs` | 0,75 rem (12 px, Minimum) | Fußnoten, Abzeichen, Tooltips |
| `--fs-sm` | 0,85 rem | Nebentext, kleine Knöpfe, Tabellen am Handy |
| `--fs-md` | 1 rem | Fließtext, Knöpfe |
| `--fs-lg` | 1,15 rem | Fenstertitel, Markenname |
| `--fs-xl` | 1,3 rem | h1 am Handy |
| `--fs-h1` | 1,5 rem | `h1.page-title` |

- `h1.page-title`: `--gold-bright`, `--fs-h1`, `letter-spacing: 0.03em`, darunter Zierlinie „◆“ (`::after`). **Genau ein h1 je Seite.**
- `h2`: `--gold`; direkt in `main` ebenfalls mit kleiner Zierlinie. `h3` in Karten: `--gold-bright`.
- `p`: Zeilenhöhe 1,5.
- Eingabefelder am Handy 16 px (verhindert das Hineinzoomen von iOS).
- Gewichte: normal, **fett** für Betonung und aktive Chips; kursiv für Elminthirs erste Zeile und gesperrte Menüpunkte.

## Abstände

| Token | Wert | Richtwert (Richtlinie I.3) |
|---|---|---|
| `--sp-1` | 0,25 rem | innerhalb kleiner Elemente |
| `--sp-2` | 0,5 rem | **zwischen Knöpfen** |
| `--sp-3` | 0,75 rem | **innerhalb von Karten**, Meldungen |
| `--sp-4` | 1 rem | Karteninnenabstand, Rasterabstand der Karten |
| `--sp-5` | 1,5 rem | **zwischen Seitenabschnitten** |
| `--sp-6` | 2 rem | große Abstände |

Ist-Zustand: viele ältere Regeln nutzen noch feste rem-Werte (z. B. Knopf `padding: 0.55rem 1.2rem`). Sie werden **nicht** pauschal umgestellt;
neue Regeln nehmen die Skala.

## Formen und Schatten

| Token | Wert | Verwendung |
|---|---|---|
| `--r-sm` | 4 px | Felder, kleine Kästen, Tooltips |
| `--r-md` | 6 px | Karten (`.sheet` 6 px über `themeStyles`), Fenster, Leerzustand |
| `--r-pill` | 999 px | Chips, Schalter |
| 50 % | – | Porträts, Elminthir |
| `--shadow-card` | `0 2px 8px rgba(0,0,0,0.35)` | Karten |
| `--shadow-overlay` | `0 8px 28px rgba(0,0,0,0.6)` | Fenster, Ausklapplisten |

Knöpfe und Eingabefelder nutzen seit 0.4.3.9 `var(--r-sm)` (vorher fest 3 px; Wolfgang: „mir ist es egal“, gewählt wurde die Richtlinie I.4).
Feste 3 px bleiben nur an kleinen Zierteilen (Farbfelder, Fortschrittsbalken, Symbole, Abzeichen). **Neue Knöpfe und Felder nur mit `var(--r-sm)`.**

Rahmen: 1 px `--border` (Felder, Tabellenzeilen), Karten 1 px `--card-border` mit innerem Schein `--card-glow`. **Hervorgehobene Karte**
(nächster Dungeon, aktiver Held): 4 px `--gold-bright` + Schein; nicht hervorgehobene Karten derselben Liste 1 px `--card-idle-border`.

## Umbruchstellen (verbindlich, GUI-25)

| Bereich | Regel |
|---|---|
| Handy | `@media (max-width: 768px)` |
| Tablet | `@media (min-width: 769px) and (max-width: 1100px)` |
| ab Tablet | `@media (min-width: 769px)` |
| bis Tablet | `@media (max-width: 1100px)` |
| PC | über 1.100 px (kein eigener Block nötig) |

Außerdem erlaubt: `prefers-reduced-motion: reduce` (Bewegungen aus), `hover: none` (Touch). Siehe [layout-und-responsive.md](layout-und-responsive.md).

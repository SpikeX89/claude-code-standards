# Layout und Bildschirmgrößen

> **Maßgeblich** für Seitenaufbau und Verhalten auf Handy, Tablet und PC. Code: `pageStyle` in `src/browser/styles.ts` (Mobile-Block am Ende),
> Umbruchstellen in [tokens.md](tokens.md#umbruchstellen-verbindlich-gui-25). Prüfung: `scripts/uiAudit.mts`. Stand 0.4.3.6.

## Aufbau einer Spielseite

```
┌──────────────┬──────────────────────────────────────────────┐
│ Menü (200px) │ Kopfleiste (Held, Werte, Kacheln) + XP-Leiste │
│ nav.sidebar  ├──────────────────────────────────────────────┤
│              │ main#inhalt                                   │
│ Gruppen …    │   Tutorial (Elminthir) – über der Überschrift │
│              │   h1.page-title  + ◆-Zierlinie                │
│              │   p.page-subtitle (Held/Gruppe)               │
│              │   Reiter (tab-bar)                            │
│              │   Inhalt …                                    │
│ Mein Konto   │   Fußzeile Impressum · AGB · Datenschutz      │
│ Abmelden     │                                               │
└──────────────┴──────────────────────────────────────────────┘
                                   Chat-Leiste unten rechts ▸
                          Werbeplatz unten (nur ohne Premium)
```

Die rechte Spalte ist `.page-col` mit `min-width: 0`: **kein Inhalt darf die Seite verbreitern**; breite Tabellen und Raster scrollen in
ihrem eigenen Bereich (Vorfall GUI-01, behoben 3.1.38).

## Drei Bereiche

| Bereich | Breite | Verhalten |
|---|---|---|
| **Handy** | ≤ 768 px | Menü ausgeklappt über einen Knopf links oben (mittig zur Kopfleiste); Kopfleiste mehrzeilig; Knöpfe ≥ 40 px, Eingaben 16 px; Tabellen als Karten oder in sich scrollend; Kartenraster einspaltig; Chat mit einem Fenster in voller Breite; Seitenrand 16 px |
| **Tablet** | 769–1.100 px | Menü fest links; Kopfleiste einzeilig ohne Wörter vor den Werten; Zweispalten-Layouts (`.creation-two`, Taten & Werke) werden einspaltig; Lager-Tabellen scrollen in sich |
| **PC** | > 1.100 px | volle Breite; Kartenraster mit 2–3 Spalten; Taten & Werke zweispaltig (rechts Tiefen und Artefakte) |

Höchstzahl Spalten: Auswahlkarten (Volk/Klasse) **3**, Taten-&-Werke-Karten 3, Auftragskacheln 3.

## Seitenregeln

- Ein Inhaltsblock beginnt in der ersten Bildschirmhöhe (Tutorial eingeklappt bzw. ausgeblendet hilft dabei).
- Lange Seiten bekommen Abschnitte zum Aufklappen und/oder eine Sprungleiste (Zauberkunde, Welt-Einstellungen).
- Listen mit Blätterer oben und unten.
- Feste Elemente unten (Chat-Leiste, Werbeplatz, Toast) dürfen Inhalt nicht verdecken: `main` bekommt unten Polster, wenn die Chat-Leiste
  da ist (`body.has-chat`).
- **Aktionen in Tabellen stehen untereinander** (0.4.5.1, Wunsch Wolfgang zur Werkstatt): Auswahllisten und Knöpfe, die nicht in jeder
  Zeile vorkommen, bekommen je eine eigene, unsichtbare Spalte (Kopfzelle leer, `colspan`); fehlt ein Feld, bleibt die Zelle leer statt
  die übrigen nach links zu schieben. Gehören sie zu einem Formular, steht das `<form>` in der Zelle des Absende-Knopfs und die Felder
  hängen über `form="…"` daran. Vorbild: `.craft-table` in `src/pages/handwerk.ts` (Rezeptspalte 16rem breit, Stückzahl 4,5rem).

## Admin-Seiten

Erlaubte Abweichungen (Richtlinie I.10): höhere Dichte, ID-Spalten, „Suchen“-Knopf, keine Tutorials, technische Begriffe, **nicht
übersetzt** (`translate="no"`). Nicht erlaubt: abgeschnittene Inhalte, schwächere Absicherung als im Spielerbereich, Knöpfe außerhalb von
`.button`.

## Prüfen

`npx tsx scripts/uiAudit.mts <aus.json> [Rollen] [Ansichten]` misst je Seite und Breite: Überlauf, mehr als ein aktiver Menüpunkt, Zahl der
h1, Überschriftensprünge, Kontrast, unbeschriftete Felder, zu kleine Tippflächen. Playwright nur lokal (`npm i --no-save playwright`), siehe
Kopf des Skripts. `npx tsx scripts/alignAudit.mts <aus.json> [Rollen] [Ansichten]` prüft dazu, dass nichts versetzt ist (Regeln in
[knoepfe.md](knoepfe.md#positionierung)).

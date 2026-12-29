---
paths:
  - "src/**"
---

# Mehrsprachige Oberfläche

Nenne hier Quellsprache und Zielsprachen: <Deutsch> → <Englisch>.

- Neue Anzeigetexte sind ganze Sätze, nie zusammengesetzte Teile. Mehrzahl über eine Funktion (`Intl.PluralRules`).
- Jeder neue Text braucht vor dem Commit eine Übersetzung. Platzhalter bleiben in Zahl und Bedeutung gleich.
- Namen, die Nutzer vergeben haben, werden nie übersetzt.
- Ob die Verwaltung übersetzt wird, steht in `CLAUDE.md`.
- Datum, Zahl und Währung über `Intl`, nicht von Hand.
- Trage den Befehl, der fehlende Texte auflistet, als `stop.translationCheck` in `.claude/hooks/config.json` ein. Der Stop-Hook meldet dann Lücken.

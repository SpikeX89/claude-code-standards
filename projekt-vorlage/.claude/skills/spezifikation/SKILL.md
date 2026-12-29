---
name: spezifikation
description: Klärt eine größere Aufgabe vor dem Bau – offene Fragen stellen, kurze Spezifikation mit prüfbaren Kriterien schreiben, freigeben lassen, dann in Schritten bauen. Einsetzen bei neuen Funktionen, Umbauten oder unklaren Aufträgen mit mehreren betroffenen Dateien. Nicht für kleine Änderungen und klare Fehler.
---

1. **Lesen:** Lies den betroffenen Code, die Regeln und vorhandene ADRs. Suche nach Bausteinen, die es schon gibt.
2. **Fragen:** Frage nur, was der Code nicht beantwortet und was das Ergebnis ändert. Biete 2 bis 4 Optionen an, deine Empfehlung zuerst.
3. **Schreiben:** Lege `docs/plaene/<thema>.md` an, höchstens eine Seite:

   ```markdown
   # <Thema>
   Status: Entwurf | Freigegeben (<Datum>) | Umgesetzt
   ## Ziel
   ## Nicht Teil der Aufgabe
   ## Verhalten
   ## Fertig, wenn
   ## Schritte
   ## Risiken und Rückweg
   ## Offene Fragen
   ```

   - **Verhalten:** Normalfall, Grenzfälle, Fehlerfälle, Rechte.
   - **Fertig, wenn:** Jedes Kriterium ist prüfbar. Nenne je Kriterium den Test oder den Befehl.
   - **Schritte:** Jeder Schritt ist einzeln prüfbar und lässt das Projekt grün.
4. **Prüfen:** Bei Datenbank, Architektur oder neuem System prüft der Agent `architektur-pruefer` den Entwurf.
5. **Freigabe:** Zeige dem Auftraggeber Ziel, Kriterien und offene Fragen. Warte auf das OK.
6. **Bauen:** Arbeite Schritt für Schritt. Nach jedem Schritt laufen die betroffenen Tests. Ändert sich etwas an der Vorgabe, ändere zuerst die Spezifikation und
   nenne die Abweichung.
7. **Abschluss:** Prüfe jedes Kriterium mit Beleg. Nenne nicht erfüllte Kriterien. Setze den Status auf „Umgesetzt“. Entscheidungen mit Tragweite werden eine ADR.

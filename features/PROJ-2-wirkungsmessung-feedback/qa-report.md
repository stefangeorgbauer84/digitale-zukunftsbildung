# QA-Bericht PROJ-2

[Spec](spec.md) · [Design](design.md)

Getestet am 10.12.2026 mit Produktions-Build (`next start`, Passwortschutz aktiv), Chromium über Playwright, Breiten 1280 px und 375 px.

| AK | Ergebnis | Beleg |
|---|---|---|
| AK-1 Reichweite | ✅ | Keine Gesamtzahl und kein „insgesamt erreicht“ auf der Seite; fünf Kacheln mit Einheit und Zeitraum; Hinweis zu Überschneidung und Aufsummierung seit 2022. `VEREIN.reichweite` entfernt, keine weitere Verwendung. |
| AK-2 Lizenzen | ✅ | 1.387 „Lizenzen abgeschlossen“ (bis Juni 2026), 3.300 „Lizenzen neu erteilt“ (Herbst 2026, Abschluss bis Ende Juni 2027, als erteilte Lizenzen gekennzeichnet). Angepasst in Kacheln, Wirkungskette, Wirkungsmodell, Kette je Gruppe und Begriffen. |
| AK-3 Kein Zuwachs | ✅ | Beide Stellen entfernt, „ohne Quizfragen am Modulstart“ und „ohne Ausgangswert“ bleiben. |
| AK-4 Befragung | ✅ | Kapitel-Intro und Kirkpatrick Ebene 1 nennen geplante quantitative und qualitative Erhebungen, Schulbesuche ab April 2027. |
| AK-5 Begriffe | ✅ | Sichtbarer Text enthält „Deadweight“ genau einmal, in Klammern im Begriff „Nicht zurechenbarer Anteil“. |
| AK-6 Wirkungslogik | ✅ | Input mit eigener Farbe und Beschriftung, „Leistung“ nur über Aktivitäten und Output. Lehrkräfte: „Bereitgestellte Unterrichtsstunden“. Lernende: Zeit, Interesse, Commitment, eigenes Gerät. |
| AK-7 Quellen | ✅ | WU Wien nur noch in der Quellenliste; Satz „in Anlehnung an Grünhaus & Rauscher (2020, 2021)“ über den Quellen. |
| AK-8 Ziele | ✅ | „Output-Ziele bis Ende 2027“, neuer Block „Priorisierte Wirkungsziele“ mit Wissenszuwachs als Kernwirkung und Hinweis auf OECD Financial Literacy und Sekundärdaten, ohne Zahlenziele. |
| AK-9 Messmethodik | ✅ | Sieben Schritte ohne Unterschritte, Text von 2.606 auf 915 Zeichen gekürzt. Ausblick mit parallelen Fragensets, etwa fünf Einstiegsfragen, Vergleichsklassen mit Vorlauf, 4. Klasse Mittelschule und Gymnasium, OeNB ohne Zeitversprechen. |
| AK-10 Zitate | ✅ | Zitat-Komponente unverändert, keine neuen Zitate. |
| AK-11 Technik | ✅ | Lint, Tests (41), Build grün. PDF über Druckansicht erzeugt (A4, 2 MB). grep auf die beiden Sätze in `src/` leer. |

## Randfälle

- EC-1: `reichweite` wird nirgends mehr importiert, Build grün.
- EC-2: Begriffe trennen „Lizenz … abgeschlossen“ und „Abgeschlossen“ (Modul); die Abschlussquote je Modulstart ist weiterhin intern.
- EC-3: Bei 375 px kein horizontaler Überlauf (scrollWidth = Viewport).

## Weitere Prüfungen

- Konsole: nur 404 für Vercel Analytics und Speed Insights, die lokal nicht ausgeliefert werden (bestehend, nicht durch PROJ-2).
- Sicherheit: nur statische Texte geändert, keine Eingaben, keine neuen Abhängigkeiten, Passwortschutz der Seite unverändert.
- Automatischer Test: `src/app/wirkungsmessung/daten.test.ts` prüft gestrichene Sätze, Lizenzen, Begriffe, Inputs und Ausblick.

Ergebnis: bestanden.

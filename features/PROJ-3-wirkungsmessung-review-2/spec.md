# PROJ-3: Wirkungsmessung, zweite Review-Runde (Begriffe, Zurechenbarkeit, Stimmen)

## Überblick

Baut auf PROJ-2 (PR #8) auf und setzt dessen Linie fort: keine Überbehauptungen, saubere Begriffe der Wirkungslogik, weniger Methodendetail, echte Stimmen der Zielgruppe. Betroffen: `src/app/wirkungsmessung/daten.ts`, `page.tsx`. Keine neuen Zahlen, Studien oder Zitate erfinden. Voraussetzung: PR #8 (PROJ-2) ist gemergt (erledigt am 12.12.2026).

## User Stories

1. Als Fördergeber möchte ich nur Wirkungen lesen, die Skills-UP! sich realistisch zurechnen kann, damit ich dem Bericht vertraue.
2. Als fachkundige Leserin möchte ich, dass Input, Output und Wirkung überall gleich verwendet werden.
3. Als Leser möchte ich auch Jugendliche selbst hören, nicht nur das Team.

## Akzeptanzkriterien

- [ ] AK-1 Ziele 2027: Bei „Eingebundene Lehrkräfte“ steht kein Zahlenwert als Soll mehr (die 42 entfällt). Angezeigt werden nur der aktuelle Stand und der Hinweis „Zielwert wird bis Ende 2027 festgelegt“ bzw. „Ziel bis Ende 2027“. Kein Ziel darf als Soll unter dem aktuellen Ist stehen.
- [ ] AK-2 Input ist keine Hypothese: Die Input-Punkte „Zeit der Lehrkräfte und bereitgestellte Unterrichtsstunden“ und „Zeit, Interesse und Mitmachen der Lernenden“ in `KETTE_LEISTUNG` tragen nicht mehr den Beleg `hypothese`, sondern `verein`.
- [ ] AK-3 Wissen statt Zuwachs: In `KETTEN_TABELLE` (Lernende, brutto) heißt der Punkt „Wissen am Modulende zu Budget, Lohnzettel, Kredit (Zuwachs erst mit Fragen am Modulstart belegbar)“.
- [ ] AK-4 Netto ist Wirkung, nicht Output: In `KETTEN_TABELLE` (Lehrkräfte, netto) wird „Zusätzliche Unterrichtsstunden Finanzbildung durch Skills-UP!“ ersetzt durch „Auf Skills-UP! zurückführbar mehr Sicherheit im Thema und regelmäßiger Einsatz von Finanzbildung“.
- [ ] AK-5 Keine Überbehauptungen bei Langfristwirkungen:
  * `MODELL.wirkungen` Geldgebende: „Sehen belegten Gegenwert je eingesetztem Euro“ wird „Sehen nachvollziehbar, was ihre Mittel bewirken“ (es gibt keine SROI-Rechnung).
  * `MODELL.wirkungen` Gesellschaft und `WIRKUNGSBOX` letzte Zeile: „Weniger Überschuldung“, „Weniger Privatkonkurse junger Menschen“, „Höhere Financial Literacy im OECD-Vergleich“, „Keine Überschuldung, Vorsorge begonnen“ werden als Beitrag formuliert, z. B. „Beitrag zu weniger Überschuldung junger Menschen“, „Beitrag zu höherer Financial Literacy in Österreich“, „Vorsorge begonnen, Überschuldung vermieden“.
  * `STAKEHOLDER` Allgemeine Bevölkerung: Wirkung wird „Beitrag zu höherer finanzieller Allgemeinbildung“ (ohne „im OECD-Vergleich“).
- [ ] AK-6 Wirkungsbox ohne Organisationsziel: „Verein trägt sich ohne Förderung“ wird aus der Wirkungsbox entfernt (das ist ein Ziel des Vereins, keine Wirkung bei einer Zielgruppe).
- [ ] AK-7 Stimmen der Zielgruppe: Das vorhandene Zitat der Lehrling von TGW Logistics (`GESCHICHTE.zitat`, Beleg Verein) erscheint zusätzlich im Zitatbereich als erste Stimme, mit Rolle „Lehrling bei TGW Logistics“ und ohne Nachnamen. Der Zitatbereich bekommt eine Zwischenüberschrift, die Team-Stimmen und Stimmen der Lernenden unterscheidet. Keine erfundenen Zitate.
- [ ] AK-8 Zwei Lehrkräfte-Zahlen erklären: Wo „eingebundene Lehrkräfte“ (Verein, 45) und „Konten von Lehrkräften“ (Plattform) beide vorkommen, steht ein kurzer Hinweis, dass Konten auch Test- und Workshopkonten enthalten und die Zahlen deshalb abweichen; Begriff „Lehrkraft-Konto“ in `BEGRIFFE` ergänzen.
- [ ] AK-9 Behalten ohne Pretest-Effekt: In `MESSPLAN` „Wissen bleibt“ wird „dieselben Fragen vier Wochen später“ ersetzt durch „parallele Fragen zum selben Inhalt vier Wochen später“.
- [ ] AK-10 Interna raus: Der Ausblick-Punkt „Saubere Nenner“ (Test- und Workshopkonten markieren, Schule als Auswahl) wird von der öffentlichen Seite entfernt.
- [ ] AK-11 Wirkungsziele mit Indikator: Jedes der drei priorisierten Wirkungsziele nennt in einem Halbsatz seinen Indikator aus dem Messplan (Wissenszuwachs: Differenz parallele Fragen vor und nach dem Modul; Sicherere Entscheidungen: bestandene Simulationsmissionen; Finanzbildung im Unterricht: Lehrkräfte mit aktiver Klasse im Folgejahr).
- [ ] AK-12 Keine fest getippten Vereinszahlen: „312 Rückmeldungen“ in `KIRKPATRICK` kommt aus `VEREIN.rueckmeldungen`.
- [ ] AK-13 Technik: `npm run lint`, `npm test`, `npm run build` grün, PDF-Export und Mobilansicht funktionieren.

## Randfälle

- EC-1: Die Wirkungsbox behält ihre 3x3-Struktur; fällt ein Eintrag weg, bleibt die Zelle mit dem verbleibenden Eintrag bestehen.
- EC-2: Das TGW-Zitat steht danach an zwei Stellen (Geschichte und Stimmen); im Stimmenbereich ohne die Geschichte zu wiederholen.

## Out of Scope

- Quelle oder Statistik zur Ausgangslage (Bettina Fuhrmann, WU): folgt, sobald Stefan sie liefert.
- Zitat des Berufsschullehrers: folgt, sobald der Text vorliegt.
- Änderungen an anderen Seiten.

## Produktentscheidungen

- Lehrkräfte-Ziel: Stefan legt noch keine Zahl fest (11.12.2026). Auf der Seite steht nur, dass das Ziel bis Ende 2027 gilt, ohne Zahlenwert.

## Offene Fragen

- Keine.

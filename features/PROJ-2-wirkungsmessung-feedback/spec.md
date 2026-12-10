# PROJ-2: Wirkungsmessung nach Expertinnen-Feedback überarbeiten

## Überblick

Die Seite `/wirkungsmessung` (`src/app/wirkungsmessung/page.tsx`, `daten.ts`, `interaktiv.tsx`) wurde im Dezember 2026 mit der Wirkungsexpertin (WU-Umfeld) und Marina Winkler besprochen. Urteil: sehr seriös, transparent, gut strukturiert. Wirkungsketten, Wirkungsbox, Brutto-Netto, unintendierte Wirkungen und die klickbare Stakeholder-Darstellung bleiben erhalten. Dieses Feature setzt gezielte Korrekturen um, keinen Umbau. Quelle: GitHub-Issue #7.

## User Stories

1. Als Fördergeber oder Ministerium möchte ich auf einen Blick sehen, wie viele junge Menschen in welcher Gruppe erreicht wurden, ohne eine aufgeblähte Gesamtsumme, damit der Bericht von Anfang an glaubwürdig ist.
2. Als fachkundige Leserin möchte ich korrekte, verständliche Begriffe der Wirkungslogik lesen, damit die Darstellung methodisch sauber ist.
3. Als Leser möchte ich verstehen, was gemessen wird und was als Nächstes geplant ist, ohne mich durch Methodendetails zu arbeiten.

## Akzeptanzkriterien

- [ ] AK-1 Reichweite: Die Kachel „junge Menschen insgesamt erreicht“ (`VEREIN.reichweite`) wird entfernt; `reichweite` wird nirgends mehr als Summe angezeigt. Stattdessen getrennte Kacheln je Gruppe mit Einheit und Zeitraum: Lehrlinge in Workshops (`VEREIN.lehrlinge`), Lehrkräfte (`VEREIN.lehrkraefte`), registrierte Lernende auf der Plattform (`K.reg`) und Lizenzen (siehe AK-2). Ein kurzer Hinweis sagt, dass sich Lizenzen und registrierte Lernende überschneiden können und die Zahlen seit 2022 aufsummiert sind.
- [ ] AK-2 Lizenzen: Lizenzen werden in zwei Werte geteilt: „Lizenzen abgeschlossen“ = bisheriger Wert 1.387 (bis Juni 2026) und „Lizenzen neu erteilt“ = 3.300 (Herbst 2026, Abschluss bis Ende Juni 2027). Die 3.300 werden als erteilte Lizenzen gekennzeichnet, nicht als erreichte Lernende, und nicht zu einer Gesamtsumme addiert. Neues Feld in `VEREIN` (z. B. `lizenzenNeu: 3300`), Beleg `verein`. Alle Stellen, die `VEREIN.lizenzen` nutzen (u. a. Kennzahlen, Definitionen, Wirkungskette), werden konsistent angepasst.
- [ ] AK-3 Kein Zuwachs: Der Zusatz „also kein Zuwachs belegt“ wird an beiden Stellen in `daten.ts` entfernt (Quiz und Simulationsmissionen). „ohne Quizfragen am Modulstart“ bzw. „ohne Ausgangswert“ bleibt stehen.
- [ ] AK-4 Befragung: „Befragung ist bewusst nicht vorgesehen“ wird an allen Stellen entfernt (Kapitel-Intro und Kirkpatrick-Tabelle Ebene 1). Ersatz: Quantitative und qualitative Erhebungen sind geplant, Schulbesuche ab April 2027 (zweites Semester).
- [ ] AK-5 Begriffe: „Deadweight“ wird im sichtbaren Text durchgehend durch „nicht zurechenbarer Anteil“ ersetzt; der Fachbegriff darf höchstens einmal in Klammern erklärt werden. Interne Bezeichner im Code dürfen bleiben.
- [ ] AK-6 Wirkungslogik: Input wird als eigene Stufe dargestellt, Leistung umfasst Aktivitäten und Output. Bei Schulen/Lehrkräften heißt der Input „bereitgestellte Unterrichtsstunden“. Bei Lernenden entfallen Unterrichtsstunden als Input, stattdessen Zeit, Interesse und Commitment (Mitmachen, eigenes Gerät).
- [ ] AK-7 Quellen: Die WU-Modelle (Grünhaus & Rauscher) werden im Fließtext nicht mehr prominent genannt; die Darstellung wird unten in den Quellen als „in Anlehnung an Grünhaus & Rauscher (2020, 2021)“ zitiert.
- [ ] AK-8 Ziele: Die Ziele bis 2027 werden als Output-Ziele überschrieben. Ergänzt wird ein kurzer Block „Priorisierte Wirkungsziele“ mit Wissenszuwachs als Kernwirkung; Indikatoren orientieren sich an etablierten Instrumenten (OECD Financial Literacy, Items an den eigenen Kontext angepasst), weitere Ebenen über Sekundärdaten vergleichbarer Programme. Ohne neue Zahlenziele.
- [ ] AK-9 Messmethodik: Der Abschnitt zu den methodischen Schritten wird deutlich gekürzt (Ziel: höchstens halb so lang). Im Ausblick stehen knapp: zwei parallele Fragensets vor und nach dem Modul, etwa fünf Einstiegsfragen statt drei, Vergleichsklassen bzw. Kontrollgruppe mit Vorlauf (Klassengewinnung, Datenschutz) vor der regulären Aufnahme in den Unterricht, Ausweitung auf 4. Klasse Mittelschule und Gymnasium, Anschluss an die Wirkungsmessung der OeNB in der Nationalen Finanzbildungsstrategie (ohne Zeitversprechen).
- [ ] AK-10 Zitate: Die Zitat-Komponente bleibt; es werden keine neuen oder erfundenen Zitate eingefügt.
- [ ] AK-11 Technik: `npm run lint`, `npm test` und `npm run build` laufen fehlerfrei; der PDF-Export der Seite funktioniert weiterhin; `grep -rn "kein Zuwachs belegt\|bewusst nicht vorgesehen" src/` liefert nichts.

## Randfälle (Edge Cases)

- EC-1: Andere Seiten oder Komponenten, die `VEREIN.reichweite` importieren, dürfen nicht brechen; entweder Feld entfernen und alle Verwendungen anpassen oder Feld behalten, aber nicht mehr anzeigen.
- EC-2: Die Kennzahl „Abschlussquote je Modulstart“ ist eine Plattform-Kennzahl und nicht mit „Lizenzen abgeschlossen“ zu verwechseln.
- EC-3: Mobilansicht: Die zusätzlichen Kacheln dürfen auf schmalen Bildschirmen nicht horizontal überlaufen.

## Out of Scope

- Keine neue Statistik oder Quelle zu Ausgangslage und Ansatz (Studien Bettina Fuhrmann, WU); der Text bleibt dort, wie er ist, ohne sichtbaren Platzhalter.
- Keine neuen Zitate (Berufsschullehrer-Feedback wird später separat ergänzt).
- Keine Änderungen an anderen Seiten der Website.

## Produktentscheidungen

- Stefan Bauer, 10.12.2026: „kein Zuwachs belegt“ an beiden Stellen streichen.
- Stefan Bauer, 10.12.2026: Lizenzen aufteilen in erteilte (3.300 neu, Herbst 2026, Abschluss bis Ende Juni 2027) und abgeschlossene (bisherige 1.387); die frühere Gesamtreichweite (Entscheidung 18.11.2026) wird durch die Aufgliederung ersetzt.

## Offene Fragen

Keine offenen Fragen.

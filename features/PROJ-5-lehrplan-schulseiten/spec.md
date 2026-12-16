# PROJ-5: Lehrplan-Mapping je Schulform (Unterseiten und Schulseiten)

⛔ Read-Only für Agenten. Passt eine Anforderung nicht: melden und stoppen, nie umschreiben.

Stand: 16.12.2026 · Auftrag: Stefan Bauer im Chat · Status: In Arbeit · baut auf PROJ-4 auf

## Auftrag (Wortlaut)

„Vielleicht kann man es runterbrechen, auch noch mal auf Subseiten je Schultyp, und das Ganze auch dann einbauen in die digitale Zukunftsbildung-Website der einzelnen Schultypen, sodass man wirklich viel Detail zu den Lehrplänen hat und die auch noch mal aufrufen kann, mit den Links und mit den ganzen Quellen.“

„Diese Details, die du hier auf einer Seite gesammelt hast, noch mal auf die einzelnen Schulseiten aufteilen und das Ganze interaktiv und übersichtlich darstellen. Immer wieder oben oder unten auch Zusammenfassungen der wichtigsten Punkte je Schultyp machen können und dann vielleicht auch ein paar Schlüsse ziehen: für welche Lehrer ist es besonders geeignet, in welcher Klasse, in welchem Alter oder wie immer man das dann unterscheidet.“

„Dass wir die Schulen ja noch mal anschreiben wollen und da einen ganz speziellen Advice für die nächsten Jahre geben. Wenn man sagt: Gut, wo kann man das dann einbauen, auch mit sich ändernden Lehrplänen und so, dass man sie da ein bisschen an die Hand nimmt?“

„Ganz speziell sehe ich dann auch die HAS, die HAK, die AHS, die HTL, beziehungsweise alles, was du noch dazu denkst, dass da besonders relevant ist.“

## Datengrundlage

- Mapping: `src/app/lehrplan-mapping/daten/mapping.json` (PROJ-4, 11 Schultyp-IDs).
- Neu: `src/app/lehrplan-mapping/daten/fahrplan.json`, importiert aus
  `~/Claude2Profile/CLAUDE-COWORK/CLAUDE-OUTPUTS/skillsup/lehrplan-mapping-2026-12/schulseiten/fahrplan-<id>.json`
  (Auftrag für die Recherche: `schulseiten/00-auftrag-fahrplan.md`).
- Inventar Skills-UP!: `00-inventar-skillsup.md` ist die einzige Quelle für Aussagen über Material.

## Abnahmekriterien

1. `npm run lint`, `npm test`, `npx tsc --noEmit -p .` und `npm run build` enden mit Exit 0.
2. `/lehrplan-mapping/<id>` antwortet für alle 11 IDs (`ms ahs-us ahs hak has htl hlw tourismus bafep pts berufsschule`) mit HTTP 200 und ist statisch erzeugt; `/lehrplan-mapping/gibtsnicht` antwortet 404.
3. Jede Unterseite zeigt in dieser Reihenfolge:
   a) Überschrift mit dem Namen der Schulform und einen Abschnitt „Das Wichtigste“ mit 3 bis 5 Kernpunkten;
   b) die Zahlen: Stellen gesamt, je Grad, Anteil aus Lehrplanentwürfen;
   c) „Für wen besonders geeignet“: Lehrkräfte nach Fach, Klasse oder Jahrgang mit Alter;
   d) „Fahrplan 2026/27 bis 2030/31“: je Schuljahr, was im Lehrplan gilt oder neu kommt, eine Empfehlung für den Einsatz von Skills-UP! und ein Link auf die Rechtsquelle;
   e) die interaktive Stufen-Matrix mit Liste der Stellen (Wortlaut, Fundstelle, Link) wie auf `/lehrplan-mapping`, beschränkt auf diese Schulform;
   f) „Auf einen Blick“ als Zusammenfassung am Ende, Quellen, Link zu `/demo-anfragen` und zurück zur Gesamtübersicht.
4. Alle 8 Seiten unter `/schulen/*` zeigen statt der bisherigen allgemeinen Karten „Wo passt Skills-UP! konkret rein?“ einen Abschnitt mit Kernpunkten, „Für wen“, Fahrplan-Kurzfassung und Link auf die Unterseite(n). `/schulen/hak` umfasst HAK und HAS, `/schulen/ahs` AHS-Unterstufe und AHS-Oberstufe, umschaltbar. Die Mittelschule ist über `/schulen` erreichbar (Link auf `/lehrplan-mapping/ms`).
5. Auf `/lehrplan-mapping` führt der Steckbrief jeder Schulform per Link zur Unterseite.
6. `sitemap.xml` enthält alle 11 Unterseiten; jede Unterseite hat eigenen Titel, Beschreibung und Canonical.
7. `node scripts/check-lehrplan-daten.mjs <befunde>` prüft zusätzlich `fahrplan.json` und endet mit Exit 0: alle 11 IDs; 3 bis 5 Kernpunkte; Fahrplan mit genau den Schuljahren 2026/27 bis 2030/31; jede Fahrplanzeile mit `https`-Beleg; jedes in Kernpunkten, „Für wen“ und Empfehlungen genannte Modul, jede Simulation und jedes Übungsblatt ist im Inventar und bei mindestens einer Stelle dieser Schulform zugeordnet; Hausregeln (keine Zeichen — – → ≈, keine Paarformen, kein WKO/Wirtschaftskammer, kein skillsup.at, „Kryptoassets“ statt „Kryptowährung“, keine Wörter aus der NEGATIV-Liste in Kernpunkten und Empfehlungen).
8. axe (4.x) meldet 0 Verstöße bei 1280 px und 375 px auf `/lehrplan-mapping/hak`, `/lehrplan-mapping/has`, `/lehrplan-mapping/ahs` und `/schulen/hak`; kein horizontaler Seitenüberlauf bei 375 px.
9. Anschreiben-Bausteine je Schulform liegen in `CLAUDE-OUTPUTS/skillsup/lehrplan-mapping-2026-12/schulseiten/anschreiben/<id>.md` (Betreff, Text höchstens 150 Wörter, drei Punkte zum Fahrplan, Link auf die Unterseite). Nichts davon wird versendet.
10. Rechtsstand korrekt bezeichnet: geltend, kundgemacht mit Datum des Inkrafttretens, oder Begutachtungsentwurf. Kein Entwurf wird als geltend dargestellt.

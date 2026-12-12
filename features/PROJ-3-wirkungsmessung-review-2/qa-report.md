# QA-Bericht PROJ-3

[Spec](spec.md) · [Design](design.md)

Getestet am 12.12.2026 mit Produktions-Build (`next start`, Passwortschutz aktiv), Chromium über Playwright, Breiten 1280 px und 375 px.

| AK | Ergebnis | Beleg |
|---|---|---|
| AK-1 Lehrkräfte-Ziel | ✅ | Karte „Eingebundene Lehrkräfte …“ zeigt „45 bisher“ und „Soll: Ziel bis Ende 2027“, keine 42, kein Balken. Test: kein Ziel mit Soll unter Ist. |
| AK-2 Input | ✅ | Beide Input-Punkte tragen `verein`; im Input steht kein `hypothese` mehr. |
| AK-3 Wissen | ✅ | Lernende brutto: „Wissen am Modulende zu Budget, Lohnzettel, Kredit (Zuwachs erst mit Fragen am Modulstart belegbar)“. |
| AK-4 Netto | ✅ | Lehrkräfte netto: „Auf Skills-UP! zurückführbar mehr Sicherheit im Thema und regelmäßiger Einsatz von Finanzbildung“. |
| AK-5 Überbehauptungen | ✅ | Geldgebende „Sehen nachvollziehbar, was ihre Mittel bewirken“; Gesellschaft und Wirkungsbox Makro/langfristig als „Beitrag zu …“; Mikro/langfristig „Vorsorge begonnen, Überschuldung vermieden“; Allgemeine Bevölkerung „Beitrag zu höherer finanzieller Allgemeinbildung“. „OECD-Vergleich“ kommt auf der Seite nicht mehr vor. |
| AK-6 Wirkungsbox | ✅ | „Verein trägt sich ohne Förderung“ entfernt. |
| AK-7 Stimmen | ✅ | Neuer Abschnitt „Stimmen“ am Ende von Kapitel 5: „Stimmen der Lernenden“ mit TGW-Zitat („Lehrling bei TGW Logistics“, ohne Namen) vor „Stimmen aus dem Team“ (fünf Team-Zitate wortgleich). Zitatbänder zwischen den Kapiteln unverändert. |
| AK-8 Lehrkräfte-Zahlen | ✅ | Hinweis unter dem Output im Wirkungsmodell, wo „Konten von Lehrkräften“ und „eingebundene Lehrkräfte“ nebeneinander stehen; Begriff „Lehrkraft-Konto“ ergänzt. |
| AK-9 Behalten | ✅ | Messplan „Wissen bleibt“: „parallelen Fragen zum selben Inhalt vier Wochen später“. |
| AK-10 Interna | ✅ | „Saubere Nenner“ entfernt, fünf Ausblick-Punkte. |
| AK-11 Indikatoren | ✅ | Jedes der drei Wirkungsziele nennt seinen Indikator („Gemessen an …“). |
| AK-12 Rückmeldungen | ✅ | Kirkpatrick Ebene 1 nutzt `VEREIN.rueckmeldungen`, Anzeige weiter „312 Rückmeldungen seit 2022“. |
| AK-13 Technik | ✅ | Lint, Tests (49), Build grün. PDF über Druckansicht erzeugt (A4). 375 px ohne horizontalen Überlauf. |

## Randfälle

- EC-1: Wirkungsbox bleibt 3x3, jede Zelle hat mindestens einen Eintrag (Test).
- EC-2: TGW-Zitat steht genau zweimal auf der Seite (Geschichte nach Kapitel 3 und Stimmenbereich); im Stimmenbereich nur Zitat und Rolle, beide Stellen aus derselben Quelle.

## Weitere Prüfungen

- Konsole: nur 404 für Vercel Analytics und Speed Insights, die lokal nicht ausgeliefert werden (bestehend).
- Sicherheit: nur statische Texte und Darstellung geändert, keine Eingaben, keine neuen Abhängigkeiten, Passwortschutz unverändert.
- Automatischer Test: `src/app/wirkungsmessung/daten.test.ts`, Block „PROJ-3“, je Akzeptanzkriterium.

Ergebnis: bestanden.

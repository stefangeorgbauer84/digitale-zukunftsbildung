# QA-Bericht für PROJ-1

[Spec](spec.md) · [Architektur](design.md)

Geprüft am 6. Dezember 2026 auf Implementierungscommit `decbe8d`.

## Ergebnis

Alle drei Akzeptanzkriterien und alle Randfälle bestanden.

| Kriterium | Ergebnis |
| --- | --- |
| AK-1 | ✅ Das deutsche README im Repository-Stamm enthält den Projektzweck, die Live-URL, die lokalen npm-Befehle und den Link zum vorhandenen Pitch-Deck. |
| AK-2 | ✅ Alle 53 JPG-, JPEG- und PNG-Dateien unter `public/` geprüft. Die 31 Dateien über 350.000 Bytes wurden zusammen von 37,12 MB auf 11,85 MB verkleinert. Das größte JPEG misst 349.704 Bytes, das größte PNG 497.236 Bytes. |
| AK-3 | ✅ Lint, 36 Tests und Produktionsbuild bestanden. Chromium dekodierte alle 31 geänderten Bilder über ihre ursprünglichen URLs und zeigte die Bilder auf Startseite, HAK-Schulseite und „Über uns“ bei 375 und 1440 px ohne Bildladefehler oder horizontalen Überlauf. |
| EC-1 | ✅ Beide PNGs mit tatsächlich transparenten Pixeln behalten diese. Chromium gab das Maskottchen mit transparenten und deckenden Pixeln wieder. |
| EC-2 | ✅ Der Vergleich aller Pfade mit `main` und der Browserabruf bestätigten auch Dateinamen mit Leerzeichen, Pluszeichen und Klammern. |
| EC-3 | ✅ Der Vergleich mit `main` zeigt keine Änderungen im Pitch-Archiv. |

## Sicherheit

Die Änderungen betreffen statische Bilder, Dokumentation und die Factory-Konfiguration. Der Vergleich der Dateiformate mit den Originalen und die Prüfung auf versehentlich enthaltene Zugangsdaten ergaben keine Auffälligkeiten.

## Screenshots

![Startseite bei 375 px mit transparentem Skills-UP!-Maskottchen](https://github.com/stefangeorgbauer84/digitale-zukunftsbildung/blob/factory-assets/screenshots/issue-3/1796552900-proj1-startseite-mobil.png?raw=true)
![HAK-Schulseite bei 1440 px mit optimiertem Lehrkraftfoto](https://github.com/stefangeorgbauer84/digitale-zukunftsbildung/blob/factory-assets/screenshots/issue-3/1796552906-proj1-hak-desktop.png?raw=true)

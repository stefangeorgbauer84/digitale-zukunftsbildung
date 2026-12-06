# Architektur für PROJ-1

[Spec](spec.md)

## A) Projektbestandteile

- README im Repository-Stamm mit Projektzweck, Live-Website, lokalem Start und Link zum Pitch-Deck.
- Bilddateien unter `public/`, die die Website über ihre bestehenden URLs lädt.
- Factory-Konfiguration für Installation, lokalen Start und Prüfungen.

## B) Bildbestand

Alle vorhandenen Bilder bleiben unter ihren bisherigen Pfaden und in ihrem Format. Dateien über 350.000 Bytes werden verkleinert. JPG- und JPEG-Dateien bleiben bei maximal 350.000 Bytes, PNG-Dateien bei maximal 500.000 Bytes. Transparente Bereiche bleiben erhalten.

## C) Technische Entscheidungen

- JPEGs werden neu komprimiert. PNGs werden zuerst verlustfrei optimiert und bei Bedarf skaliert. Das Seitenverhältnis bleibt erhalten, damit die Bilder weiter in ihre bestehenden Ausschnitte passen.
- Ein Vergleich mit dem ursprünglichen Bildbestand prüft Pfade, Dateigrößen, Formate und Transparenz. Browserprüfungen decken repräsentative Seiten ab.
- Die Factory verwendet die vorhandenen npm-Skripte, damit die gleichen Checks lokal und bei der Abnahme laufen.

## D) Abhängigkeiten

Für die einmalige Bildoptimierung wird Sharp aus dem vorhandenen Next.js-Abhängigkeitsbaum verwendet.

## E) Backend

Die Website liefert weiterhin statische Bilddateien aus.

## Entscheidungsprotokoll

Die Bilder behalten ihre Formate. Ein Wechsel zu WebP hätte neue Pfade oder einen zusätzlichen Auslieferungsschritt erfordert. Die vorhandenen URLs können dadurch direkt weiterverwendet werden.

## Umsetzung

Das README bündelt die Projektübersicht und die lokalen Befehle. Die Factory-Konfiguration enthält die im Issue bestätigten npm-Befehle. Für 31 Bilder wurde die Dateigröße durch Komprimierung und bei Bedarf durch geringere Auflösung reduziert.

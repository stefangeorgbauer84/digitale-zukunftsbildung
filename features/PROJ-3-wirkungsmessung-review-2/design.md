# Architektur für PROJ-3

[Spec](spec.md)

Gezielte Text- und Strukturkorrekturen an der bestehenden Seite `/wirkungsmessung`. Aufbau, Kapitel, interaktive Elemente und Druckfassung bleiben erhalten. Keine neuen Zahlen, Zitate oder Quellen.

## A) Komponentenstruktur

```
Wirkungsbericht
+-- Kapitel 2 Wirkungslogik
|   +-- Wirkungskette: Inputs der Lehrkräfte und Lernenden als Vereinsangabe statt Hypothese (AK-2)
|   +-- Wirkungsmodell
|   |   +-- Output: neuer Hinweis unter dem Block, warum "Konten von Lehrkräften" und
|   |   |   "eingebundene Lehrkräfte" abweichen (AK-8)
|   |   +-- Wirkungen Geldgebende und Gesellschaft als Beitrag formuliert (AK-5)
|   +-- Wirkungskette je Gruppe: Lernende "Wissen am Modulende" (AK-3), Lehrkräfte netto als Wirkung (AK-4)
|   +-- Wirkungsbox: "Verein trägt sich ohne Förderung" entfällt (AK-6), Langfrist-Zeile als Beitrag (AK-5)
|   +-- Stakeholder: Allgemeine Bevölkerung als Beitrag (AK-5)
+-- Kapitel 5 Methode
|   +-- Kirkpatrick Ebene 1: Rückmeldungen aus den Vereinsangaben (AK-12)
|   +-- Messplan "Wissen bleibt": parallele Fragen (AK-9)
|   +-- Begriffe: neuer Begriff "Lehrkraft-Konto" (AK-8)
|   +-- NEU: Abschnitt "Stimmen" am Ende des Kapitels (AK-7, Antwort A im Issue)
|       +-- Zwischenüberschrift "Stimmen der Lernenden": TGW-Zitat, Rolle "Lehrling bei TGW Logistics"
|       +-- Zwischenüberschrift "Stimmen aus dem Team": alle fünf Team-Zitate wortgleich
+-- Kapitel 6 Ausblick
    +-- Output-Ziele: Lehrkräfte ohne Sollzahl, Text "Ziel bis Ende 2027" im Soll-Feld (AK-1)
    +-- Priorisierte Wirkungsziele: je ein Halbsatz zum Indikator (AK-11)
    +-- Nächste Schritte: "Saubere Nenner" entfällt (AK-10)
```

Die einzelnen Zitatbänder zwischen den Kapiteln bleiben unverändert (Antwort A).

## B) Datenmodell

Alle Inhalte bleiben in der Datendatei der Seite. Änderungen:
- Output-Ziele: Ein Ziel kann statt einer Sollzahl einen Solltext haben ("Ziel bis Ende 2027"). Ohne Sollzahl wird kein Fortschrittsbalken gezeigt, sondern der aktuelle Stand und der Solltext.
- Wirkungsziele bekommen ein zusätzliches Feld "Indikator" (Halbsatz aus dem Messplan).
- Stimmen der Lernenden: eine kleine Liste, deren einziger Eintrag das vorhandene Zitat aus der Geschichte übernimmt (gleiche Quelle, kein Kopieren des Textes).
- Begriffe: ein Eintrag mehr.

## C) Technische Entscheidungen

- Das TGW-Zitat wird aus der Geschichte übernommen statt neu getippt, damit beide Stellen immer gleich lauten (EC-2). Im Stimmenbereich steht nur Zitat und Rolle, nicht die Geschichte.
- Der Stimmenbereich ist ein ruhiger Abschnitt innerhalb von Kapitel 5 (kein neues Kapitel, die Kapitelnavigation bleibt gleich).
- Die Wirkungsbox behält 3x3 Zellen; in der Zelle Mesoebene/langfristig bleibt ein Eintrag (EC-1).
- Die Rückmeldungszahl kommt aus den Vereinsangaben, damit sie nur an einer Stelle gepflegt wird.
- Ein automatischer Test prüft jedes Akzeptanzkriterium auf Daten- bzw. Quelltextebene (Soll ohne Zahl, kein Soll unter Ist, Belege der Inputs, neue Formulierungen, keine verbotenen Sätze, Stimmenreihenfolge, Indikatoren).

## D) Abhängigkeiten

Keine neuen Pakete.

## E) Backend

Nein. Statische Seite, keine neuen Dienste.

## Entscheidungsprotokoll

- AK-7 Ort des Stimmenbereichs: Ende Kapitel 5 vor dem Ausblick, laut Antwort A im Issue. Alternativen B (Einzelzitate entfernen) und C (Kennzeichnung je Zitatband) wurden vom Menschen nicht gewählt.
- AK-8 Ort des Hinweises: Nur im Wirkungsmodell stehen beide Lehrkräfte-Zahlen nebeneinander (Output-Block). Dort kommt der Hinweis hin; der Kennzahlen-Explorer erklärt die Konten bereits in seiner Definition. Alternative: Hinweis zusätzlich in "Auf einen Blick" – dort steht nur die Vereinszahl, ein Hinweis wäre verwirrend.
- AK-1: Feld für Sollzahl bleibt leer statt eine Zahl zu erfinden; der Fortschrittsbalken entfällt für dieses Ziel, weil ohne Soll kein Anteil berechnet werden kann.

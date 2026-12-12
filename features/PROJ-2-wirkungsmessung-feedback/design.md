# Architektur für PROJ-2

[Spec](spec.md)

Gezielte Korrekturen an der bestehenden Seite `/wirkungsmessung`. Aufbau, Kapitel, interaktive Elemente und Druckfassung bleiben erhalten.

## A) Komponentenstruktur

```
Wirkungsbericht
+-- Willkommen
|   +-- Auf einen Blick: fünf getrennte Kacheln statt Gesamtsumme
|   |   Lehrlinge in Workshops · Lehrkräfte · registrierte Lernende ·
|   |   Lizenzen abgeschlossen · Lizenzen neu erteilt
|   +-- Hinweis: Zahlen seit 2022 aufsummiert, Lizenzen und Lernende überschneiden sich
+-- Kapitel 2 Wirkungslogik
|   +-- Wirkungskette: Input als eigene Stufe, Klammer "Leistung" nur über Aktivitäten und Output
|   +-- Stufe "Nicht zurechenbarer Anteil" (statt Deadweight)
|   +-- Wirkungskette je Gruppe: Inputs der Lernenden und Lehrkräfte präzisiert
+-- Kapitel 5 Methode
|   +-- Sieben Schritte, je ein kurzer Satz, ohne Unterschritte
|   +-- Kirkpatrick Ebene 1: geplante Erhebungen statt "Befragung nicht vorgesehen"
+-- Kapitel 6 Ausblick
    +-- Output-Ziele bis Ende 2027 (bisherige Ziele, umbenannt)
    +-- Priorisierte Wirkungsziele (neu, ohne Zahlenziele) mit Hinweis zu OECD-Instrumenten
    +-- Nächste Schritte der Messung (Fragensets, Vergleichsklassen, Erhebungen, 4. Klasse, OeNB)
    +-- Quellen mit Satz "in Anlehnung an Grünhaus & Rauscher (2020, 2021)"
```

## B) Datenmodell

Alle Inhalte stehen weiter in der Datendatei der Seite. Die Vereinsangaben bekommen einen neuen Wert für neu erteilte Lizenzen (3.300, Herbst 2026). Der bisherige Lizenzwert (1.387) heißt künftig "abgeschlossen". Die berechnete Gesamtreichweite wird entfernt, weil sie nur auf dieser Seite angezeigt wurde. Neu sind zwei kleine Listen: priorisierte Wirkungsziele und Ausblick der Messung.

## C) Technische Entscheidungen

- Texte bleiben in der Datendatei, damit die Seite weiter ihre Zahlen aus einer Stelle bezieht.
- Interne Bezeichner wie `deadweight` bleiben, nur sichtbare Texte ändern sich (laut Spec erlaubt).
- Die Wirkungskette bekommt für Input einen eigenen Farbton und eine eigene Beschriftung, damit sichtbar ist, dass Input nicht zur Leistung gehört.
- Ein automatischer Test prüft die verbotenen Sätze, die neue Lizenzzahl, das Fehlen der Gesamtsumme und die Inputs der Lernenden.
- Druckfassung: Die zusätzliche Kachelreihe wird in den bestehenden Druckregeln berücksichtigt.

## D) Abhängigkeiten

Keine neuen Pakete.

## E) Backend

Nein. Statische Seite, keine neuen Dienste.

## Entscheidungsprotokoll

- Gesamtreichweite: Feld entfernt statt nur ausgeblendet. Alternative: Feld behalten. Entfernen verhindert, dass die Summe später versehentlich wieder auftaucht; es gibt keine weitere Verwendung.
- Methodik: Unterschritte 5a bis 5d entfallen. Alternative: Texte nur kürzen. Die Spec verlangt höchstens halbe Länge; die Details stehen weiter im Messplan.
- Zielwerte bleiben wie im Code (Lehrkräfte 42), die Spec sieht keine Zahlenänderung vor.

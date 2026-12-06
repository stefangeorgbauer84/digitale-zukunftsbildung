# PROJ-1: Projekt-README und optimierte Bilder unter public/fotos

## Überblick

Das öffentliche Repository `stefangeorgbauer84/digitale-zukunftsbildung` soll für Besucher, Mitwirkende und neue Agents sofort verständlich sein und schlanke Bilddateien unter `public/` ausliefern, ohne bestehende Bildpfade oder das Layout der Website zu verändern.

## User Stories

1. Als Besucherin oder Entwickler des öffentlichen GitHub-Repositories möchte ich ein klares `README.md` im Wurzelverzeichnis lesen, damit ich Zweck, Live-URL, lokalen Start und die Projektstruktur (inkl. des Pitch-Unterprojekts unter `docs/skillsup-pitch/`) in unter einer Minute verstehe.
2. Als Besucherin der Website möchte ich, dass große Fotos und Grafiken unter `public/` webgerecht komprimiert ausgeliefert werden, damit Seiten schneller laden und das Repository im aktuellen Stand schlanker bleibt.

## Akzeptanzkriterien

- [ ] AK-1: Angenommen jemand öffnet das Repository im Browser, wenn `README.md` im Wurzelverzeichnis gelesen wird, dann enthält es auf Deutsch eine knappe Projektbeschreibung (Verein zur Entwicklung der digitalen Zukunftsbildung / Skills-UP! Finanzbildung für Schulen), die Live-URL (`https://digitale-zukunftsbildung.vercel.app`), die lokalen Kommandos aus `package.json` (`npm run dev`, `npm run build`, `npm run lint`, `npm test`) sowie einen kurzen Hinweis auf das Pitch-Unterprojekt unter `docs/skillsup-pitch/pitch-deck.html`.
- [ ] AK-2: Angenommen alle Dateien unter `public/fotos/` und `public/` werden geprüft, wenn die Bildoptimierung abgeschlossen ist, dann ist jede zuvor über 350 KB große JPG-, JPEG- oder PNG-Datei unter `public/` (insbesondere `public/fotos/lehrer/*.png`, `public/fotos/skillsUP-*.jpg`, `public/fotos/stefan-bauer.png`, `public/fotos/Workshops.png`, `public/fotos/Einblick ins Programm *.png`, `public/capybara-*.png`) unter Beibehaltung des exakten Dateipfads und Dateinamens sichtbar kleiner, und keine JPG-Datei unter `public/fotos/` ist größer als 350 KB sowie keine PNG-Datei unter `public/` größer als 500 KB.
- [ ] AK-3: Angenommen eine bestehende Seite der Website bindet ein Bild aus `public/` ein, wenn `npm run lint`, `npm test` und `npm run build` ausgeführt werden, dann laufen alle Prüfungen fehlerfrei durch und es entstehen keine kaputten Bildpfade.

## Randfälle (Edge Cases)

- EC-1: Transparente PNGs (z. B. Maskottchen, Wappen, freigestellte Grafiken) müssen ihre Transparenz nach der Optimierung behalten; keine Umwandlung in undurchsichtiges JPEG unter falschem Suffix.
- EC-2: Dateien mit Leerzeichen, Umlauten oder Sonderzeichen im Namen (z. B. `public/fotos/Einblick ins Programm 2.png`, `public/fotos/TOP+6+Projekt (1).png`) müssen ohne Namensänderung verarbeitet werden, damit bestehende Referenzen gültig bleiben.
- EC-3: Bilder unter `docs/skillsup-pitch/` gehören zum eigenständigen Pitch-Archiv und werden im Rahmen dieses Features nicht verschoben oder umbenannt.

## Out of Scope

- Keine Git-History-Umschreibung und kein Force-Push.
- Keine inhaltlichen oder visuellen Änderungen an Seiten, Texten oder Komponenten der Website.
- Keine Umbenennung von Bilddateien oder Umstellung von `.png`/`.jpg` auf `.webp`, falls dafür Code-Referenzen umgeschrieben werden müssten.
- Keine Änderungen am Pitch-Deck unter `docs/skillsup-pitch/`.

## Produktentscheidungen

- Dateinamen und Endungen bleiben unverändert, damit keine Bildpfade oder externen Links brechen.
- Zielgrenzen (JPG <= 350 KB, PNG <= 500 KB) sorgen für spürbare Einsparung bei guter optischer Schärfe auf Desktop und Mobilgeräten.
- Das `README.md` bleibt kompakt auf Deutsch und verweist ausdrücklich auf `docs/skillsup-pitch/`, weil das frühere `skillsup-pitch`-Repository archiviert wurde.

## Offene Fragen

Keine offenen Fragen.

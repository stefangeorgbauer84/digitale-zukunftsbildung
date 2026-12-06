# Digitale Zukunftsbildung

Website des Vereins zur Entwicklung der digitalen Zukunftsbildung. Sie stellt Skills-UP! vor, ein Finanzbildungsprogramm für Schulen mit Unterrichtsmaterialien, Workshops und Lernspielen.

**Live-Website** [digitale-zukunftsbildung.vercel.app](https://digitale-zukunftsbildung.vercel.app)

## Lokal starten

Mit `npm ci` die Abhängigkeiten installieren. Danach stehen diese Befehle zur Verfügung:

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver auf [localhost:3000](http://localhost:3000) starten |
| `npm run lint` | Code mit ESLint prüfen |
| `npm test` | Tests ausführen |
| `npm run build` | Produktionsbuild erstellen |
| `npm run start` | Produktionsbuild lokal starten |

## Projektstruktur

Die Next.js-Seiten liegen unter `src/app/`, öffentliche Bilder und weitere statische Dateien unter `public/`. Das [Skills-UP!-Pitch-Deck](docs/skillsup-pitch/pitch-deck.html) liegt im Pitch-Archiv unter `docs/skillsup-pitch/`.

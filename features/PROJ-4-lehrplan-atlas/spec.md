# PROJ-4: Lehrplan-Mapping für alle Schultypen (Lehrplan-Atlas)

⛔ Read-Only für Agenten. Passt eine Anforderung nicht: melden und stoppen, nie umschreiben.

Stand: 14.12.2026 · Auftrag: Stefan Bauer im Chat · Status: In Arbeit

## Ziel

`/lehrplan-mapping` zeigt für jeden Schultyp, den die Website führt, plus Sekundarstufe I (4. Klasse),
je Schulstufe und Fach, welche Lehrplanpunkte zur Wirtschafts-, Finanz- und Verbraucherbildung gehören
und welche der 15 Skills-UP!-Module, 18 Simulationen und 32 Übungsblätter sie abdecken. Interaktiv,
im Skills-UP!-Design, mit Kurzbeschreibung je Schultyp und allen Quellen.

Datengrundlage (außerhalb des Repos, nur lesen):
`~/Claude2Profile/CLAUDE-COWORK/CLAUDE-OUTPUTS/skillsup/lehrplan-mapping-2026-12/`
(`00-inventar-skillsup.md`, `befunde/*.json`, `befunde/*.md`, `quellen/`).

## Schultypen (genau diese 11 Reiter, IDs fix)

`ms` Mittelschule (4. Klasse) · `ahs-us` AHS-Unterstufe (4. Klasse) · `ahs` AHS-Oberstufe · `hak` HAK ·
`has` HAS · `htl` HTL · `hlw` HLW und Fachschule für wirtschaftliche Berufe · `tourismus`
Tourismusschulen · `bafep` BAfEP und BASOP · `pts` Polytechnische Schule · `berufsschule` Berufsschule

## Abnahmekriterien (jedes ein Befehl oder eine prüfbare Beobachtung)

1. `npm run lint`, `npm test` und `npm run build` im Repo enden mit Exit 0.
2. `node scripts/check-lehrplan-daten.mjs` endet mit Exit 0. Das Skript prüft: jede Modul-, Simulations-
   und Übungs-ID existiert im Inventar; `grad` ist einer von `voll|gut|teil|keine`; jeder Punkt hat eine
   nicht leere `fundstelle`; jeder Schultyp hat mindestens einen Lehrplan mit `https`-URL; alle 11
   Schultyp-IDs sind vorhanden; Punkt-IDs sind eindeutig.
3. Die Daten auf der Seite stimmen mit den Befunden überein: Anzahl Lehrplanpunkte je Schultyp und je Grad
   in `src/app/lehrplan-mapping/daten/mapping.json` gleich der Summe aus `befunde/<id>.json`
   (Prüfskript gibt die Tabelle aus).
4. `curl -s -o /dev/null -w '%{http_code}' <preview>/lehrplan-mapping` liefert 200. Das ausgelieferte HTML
   enthält ohne JavaScript alle 11 Schultyp-Namen und mindestens die Lehrplanpunkte des Standard-Reiters.
5. Interaktion im Browser: Reiterwechsel tauscht Matrix und Detailliste; Klick auf eine Matrixzelle filtert
   die Detailliste auf dieses Modul und diese Stufe; `/lehrplan-mapping#hak` öffnet den HAK-Reiter;
   alle Bedienelemente per Tastatur erreichbar, Fokus sichtbar.
6. axe-core 4.x: 0 Verstöße auf `/lehrplan-mapping` bei 375 px und 1280 px Breite, auch nach Wechsel auf
   den Reiter `berufsschule`. Kein horizontaler Überlauf bei 375 px
   (`document.documentElement.scrollWidth <= 375`).
7. Keine KI-Zeichen im sichtbaren Text der neuen Dateien: `git diff origin/main --name-only` der neuen
   Seite und Daten, darin `grep -nE '—|→|≈'` außerhalb von Code-Kommentaren 0 Treffer.
8. `git grep -nE 'skillsup\.at|wk[oö]\b|Wirtschaftskammer' -- src` liefert 0 Treffer.
9. Stichprobe: 12 zufällige Punkte mit nicht leerem `zitat`; jedes Zitat steht (Leerraum normalisiert)
   in der abgelegten Quelltextdatei des Lehrplans unter `quellen/`.
10. Jede Lehrplan-URL auf der Seite antwortet mit HTTP 200 (nach Weiterleitungen).
11. Die Seite nennt keine Module, die es nicht gibt: die Modulnamen auf der Seite sind genau die 15 Titel
    aus dem Inventar.
12. Der Unterabschnitt `/lehrplan-mapping/stiftsgymnasium-kremsmuenster` antwortet weiter mit 200.

## Nicht Teil dieses Features

PDF-Export, neue Inhalte in Skills-UP!, Änderungen an `/schulen/*` außer Links auf den passenden Reiter.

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

## Spec-Nachtrag 1 (14.12.2026, Wünsche von Stefan Bauer im Chat)

Wortlaut der Wünsche:

- „Kannst du dann bitte auch immer detailliert die Quellen angeben, also welcher Lehrplan und so, und das
  eben auch verlinken, sodass man es nachvollziehen kann? Auch die Stellen …"
- „Schau auch die HAS - sollte eine neue LV namens Projekt oder so im neuen Lehrplan kommen wo es passt"
- „Das visuelle Interaktive ist super, das sollte auch bleiben, aber es sollte ein bisschen klarer sein.
  Ich verstehe nicht so ganz, was die Zahlen bedeuten, und man könnte es mit Wörtern noch unterstützen."
- „Schreibe nur was abgedeckt ist - nicht was nicht abgedeckt ist - es soll genau ersichtlich sein was der
  mehrwert ist durch Skills-UP!"

Zusätzliche Abnahmekriterien:

13. Jede Lehrplanstelle auf der Seite hat einen Link auf das Lehrplandokument: bei PDF mit `#page=<n>`, bei
    HTML mit Textanker `#:~:text=` (Punkte mit Zitat). Daneben stehen Dokumentname und Fundstelle.
    `node scripts/check-lehrplan-daten.mjs` prüft das.
14. Die Seite zeigt nur Stellen mit Grad `voll`, `gut` oder `teil`. Jede trägt einen Mehrwert-Satz
    (`mehrwert`), der sagt, was Skills-UP! dort konkret bietet. In Mehrwert, Beschreibung, Hinweis und
    Empfehlung kommen die Wörter `nicht`, `kein…`, `fehl…`, `Lücke`, `nur`, `ergänz…`, `aber`, `jedoch`,
    `allerdings`, `ohne` nicht vor (Prüfskript). Es gibt keine Liste „was nicht abgedeckt ist" und keine
    Matrixzeile „ohne Material". AK 3 gilt damit für die Grade `voll`, `gut`, `teil`.
15. Die Seite erklärt in Worten, was Zahl und Farbe eines Feldes bedeuten: Legende mit Satz je Stufe,
    ein Lesebeispiel „So lesen Sie ein Feld", eine Anleitung in drei Schritten im Kopf der Seite. Ein Klick
    auf ein Feld zeigt, worum es im Modul geht und welche Simulationen und Übungsblätter dazugehören.
16. Jede Stelle zeigt den Wortlaut des Lehrplans sichtbar (ohne Aufklappen), soweit ein Zitat vorliegt.
17. HAS: Die Fächer des Lehrplanentwurfs 2027 „Betriebswirtschaft und volkswirtschaftliche Grundlagen" und
    die Projektwerkstatt sind gemappt und als Entwurf gekennzeichnet.

## Spec-Nachtrag 2 (14.12.2026, Wunsch von Stefan Bauer im Chat)

Wortlaut: „Kannst du noch machen, dass es nicht so nach KI aussieht, irgendwie, dass es noch normaler aussieht
und weniger nach KI?"

18. AK 15 gilt mit einer Änderung: Statt einer nummerierten Anleitung in drei Schritten erklärt ein Absatz
    Fließtext im Kopf der Seite, wie die Übersicht zu lesen ist (Zeile, Spalte, Zahl, Klick). Keine
    hinterlegten Kästen und keine fetten Etiketten mit Doppelpunkt an den Lehrplanstellen und im Modulfokus.

## Spec-Nachtrag 3 (15.12.2026, Stefan)

Wortlaut: „Das ist zu lang. Mach irgendwie einen catchy Beginn, der die wichtigsten Punkte im Header gibt, wo Skills-UP wirklich einen Mehrwert bei welchem Schultyp liefert.“ und „Überprüf es noch einmal und schau, dass es noch klarer wird, wenn man es noch nicht gesehen hat, und dass es noch intuitiver ist. Also prüf es vielleicht aus fünf Rollen“ sowie zuvor „Schreib noch vielleicht dann auch pro Schultyp, … was sie in Skills-UP machen können.“

- AK19: Der Seitenkopf nennt je Schulform in einem Satz die stärksten Themen; jeder Schulformname ist ein Link, der zur Schulform springt (`#id`). Prüfung: `a[href="#hak"]` klicken, `#schultyp-titel` zeigt Handelsakademie.
- AK20: Der Seitenkopf nennt, wie viele Stellen aus den Lehrplanentwürfen 2027 stammen. Entwürfe heißen „Begutachtungsentwurf“, nie „beschlussreif“. Prüfung: `grep -c beschlussreif daten/mapping.json` = 0.
- AK21: Jede Schulform hat einen Abschnitt „So starten Sie“ mit Material, das bei Stellen dieser Schulform zugeordnet ist, und einem Link zu /demo-anfragen.
- AK22: Ein Klick auf ein Feld (Übersicht mit Modul, Stufen-Matrix, Empfehlung) springt zur Liste der Stellen. Prüfung: `pruefung/browser.mjs` „Klick in der Stufen-Matrix springt zur Liste“.
- AK23: Eine Stelle zählt nur in der Spalte der Module, die bei ihr stehen (nicht über Simulationen oder Blätter anderer Module). HAK III. Jahrgang Bankkonten enthält die Stelle Zahlungsverkehr (Ausbildungsschwerpunkt Finanz- und Risikomanagement, Seite 106).
- AK24: Begriffe (Schulformen, Jahrgang, Übergreifendes Thema, Lehrplanstelle, Lehrplanentwurf) sind auf der Seite kurz erklärt; am Handy steht ein Hinweis zum seitlichen Wischen der Übersicht.
- Zu AK18: Weil Stefan den Seitenkopf kürzer wollte, steht der Lese-Absatz (Zeile, Spalte, Zahl, Klick) jetzt direkt über der Übersicht „Alle Schultypen auf einen Blick“ statt im Seitenkopf.

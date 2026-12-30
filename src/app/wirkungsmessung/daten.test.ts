import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  VEREIN, GESAMTZAHLEN, KPI_NAMEN, wert, KETTEN_TABELLE, KETTE_LEISTUNG, KETTE_WIRKUNG, KIRKPATRICK, QUELLEN_ANLEHNUNG, WIRKUNGSZIELE, AUSBLICK_MESSUNG,
  ZIELE_2027, MODELL, WIRKUNGSBOX, STAKEHOLDER, STIMMEN_LERNENDE, GESCHICHTE, BEGRIFFE, MESSPLAN, LEHRKRAEFTE_HINWEIS,
} from './daten'

const ordner = join(__dirname)
const quelltext = ['daten.ts', 'page.tsx', 'interaktiv.tsx'].map((f) => readFileSync(join(ordner, f), 'utf8')).join('\n')

describe('PROJ-2 Wirkungsmessung', () => {
  it('zählt Gesamtzahlen seit 2021 ohne Doppelzählung (Entscheidung 16.12.2026)', () => {
    expect(VEREIN.lizenzen).toBe(1387)
    expect(VEREIN.lizenzenNeu).toBe(3300)
    // nur Plattformkonten ab Juli 2026, Vereinsangaben enden im Juni
    expect(GESAMTZAHLEN.jugendliche).toBe(VEREIN.lehrlinge + VEREIN.lizenzen + wert(KPI_NAMEN.reg) - wert(KPI_NAMEN.reg, '2026-Q2'))
    expect(GESAMTZAHLEN.lehrkraefte).toBe(VEREIN.lehrkraefte + wert(KPI_NAMEN.lehrkraefte) - wert(KPI_NAMEN.lehrkraefte, '2026-Q2'))
    expect(GESAMTZAHLEN.jugendliche).toBeLessThan(VEREIN.lehrlinge + VEREIN.lizenzen + wert(KPI_NAMEN.reg))
    // 3.300 neu erteilte Lizenzen sind keine erreichten Lernenden
    expect(GESAMTZAHLEN.jugendliche).toBeLessThan(VEREIN.lizenzenNeu)
  })

  it('enthält die gestrichenen Sätze nicht mehr', () => {
    expect(quelltext).not.toMatch(/kein Zuwachs belegt/)
    expect(quelltext).not.toMatch(/bewusst nicht vorgesehen/)
    // Entscheidung 23.12.2026: nur Wissensfragen, keine Erhebungen an Schulen
    expect(quelltext).not.toMatch(/Erhebungen|Schulbesuch|April 2027/)
    expect(MESSPLAN[0].zeitpunkt).toMatch(/Pilotmodul/)
  })

  it('nennt Deadweight sichtbar höchstens einmal, in Klammern', () => {
    const sichtbar = quelltext.match(/[^\n]*Deadweight[^\n]*/g) ?? []
    expect(sichtbar).toHaveLength(1)
    expect(sichtbar[0]).toMatch(/\(Fachbegriff: Deadweight\)/)
    expect(KETTE_WIRKUNG.deadweight.titel).toBe('Nicht zurechenbarer Anteil')
  })

  it('führt bei Lernenden keine Unterrichtsstunden als Input', () => {
    const lernende = KETTEN_TABELLE.find((z) => z.stakeholder.startsWith('Lernende'))!
    expect(lernende.input.join(' ')).not.toMatch(/Unterrichtsstunden/)
    expect(lernende.input.join(' ')).toMatch(/Interesse/)
    expect(lernende.input.join(' ')).toMatch(/Commitment/)
    const lehrkraefte = KETTEN_TABELLE.find((z) => z.stakeholder === 'Lehrkräfte')!
    expect(lehrkraefte.input).toContain('Bereitgestellte Unterrichtsstunden')
    expect(KETTE_LEISTUNG[0].id).toBe('input')
  })

  it('zitiert die WU-Modelle als Quelle und ergänzt Wirkungsziele und Ausblick', () => {
    expect(QUELLEN_ANLEHNUNG).toMatch(/in Anlehnung an Grünhaus & Rauscher \(2020, 2021\)/)
    expect(WIRKUNGSZIELE.find((z) => z.kern)?.ziel).toBe('Wissenszuwachs')
    const ausblick = AUSBLICK_MESSUNG.map((a) => a.text).join(' ')
    for (const s of ['parallele Fragensets', 'fünf Einstiegsfragen', 'Kontrollgruppe', '4. Klasse Mittelschule', 'OeNB']) expect(ausblick).toContain(s)
  })
})

describe('PROJ-3 Wirkungsmessung, zweite Review-Runde', () => {
  it('AK-1: Lehrkräfte-Ziel ohne Sollzahl, kein Soll unter dem Ist', () => {
    const lk = ZIELE_2027.find((z) => z.ziel.startsWith('Eingebundene Lehrkräfte'))!
    expect(lk.soll).toBeNull()
    expect(lk.ist).toBe(VEREIN.lehrkraefte)
    expect('sollText' in lk && lk.sollText).toBe('Ziel bis Ende 2027')
    for (const z of ZIELE_2027) if (z.ist !== null && z.soll !== null) expect(z.soll).toBeGreaterThanOrEqual(z.ist)
    expect(quelltext).not.toMatch(/soll: 42/)
  })

  it('AK-2: Inputs von Lehrkräften und Lernenden sind Vereinsangaben', () => {
    const input = KETTE_LEISTUNG.find((k) => k.id === 'input')!
    for (const t of ['Zeit der Lehrkräfte und bereitgestellte Unterrichtsstunden', 'Zeit, Interesse und Mitmachen der Lernenden']) {
      expect(input.punkte.find((p) => p.text.startsWith(t))?.beleg).toBe('verein')
    }
    expect(input.punkte.some((p) => p.beleg === 'hypothese')).toBe(false)
  })

  it('AK-3 und AK-4: Wissen statt Zuwachs, Netto als Wirkung bei Lehrkräften', () => {
    const lernende = KETTEN_TABELLE.find((z) => z.stakeholder.startsWith('Lernende'))!
    expect(lernende.brutto).toContain('Wissen am Modulende zu Budget, Lohnzettel, Kredit (Zuwachs erst mit Fragen am Modulstart belegbar)')
    expect(lernende.brutto.join(' ')).not.toMatch(/Wissenszuwachs zu Budget/)
    const lk = KETTEN_TABELLE.find((z) => z.stakeholder === 'Lehrkräfte')!
    expect(lk.netto).toEqual(['Auf Skills-UP! zurückführbar mehr Sicherheit im Thema und regelmäßiger Einsatz von Finanzbildung'])
    expect(quelltext).not.toMatch(/Zusätzliche Unterrichtsstunden Finanzbildung/)
  })

  it('AK-5: keine Überbehauptungen bei Langfristwirkungen', () => {
    for (const s of ['belegten Gegenwert je eingesetztem Euro', 'Höhere Financial Literacy im OECD-Vergleich', 'Weniger Privatkonkurse', 'Keine Überschuldung, Vorsorge begonnen', 'im OECD-Vergleich']) {
      expect(quelltext).not.toContain(s)
    }
    expect(MODELL.wirkungen.find((w) => w.gruppe === 'Geldgebende')!.punkte).toContain('Sehen nachvollziehbar, was ihre Mittel bewirken')
    for (const p of MODELL.wirkungen.find((w) => w.gruppe === 'Gesellschaft')!.punkte) expect(p).toMatch(/^Beitrag zu /)
    const langfristigMakro = WIRKUNGSBOX[2][2].map((e) => e.text)
    for (const t of langfristigMakro) expect(t).toMatch(/^Beitrag zu /)
    expect(WIRKUNGSBOX[0][2].map((e) => e.text)).toContain('Vorsorge begonnen, Überschuldung vermieden')
    expect(STAKEHOLDER.find((s) => s.kategorie === 'Allgemeine Bevölkerung')!.wirkung).toBe('Beitrag zu höherer finanzieller Allgemeinbildung')
  })

  it('AK-6 und EC-1: Wirkungsbox ohne Organisationsziel, 3x3 bleibt', () => {
    expect(quelltext).not.toMatch(/Verein trägt sich ohne Förderung/)
    expect(WIRKUNGSBOX).toHaveLength(3)
    for (const zeile of WIRKUNGSBOX) {
      expect(zeile).toHaveLength(3)
      for (const zelle of zeile) expect(zelle.length).toBeGreaterThan(0)
    }
  })

  it('AK-7 und EC-2: TGW-Zitat als erste Stimme der Lernenden, ohne Nachnamen', () => {
    expect(STIMMEN_LERNENDE[0].text).toBe(GESCHICHTE.zitat)
    expect(STIMMEN_LERNENDE[0].rolle).toBe('Lehrling bei TGW Logistics')
    expect(STIMMEN_LERNENDE[0].beleg).toBe('verein')
    const seite = readFileSync(join(ordner, 'page.tsx'), 'utf8')
    const lernende = seite.indexOf('Stimmen der Lernenden')
    const team = seite.indexOf('Stimmen aus dem Team')
    expect(lernende).toBeGreaterThan(0)
    expect(team).toBeGreaterThan(lernende)
  })

  it('AK-8: Hinweis zu den zwei Lehrkräfte-Zahlen und Begriff Lehrkraft-Konto', () => {
    expect(LEHRKRAEFTE_HINWEIS).toMatch(/Test- und Workshopkonten/)
    expect(BEGRIFFE.find((b) => b.begriff === 'Lehrkraft-Konto')?.text).toMatch(/Test- und Workshopkonten/)
    expect(MODELL.output.some((o) => o.text.includes('Konten von Lehrkräften'))).toBe(true)
    expect(MODELL.output.some((o) => o.text.includes('eingebundene Lehrkräfte'))).toBe(true)
  })

  it('AK-9 bis AK-12: parallele Fragen, keine Interna, Indikatoren, Rückmeldungen aus Vereinsangaben', () => {
    expect(MESSPLAN.find((m) => m.wirkung === 'Wissen bleibt')!.indikator).toMatch(/parallelen Fragen zum selben Inhalt vier Wochen später/)
    expect(quelltext).not.toMatch(/denselben Fragen vier Wochen/)
    expect(AUSBLICK_MESSUNG.map((a) => a.titel)).not.toContain('Saubere Nenner')
    expect(quelltext).not.toMatch(/Schule als Auswahl statt Freitext/)
    expect(WIRKUNGSZIELE.map((z) => z.indikator)).toEqual([
      expect.stringMatching(/Differenz paralleler Fragen vor und nach dem Modul/),
      expect.stringMatching(/bestandener Simulationsmissionen/),
      expect.stringMatching(/Lehrkräften mit aktiver Klasse im Folgejahr/),
    ])
    expect(KIRKPATRICK[0].stand).toContain(`${VEREIN.rueckmeldungen} Rückmeldungen`)
    expect(quelltext).not.toMatch(/312 Rückmeldungen/)
  })
})

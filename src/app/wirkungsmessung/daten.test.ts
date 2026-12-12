import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { VEREIN, KETTEN_TABELLE, KETTE_LEISTUNG, KETTE_WIRKUNG, KIRKPATRICK, QUELLEN_ANLEHNUNG, WIRKUNGSZIELE, AUSBLICK_MESSUNG } from './daten'

const ordner = join(__dirname)
const quelltext = ['daten.ts', 'page.tsx', 'interaktiv.tsx'].map((f) => readFileSync(join(ordner, f), 'utf8')).join('\n')

describe('PROJ-2 Wirkungsmessung', () => {
  it('hat keine Gesamtreichweite mehr und trennt die Lizenzen', () => {
    expect('reichweite' in VEREIN).toBe(false)
    expect(VEREIN.lizenzen).toBe(1387)
    expect(VEREIN.lizenzenNeu).toBe(3300)
    expect(quelltext).not.toMatch(/insgesamt erreicht/)
  })

  it('enthält die gestrichenen Sätze nicht mehr', () => {
    expect(quelltext).not.toMatch(/kein Zuwachs belegt/)
    expect(quelltext).not.toMatch(/bewusst nicht vorgesehen/)
    expect(KIRKPATRICK[0].methode).toMatch(/April 2027/)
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

import { describe, expect, it } from 'vitest'
import { alsText, fachZuLehrkraft } from './auswahl'
import mapping from './mapping.json'
import type { MappingDaten } from './typen'

const hak = (mapping as MappingDaten).schultypen.find((t) => t.schultyp_id === 'hak')!

describe('Auswahl im Lehrplan-Mapping', () => {
  it('verbindet Lehrkräfte nur bei gleichem Fachnamen', () => {
    expect(fachZuLehrkraft('Lehrkräfte für Betriebswirtschaft', hak.stufen)).toBe('Betriebswirtschaft')
    expect(fachZuLehrkraft('Lehrkräfte für Angewandte Mathematik', hak.stufen)).toBe(
      'Angewandte Mathematik (Finanzmathematik)',
    )
    expect(fachZuLehrkraft('Lehrkräfte für Rechnungswesen und Recht', hak.stufen)).toBeNull()
  })

  it('kopiert jede Stelle mit Fundstelle und Link und kennzeichnet Entwürfe', () => {
    const text = alsText(hak, hak.stufen)
    const punkte = hak.stufen.flatMap((s) => s.faecher.flatMap((f) => f.punkte))
    expect(text.match(/^Fundstelle: /gm)).toHaveLength(punkte.length)
    expect(text).toContain(punkte[0].beleg.url)
    const entwuerfe = hak.stufen.flatMap((s) => s.faecher).filter((f) => f.entwurf).length
    expect(text.match(/\(Lehrplanentwurf 2027, noch nicht in Kraft\)$/gm)).toHaveLength(entwuerfe)
  })
})

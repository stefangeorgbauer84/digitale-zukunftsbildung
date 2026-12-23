import { MODUL_BY_SLUG, SIM_BY_KEY, UEBUNG_BY_ID } from './inventar'
import type { Fach, Schultyp, Stufe } from './typen'

export interface AuswahlStufe {
  label: string
  faecher: Fach[]
}

const ohneKlammer = (s: string) => s.replace(/\s*\([^)]*\)/g, '').trim()

/** Fach im Mapping zu „Lehrkräfte für X“. Nur bei gleichem Namen, sonst null (keine geratenen Links). */
export function fachZuLehrkraft(wer: string, stufen: Stufe[]): string | null {
  const gesucht = ohneKlammer(wer.replace(/^Lehrkräfte für /, ''))
  return stufen.flatMap((s) => s.faecher).find((f) => ohneKlammer(f.fach) === gesucht)?.fach ?? null
}

/** Auswahl als reiner Text für Jahresplanung oder Mail: Wortlaut, Fundstelle, Link, passendes Material. */
export function alsText(typ: Schultyp, stufen: AuswahlStufe[]): string {
  const zeilen = [`Finanzbildung im Lehrplan: ${typ.name}`]
  for (const st of stufen) {
    for (const f of st.faecher) {
      zeilen.push('', `${st.label}, ${f.fach}${f.entwurf ? ' (Lehrplanentwurf 2027, noch nicht in Kraft)' : ''}`)
      for (const p of f.punkte) {
        const material = [
          ...p.module.map((m) => `Modul ${MODUL_BY_SLUG.get(m)?.titel ?? m}`),
          ...p.simulationen.map((k) => `Simulation ${SIM_BY_KEY.get(k)?.titel ?? k}`),
          ...p.uebungen.map((u) => `Übungsblatt ${UEBUNG_BY_ID.get(u)?.titel ?? u}`),
        ].join(', ')
        zeilen.push('', p.lehrplanpunkt)
        if (p.zitat) zeilen.push(`Wortlaut: „${p.zitat}“`)
        zeilen.push(`Fundstelle: ${p.fundstelle}`, `Lehrplan: ${p.beleg.url}`)
        if (material) zeilen.push(`Material von Skills-UP!: ${material}`)
      }
    }
  }
  return zeilen.join('\n')
}

// Daten je Schulform für die Unterseiten /lehrplan-mapping/<id> und die Schulseiten /schulen/* (PROJ-5).
// Nur auf dem Server verwenden: mapping.json ist groß, an Client-Komponenten gehen nur die Auszüge.
import rohdaten from './mapping.json'
import plaene from './fahrplan.json'
import { MODUL_BY_SLUG } from './inventar'
import type { Fahrplan, Grad, MappingDaten, Punkt, Schultyp } from './typen'

const daten = rohdaten as MappingDaten
const FAHRPLAN = new Map((plaene as Fahrplan[]).map((p) => [p.schultyp_id, p]))

export const STAND = daten.stand
export const SCHULFORM_IDS = daten.schultypen.map((t) => t.schultyp_id)

/** Schulseite unter /schulen, auf der die Schulform vorkommt (die Mittelschule hat keine). */
export const SCHULSEITE: Record<string, string | undefined> = {
  'ahs-us': 'ahs',
  ahs: 'ahs',
  hak: 'hak',
  has: 'hak',
  htl: 'htl',
  hlw: 'hlw',
  tourismus: 'tourismus',
  bafep: 'bafep',
  pts: 'pts',
  berufsschule: 'berufsschule',
}

export function schultyp(id: string): Schultyp | undefined {
  return daten.schultypen.find((t) => t.schultyp_id === id)
}

export function alleSchultypen(): { id: string; name: string; kurzname: string }[] {
  return daten.schultypen.map((t) => ({ id: t.schultyp_id, name: t.name, kurzname: t.kurzname }))
}

function punkte(t: Schultyp): Punkt[] {
  return t.stufen.flatMap((s) => s.faecher.flatMap((f) => f.punkte))
}

/** Die drei häufigsten Einträge, mit Anzahl. */
function haeufigste(namen: string[]): [string, number][] {
  const z = new Map<string, number>()
  for (const n of namen) z.set(n, (z.get(n) ?? 0) + 1)
  return [...z].sort((a, b) => b[1] - a[1]).slice(0, 3)
}

export interface Kurzfassung extends Fahrplan {
  name: string
  kurzname: string
  gesamt: number
  grad: Record<Exclude<Grad, 'keine'>, number>
  entwurf: number
  faecher: [string, number][]
  module: [string, number][]
}

export function kurzfassung(id: string): Kurzfassung {
  const t = schultyp(id)
  const plan = FAHRPLAN.get(id)
  if (!t || !plan) throw new Error(`Schulform ${id}: Mapping oder Fahrplan fehlt`)
  const alle = punkte(t)
  const grad = { voll: 0, gut: 0, teil: 0 }
  for (const p of alle) if (p.grad !== 'keine') grad[p.grad]++
  return {
    ...plan,
    name: t.name,
    kurzname: t.kurzname,
    gesamt: alle.length,
    grad,
    entwurf: t.stufen.flatMap((s) => s.faecher.filter((f) => f.entwurf).flatMap((f) => f.punkte)).length,
    faecher: haeufigste(
      t.stufen.flatMap((s) =>
        s.faecher.flatMap((f) => f.punkte.map(() => (f.entwurf ? `${f.fach} (Entwurf)` : f.fach))),
      ),
    ),
    module: haeufigste(alle.flatMap((p) => p.module)).map(([slug, n]) => [MODUL_BY_SLUG.get(slug)?.titel ?? slug, n]),
  }
}

/** Mapping mit genau einer Schulform, für die interaktive Ansicht auf der Unterseite. */
export function mappingFuer(id: string): MappingDaten {
  const t = schultyp(id)
  if (!t) throw new Error(`Schulform ${id} fehlt`)
  return { ...daten, schultypen: [t] }
}

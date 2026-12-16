#!/usr/bin/env node
// Übernimmt Kernpunkte, Zielgruppen und Fahrplan je Schulform aus der Recherche (PROJ-5)
// nach src/app/lehrplan-mapping/daten/fahrplan.json. Interne Felder (offen, geprueft) bleiben draußen.
// Aufruf: node scripts/import-lehrplan-fahrplan.mjs <ordner mit fahrplan-<id>.json>

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const quelle = process.argv[2]
if (!quelle) {
  console.error('Aufruf: node scripts/import-lehrplan-fahrplan.mjs <ordner>')
  process.exit(1)
}
const root = new URL('..', import.meta.url).pathname
const daten = join(root, 'src/app/lehrplan-mapping/daten')
const mapping = JSON.parse(readFileSync(join(daten, 'mapping.json'), 'utf8'))
const inventar = readFileSync(join(daten, 'inventar.ts'), 'utf8')

// Titel von Übungsblättern und Simulationen in „…“ setzen, damit sie sich vom Satz abheben.
// Einwortige Simulationstitel (Arbeitnehmerveranlagung) sind auch Fachbegriffe: nur nach „Simulation“.
const titel = (re) => [...inventar.matchAll(re)].map((m) => m[1])
const UEBUNGEN = titel(/id: 'ue-[^']+', titel: '([^']+)'/g)
const SIMS = titel(/key: '[^']+', titel: '([^']+)'/g)
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// Ein Ausdruck, längste Titel zuerst: ein Titel im Titel eines Übungsblatts wird so nicht doppelt gesetzt.
const MUSTER = new RegExp(
  `(?<![„\\w-])(?:${[...UEBUNGEN, ...SIMS]
    .sort((a, b) => b.length - a.length)
    .map((t) => (SIMS.includes(t) && !/[ -]/.test(t) ? `(?<=Simulation(?:en)? )${esc(t)}` : esc(t)))
    .join('|')})(?![“\\w-])`,
  'g',
)
const zitiere = (text) => text.replace(MUSTER, (t) => `„${t}“`)

const plaene = mapping.schultypen.map(({ schultyp_id }) => {
  const roh = JSON.parse(readFileSync(join(quelle, `fahrplan-${schultyp_id}.json`), 'utf8'))
  return {
    schultyp_id,
    kernpunkte: roh.kernpunkte.map(zitiere),
    fuer_wen: roh.fuer_wen.map((w) => ({ ...w, warum: zitiere(w.warum) })),
    fahrplan: roh.fahrplan.map((j) => ({ ...j, gilt: zitiere(j.gilt), empfehlung: zitiere(j.empfehlung) })),
  }
})
writeFileSync(join(daten, 'fahrplan.json'), JSON.stringify(plaene, null, 2) + '\n')
console.log(`fahrplan.json: ${plaene.length} Schulformen`)

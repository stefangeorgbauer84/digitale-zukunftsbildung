#!/usr/bin/env node
// Prüft die Seitendaten des Lehrplanmappings (PROJ-4, Kriterien 2 und 3).
// Aufruf: node scripts/check-lehrplan-daten.mjs [pfad-zu-befunde]
// Mit Befunde-Pfad vergleicht es zusätzlich die Zahl der Punkte je Grad mit den Rohbefunden.

import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const inventar = readFileSync(join(root, 'src/app/lehrplan-mapping/daten/inventar.ts'), 'utf8')
const daten = JSON.parse(readFileSync(join(root, 'src/app/lehrplan-mapping/daten/mapping.json'), 'utf8'))

const ids = (re) => new Set([...inventar.matchAll(re)].map((m) => m[1]))
const MODULE = ids(/slug: '([^']+)'/g)
const SIMS = ids(/key: '([^']+)'/g)
const UEBUNGEN = ids(/id: '(ue-[^']+)'/g)
const GRADE = new Set(['voll', 'gut', 'teil', 'keine'])
const SCHULTYPEN = ['ms', 'ahs-us', 'ahs', 'hak', 'has', 'htl', 'hlw', 'tourismus', 'bafep', 'pts', 'berufsschule']

const fehler = []
const f = (msg) => fehler.push(msg)

if (MODULE.size !== 15) f(`Inventar hat ${MODULE.size} Module statt 15`)
if (SIMS.size !== 18) f(`Inventar hat ${SIMS.size} Simulationen statt 18`)
if (UEBUNGEN.size !== 32) f(`Inventar hat ${UEBUNGEN.size} Übungsblätter statt 32`)

const vorhanden = daten.schultypen.map((t) => t.schultyp_id)
for (const id of SCHULTYPEN) if (!vorhanden.includes(id)) f(`Schultyp ${id} fehlt`)
if (vorhanden.length !== SCHULTYPEN.length) f(`${vorhanden.length} Schultypen statt ${SCHULTYPEN.length}`)

const punktIds = new Set()
const stufenIds = new Set()
const zaehlung = {}
for (const t of daten.schultypen) {
  const z = (zaehlung[t.schultyp_id] = { voll: 0, gut: 0, teil: 0, keine: 0 })
  if (!t.name || !t.beschreibung) f(`${t.schultyp_id}: Name oder Beschreibung leer`)
  if (!t.lehrplaene.length) f(`${t.schultyp_id}: kein Lehrplan`)
  for (const l of t.lehrplaene) if (!/^https:\/\//.test(l.url)) f(`${t.schultyp_id}: Lehrplan ohne https-URL: ${l.titel}`)
  if (!t.stufen.length) f(`${t.schultyp_id}: keine Stufen`)
  for (const e of t.empfehlung) {
    if (!MODULE.has(e.modul)) f(`${t.schultyp_id}: Empfehlung mit unbekanntem Modul ${e.modul}`)
    if (!t.stufen.some((s) => s.id === e.stufe)) f(`${t.schultyp_id}: Empfehlung mit unbekannter Stufe ${e.stufe}`)
  }
  for (const s of t.stufen) {
    if (stufenIds.has(s.id)) f(`Stufen-ID doppelt: ${s.id}`)
    stufenIds.add(s.id)
    if (!(s.schulstufe >= 5 && s.schulstufe <= 13)) f(`${s.id}: Schulstufe ${s.schulstufe} außerhalb 5 bis 13`)
    for (const fach of s.faecher) {
      for (const p of fach.punkte) {
        const wo = `${t.schultyp_id}/${s.id}/${p.id}`
        if (punktIds.has(p.id)) f(`Punkt-ID doppelt: ${p.id}`)
        punktIds.add(p.id)
        if (!GRADE.has(p.grad)) f(`${wo}: Grad „${p.grad}"`)
        else z[p.grad]++
        if (!p.fundstelle) f(`${wo}: Fundstelle leer`)
        if (!p.lehrplanpunkt) f(`${wo}: Lehrplanpunkt leer`)
        for (const m of p.module) if (!MODULE.has(m)) f(`${wo}: Modul ${m} unbekannt`)
        for (const k of p.simulationen) if (!SIMS.has(k)) f(`${wo}: Simulation ${k} unbekannt`)
        for (const u of p.uebungen) if (!UEBUNGEN.has(u)) f(`${wo}: Übungsblatt ${u} unbekannt`)
        if (p.grad !== 'keine' && !p.module.length && !p.simulationen.length && !p.uebungen.length)
          f(`${wo}: Grad ${p.grad} ohne Modul, Simulation oder Übungsblatt`)
      }
    }
  }
}

console.table(zaehlung)

const befunde = process.argv[2]
if (befunde) {
  for (const id of SCHULTYPEN) {
    const datei = join(befunde, `${id}.json`)
    if (!existsSync(datei)) {
      f(`Befund ${datei} fehlt`)
      continue
    }
    const roh = JSON.parse(readFileSync(datei, 'utf8'))
    const z = { voll: 0, gut: 0, teil: 0, keine: 0 }
    for (const s of roh.stufen) for (const fach of s.faecher) for (const p of fach.punkte) z[p.grad] = (z[p.grad] ?? 0) + 1
    for (const g of GRADE) if (z[g] !== zaehlung[id]?.[g]) f(`${id}: ${g} Seite ${zaehlung[id]?.[g]}, Befund ${z[g]}`)
  }
}

if (fehler.length) {
  console.error(`\n${fehler.length} Fehler:\n` + fehler.map((x) => `  ${x}`).join('\n'))
  process.exit(1)
}
console.log(`OK: ${daten.schultypen.length} Schultypen, ${punktIds.size} Lehrplanpunkte`)

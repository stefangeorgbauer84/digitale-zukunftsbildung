#!/usr/bin/env node
// Prüft die Seitendaten des Lehrplanmappings (PROJ-4, Kriterien 2 und 3; PROJ-5, Kriterium 7).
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
const mehrwertTexte = []
for (const t of daten.schultypen) {
  const z = (zaehlung[t.schultyp_id] = { voll: 0, gut: 0, teil: 0, keine: 0 })
  if (!t.name || !t.beschreibung) f(`${t.schultyp_id}: Name oder Beschreibung leer`)
  if (!t.lehrplaene.length) f(`${t.schultyp_id}: kein Lehrplan`)
  for (const l of t.lehrplaene)
    if (!/^https:\/\//.test(l.url)) f(`${t.schultyp_id}: Lehrplan ohne https-URL: ${l.titel}`)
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
        // Nachvollziehbarkeit: jeder Punkt verlinkt die Lehrplanstelle (PDF mit Seite, RIS-HTML mit Textanker).
        if (!/^https:\/\//.test(p.beleg?.url ?? '')) f(`${wo}: Beleg ohne https-Link`)
        else if (/\.pdf(#|$)/i.test(p.beleg.url) && !/#page=\d+$/.test(p.beleg.url)) f(`${wo}: PDF-Beleg ohne Seite`)
        else if (p.zitat && !/\.pdf#/i.test(p.beleg.url) && !p.beleg.url.includes('#:~:text='))
          f(`${wo}: Beleg ohne Textanker`)
        if (!p.beleg?.dokument) f(`${wo}: Beleg ohne Dokumentname`)
        for (const m of p.module) if (!MODULE.has(m)) f(`${wo}: Modul ${m} unbekannt`)
        for (const k of p.simulationen) if (!SIMS.has(k)) f(`${wo}: Simulation ${k} unbekannt`)
        for (const u of p.uebungen) if (!UEBUNGEN.has(u)) f(`${wo}: Übungsblatt ${u} unbekannt`)
        // Die Seite zeigt nur abgedeckte Stellen, jede mit einem Mehrwert-Satz.
        if (p.grad === 'keine') f(`${wo}: nicht abgedeckte Stelle auf der Seite`)
        if (!p.module.length && !p.simulationen.length && !p.uebungen.length)
          f(`${wo}: Grad ${p.grad} ohne Modul, Simulation oder Übungsblatt`)
        if (!p.mehrwert) f(`${wo}: Mehrwert-Satz fehlt`)
        mehrwertTexte.push([wo, p.mehrwert])
      }
    }
  }
}

// Sichtbare Texte ohne Arbeitssprache der Recherche (Zitate, IDs und URLs ausgenommen).
const INTERN =
  /pdftotext|extrahiert|Textauszug|Textdatei|wie oben|laut Inventar|im Inventar|00-inventar|dieses Befunds|ohne Belang|CLAUDE-OUTPUTS|\bRepo\b|src\/|gehalt-einkommen|ratenkauf-bnpl|phishing-finanzbetrug|risiko-krisen|kryptowaehrungen/
const sichtbar = JSON.stringify(daten, (k, v) =>
  ['zitat', 'url', 'id', 'schultyp_id', 'module', 'simulationen', 'uebungen', 'modul', 'stufe'].includes(k)
    ? undefined
    : v,
)
for (const m of sichtbar.matchAll(new RegExp(`.{0,40}(?:${INTERN.source}).{0,40}`, 'g'))) f(`interner Text: …${m[0]}…`)

// Nur was abgedeckt ist: keine Einschränkungen in Mehrwert, Beschreibung, Hinweis und Empfehlung.
const RECHERCHE =
  /nicht (eigens )?ausgewertet|nicht zugeordnet|nicht gemappt|kurz geprüft|Kundmachung geprüft|Gegenbeleg|zum Vergleich|Vorgängerfassung/i
const NEGATIV = /\b(nicht|kein\w*|fehl\w*|Lücke\w*|nur|ergänz\w*|aber|jedoch|allerdings|ohne)\b/i
for (const t of daten.schultypen) {
  mehrwertTexte.push([`${t.schultyp_id}/beschreibung`, t.beschreibung], [`${t.schultyp_id}/hinweis`, t.hinweis])
  for (const e of t.empfehlung) mehrwertTexte.push([`${t.schultyp_id}/empfehlung ${e.modul}`, e.warum])
  // Quellen dürfen den Rechtsstand nennen (noch nicht in Kraft), aber keine Recherche-Vermerke.
  for (const q of [...t.quellen, ...t.lehrplaene]) {
    const m = RECHERCHE.exec(`${q.titel} ${q.fundstelle} ${q.gilt_fuer ?? ''}`)
    if (m) f(`${t.schultyp_id}/quelle ${q.titel}: Recherche-Vermerk „${m[0]}“`)
  }
}
for (const [wo, text] of mehrwertTexte) {
  const m = NEGATIV.exec(text ?? '')
  if (m) f(`${wo}: Einschränkung „${m[0]}“ in: ${text.slice(Math.max(0, m.index - 40), m.index + 40)}`)
}

// PROJ-5: Kernpunkte, Zielgruppen und Fahrplan je Schulform (fahrplan.json).
const SCHULJAHRE = ['2026/27', '2027/28', '2028/29', '2029/30', '2030/31']
const TITEL = [
  ...[...inventar.matchAll(/slug: '([^']+)', titel: '([^']+)'/g)].map((m) => ['module', m[1], m[2]]),
  ...[...inventar.matchAll(/key: '([^']+)', titel: '([^']+)'/g)].map((m) => ['simulationen', m[1], m[2]]),
  ...[...inventar.matchAll(/id: '(ue-[^']+)', titel: '([^']+)'/g)].map((m) => ['uebungen', m[1], m[2]]),
]
const HAUSREGELN = [
  [/[\u2014\u2013\u2192\u2248]/, 'Zeichen — – → ≈'],
  [/innen und \w+|\w+:innen|\w+\*innen|\w+Innen\b/, 'Paarform'],
  [/\bWKO\b|Wirtschaftskammer/i, 'WKO'],
  [/skillsup\.at/i, 'skillsup.at'],
  [/Kryptowährung/i, 'Kryptowährung'],
  [/geschätzt/i, 'geschätzt'],
]
const planDatei = join(root, 'src/app/lehrplan-mapping/daten/fahrplan.json')
const plaene = existsSync(planDatei) ? JSON.parse(readFileSync(planDatei, 'utf8')) : []
if (!plaene.length) f('fahrplan.json fehlt oder ist leer')
for (const id of SCHULTYPEN) {
  const plan = plaene.find((p) => p.schultyp_id === id)
  const t = daten.schultypen.find((x) => x.schultyp_id === id)
  if (!plan || !t) {
    f(`fahrplan ${id}: fehlt`)
    continue
  }
  const zugeordnet = { module: new Set(), simulationen: new Set(), uebungen: new Set() }
  for (const s of t.stufen)
    for (const fach of s.faecher)
      for (const p of fach.punkte)
        for (const art of Object.keys(zugeordnet)) for (const x of p[art]) zugeordnet[art].add(x)
  if (!(plan.kernpunkte?.length >= 3 && plan.kernpunkte.length <= 5))
    f(`fahrplan ${id}: ${plan.kernpunkte?.length} Kernpunkte`)
  if (!(plan.fuer_wen?.length >= 2 && plan.fuer_wen.length <= 4))
    f(`fahrplan ${id}: ${plan.fuer_wen?.length} Zielgruppen`)
  const jahre = (plan.fahrplan ?? []).map((j) => j.schuljahr).join(',')
  if (jahre !== SCHULJAHRE.join(',')) f(`fahrplan ${id}: Schuljahre ${jahre}`)
  for (const j of plan.fahrplan ?? []) {
    if (!/^https:\/\//.test(j.beleg?.url ?? '')) f(`fahrplan ${id}/${j.schuljahr}: Beleg ohne https-Link`)
    if (!j.gilt || !j.empfehlung || !j.beleg?.titel) f(`fahrplan ${id}/${j.schuljahr}: Feld leer`)
  }
  for (const w of plan.fuer_wen ?? [])
    if (!w.wer || !w.wo || !w.alter || !w.warum) f(`fahrplan ${id}: Zielgruppe unvollständig`)
  const positiv = [
    ...plan.kernpunkte.map((x, i) => [`kernpunkt ${i + 1}`, x]),
    ...plan.fuer_wen.map((w) => [`für wen ${w.wer}`, w.warum]),
    ...plan.fahrplan.map((j) => [`empfehlung ${j.schuljahr}`, j.empfehlung]),
  ]
  for (const [wo, text] of positiv) {
    const m = NEGATIV.exec(text)
    if (m) f(`fahrplan ${id}/${wo}: Einschränkung „${m[0]}“ in: ${text.slice(Math.max(0, m.index - 40), m.index + 40)}`)
    for (const [art, key, titel] of TITEL)
      if (text.includes(titel) && !zugeordnet[art].has(key))
        f(`fahrplan ${id}/${wo}: „${titel}“ ist dieser Schulform nicht zugeordnet`)
  }
  const alles = JSON.stringify(plan)
  for (const [re, name] of HAUSREGELN) {
    const m = re.exec(alles)
    if (m) f(`fahrplan ${id}: Hausregel ${name}: …${alles.slice(Math.max(0, m.index - 40), m.index + 40)}…`)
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
    for (const s of roh.stufen)
      for (const fach of s.faecher) for (const p of fach.punkte) z[p.grad] = (z[p.grad] ?? 0) + 1
    for (const g of ['voll', 'gut', 'teil'])
      if (z[g] !== zaehlung[id]?.[g]) f(`${id}: ${g} Seite ${zaehlung[id]?.[g]}, Befund ${z[g]}`)
  }
}

if (fehler.length) {
  console.error(`\n${fehler.length} Fehler:\n` + fehler.map((x) => `  ${x}`).join('\n'))
  process.exit(1)
}
console.log(`OK: ${daten.schultypen.length} Schultypen, ${punktIds.size} Lehrplanpunkte`)

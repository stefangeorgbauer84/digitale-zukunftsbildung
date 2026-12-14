#!/usr/bin/env node
// Liest die Recherche-Befunde (befunde/<id>.json) und schreibt die Seitendaten
// src/app/lehrplan-mapping/daten/mapping.json. Lokale Pfade der Quellen fallen weg,
// sie zeigen auf die Ablage in CLAUDE-OUTPUTS und nicht ins Web.
//
// Aufruf: node scripts/import-lehrplan-befunde.mjs <pfad-zu-befunde> [stand]

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Reiternamen wie in features/PROJ-4-lehrplan-atlas/spec.md.
const REIHENFOLGE = [
  ['ms', 'Mittelschule (4. Klasse)'],
  ['ahs-us', 'AHS-Unterstufe (4. Klasse)'],
  ['ahs', 'AHS-Oberstufe'],
  ['hak', 'HAK'],
  ['has', 'HAS'],
  ['htl', 'HTL'],
  ['hlw', 'HLW und Fachschule für wirtschaftliche Berufe'],
  ['tourismus', 'Tourismusschulen'],
  ['bafep', 'BAfEP und BASOP'],
  ['pts', 'Polytechnische Schule'],
  ['berufsschule', 'Berufsschule'],
]

// Kürzere Stufennamen für Matrixköpfe und Knöpfe; die Erklärung steht im Hinweis des Schultyps.
const STUFEN_LABEL = {
  'bs-1': '1. bis 4. Lehrjahr',
  'pts-9': '9. Schulstufe',
  'hf-1': 'Fachschule 1. Klasse',
  'hf-2': 'Fachschule 2. Klasse',
  'hf-3': 'Fachschule 3. Klasse',
}

// Redaktionelle Hinweise je Schultyp, belegt in befunde/<id>.md und befunde/a24-herkunft.md.
const HINWEIS = {
  'ahs-us':
    'Ab 2027/28 tritt eine neue Fassung des AHS-Lehrplans in Kraft (BGBl. II Nr. 323/2026). Das Mapping folgt dem Lehrplan, der im Schuljahr 2026/27 gilt.',
  ahs: 'Ab 2027/28 tritt eine neue Fassung des AHS-Lehrplans in Kraft (BGBl. II Nr. 323/2026). Das Mapping folgt dem Lehrplan, der im Schuljahr 2026/27 gilt.',
  hak: 'Economic & Financial Literacy ist ein neuer Pflichtgegenstand im Lehrplanentwurf der Handelsakademie (Begutachtung Juli bis August 2026), mit je zwei Wochenstunden im III. und IV. Jahrgang. Er soll ab 1. September 2027 aufsteigend gelten und erreicht den III. Jahrgang damit 2029/30. Seine 25 Kompetenzen sind hier als Vorschau gemappt. Im Schuljahr 2026/27 gilt der Lehrplan 2014.',
  has: 'Der Lehrplanentwurf der Handelsschule (Begutachtung Juli bis August 2026) bündelt Finanzbildung im neuen Pflichtgegenstand Rechnungswesen und Finanzbildung. Dazu kommen der Pflichtgegenstand Betriebswirtschaft und volkswirtschaftliche Grundlagen mit dem Fachbereich Konsum und Gesellschaft und die Projektwerkstatt, in der Deutsch, Englisch, IT Business und Betriebswirtschaft geblockt fächerübergreifende Projekte durchführen. Der Entwurf soll ab 2027/28 in der 1. Klasse gelten und erreicht die 3. Klasse 2029/30. Im Schuljahr 2026/27 gilt der Lehrplan 2014.',
  berufsschule:
    'Die Verteilung der Themen auf die Lehrjahre regeln die Bildungsdirektionen. Die Punkte gelten deshalb als ein Block für alle Lehrjahre. Politische Bildung und Angewandte Wirtschaftslehre stehen in allen 210 geltenden Rahmenlehrplänen.',
}

const ENTWURF = /\s*\(Entwurf[^)]*\)\s*$/

const args = process.argv.slice(2)
// --teilweise: fehlende Befunde überspringen (nur für die Vorschau während der Recherche).
const teilweise = args.includes('--teilweise')
const [dir, stand = new Date().toISOString().slice(0, 10)] = args.filter((a) => !a.startsWith('--'))
if (!dir) {
  console.error('Pfad zu befunde/ fehlt')
  process.exit(1)
}

const text = (s) => (typeof s === 'string' ? s.trim() : '')
const liste = (a) => (Array.isArray(a) ? a.map(text).filter(Boolean) : [])

// Redaktion für die Website: Arbeitssprache der Recherche raus, Modul-Slugs als Titel.
// Zitate bleiben unangetastet (wörtlich aus dem Lehrplan).
const inventar = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), '../src/app/lehrplan-mapping/daten/inventar.ts'),
  'utf8',
)
const MODULTITEL = [...inventar.matchAll(/slug: '([^']+)', titel: '([^']+)'/g)].map((m) => [m[1], m[2]])
const REDAKTION = [
  [/ laut Inventar kein Inhalt/g, ' kein Inhalt'],
  [/ laut Inventar\b/g, ' in Skills-UP!'],
  [/ im Inventar\b/g, ' in Skills-UP!'],
  [/nicht Teil dieses Befunds und nicht ausgewertet/g, 'hier nicht ausgewertet'],
  [/,? und in den Punkten dieses Befunds nicht gemappt/g, ''],
  [/in den Punkten dieses Befunds nicht gemappt/g, ''],
  [/ \(Vergleich, nicht gemappt\)/g, ' (zum Vergleich)'],
  [/ als Textdatei/g, ''],
  [/Skills-UP!\./g, 'Skills-UP!'],
  [/\s*\(gesamte Rechtsvorschrift, HTML und extrahierter Text[^)]*\)/g, ''],
]
const prosa = (s) => {
  let t = text(s)
  for (const [re, neu] of REDAKTION) t = t.replace(re, neu)
  for (const [slug, titel] of MODULTITEL)
    if (slug.includes('-') || slug === 'kryptowaehrungen') t = t.replaceAll(slug, titel)
  return t
}
// Quellen: nur mit Webadresse, je Adresse einmal, ohne Arbeitsdateien (Textauszüge) und ohne Belanglose.
const ARBEITSQUELLE =
  /^Textauszug|pdftotext|ohne Belang|\(Textdatei\)|extrahierter Text der Fassung|^Text der RIS-Fassung \(extrahiert/i
// Arbeitsquellen der Recherche (Vorgängerfassungen, Vergleichs- und Gegenbelege) erscheinen nicht auf der Seite.
const NUR_RECHERCHE =
  /Vorgängerfassung|nur zum Vergleich|zum Vergleich\)|Gegenbeleg|kurz geprüft|Kundmachung geprüft|nicht ausgewertet|nicht zugeordnet/i
const oeffentlich = (q) => !NUR_RECHERCHE.test(`${text(q.titel)} ${text(q.fundstelle)} ${text(q.gilt_fuer)}`)
const oeffentlicheQuellen = (qs) => {
  const gesehen = new Set()
  return qs.filter((q) => {
    const url = text(q.url)
    if (!/^https?:\/\//.test(url) || ARBEITSQUELLE.test(text(q.titel)) || gesehen.has(url)) return false
    gesehen.add(url)
    return true
  })
}

const schultypen = REIHENFOLGE.filter(([id]) => !teilweise || existsSync(join(dir, `${id}.json`))).map(
  ([id, kurzname]) => {
    const roh = JSON.parse(readFileSync(join(dir, `${id}.json`), 'utf8'))
    // Die Seite zeigt nur abgedeckte Stellen, je mit einem Mehrwert-Satz (befunde/mehrwert-<id>.json).
    const mwPfad = join(dir, `mehrwert-${id}.json`)
    const mw = existsSync(mwPfad) ? JSON.parse(readFileSync(mwPfad, 'utf8')) : null
    if (!mw && !teilweise) throw new Error(`mehrwert-${id}.json fehlt`)
    const mehrwert = (p) => {
      const t = text(mw?.punkte?.[p.id])
      if (!t && !teilweise) throw new Error(`${p.id}: Mehrwert-Satz fehlt`)
      return t || prosa(p.begruendung)
    }
    if (roh.schultyp_id !== id) throw new Error(`${id}.json trägt schultyp_id ${roh.schultyp_id}`)
    return {
      schultyp_id: id,
      name: text(roh.name),
      kurzname,
      gruppe: text(roh.gruppe),
      beschreibung: prosa(mw?.beschreibung || roh.beschreibung),
      hinweis: HINWEIS[id] ?? '',
      lehrplaene: (roh.lehrplaene ?? []).filter(oeffentlich).map((l) => ({
        titel: prosa(l.titel),
        fundstelle: prosa(l.fundstelle),
        gilt_fuer: prosa(l.gilt_fuer),
        url: text(l.url),
      })),
      stufen: (roh.stufen ?? [])
        .map((s) => ({
          id: text(s.id),
          label: STUFEN_LABEL[text(s.id)] ?? text(s.label),
          schulstufe: Number(s.schulstufe),
          faecher: (s.faecher ?? [])
            .map((f) => ({
              fach: text(f.fach).replace(ENTWURF, ''),
              entwurf: ENTWURF.test(text(f.fach)),
              punkte: (f.punkte ?? [])
                .filter((p) => text(p.grad) !== 'keine')
                .map((p) => ({
                  id: text(p.id),
                  lehrplanpunkt: prosa(p.lehrplanpunkt),
                  zitat: text(p.zitat),
                  fundstelle: text(p.fundstelle),
                  grad: text(p.grad),
                  module: liste(p.module),
                  simulationen: liste(p.simulationen),
                  uebungen: liste(p.uebungen),
                  mehrwert: prosa(mehrwert(p)),
                  beleg: {
                    dokument: prosa(p.beleg?.dokument).replace(/\s*\((?:Textdatei|HTML)\)$/, ''),
                    url: text(p.beleg?.url),
                    ...(Number.isInteger(p.beleg?.seite) ? { seite: p.beleg.seite } : {}),
                  },
                })),
            }))
            .filter((f) => f.punkte.length),
        }))
        .filter((s) => s.faecher.length),
      empfehlung: (roh.empfehlung ?? []).map((e) => ({
        modul: text(e.modul),
        stufe: text(e.stufe),
        warum: prosa(e.warum),
      })),
      // Nur öffentliche Quellen mit Webadresse; Rechercheannahmen bleiben in den Befunden (interne Notizen).
      quellen: oeffentlicheQuellen((roh.quellen ?? []).filter(oeffentlich)).map((q) => ({
        titel: prosa(q.titel),
        fundstelle: prosa(q.fundstelle).replace(/^wie oben$/, ''),
        url: text(q.url),
        abgerufen: text(q.abgerufen),
      })),
    }
  },
)

const ziel = new URL('../src/app/lehrplan-mapping/daten/mapping.json', import.meta.url)
writeFileSync(ziel, JSON.stringify({ stand, schultypen }, null, 1) + '\n')
const punkte = schultypen.flatMap((t) => t.stufen.flatMap((s) => s.faecher.flatMap((f) => f.punkte)))
console.log(`${schultypen.length} Schultypen, ${punkte.length} Lehrplanpunkte geschrieben nach ${ziel.pathname}`)

'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import {
  MODULE,
  MODUL_BY_SLUG,
  SIMULATIONEN,
  SIM_BY_KEY,
  UEBUNGEN,
  UEBUNG_BY_ID,
  WELTEN,
  type Welt,
} from './daten/inventar'
import { alsText } from './daten/auswahl'
import {
  GRAD_RANG,
  GRAD_TEXT,
  type Grad,
  type MappingDaten,
  type Punkt,
  type Schultyp,
  type Stufe,
} from './daten/typen'

// Eine Farbe, vier Helligkeiten: die Stärke der Abdeckung ist eine Rangfolge, keine Kategorie.
// Zeichen und Zahl tragen dieselbe Information, Farbe allein entscheidet nie.
const FARBE: Record<Grad, { bg: string; text: string; rand: string }> = {
  voll: { bg: '#4a2d8a', text: '#ffffff', rand: '#4a2d8a' },
  gut: { bg: '#9b84d6', text: '#1a1040', rand: '#9b84d6' },
  teil: { bg: '#e3dbf4', text: '#1a1040', rand: '#cbbfe8' },
  keine: { bg: '#ffffff', text: '#5f5a73', rand: '#cfc8e0' },
}

const GRUPPEN: { titel: string; ids: string[] }[] = [
  { titel: 'Sekundarstufe I, 4. Klasse', ids: ['ms', 'ahs-us'] },
  { titel: 'Allgemeinbildende höhere Schule', ids: ['ahs'] },
  { titel: 'Berufsbildende mittlere und höhere Schulen', ids: ['hak', 'has', 'htl', 'hlw', 'tourismus', 'bafep'] },
  { titel: 'Übergang und Lehre', ids: ['pts', 'berufsschule'] },
]

const START = 'hak'

const AUSWAHL =
  'mt-1 block w-full min-w-0 rounded-xl border border-[#9b84d6] bg-white px-3 py-2.5 font-body text-base font-600 text-gray-900'

// Einstieg je Schulform: Stufen und Material aus den stärksten Feldern der Stufen-Matrix.
const EINSTIEG: Record<string, string> = {
  ms: 'In der 4. Klasse mit dem Konsumfallen-Parcours und dem Übungsblatt „Dark Patterns aufdecken“. Danach passen das Phishing-Postfach und der Finfluencer-Check.',
  'ahs-us':
    'In der 4. Klasse mit dem Konsumfallen-Parcours und dem Übungsblatt „Dark Patterns aufdecken“. Danach passen das Phishing-Postfach und der Finfluencer-Check.',
  ahs: 'In der 5. Klasse mit dem Konsumfallen-Parcours und dem Modul Finanzplanung, in der 6. Klasse mit dem Spar-Rechner, in der 7. und 8. Klasse mit dem Aktienmarkt-Langläufer und dem Modul Investieren.',
  hak: 'Im II. Jahrgang mit den Modulen Gehalt & Einkommen und Steuern, im III. Jahrgang mit der Gehaltsverhandlung, der Arbeitnehmerveranlagung, der Bank-Simulation und dem Modul Finanzplanung, im IV. Jahrgang mit Investieren, Schulden und Altersvorsorge.',
  has: 'In der 1. Klasse mit dem Konsumfallen-Parcours und dem Spar-Rechner, in der 2. Klasse mit der Kredit-Falle, in der 3. Klasse mit der Gehaltsverhandlung und der Arbeitnehmerveranlagung.',
  htl: 'Im IV. Jahrgang mit dem Auto-Kauf-Kalkulator und dem Konsumfallen-Parcours, im V. Jahrgang mit der Gehaltsverhandlung für den Berufseinstieg.',
  hlw: 'In der Fachschule ab der 2. Klasse mit dem Konsumfallen-Parcours und der Kredit-Falle, in der HLW im IV. Jahrgang mit dem Aktienmarkt-Langläufer und dem Versicherungs-Entscheider.',
  tourismus:
    'Im II. Jahrgang mit der Gehaltsverhandlung, im III. Jahrgang mit dem Spar-Rechner und dem Versicherungs-Entscheider, in der Fachschule in der 3. Klasse mit der Kredit-Falle.',
  bafep:
    'Im I. Jahrgang mit dem Konsumfallen-Parcours und dem Übungsblatt „Was kostet der Laptop wirklich?“, im III. Jahrgang mit der Gehaltsverhandlung und der Arbeitnehmerveranlagung.',
  pts: 'Mit dem Übungsblatt „Was kostet der Laptop wirklich?“ zum Ratenkauf, der Bank-Simulation und dem Blatt „Zehn Fragen, bevor du ein Konto eröffnest“, dazu „Erste eigene Wohnung“ für den eigenen Haushaltsplan.',
  berufsschule:
    'Im 1. Lehrjahr mit dem Übungsblatt „Die erste Lohnabrechnung lesen“, der Gehaltsverhandlung und der Arbeitnehmerveranlagung, dazu der Auto-Kauf-Kalkulator für die ersten großen Ausgaben.',
}

// Eine Stelle zählt in der Spalte der Module, die bei ihr stehen. Simulationen oder Blätter eines
// anderen Moduls färben die Spalte nicht mit (sonst stand Bankkonten wegen der Bank-Simulation auf ●).
// Nur Stellen ohne Modulangabe ordnen wir über ihr Material zu.
function trifftModul(p: Punkt, slug: string): boolean {
  if (p.module.length) return p.module.includes(slug)
  return (
    p.simulationen.some((k) => SIM_BY_KEY.get(k)?.modul === slug) ||
    p.uebungen.some((u) => UEBUNG_BY_ID.get(u)?.modul === slug)
  )
}

function punkteVon(stufe: Stufe): Punkt[] {
  return stufe.faecher.flatMap((f) => f.punkte)
}

interface Zelle {
  grad: Grad | null
  anzahl: number
}

function zelle(punkte: Punkt[], slug: string): Zelle {
  let grad: Grad | null = null
  let anzahl = 0
  for (const p of punkte) {
    if (p.grad === 'keine' || !trifftModul(p, slug)) continue
    anzahl++
    if (!grad || GRAD_RANG[p.grad] > GRAD_RANG[grad]) grad = p.grad
  }
  return { grad, anzahl }
}

function zaehle(punkte: Punkt[]): Record<Grad, number> {
  const z: Record<Grad, number> = { voll: 0, gut: 0, teil: 0, keine: 0 }
  for (const p of punkte) z[p.grad]++
  return z
}

const stellen = (n: number) => (n === 1 ? '1 Stelle' : `${n} Stellen`)

function zellText(z: Zelle): string {
  if (!z.grad) return 'keine Zuordnung'
  return `${stellen(z.anzahl)} im Lehrplan, an der stärksten: Skills-UP! ${GRAD_TEXT[z.grad].klar}`
}

function Extern() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

function Zeichen({ grad }: { grad: Grad }) {
  return (
    <span aria-hidden="true" className="inline-block w-4 text-center">
      {GRAD_TEXT[grad].zeichen}
    </span>
  )
}

function Kaestchen({ grad, children }: { grad: Grad; children?: ReactNode }) {
  const f = FARBE[grad]
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-7 min-w-[2.75rem] shrink-0 items-center justify-center gap-1 rounded-md px-1.5 text-sm font-700"
      style={{ background: f.bg, color: f.text, border: `1px solid ${f.rand}` }}
    >
      <Zeichen grad={grad} />
      {children}
    </span>
  )
}

function Legende() {
  return (
    <dl className="grid gap-3 font-body text-sm text-gray-700" aria-label="Was Farbe und Zeichen bedeuten">
      {(['voll', 'gut', 'teil'] as Grad[]).map((g) => (
        <div key={g} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
          <dt className="contents">
            <Kaestchen grad={g} />
          </dt>
          <dd>
            <strong className="font-800 text-gray-900">{GRAD_TEXT[g].klar}</strong>: {GRAD_TEXT[g].lang}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Liest ein Beispielfeld in ganzen Sätzen vor, damit die Zahl in den Feldern klar ist. */
function FeldErklaerung({ typ, modul, z }: { typ: Schultyp; modul: string; z: Zelle }) {
  const m = MODUL_BY_SLUG.get(modul)
  if (!z.grad || !m) return null
  return (
    <div className="font-body text-gray-800">
      <div className="flex items-start gap-4">
        <Kaestchen grad={z.grad}>
          <span>{z.anzahl}</span>
        </Kaestchen>
        <p>
          Das Feld <strong className="font-800">{typ.kurzname}</strong> und{' '}
          <strong className="font-800">{m.titel}</strong> zeigt {GRAD_TEXT[z.grad].zeichen} {z.anzahl}. Das heißt:{' '}
          {stellen(z.anzahl)} im Lehrplan passen zu diesem Modul, und an der besten davon gilt: Skills-UP!{' '}
          {GRAD_TEXT[z.grad].klar}.
        </p>
      </div>
      <p className="mt-3 text-sm text-gray-700">
        Gezählt werden Sätze im Lehrplan, also Lehrplanstellen, nicht Schulen oder Klassen. Passt eine Stelle zu
        mehreren Modulen, zählt sie in jeder dieser Spalten.
      </p>
    </div>
  )
}

function ZellKnopf({
  z,
  beschriftung,
  aktiv,
  onClick,
}: {
  z: Zelle
  beschriftung: string
  aktiv: boolean
  onClick: () => void
}) {
  if (!z.grad) {
    return (
      <span
        className="block h-9 rounded-md border border-dashed"
        style={{ borderColor: '#e4e0ee' }}
        aria-hidden="true"
      />
    )
  }
  const f = FARBE[z.grad]
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={aktiv}
      aria-label={`${beschriftung}: ${zellText(z)}`}
      title={`${beschriftung}: ${zellText(z)}`}
      className="flex h-9 w-full items-center justify-center gap-1 rounded-md text-sm font-700 transition-transform hover:scale-[1.06] focus-visible:scale-[1.06]"
      style={{
        background: f.bg,
        color: f.text,
        border: `1px solid ${f.rand}`,
        boxShadow: aktiv ? '0 0 0 2px #ffffff, 0 0 0 4px #1a1040' : undefined,
      }}
    >
      <Zeichen grad={z.grad} />
      <span>{z.anzahl}</span>
    </button>
  )
}

function ohneEntwurf(t: Schultyp): Schultyp {
  return { ...t, stufen: t.stufen.map((s) => ({ ...s, faecher: s.faecher.filter((f) => !f.entwurf) })) }
}

// Stufenwahl "alle": alle Stufen eines Schultyps untereinander (Standard, steht so auch ohne JavaScript im HTML).
const ALLE = '__alle'

function passendeStellen(t: Schultyp, stufe: string, modul: string | null, fach: string | null): Punkt[] {
  return t.stufen
    .filter((x) => stufe === ALLE || x.id === stufe)
    .flatMap((x) => x.faecher)
    .filter((x) => !fach || x.fach === fach)
    .flatMap((x) => x.punkte)
    .filter((p) => !modul || trifftModul(p, modul))
}

function hatEntwurf(t: Schultyp): boolean {
  return t.stufen.some((s) => s.faecher.some((f) => f.entwurf))
}

function EntwurfSchalter({ id, an, setAn }: { id: string; an: boolean; setAn: (v: boolean) => void }) {
  return (
    <label
      htmlFor={id}
      className="inline-flex cursor-pointer items-center gap-2 font-body text-sm font-700 text-gray-800"
    >
      <input
        id={id}
        type="checkbox"
        checked={an}
        onChange={(e) => setAn(e.target.checked)}
        className="h-4 w-4 accent-[#4a2d8a]"
      />
      Lehrplanentwürfe 2027 für HAK und HAS einbeziehen
    </label>
  )
}

// einzeln: Unterseite /lehrplan-mapping/<id> mit genau einer Schulform in daten (PROJ-5). Ohne Gesamtübersicht
// und Reiter; Name, Zahlen, Einstieg und Quellen stehen dort im Seitenkopf und am Seitenende.
export default function LehrplanAtlas({ daten, einzeln = false }: { daten: MappingDaten; einzeln?: boolean }) {
  const alle = daten.schultypen
  const [mitEntwurf, setMitEntwurf] = useState(true)
  const typen = useMemo(() => (mitEntwurf ? alle : alle.map(ohneEntwurf)), [alle, mitEntwurf])
  const typById = useMemo(() => new Map(typen.map((t) => [t.schultyp_id, t])), [typen])
  const stammById = useMemo(() => new Map(alle.map((t) => [t.schultyp_id, t])), [alle])

  const [typId, setTypId] = useState(einzeln ? alle[0].schultyp_id : START)
  const typ = typById.get(typId) ?? typen[0]
  const [stufeId, setStufeId] = useState<string>(ALLE)
  const [filter, setFilter] = useState<string | null>(null)
  const [fach, setFach] = useState<string | null>(null)
  const [kopiert, setKopiert] = useState<'ja' | 'nein' | null>(null)
  const detailRef = useRef<HTMLDivElement>(null)
  const listeRef = useRef<HTMLDivElement>(null)
  // sofort: beim Öffnen einer Adresse mit Auswahl, sonst fährt die Seite sichtbar über alle Abschnitte.
  const springe = (ref: RefObject<HTMLElement | null>, sofort = false) =>
    window.setTimeout(() => {
      const ruhig = sofort || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ref.current?.scrollIntoView({ behavior: ruhig ? 'instant' : 'smooth', block: 'start' })
    }, 60)

  // Tiefe Links wie /lehrplan-mapping#hak öffnen den passenden Reiter.
  useEffect(() => {
    const lesen = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      const t = stammById.get(id)
      if (t) {
        setTypId(id)
        setStufeId(ALLE)
        setFilter(null)
        setFach(null)
        springe(detailRef)
      }
    }
    lesen()
    // Links wie <a href="#hak"> im Seitenkopf: auch springen, wenn der Hash schon gesetzt ist.
    const klick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]')
      const id = a?.getAttribute('href')?.slice(1)
      if (!id || !stammById.has(id) || window.location.hash !== `#${id}`) return
      e.preventDefault()
      lesen()
    }
    window.addEventListener('hashchange', lesen)
    document.addEventListener('click', klick)
    return () => {
      window.removeEventListener('hashchange', lesen)
      document.removeEventListener('click', klick)
    }
  }, [stammById])

  // Unterseiten: Auswahl steht in der Adresse (?stufe=…&fach=…&modul=…), damit man sie weitergeben kann.
  useEffect(() => {
    if (!einzeln) return
    const q = new URLSearchParams(window.location.search)
    const t = alle[0]
    const s = t.stufen.find((x) => x.id === q.get('stufe'))
    const f = t.stufen.flatMap((x) => x.faecher).find((x) => x.fach === q.get('fach'))
    const m = MODUL_BY_SLUG.get(q.get('modul') ?? '')
    if (!s && !f && !m) return
    if (!passendeStellen(t, s?.id ?? ALLE, m?.slug ?? null, f?.fach ?? null).length) return
    setStufeId(s?.id ?? ALLE)
    setFach(f?.fach ?? null)
    setFilter(m?.slug ?? null)
    springe(listeRef, true)
  }, [alle, einzeln])

  const passend = (s: string, m: string | null, f: string | null) => passendeStellen(typ, s, m, f)

  /** Entwürfe ein- oder ausblenden. Bleibt von der Auswahl dann nichts übrig, wird sie aufgehoben. */
  function schalteEntwurf(an: boolean) {
    setMitEntwurf(an)
    const voll = stammById.get(typ.schultyp_id) ?? typ
    if (!passendeStellen(an ? voll : ohneEntwurf(voll), stufe?.id ?? ALLE, filter, fach).length)
      waehle({ stufe: ALLE, modul: null, fach: null })
  }

  /** Auswahl setzen. Passt die Kombination zu keiner Stelle, bleibt nur das eben Gewählte stehen. */
  function waehle(neu: { stufe?: string; modul?: string | null; fach?: string | null }) {
    let a = { stufe: stufe?.id ?? ALLE, modul: filter, fach, ...neu }
    if (!passend(a.stufe, a.modul, a.fach).length) a = { stufe: ALLE, modul: null, fach: null, ...neu }
    setStufeId(a.stufe)
    setFilter(a.modul)
    setFach(a.fach)
    setKopiert(null)
    if (einzeln) {
      const q = new URLSearchParams()
      if (a.stufe !== ALLE) q.set('stufe', a.stufe)
      if (a.fach) q.set('fach', a.fach)
      if (a.modul) q.set('modul', a.modul)
      window.history.replaceState(null, '', window.location.pathname + (q.toString() && `?${q}`))
    }
  }

  function waehleTyp(id: string, opts?: { modul?: string | null; scrollen?: boolean }) {
    const t = typById.get(id)
    if (!t) return
    setTypId(id)
    // Alle Stufen zeigen, damit die Liste genau die Stellen enthält, die das Feld der Übersicht zählt.
    setStufeId(ALLE)
    setFilter(opts?.modul ?? null)
    setFach(null)
    setKopiert(null)
    window.history.replaceState(null, '', `#${id}`)
    if (opts?.scrollen) springe(opts.modul ? listeRef : detailRef)
  }

  const stufe = stufeId === ALLE ? null : (typ.stufen.find((s) => s.id === stufeId) ?? null)
  const allePunkte = typ.stufen.flatMap(punkteVon)
  const zahl = zaehle(allePunkte)
  const mitMaterial = zahl.voll + zahl.gut + zahl.teil
  const stamm = stammById.get(typ.schultyp_id) ?? typ
  const entwurfPunkte = stamm.stufen.flatMap((s) => s.faecher.filter((f) => f.entwurf).flatMap((f) => f.punkte)).length

  const sichtbar = (stufe ? [stufe] : typ.stufen)
    .map((st) => ({
      id: st.id,
      label: st.label,
      faecher: st.faecher
        .filter((f) => !fach || f.fach === fach)
        .map((f) => ({
          fach: f.fach,
          entwurf: f.entwurf,
          punkte: f.punkte.filter((p) => (!filter ? true : trifftModul(p, filter))),
        }))
        .filter((f) => f.punkte.length),
    }))
    .filter((st) => st.faecher.length)
  const mehrereStufen = sichtbar.length > 1 || (!stufe && typ.stufen.length > 1)
  const FachTitel = mehrereStufen ? 'h5' : 'h4'

  const anzahl = sichtbar.flatMap((st) => st.faecher.flatMap((f) => f.punkte)).length
  const anzahlEntwurf = sichtbar.flatMap((st) => st.faecher.filter((f) => f.entwurf).flatMap((f) => f.punkte)).length
  const gewaehlt = Boolean(stufe || filter || fach)
  // Auswahllisten zeigen nur, was mit der übrigen Auswahl Stellen hat, mit deren Zahl.
  const faecher = [...new Set(typ.stufen.flatMap((s) => s.faecher.map((f) => f.fach)))]
    .map((f) => ({
      wert: f,
      n: passend(stufe?.id ?? ALLE, filter, f).length,
      entwurf: typ.stufen.flatMap((s) => s.faecher).every((x) => x.fach !== f || x.entwurf),
    }))
    .filter((f) => f.n || f.wert === fach)
  const modulWahl = MODULE.map((m) => ({ wert: m.slug, titel: m.titel, n: passend(stufe?.id ?? ALLE, m.slug, fach).length })).filter(
    (m) => m.n || m.wert === filter,
  )
  // Ohne Auswahl ist das Fach mit den stärksten Stellen offen, sonst wird die Seite am Handy 50 Bildschirme lang.
  const staerkstes = sichtbar
    .flatMap((st) => st.faecher.map((f) => ({ id: `${st.id}-${f.fach}`, entwurf: f.entwurf, z: zaehle(f.punkte) })))
    .sort((a, b) => Number(a.entwurf) - Number(b.entwurf) || b.z.voll - a.z.voll || b.z.gut - a.z.gut)[0]?.id

  async function kopiere() {
    try {
      await navigator.clipboard.writeText(alsText(typ, sichtbar))
      setKopiert('ja')
    } catch {
      setKopiert('nein')
    }
  }

  const filterModul = filter ? (MODUL_BY_SLUG.get(filter) ?? null) : null

  // Lesebeispiel für die Übersicht: HAK und Bankkonten, sonst das stärkste Feld der HAK.
  const beispiel = useMemo(() => {
    const t = typen.find((x) => x.schultyp_id === START) ?? typen[0]
    const punkte = t.stufen.flatMap(punkteVon)
    const wahl = ['bankkonten', ...MODULE.map((m) => m.slug)].find((slug) => zelle(punkte, slug).grad) ?? 'bankkonten'
    return { typ: t, modul: wahl, z: zelle(punkte, wahl) }
  }, [typen])

  return (
    <>
      {/* Gesamtbild: alle Schultypen gegen alle Module */}
      {!einzeln && (
        <section aria-labelledby="ueberblick-titel" className="px-6 pb-16">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <h2
                id="ueberblick-titel"
                className="font-heading text-2xl font-bold md:text-3xl"
                style={{ color: '#1a1040' }}
              >
                Alle Schultypen auf einen Blick
              </h2>
              <p className="mt-2 font-body text-lg text-gray-700">
                Jede Zeile ist eine Schulform, jede Spalte eines der {MODULE.length} Skills-UP!-Module. Die Zahl im Feld
                zählt die Stellen im Lehrplan, zu denen das Modul passt. Die Farbe zeigt, wie gut es an der besten
                dieser Stellen passt. Ein Klick auf ein Feld springt zu den Stellen im Wortlaut.
              </p>
            </div>
            <div className="mb-6 mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <Legende />
                <div className="mt-4">
                  <EntwurfSchalter id="entwurf-ueberblick" an={mitEntwurf} setAn={schalteEntwurf} />
                </div>
              </div>
              <details className="font-body">
                <summary className="cursor-pointer font-heading text-lg font-bold" style={{ color: '#4a2d8a' }}>
                  Ein Feld an einem Beispiel erklärt
                </summary>
                <div className="mt-3">
                  <FeldErklaerung typ={beispiel.typ} modul={beispiel.modul} z={beispiel.z} />
                </div>
              </details>
            </div>
            <p className="mb-2 font-body text-sm text-gray-600 md:hidden">
              Wischen Sie in der Tabelle seitlich, um alle {MODULE.length} Module zu sehen.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
              <table className="w-full min-w-[900px] border-separate border-spacing-1 p-2 text-left font-body">
                <caption className="sr-only">
                  Abdeckung der 15 Skills-UP!-Module je Schultyp, stärkster Grad und Zahl der Lehrplanpunkte
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="sticky left-0 z-10 w-36 bg-white px-2 pb-2 align-bottom text-sm font-700 text-gray-700">
                      Schultyp
                    </th>
                    {MODULE.map((m) => (
                      <th key={m.slug} scope="col" className="px-0.5 pb-2 align-bottom">
                        <span className="block h-36 text-xs font-600 leading-tight text-gray-700 [writing-mode:vertical-rl] rotate-180">
                          {m.titel}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {typen.map((t) => {
                    const punkte = t.stufen.flatMap(punkteVon)
                    return (
                      <tr key={t.schultyp_id}>
                        <th scope="row" className="sticky left-0 z-10 bg-white px-2 text-sm">
                          <button
                            type="button"
                            onClick={() => waehleTyp(t.schultyp_id, { scrollen: true })}
                            className="text-left font-heading font-700 leading-tight underline-offset-2 hover:underline"
                            style={{ color: t.schultyp_id === typId ? '#4a2d8a' : '#1a1040' }}
                            title={t.name}
                          >
                            {t.kurzname}
                          </button>
                          {mitEntwurf && hatEntwurf(stammById.get(t.schultyp_id) ?? t) && (
                            <span className="block font-body text-xs font-600 text-gray-600">inkl. Entwurf 2027</span>
                          )}
                        </th>
                        {MODULE.map((m) => (
                          <td key={m.slug} className="w-12 p-0">
                            <ZellKnopf
                              z={zelle(punkte, m.slug)}
                              beschriftung={`${t.kurzname}, ${m.titel}`}
                              aktiv={t.schultyp_id === typId && filter === m.slug}
                              onClick={() => waehleTyp(t.schultyp_id, { modul: m.slug, scrollen: true })}
                            />
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Ein Schultyp im Detail */}
      <section
        ref={detailRef}
        aria-labelledby="schultyp-titel"
        className="scroll-mt-20 border-t border-gray-200 bg-white px-6 py-16"
      >
        <div className="mx-auto max-w-7xl">
          {!einzeln && (
            <nav aria-label="Schultyp wählen" className="mb-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {GRUPPEN.map((g) => (
                <div key={g.titel} className="min-w-0">
                  <p className="mb-2 font-body text-sm font-700 text-gray-600">{g.titel}</p>
                  <ul className="flex flex-wrap gap-2">
                    {g.ids.map((id) => {
                      const t = typById.get(id)
                      if (!t) return null
                      const aktiv = id === typId
                      return (
                        <li key={id}>
                          <button
                            type="button"
                            aria-pressed={aktiv}
                            onClick={() => waehleTyp(id)}
                            className="rounded-2xl border px-3.5 py-1.5 text-left font-body text-sm font-700 leading-snug transition-colors"
                            style={
                              aktiv
                                ? { background: '#4a2d8a', borderColor: '#4a2d8a', color: '#ffffff' }
                                : { background: '#ffffff', borderColor: '#d9d3ea', color: '#1a1040' }
                            }
                          >
                            {t.kurzname}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          )}

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Steckbrief */}
            <div className="min-w-0">
              {einzeln ? (
                <>
                  <h2
                    id="schultyp-titel"
                    className="scroll-mt-24 font-heading text-3xl font-bold leading-tight"
                    style={{ color: '#1a1040' }}
                  >
                    Alle Stellen im Lehrplan
                  </h2>
                  <p className="mt-3 font-body text-gray-700">
                    Jede Stelle mit Wortlaut, Fundstelle und Link zum Lehrplan. Die Tabelle zeigt, welches Modul in
                    welcher Stufe passt; ein Klick filtert die Liste darunter.
                  </p>
                  <div className="mt-4">
                    <Legende />
                  </div>
                </>
              ) : (
                <>
                  <h2
                    id="schultyp-titel"
                    className="scroll-mt-24 font-heading text-3xl font-bold leading-tight"
                    style={{ color: '#1a1040' }}
                  >
                    {typ.name}
                  </h2>
                  <p className="mt-3 font-body text-lg leading-relaxed text-gray-700">{typ.beschreibung}</p>
                  <p className="mt-4 font-body text-gray-700">
                    Im Lehrplan {typ.kurzname} setzt Skills-UP! an{' '}
                    <strong className="font-800" style={{ color: '#4a2d8a' }}>
                      {stellen(allePunkte.length)}
                    </strong>{' '}
                    an.{' '}
                    {[
                      zahl.voll && `An ${stellen(zahl.voll)} deckt Skills-UP! das Thema ab.`,
                      zahl.gut && `An ${stellen(zahl.gut)} deckt es den Kern ab.`,
                      zahl.teil && `An ${stellen(zahl.teil)} liefert es einen Einstieg.`,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    {mitEntwurf &&
                      entwurfPunkte > 0 &&
                      ` ${entwurfPunkte} der Stellen stammen aus dem Lehrplanentwurf 2027.`}
                  </p>
                  <div className="mt-3 flex h-3 w-full gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
                    {(['voll', 'gut', 'teil'] as Grad[]).map((g) =>
                      zahl[g] ? (
                        <span
                          key={g}
                          style={{ flexGrow: zahl[g], background: FARBE[g].bg, border: `1px solid ${FARBE[g].rand}` }}
                        />
                      ) : null,
                    )}
                  </div>

                  <Link
                    href={`/lehrplan-mapping/${typ.schultyp_id}`}
                    className="mt-4 inline-block font-body font-700 underline decoration-2 underline-offset-4"
                    style={{ color: '#4a2d8a', textDecorationColor: '#cbbde9' }}
                  >
                    Eigene Seite für {typ.kurzname}: Zielgruppen und Fahrplan bis 2030/31
                  </Link>

                  {EINSTIEG[typ.schultyp_id] && (
                    <div className="mt-8">
                      <h3 className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
                        So starten Sie
                      </h3>
                      <p className="mt-2 font-body text-gray-800">{EINSTIEG[typ.schultyp_id]}</p>
                      <a
                        href="/demo-anfragen"
                        className="mt-3 inline-block font-body font-800 underline underline-offset-2"
                        style={{ color: '#1E6B5B' }}
                      >
                        Testzugang für Ihre Klasse anfragen
                      </a>
                    </div>
                  )}
                </>
              )}

              {typ.hinweis && (
                <div className="mt-5 border-l-4 py-1 pl-4 font-body text-gray-800" style={{ borderColor: '#9b84d6' }}>
                  <p>{typ.hinweis}</p>
                  {hatEntwurf(stamm) && (
                    <div className="mt-3">
                      <EntwurfSchalter id="entwurf-steckbrief" an={mitEntwurf} setAn={schalteEntwurf} />
                    </div>
                  )}
                </div>
              )}

              {typ.empfehlung.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
                    Am stärksten passen
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {typ.empfehlung
                      .filter((e) => typ.stufen.some((x) => x.id === e.stufe && zelle(punkteVon(x), e.modul).grad))
                      .map((e) => {
                        const m = MODUL_BY_SLUG.get(e.modul)
                        const s = typ.stufen.find((x) => x.id === e.stufe)
                        return (
                          <li
                            key={`${e.modul}-${e.stufe}`}
                            className="border-l-4 pl-4"
                            style={{ borderColor: '#2A8A76' }}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                waehle({ stufe: e.stufe, modul: e.modul, fach: null })
                                springe(listeRef)
                              }}
                              className="text-left font-body font-800 underline-offset-2 hover:underline"
                              style={{ color: '#1E6B5B' }}
                            >
                              {m?.titel}
                              {s ? `, ${s.label}` : ''}
                            </button>
                            <p className="font-body text-sm text-gray-700">{e.warum}</p>
                          </li>
                        )
                      })}
                  </ul>
                </div>
              )}

              {!einzeln && (
                <div className="mt-8">
                  <h3 className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
                    Grundlage
                  </h3>
                  <ul className="mt-3 space-y-3 font-body text-sm text-gray-700 [overflow-wrap:anywhere]">
                    {typ.lehrplaene.map((l) => (
                      <li key={`${l.url}-${l.titel}`}>
                        {l.url ? (
                          <a
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-700 underline underline-offset-2"
                            style={{ color: '#4a2d8a' }}
                          >
                            {l.titel}
                          </a>
                        ) : (
                          <span className="font-700 text-gray-900">{l.titel}</span>
                        )}
                        <span className="block">{l.fundstelle}</span>
                        {l.gilt_fuer && <span className="block text-gray-600">{l.gilt_fuer}</span>}
                      </li>
                    ))}
                  </ul>
                  {typ.quellen.length > 0 && (
                    <details className="mt-4 font-body text-sm text-gray-700">
                      <summary className="cursor-pointer font-700" style={{ color: '#4a2d8a' }}>
                        Alle {typ.quellen.length} Quellen für {typ.kurzname}
                      </summary>
                      <ul className="mt-2 space-y-2 [overflow-wrap:anywhere]">
                        {typ.quellen.map((q) => (
                          <li key={`${q.url}-${q.titel}`}>
                            <a
                              href={q.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-words font-700 underline underline-offset-2"
                              style={{ color: '#4a2d8a' }}
                            >
                              {q.titel}
                            </a>
                            {q.fundstelle && <span className="block">{q.fundstelle}</span>}
                            {q.abgerufen && <span className="block text-gray-600">abgerufen {q.abgerufen}</span>}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              )}
            </div>

            {/* Matrix Modul gegen Stufe */}
            <div className="min-w-0">
              <h3 className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
                Welches Modul in welcher Stufe
              </h3>
              <p className="mt-1 font-body text-sm text-gray-700">
                Zeilen sind die Module, Spalten die Schulstufen. Die Zahl sagt, an wie vielen Stellen das Modul in
                dieser Stufe zum Lehrplan passt, Farbe und Zeichen, wie gut an der besten Stelle. Ein Klick springt zu
                genau diesen Stellen mit Wortlaut und Link zum Lehrplan.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table
                  className={`${typ.stufen.length > 3 ? 'w-full' : 'w-auto'} border-separate border-spacing-1 font-body`}
                >
                  <caption className="sr-only">Abdeckung je Modul und Schulstufe für {typ.name}</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="sticky left-0 z-10 min-w-[9.5rem] bg-white text-left text-sm font-700 text-gray-700">
                        Modul
                      </th>
                      {typ.stufen.map((s) => (
                        <th
                          key={s.id}
                          scope="col"
                          className={`${typ.stufen.length > 3 ? 'min-w-[3rem]' : 'min-w-[6.5rem]'} px-0.5 text-center text-xs font-700 leading-tight text-gray-700`}
                        >
                          {s.label.replace(/\s*\(.*\)$/, '')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  {([1, 2, 3] as Welt[]).map((w) => (
                    <tbody key={w}>
                      <tr>
                        <th
                          scope="colgroup"
                          colSpan={typ.stufen.length + 1}
                          className="pt-3 text-left text-xs font-700 text-gray-600"
                        >
                          <span className="sticky left-0 inline-block">
                            Welt {w}: {WELTEN[w]}
                          </span>
                        </th>
                      </tr>
                      {MODULE.filter((m) => m.welt === w).map((m) => (
                        <tr key={m.slug}>
                          <th scope="row" className="sticky left-0 z-10 bg-white pr-2 text-left text-sm font-600 leading-tight text-gray-800">
                            {m.titel}
                          </th>
                          {typ.stufen.map((s) => (
                            <td key={s.id} className="p-0">
                              <ZellKnopf
                                z={zelle(punkteVon(s), m.slug)}
                                beschriftung={`${m.titel}, ${s.label}`}
                                aktiv={stufe?.id === s.id && filter === m.slug}
                                onClick={() => {
                                  waehle({ stufe: s.id, modul: m.slug, fach: null })
                                  springe(listeRef)
                                }}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  ))}
                </table>
              </div>
            </div>
          </div>

          {/* Lehrplanpunkte einer Stufe */}
          <div ref={listeRef} id="stellen" className="mt-14 max-w-4xl scroll-mt-20">
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-2xl font-bold" style={{ color: '#1a1040' }}>
                Was im Lehrplan steht
                {stufe
                  ? `: ${stufe.label}`
                  : typ.stufen.length > 1
                    ? ': alle Stufen'
                    : `: ${typ.stufen[0]?.label ?? ''}`}
              </h3>
              <div
                className={`flex flex-wrap gap-2 ${typ.stufen.length < 2 ? 'hidden' : ''}`}
                role="group"
                aria-label="Stufe wählen"
              >
                {[{ id: ALLE, label: 'Alle Stufen' }, ...typ.stufen].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={s.id === (stufe?.id ?? ALLE)}
                    onClick={() => waehle({ stufe: s.id })}
                    className="min-h-10 rounded-full border px-4 py-1 font-body text-sm font-700"
                    style={
                      s.id === (stufe?.id ?? ALLE)
                        ? { background: '#1a1040', borderColor: '#1a1040', color: '#ffffff' }
                        : { background: '#ffffff', borderColor: '#d9d3ea', color: '#1a1040' }
                    }
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-4 font-body sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="wahl-fach" className="text-sm font-700 text-gray-800">
                  Fach
                </label>
                <select
                  id="wahl-fach"
                  value={fach ?? ''}
                  onChange={(e) => waehle({ fach: e.target.value || null })}
                  className={AUSWAHL}
                >
                  <option value="">Alle Fächer</option>
                  {faecher.map((f) => (
                    <option key={f.wert} value={f.wert}>
                      {f.wert}
                      {f.entwurf ? ', Entwurf 2027' : ''} ({f.n})
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0">
                <label htmlFor="wahl-modul" className="text-sm font-700 text-gray-800">
                  Modul
                </label>
                <select
                  id="wahl-modul"
                  value={filter ?? ''}
                  onChange={(e) => waehle({ modul: e.target.value || null })}
                  className={AUSWAHL}
                >
                  <option value="">Alle Module</option>
                  {modulWahl.map((m) => (
                    <option key={m.wert} value={m.wert}>
                      {m.titel} ({m.n})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-sm">
              <p role="status" className="font-800 text-gray-900">
                {stellen(anzahl)} {gewaehlt ? 'in Ihrer Auswahl' : 'insgesamt'}
                {anzahlEntwurf > 0 && `, davon ${anzahlEntwurf} aus dem Lehrplanentwurf 2027`}
              </p>
              {gewaehlt && (
                <button
                  type="button"
                  onClick={() => waehle({ stufe: ALLE, modul: null, fach: null })}
                  className="min-h-10 font-700 underline underline-offset-4"
                  style={{ color: '#4a2d8a' }}
                >
                  Auswahl aufheben
                </button>
              )}
              {anzahl > 0 && (
                <button
                  type="button"
                  onClick={kopiere}
                  className="rounded-xl border bg-white px-4 py-2 font-700"
                  style={{ borderColor: '#4a2d8a', color: '#4a2d8a' }}
                >
                  Für die Jahresplanung kopieren
                </button>
              )}
              <span role="status" className="text-gray-700">
                {kopiert === 'ja' && 'Kopiert, mit Wortlaut, Fundstelle und Material.'}
                {kopiert === 'nein' && 'Der Browser hat das Kopieren blockiert.'}
              </span>
            </div>

            {filterModul && (
              <ModulFokus
                modul={filterModul.slug}
                ort={`${typ.kurzname}, ${stufe ? stufe.label : 'alle Stufen'}${fach ? `, ${fach}` : ''}`}
                punkte={sichtbar.flatMap((st) => st.faecher.flatMap((f) => f.punkte))}
                zuruecksetzen={() => waehle({ stufe: ALLE, modul: null, fach: null })}
              />
            )}

            {sichtbar.length === 0 && (
              <p className="mt-6 font-body text-gray-700">
                {stufe
                  ? 'Wählen Sie eine andere Stufe, um die Stellen zu diesem Modul zu sehen.'
                  : 'Wählen Sie ein Feld in der Übersicht, um die passenden Stellen zu sehen.'}
              </p>
            )}

            {sichtbar.map((st) => (
              <div key={st.id}>
                {mehrereStufen && (
                  <h4
                    className="mt-8 border-b-2 pb-1 font-heading text-xl font-bold"
                    style={{ color: '#1a1040', borderColor: '#e3dbf4' }}
                  >
                    {st.label}
                  </h4>
                )}
                {st.faecher.map((f) => (
                  <details
                    key={`${stufe?.id ?? ALLE}-${filter}-${fach}-${f.fach}`}
                    open={gewaehlt || staerkstes === `${st.id}-${f.fach}`}
                    className="mt-4 border-b border-gray-200 pb-4"
                  >
                    <summary className="cursor-pointer py-1" style={{ color: '#4a2d8a' }}>
                    <FachTitel
                      className="inline-flex max-w-[calc(100%-1.5rem)] align-top flex-wrap items-center gap-x-3 gap-y-1 font-heading text-lg font-bold"
                      style={{ color: '#4a2d8a' }}
                    >
                      <span>{f.fach}</span>
                      <span className="font-body text-sm font-600 text-gray-700">{stellen(f.punkte.length)}</span>
                      {f.entwurf && (
                        <span
                          className="rounded-full border px-2.5 py-0.5 font-body text-xs font-800"
                          style={{ borderColor: '#9b84d6', color: '#1a1040', background: '#f3f1f9' }}
                        >
                          Lehrplanentwurf 2027, noch nicht in Kraft
                        </span>
                      )}
                    </FachTitel>
                    </summary>
                    <ol className="mt-3 space-y-5">
                      {f.punkte.map((p) => (
                        <PunktZeile key={p.id} p={p} />
                      ))}
                    </ol>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/** Was ein Modul behandelt und wie oft es in der gewählten Stufe zum Lehrplan passt, in ganzen Sätzen. */
function ModulFokus({
  modul,
  ort,
  punkte,
  zuruecksetzen,
}: {
  modul: string
  ort: string
  punkte: Punkt[]
  zuruecksetzen: () => void
}) {
  const m = MODUL_BY_SLUG.get(modul)
  if (!m) return null
  const sims = SIMULATIONEN.filter((x) => x.modul === modul)
  const blaetter = UEBUNGEN.filter((x) => x.modul === modul)
  const z = zaehle(punkte)
  return (
    <div className="mt-8 border-l-2 pl-5 font-body" style={{ borderColor: '#4a2d8a' }}>
      <p className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
        {m.titel} im Lehrplan {ort}
      </p>
      <p className="mt-3 text-gray-800">Im Modul geht es um {m.inhalt}.</p>
      {(sims.length > 0 || blaetter.length > 0) && (
        <p className="mt-2 text-gray-800">
          Dazu gehören{' '}
          {sims.length > 0 &&
            `${sims.length === 1 ? 'die Simulation' : 'die Simulationen'} ${sims.map((x) => x.titel).join(', ')}`}
          {sims.length > 0 && blaetter.length > 0 && ' sowie '}
          {blaetter.length > 0 &&
            `${blaetter.length === 1 ? 'das Übungsblatt' : 'die Übungsblätter'} ${blaetter.map((x) => x.titel).join(', ')}`}
          .
        </p>
      )}
      <p className="mt-2 text-gray-800">
        Das Modul setzt hier an {stellen(punkte.length)} an
        {punkte.length > 0 &&
          ` (${[
            z.voll && `an ${z.voll} deckt es das Thema ab`,
            z.gut && `an ${z.gut} den Kern`,
            z.teil && `an ${z.teil} liefert es einen Einstieg`,
          ]
            .filter(Boolean)
            .join(', ')})`}
        .
      </p>
      <button
        type="button"
        onClick={zuruecksetzen}
        className="mt-4 rounded-full border bg-white px-3.5 py-1 text-sm font-700"
        style={{ borderColor: '#d9d3ea', color: '#4a2d8a' }}
      >
        Alle Stellen dieses Schultyps zeigen
      </button>
    </div>
  )
}

function PunktZeile({ p }: { p: Punkt }) {
  const f = FARBE[p.grad]
  return (
    <li className="border-l-4 pl-4 md:pl-5" style={{ borderColor: f.bg }}>
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-6">
        <p className="font-body font-800 leading-snug text-gray-900">{p.lehrplanpunkt}</p>
        <span
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-body text-xs font-800"
          style={{ background: f.bg, color: f.text, border: `1px solid ${f.rand}` }}
        >
          <Zeichen grad={p.grad} />
          {GRAD_TEXT[p.grad].klar}
        </span>
      </div>

      {p.zitat ? (
        <blockquote className="mt-2 font-body italic text-gray-700">„{p.zitat}“</blockquote>
      ) : (
        <p className="mt-3 font-body text-sm text-gray-700">
          Sammelpunkt: fasst mehrere Stellen dieses Fachs zusammen.
        </p>
      )}

      <p data-fundstelle className="mt-3 font-body text-sm text-gray-700 [overflow-wrap:anywhere]">
        {p.fundstelle}
      </p>
      <p className="mt-1 font-body text-sm [overflow-wrap:anywhere]">
        <a
          href={p.beleg.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-700 underline underline-offset-2"
          style={{ color: '#4a2d8a' }}
        >
          {p.beleg.seite ? `Im Lehrplan nachlesen, Seite ${p.beleg.seite}` : 'Stelle im Lehrplan öffnen'}
          <Extern />
          <span className="sr-only">(neuer Tab)</span>
        </a>
        <span className="block text-gray-600">{p.beleg.dokument}</span>
      </p>

      <div className="mt-3 font-body text-sm">
        <p className="text-base text-gray-900">{p.mehrwert}</p>
        <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr]">
          {p.module.length > 0 && (
            <>
              <dt className="font-700 text-gray-700">{p.module.length === 1 ? 'Modul' : 'Module'}</dt>
              <dd className="text-gray-900">{p.module.map((m) => MODUL_BY_SLUG.get(m)?.titel ?? m).join(', ')}</dd>
            </>
          )}
          {p.simulationen.length > 0 && (
            <>
              <dt className="font-700 text-gray-700">{p.simulationen.length === 1 ? 'Simulation' : 'Simulationen'}</dt>
              <dd className="text-gray-900">{p.simulationen.map((k) => SIM_BY_KEY.get(k)?.titel ?? k).join(', ')}</dd>
            </>
          )}
          {p.uebungen.length > 0 && (
            <>
              <dt className="font-700 text-gray-700">{p.uebungen.length === 1 ? 'Übungsblatt' : 'Übungsblätter'}</dt>
              <dd className="text-gray-900">{p.uebungen.map((u) => UEBUNG_BY_ID.get(u)?.titel ?? u).join(', ')}</dd>
            </>
          )}
        </dl>
      </div>
    </li>
  )
}

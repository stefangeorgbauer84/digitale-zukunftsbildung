'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { MODULE, MODUL_BY_SLUG, SIM_BY_KEY, UEBUNG_BY_ID, WELTEN, type Welt } from './daten/inventar'
import {
  GRAD_RANG,
  GRAD_TEXT,
  type Grad,
  type MappingDaten,
  type Punkt,
  type Schultyp,
  type Stufe,
} from './daten/typen'

/** Sonderfilter: Lehrplanpunkte ohne passendes Material. */
const OHNE = '__ohne'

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

function trifftModul(p: Punkt, slug: string): boolean {
  return (
    p.module.includes(slug) ||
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

function Zeichen({ grad }: { grad: Grad }) {
  return (
    <span aria-hidden="true" className="inline-block w-4 text-center">
      {GRAD_TEXT[grad].zeichen}
    </span>
  )
}

function Legende() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700" aria-label="Legende der Abdeckung">
      {(['voll', 'gut', 'teil'] as Grad[]).map((g) => (
        <li key={g} className="flex items-center gap-2">
          <span
            className="inline-flex h-5 w-7 items-center justify-center rounded text-xs"
            style={{ background: FARBE[g].bg, color: FARBE[g].text, border: `1px solid ${FARBE[g].rand}` }}
          >
            <Zeichen grad={g} />
          </span>
          <span>
            <strong className="font-700">{GRAD_TEXT[g].kurz}</strong>: {GRAD_TEXT[g].lang}
          </span>
        </li>
      ))}
    </ul>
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
      aria-label={`${beschriftung}: ${GRAD_TEXT[z.grad].kurz}, ${z.anzahl} ${z.anzahl === 1 ? 'Lehrplanpunkt' : 'Lehrplanpunkte'}`}
      title={`${beschriftung}: ${GRAD_TEXT[z.grad].kurz}, ${z.anzahl} ${z.anzahl === 1 ? 'Lehrplanpunkt' : 'Lehrplanpunkte'}`}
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

export default function LehrplanAtlas({ daten }: { daten: MappingDaten }) {
  const alle = daten.schultypen
  const [mitEntwurf, setMitEntwurf] = useState(true)
  const typen = useMemo(() => (mitEntwurf ? alle : alle.map(ohneEntwurf)), [alle, mitEntwurf])
  const typById = useMemo(() => new Map(typen.map((t) => [t.schultyp_id, t])), [typen])
  const stammById = useMemo(() => new Map(alle.map((t) => [t.schultyp_id, t])), [alle])

  const [typId, setTypId] = useState(START)
  const typ = typById.get(typId) ?? typen[0]
  const [stufeId, setStufeId] = useState<string>(ALLE)
  const [filter, setFilter] = useState<string | null>(null)
  const detailRef = useRef<HTMLDivElement>(null)

  // Tiefe Links wie /lehrplan-mapping#hak öffnen den passenden Reiter.
  useEffect(() => {
    const lesen = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      const t = stammById.get(id)
      if (t) {
        setTypId(id)
        setStufeId(ALLE)
        setFilter(null)
      }
    }
    lesen()
    window.addEventListener('hashchange', lesen)
    return () => window.removeEventListener('hashchange', lesen)
  }, [stammById])

  function waehleTyp(id: string, opts?: { modul?: string | null; scrollen?: boolean }) {
    const t = typById.get(id)
    if (!t) return
    setTypId(id)
    const modul = opts?.modul ?? null
    // Mit Modulfilter: die Stufe mit dem stärksten Treffer zuerst zeigen.
    let ziel = ALLE
    if (modul) {
      let best = -1
      for (const s of t.stufen) {
        const z = zelle(punkteVon(s), modul)
        const wert = z.grad ? GRAD_RANG[z.grad] * 100 + z.anzahl : -1
        if (wert > best) {
          best = wert
          ziel = s.id
        }
      }
    }
    setStufeId(ziel)
    setFilter(modul)
    window.history.replaceState(null, '', `#${id}`)
    if (opts?.scrollen) detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
        .map((f) => ({
          fach: f.fach,
          entwurf: f.entwurf,
          punkte: f.punkte.filter((p) =>
            !filter ? true : filter === OHNE ? p.grad === 'keine' : p.grad !== 'keine' && trifftModul(p, filter),
          ),
        }))
        .filter((f) => f.punkte.length),
    }))
    .filter((st) => st.faecher.length)
  const mehrereStufen = sichtbar.length > 1 || (!stufe && typ.stufen.length > 1)
  const FachTitel = mehrereStufen ? 'h5' : 'h4'
  const quellenMitUrl = typ.quellen.filter((q) => /^https?:\/\//.test(q.url))

  const filterName = filter === OHNE ? 'Lehrplanpunkte ohne Material' : filter ? MODUL_BY_SLUG.get(filter)?.titel : null

  return (
    <>
      {/* Gesamtbild: alle Schultypen gegen alle Module */}
      <section aria-labelledby="ueberblick-titel" className="px-6 pb-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="ueberblick-titel"
                className="font-heading text-2xl font-bold md:text-3xl"
                style={{ color: '#1a1040' }}
              >
                Alle Schultypen auf einen Blick
              </h2>
              <p className="mt-2 font-body text-gray-700">
                Jede Zelle zeigt, wie stark ein Modul samt Simulationen und Übungsblättern im Lehrplan eines Schultyps
                verankert ist, und wie viele Lehrplanpunkte es trifft. Ein Klick öffnet die Fundstellen.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Legende />
              <EntwurfSchalter id="entwurf-ueberblick" an={mitEntwurf} setAn={setMitEntwurf} />
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
            <table className="w-full min-w-[900px] border-separate border-spacing-1 p-2 text-left font-body">
              <caption className="sr-only">
                Abdeckung der 15 Skills-UP!-Module je Schultyp, stärkster Grad und Zahl der Lehrplanpunkte
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="w-36 px-2 pb-2 align-bottom text-sm font-700 text-gray-700">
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
                      <th scope="row" className="px-2 text-sm">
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

      {/* Ein Schultyp im Detail */}
      <section
        ref={detailRef}
        aria-labelledby="schultyp-titel"
        className="scroll-mt-20 border-t border-gray-200 bg-white px-6 py-16"
      >
        <div className="mx-auto max-w-7xl">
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
                          className="rounded-full border px-3.5 py-1.5 font-body text-sm font-700 transition-colors"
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

          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Steckbrief */}
            <div className="min-w-0">
              <h2
                id="schultyp-titel"
                className="font-heading text-3xl font-bold leading-tight"
                style={{ color: '#1a1040' }}
              >
                {typ.name}
              </h2>
              <p className="mt-3 font-body text-lg leading-relaxed text-gray-700">{typ.beschreibung}</p>
              <p className="mt-4 font-body text-gray-700">
                <strong className="font-800" style={{ color: '#4a2d8a' }}>
                  {allePunkte.length} Lehrplanpunkte
                </strong>{' '}
                zur Wirtschafts- und Finanzbildung, davon {mitMaterial} mit passendem Skills-UP!-Material ({zahl.voll}{' '}
                voll, {zahl.gut} gut, {zahl.teil} teilweise) und {zahl.keine} ohne.
                {mitEntwurf &&
                  entwurfPunkte > 0 &&
                  ` ${entwurfPunkte} der Punkte stammen aus dem Lehrplanentwurf 2027.`}
              </p>

              {typ.hinweis && (
                <div className="mt-5 border-l-4 py-1 pl-4 font-body text-gray-800" style={{ borderColor: '#9b84d6' }}>
                  <p>{typ.hinweis}</p>
                  {hatEntwurf(stamm) && (
                    <div className="mt-3">
                      <EntwurfSchalter id="entwurf-steckbrief" an={mitEntwurf} setAn={setMitEntwurf} />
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
                    {typ.empfehlung.map((e) => {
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
                              setStufeId(e.stufe)
                              setFilter(e.modul)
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

              <div className="mt-8">
                <h3 className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
                  Grundlage
                </h3>
                <ul className="mt-3 space-y-3 font-body text-sm text-gray-700">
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
                {quellenMitUrl.length > 0 && (
                  <details className="mt-4 font-body text-sm text-gray-700">
                    <summary className="cursor-pointer font-700" style={{ color: '#4a2d8a' }}>
                      Alle {quellenMitUrl.length} Quellen für {typ.kurzname}
                    </summary>
                    <ul className="mt-2 space-y-2">
                      {quellenMitUrl.map((q) => (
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
            </div>

            {/* Matrix Modul gegen Stufe */}
            <div className="min-w-0">
              <h3 className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
                Welches Modul in welcher Stufe
              </h3>
              <p className="mt-1 font-body text-sm text-gray-700">
                Klick auf eine Zelle zeigt die Lehrplanpunkte darunter.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table
                  className={`${typ.stufen.length > 3 ? 'w-full' : 'w-auto'} border-separate border-spacing-1 font-body`}
                >
                  <caption className="sr-only">Abdeckung je Modul und Schulstufe für {typ.name}</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="min-w-[9.5rem] text-left text-sm font-700 text-gray-700">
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
                          Welt {w}: {WELTEN[w]}
                        </th>
                      </tr>
                      {MODULE.filter((m) => m.welt === w).map((m) => (
                        <tr key={m.slug}>
                          <th scope="row" className="pr-2 text-left text-sm font-600 leading-tight text-gray-800">
                            {m.titel}
                          </th>
                          {typ.stufen.map((s) => (
                            <td key={s.id} className="p-0">
                              <ZellKnopf
                                z={zelle(punkteVon(s), m.slug)}
                                beschriftung={`${m.titel}, ${s.label}`}
                                aktiv={stufe?.id === s.id && filter === m.slug}
                                onClick={() => {
                                  setStufeId(s.id)
                                  setFilter(m.slug)
                                }}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  ))}
                  <tbody>
                    <tr>
                      <th scope="row" className="pr-2 pt-3 text-left text-sm font-600 leading-tight text-gray-700">
                        Ohne passendes Material
                      </th>
                      {typ.stufen.map((s) => {
                        const n = punkteVon(s).filter((p) => p.grad === 'keine').length
                        return (
                          <td key={s.id} className="p-0 pt-3">
                            {n ? (
                              <ZellKnopf
                                z={{ grad: 'keine', anzahl: n }}
                                beschriftung={`Ohne Material, ${s.label}`}
                                aktiv={stufe?.id === s.id && filter === OHNE}
                                onClick={() => {
                                  setStufeId(s.id)
                                  setFilter(OHNE)
                                }}
                              />
                            ) : (
                              <span className="block h-9" aria-hidden="true" />
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Lehrplanpunkte einer Stufe */}
          <div className="mt-14 max-w-4xl" aria-live="polite">
            <div className="flex flex-col gap-4 border-b border-gray-200 pb-4 md:flex-row md:items-end md:justify-between">
              <h3 className="font-heading text-2xl font-bold" style={{ color: '#1a1040' }}>
                Lehrplanpunkte{' '}
                {stufe
                  ? `im Bereich ${stufe.label}`
                  : typ.stufen.length > 1
                    ? 'aller Stufen'
                    : `im Bereich ${typ.stufen[0]?.label ?? ''}`}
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
                    onClick={() => setStufeId(s.id)}
                    className="rounded-full border px-3 py-1 font-body text-sm font-700"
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

            {filterName && (
              <p className="mt-4 flex flex-wrap items-center gap-3 font-body text-sm text-gray-700">
                <span>
                  Gefiltert auf <strong className="font-800">{filterName}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setFilter(null)}
                  className="rounded-full border px-3 py-0.5 font-700"
                  style={{ borderColor: '#d9d3ea', color: '#4a2d8a' }}
                >
                  Alle Punkte zeigen
                </button>
              </p>
            )}

            {sichtbar.length === 0 && (
              <p className="mt-6 font-body text-gray-700">
                {stufe
                  ? 'In dieser Stufe trifft der Filter keinen Lehrplanpunkt. Wählen Sie eine andere Stufe oder zeigen Sie alle Punkte.'
                  : 'Der Filter trifft keinen Lehrplanpunkt. Zeigen Sie alle Punkte.'}
              </p>
            )}

            {sichtbar.map((st) => (
              <div key={st.id}>
                {mehrereStufen && (
                  <h4
                    className="mt-12 border-b-2 pb-1 font-heading text-xl font-bold"
                    style={{ color: '#1a1040', borderColor: '#e3dbf4' }}
                  >
                    {st.label}
                  </h4>
                )}
                {st.faecher.map((f) => (
                  <div key={f.fach} className="mt-8">
                    <FachTitel
                      className="flex flex-wrap items-center gap-x-3 gap-y-1 font-heading text-lg font-bold"
                      style={{ color: '#4a2d8a' }}
                    >
                      <span>{f.fach}</span>
                      {f.entwurf && (
                        <span
                          className="rounded-full border px-2.5 py-0.5 font-body text-xs font-800"
                          style={{ borderColor: '#9b84d6', color: '#1a1040', background: '#f3f1f9' }}
                        >
                          Lehrplanentwurf 2027, noch nicht in Kraft
                        </span>
                      )}
                    </FachTitel>
                    <ol className="mt-3 space-y-5">
                      {f.punkte.map((p) => (
                        <PunktZeile key={p.id} p={p} />
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            ))}

            {typ.luecken.length > 0 && (
              <div className="mt-14 rounded-2xl p-6 md:p-8" style={{ background: '#f3f1f9' }}>
                <h3 className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
                  Was Skills-UP! hier nicht abdeckt
                </h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 font-body text-gray-800">
                  {typ.luecken.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            )}

            {typ.annahmen.length > 0 && (
              <details className="mt-6 font-body text-sm text-gray-700">
                <summary className="cursor-pointer font-700" style={{ color: '#4a2d8a' }}>
                  Offene Punkte der Recherche für {typ.kurzname}
                </summary>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {typ.annahmen.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function PunktZeile({ p }: { p: Punkt }) {
  const f = FARBE[p.grad]
  return (
    <li className="border-l-4 pl-4" style={{ borderColor: p.grad === 'keine' ? '#cfc8e0' : f.bg }}>
      <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-6">
        <p className="font-body font-700 leading-snug text-gray-900">{p.lehrplanpunkt}</p>
        <span
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-body text-xs font-800"
          style={{ background: f.bg, color: f.text, border: `1px solid ${f.rand}` }}
        >
          <Zeichen grad={p.grad} />
          {GRAD_TEXT[p.grad].kurz}
        </span>
      </div>
      <p className="mt-1 font-body text-sm text-gray-600">{p.fundstelle}</p>
      {(p.module.length > 0 || p.simulationen.length > 0 || p.uebungen.length > 0) && (
        <dl className="mt-2 grid gap-x-4 gap-y-1 font-body text-sm sm:grid-cols-[auto_1fr]">
          {p.module.length > 0 && (
            <>
              <dt className="font-700 text-gray-700">Module</dt>
              <dd className="text-gray-900">{p.module.map((m) => MODUL_BY_SLUG.get(m)?.titel ?? m).join(', ')}</dd>
            </>
          )}
          {p.simulationen.length > 0 && (
            <>
              <dt className="font-700 text-gray-700">Simulationen</dt>
              <dd className="text-gray-900">{p.simulationen.map((k) => SIM_BY_KEY.get(k)?.titel ?? k).join(', ')}</dd>
            </>
          )}
          {p.uebungen.length > 0 && (
            <>
              <dt className="font-700 text-gray-700">Übungsblätter</dt>
              <dd className="text-gray-900">{p.uebungen.map((u) => UEBUNG_BY_ID.get(u)?.titel ?? u).join(', ')}</dd>
            </>
          )}
        </dl>
      )}
      {p.begruendung && <p className="mt-2 font-body text-sm text-gray-700">{p.begruendung}</p>}
      {p.zitat && (
        <details className="mt-2 font-body text-sm">
          <summary className="cursor-pointer font-700" style={{ color: '#4a2d8a' }}>
            Wortlaut im Lehrplan
          </summary>
          <blockquote className="mt-2 border-l-2 pl-3 italic text-gray-700" style={{ borderColor: '#cbbfe8' }}>
            {p.zitat}
          </blockquote>
        </details>
      )}
    </li>
  )
}

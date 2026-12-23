'use client'

// Lehrplan-Abschnitt der Schulseiten /schulen/* (PROJ-5): Kernpunkte, Zielgruppen und Fahrplan je Schulform,
// mit Link auf die Unterseite /lehrplan-mapping/<id>. Mehrere Schulformen (HAK und HAS, AHS-Unter- und
// Oberstufe) sind über Reiter umschaltbar. Die Daten kommen als Auszug vom Server (daten/schulform.ts).
import Link from 'next/link'
import { useState } from 'react'
import type { Kurzfassung } from '@/app/lehrplan-mapping/daten/schulform'

const TINTE = '#1a1040'
const stellen = (n: number) => (n === 1 ? '1 Stelle' : `${n} Stellen`)

export default function LehrplanKurz({ teile, farbe }: { teile: Kurzfassung[]; farbe: string }) {
  const [aktivId, setAktivId] = useState(teile[0]?.schultyp_id)
  const k = teile.find((x) => x.schultyp_id === aktivId) ?? teile[0]
  if (!k) return null

  return (
    <section id="lehrplan" aria-labelledby="lehrplan-titel" className="scroll-mt-20 bg-gray-50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="lehrplan-titel" className="font-heading text-2xl font-bold md:text-3xl" style={{ color: TINTE }}>
          Was der Lehrplan verlangt und wo Skills-UP! ansetzt
        </h2>
        <p className="mt-2 max-w-3xl font-body text-gray-700">
          Wir haben den Lehrplan gelesen und jede Stelle zu Geld, Konsum und Vorsorge mit dem Skills-UP!-Material
          abgeglichen. Hier die Zusammenfassung, alle Stellen mit Wortlaut und Quelle stehen auf der eigenen Seite.
        </p>

        {teile.length > 1 && (
          <div role="group" aria-label="Schulform wählen" className="mt-6 flex flex-wrap gap-2">
            {teile.map((x) => {
              const aktiv = x.schultyp_id === k.schultyp_id
              return (
                <button
                  key={x.schultyp_id}
                  type="button"
                  aria-pressed={aktiv}
                  onClick={() => setAktivId(x.schultyp_id)}
                  className="rounded-2xl border px-4 py-2 font-body text-sm font-700"
                  style={
                    aktiv
                      ? { background: farbe, borderColor: farbe, color: '#ffffff' }
                      : { background: '#ffffff', borderColor: '#d9d3ea', color: TINTE }
                  }
                >
                  {x.name}
                </button>
              )
            })}
          </div>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="min-w-0">
            <h3 className="font-heading text-xl font-bold" style={{ color: TINTE }}>
              Das Wichtigste für {k.kurzname}
            </h3>
            <ul className="mt-4 space-y-3 font-body text-gray-800">
              {k.kernpunkte.map((x) => (
                <li key={x} className="border-l-2 pl-4" style={{ borderColor: farbe }}>
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-body text-gray-800">
              Insgesamt{' '}
              <strong className="font-800" style={{ color: farbe }}>
                {stellen(k.gesamt)}
              </strong>{' '}
              im Lehrplan mit passendem Material
              {k.entwurf > 0 ? `, davon ${k.entwurf} aus dem Lehrplanentwurf 2027.` : '.'}
            </p>
          </div>

          <div className="min-w-0">
            <h3 className="font-heading text-xl font-bold" style={{ color: TINTE }}>
              Für wen es besonders passt
            </h3>
            <ul className="mt-4 space-y-4 font-body">
              {k.fuer_wen.map((w) => (
                <li key={`${w.wer}-${w.wo}`}>
                  <p className="font-800 text-gray-900">{w.wer}</p>
                  <p className="text-sm text-gray-700">
                    {w.wo}, {w.alter}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-12 font-heading text-xl font-bold" style={{ color: TINTE }}>
          Fahrplan bis 2030/31
        </h3>
        <ol tabIndex={0} aria-label="Fahrplan je Schuljahr" className="-mx-6 mt-4 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-3 font-body sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:p-0 lg:grid-cols-5">
          {k.fahrplan.map((j) => (
            <li key={j.schuljahr} className="w-4/5 shrink-0 snap-start border-t-2 pt-3 sm:w-auto" style={{ borderColor: farbe }}>
              <p className="font-heading text-lg font-bold" style={{ color: farbe }}>
                {j.schuljahr}
              </p>
              <p className="mt-1 text-sm text-gray-800">{j.empfehlung}</p>
            </li>
          ))}
        </ol>

        <Link
          href={`/lehrplan-mapping/${k.schultyp_id}`}
          className="mt-10 inline-block rounded-xl px-6 py-3 font-body font-700 btn-primary"
        >
          Alle {stellen(k.gesamt)} und den ganzen Fahrplan für {k.kurzname} ansehen
        </Link>
      </div>
    </section>
  )
}

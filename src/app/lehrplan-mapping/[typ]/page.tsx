import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Sprungmarken from '@/components/Sprungmarken'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import LehrplanAtlas from '../LehrplanAtlas'
import { fachZuLehrkraft } from '../daten/auswahl'
import {
  SCHULFORM_IDS,
  SCHULSEITE,
  STAND,
  alleSchultypen,
  kurzfassung,
  mappingFuer,
  schultyp,
} from '../daten/schulform'

// Eine Seite je Schulform (PROJ-5): das Wichtigste, Zielgruppen, Fahrplan bis 2030/31, alle Stellen, Quellen.
export const dynamicParams = false
// Täglich neu rendern, damit „laufendes Schuljahr“ und „Was als Nächstes kommt“ zum Datum passen.
export const revalidate = 86400

export function generateStaticParams() {
  return SCHULFORM_IDS.map((typ) => ({ typ }))
}

const BASIS = 'https://www.digitale-zukunftsbildung.eu/lehrplan-mapping'
const VIOLETT = '#4a2d8a'
const TINTE = '#1a1040'

type Props = { params: Promise<{ typ: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { typ } = await params
  const t = schultyp(typ)
  if (!t) return {}
  const k = kurzfassung(typ)
  const url = `${BASIS}/${typ}`
  const title = `Finanzbildung im Lehrplan ${t.kurzname}: Skills-UP! je Stufe und Fach`
  const description = `${k.gesamt} Stellen im Lehrplan ${t.kurzname} mit passendem Skills-UP!-Material, jede mit Wortlaut und Quelle. Dazu Zielgruppen und ein Fahrplan bis 2030/31.`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

const stellen = (n: number) => (n === 1 ? '1 Stelle' : `${n} Stellen`)

function datum(iso: string): string {
  const [j, m, t] = iso.split('-').map(Number)
  const monate = [
    'Jänner',
    'Februar',
    'März',
    'April',
    'Mai',
    'Juni',
    'Juli',
    'August',
    'September',
    'Oktober',
    'November',
    'Dezember',
  ]
  return `${t}. ${monate[m - 1]} ${j}`
}

/** Schuljahr zum Bauzeitpunkt, zum Beispiel 2026/27 ab September 2026. */
function aktuellesSchuljahr(): string {
  const heute = new Date()
  const j = heute.getMonth() >= 8 ? heute.getFullYear() : heute.getFullYear() - 1
  return `${j}/${String((j + 1) % 100).padStart(2, '0')}`
}

function Extern() {
  return (
    <svg
      aria-hidden="true"
      className="ml-1 inline h-3.5 w-3.5 align-baseline"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export default async function SchulformSeite({ params }: Props) {
  const { typ } = await params
  const t = schultyp(typ)
  if (!t) notFound()
  const k = kurzfassung(typ)
  const schulseite = SCHULSEITE[typ]
  const demoHref = schulseite ? `/demo-anfragen?schule=${schulseite}` : '/demo-anfragen'
  const jetzt = aktuellesSchuljahr()
  const naechstes = k.fahrplan.find((j) => j.schuljahr > jetzt)
  const url = `${BASIS}/${typ}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Finanzbildung im Lehrplan: ${t.name}`,
    url,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitale-zukunftsbildung.eu' },
        { '@type': 'ListItem', position: 2, name: 'Lehrplanmapping', item: BASIS },
        { '@type': 'ListItem', position: 3, name: t.kurzname, item: url },
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <SiteNav />
      <main id="main-content" style={{ background: '#fbfaff' }}>
        {/* Kopf: Schulform, das Wichtigste, Zahlen */}
        <section className="px-6 pb-14 pt-32">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Brotkrümelnavigation" className="font-body text-sm text-gray-600">
              <Link href="/lehrplan-mapping" className="underline underline-offset-2" style={{ color: VIOLETT }}>
                Lehrplanmapping
              </Link>
              <span aria-hidden="true"> / </span>
              <span>{t.kurzname}</span>
            </nav>
            <h1
              className="mt-4 max-w-4xl hyphens-auto break-words font-heading text-4xl font-bold leading-[1.08] md:hyphens-none md:text-6xl"
              style={{ color: TINTE }}
            >
              Finanzbildung im Lehrplan: {t.name}
            </h1>
            <p className="mt-6 max-w-3xl font-body text-lg leading-relaxed text-gray-700 md:text-xl">
              {t.beschreibung}
            </p>
            <Link href={demoHref} className="mt-6 inline-block rounded-xl px-6 py-3 font-body font-700 btn-primary">
              Testzugang anfragen
            </Link>
            <div className="-mx-6 mt-6">
              <Sprungmarken
                ziele={[
                  ['fuer-wen', 'Für wen'],
                  ['fahrplan', 'Fahrplan'],
                  ['schultyp-titel', 'Alle Stellen'],
                  ['stellen', 'Nach Fach suchen'],
                  ['blick', 'Fächer, Module und Quellen'],
                ]}
              />
            </div>

            <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="min-w-0">
                <h2 id="wichtigste" className="font-heading text-2xl font-bold md:text-3xl" style={{ color: TINTE }}>
                  Das Wichtigste
                </h2>
                <ul className="mt-5 space-y-4 font-body text-lg text-gray-800">
                  {k.kernpunkte.map((x) => (
                    <li key={x} className="border-l-2 pl-4" style={{ borderColor: '#9b7ed4' }}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 font-body text-gray-800">
                <h2 className="font-heading text-2xl font-bold md:text-3xl" style={{ color: TINTE }}>
                  In Zahlen
                </h2>
                <p className="mt-5 text-lg">
                  An{' '}
                  <strong className="font-800" style={{ color: VIOLETT }}>
                    {stellen(k.gesamt)}
                  </strong>{' '}
                  verlangt der Lehrplan ein Thema, zu dem Skills-UP! fertiges Material hat.
                </p>
                <dl className="mt-4 space-y-2">
                  {(
                    [
                      ['voll', 'Thema ganz abgedeckt'],
                      ['gut', 'Kern abgedeckt'],
                      ['teil', 'Einstieg ins Thema'],
                    ] as const
                  )
                    .filter(([g]) => k.grad[g])
                    .map(([g, text]) => (
                      <div key={g} className="flex items-baseline justify-between gap-4 border-b border-gray-200 pb-2">
                        <dt>{text}</dt>
                        <dd className="font-800 tabular-nums" style={{ color: VIOLETT }}>
                          {stellen(k.grad[g])}
                        </dd>
                      </div>
                    ))}
                </dl>
                {k.entwurf > 0 && (
                  <p className="mt-4 text-sm text-gray-700">
                    {k.entwurf} der {k.gesamt} Stellen stammen aus dem Lehrplanentwurf 2027, alle anderen aus dem
                    geltenden Lehrplan.
                  </p>
                )}
                <p className="mt-4 text-sm text-gray-600">Stand {datum(STAND)}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Für wen */}
        <section aria-labelledby="fuer-wen" className="border-t border-gray-200 bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 id="fuer-wen" className="scroll-mt-24 font-heading text-2xl font-bold md:text-3xl" style={{ color: TINTE }}>
              Für wen es besonders passt
            </h2>
            <p className="mt-2 max-w-3xl font-body text-gray-700">
              Abgeleitet aus den Fächern und Stufen mit den meisten Stellen im Lehrplan.
            </p>
            <ul className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {k.fuer_wen.map((w) => {
                const fach = fachZuLehrkraft(w.wer, t.stufen)
                return (
                <li key={`${w.wer}-${w.wo}`} className="border-l-4 pl-5" style={{ borderColor: '#2A8A76' }}>
                  <p className="font-heading text-xl font-bold" style={{ color: TINTE }}>
                    {w.wer}
                  </p>
                  <p className="mt-1 font-body text-sm font-800" style={{ color: '#1E6B5B' }}>
                    {w.wo}, {w.alter}
                  </p>
                  <p className="mt-2 font-body text-gray-800">{w.warum}</p>
                  {fach && (
                    <a
                      href={`/lehrplan-mapping/${t.schultyp_id}?fach=${encodeURIComponent(fach)}`}
                      className="mt-2 inline-block py-1 font-body text-sm font-700 underline underline-offset-4"
                      style={{ color: '#4a2d8a' }}
                    >
                      Lehrplanstellen für dieses Fach zeigen
                    </a>
                  )}
                </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* Fahrplan */}
        <section aria-labelledby="fahrplan" className="px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 id="fahrplan" className="scroll-mt-24 font-heading text-2xl font-bold md:text-3xl" style={{ color: TINTE }}>
              Fahrplan 2026/27 bis 2030/31
            </h2>
            <p className="mt-2 max-w-3xl font-body text-gray-700">
              Was der Lehrplan in jedem Schuljahr vorsieht und wo Skills-UP! dann am besten ansetzt. Wo der Lehrplan
              gleich bleibt, kommt jedes Jahr ein Baustein dazu, so wächst der Einsatz an der Schule Schritt für
              Schritt.
            </p>
            <div
              className="mt-8 hidden gap-8 border-b-2 pb-2 font-body text-sm font-800 text-gray-700 md:grid md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]"
              style={{ borderColor: '#cbbde9' }}
            >
              <span>Schuljahr</span>
              <span>Im Lehrplan</span>
              <span>Mit Skills-UP!</span>
            </div>
            <ol className="font-body">
              {k.fahrplan.map((j) => (
                <li
                  key={j.schuljahr}
                  className="grid gap-3 border-b border-gray-200 py-6 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-8"
                >
                  <p className="font-heading text-2xl font-bold" style={{ color: VIOLETT }}>
                    {j.schuljahr}
                    {j.schuljahr === jetzt && (
                      <span className="mt-1 block font-body text-xs font-800" style={{ color: '#1E6B5B' }}>
                        laufendes Schuljahr
                      </span>
                    )}
                  </p>
                  <div className="min-w-0">
                    <p className="text-xs font-800 text-gray-600 md:hidden">Im Lehrplan</p>
                    <p className="text-gray-800">{j.gilt}</p>
                    <a
                      href={j.beleg.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-700 underline underline-offset-2 [overflow-wrap:anywhere]"
                      style={{ color: VIOLETT }}
                    >
                      {j.beleg.titel}
                      <Extern />
                      <span className="sr-only"> (öffnet in neuem Tab)</span>
                    </a>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-800 text-gray-600 md:hidden">Mit Skills-UP!</p>
                    <p className="text-gray-800">{j.empfehlung}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <LehrplanAtlas daten={mappingFuer(typ)} einzeln />

        {/* Auf einen Blick, Quellen, nächster Schritt */}
        <section aria-labelledby="blick" className="border-t border-gray-200 px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 id="blick" className="scroll-mt-24 font-heading text-2xl font-bold md:text-3xl" style={{ color: TINTE }}>
              Auf einen Blick: {t.kurzname}
            </h2>
            <dl className="mt-8 grid gap-10 font-body md:grid-cols-3">
              <div>
                <dt className="font-heading text-lg font-bold" style={{ color: TINTE }}>
                  Fächer mit den meisten Stellen
                </dt>
                <dd>
                  <ul className="mt-2 space-y-1 text-gray-800">
                    {k.faecher.map(([fach, n]) => (
                      <li key={fach}>
                        {fach}: {stellen(n)}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="font-heading text-lg font-bold" style={{ color: TINTE }}>
                  Module mit den meisten Stellen
                </dt>
                <dd>
                  <ul className="mt-2 space-y-1 text-gray-800">
                    {k.module.map(([modul, n]) => (
                      <li key={modul}>
                        {modul}: {stellen(n)}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              {naechstes && (
                <div>
                  <dt className="font-heading text-lg font-bold" style={{ color: TINTE }}>
                    Was als Nächstes kommt
                  </dt>
                  <dd className="mt-2 text-gray-800">
                    <strong className="font-800">{naechstes.schuljahr}:</strong> {naechstes.gilt}
                  </dd>
                </div>
              )}
            </dl>

            <h2 id="quellen" className="mt-14 font-heading text-xl font-bold" style={{ color: TINTE }}>
              Quellen
            </h2>
            <ul className="mt-3 space-y-3 font-body text-sm text-gray-700 [overflow-wrap:anywhere]">
              {t.lehrplaene.map((l) => (
                <li key={`${l.url}-${l.titel}`}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-700 underline underline-offset-2"
                    style={{ color: VIOLETT }}
                  >
                    {l.titel}
                    <Extern />
                    <span className="sr-only"> (öffnet in neuem Tab)</span>
                  </a>
                  <span className="block">{l.fundstelle}</span>
                  {l.gilt_fuer && <span className="block text-gray-600">{l.gilt_fuer}</span>}
                </li>
              ))}
            </ul>
            {t.quellen.length > 0 && (
              <details className="mt-4 font-body text-sm text-gray-700">
                <summary className="cursor-pointer font-700" style={{ color: VIOLETT }}>
                  Alle {t.quellen.length} Quellen für {t.kurzname}
                </summary>
                <ul className="mt-2 space-y-2 [overflow-wrap:anywhere]">
                  {t.quellen.map((q) => (
                    <li key={`${q.url}-${q.titel}`}>
                      <a
                        href={q.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-700 underline underline-offset-2"
                        style={{ color: VIOLETT }}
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

            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 font-body">
              <Link
                href={demoHref}
                className="rounded-xl px-6 py-3 font-700 btn-primary"
              >
                Testzugang für Ihre Klasse anfragen
              </Link>
              {schulseite && (
                <Link
                  href={`/schulen/${schulseite}`}
                  className="font-700 underline underline-offset-4"
                  style={{ color: VIOLETT }}
                >
                  Skills-UP! an der {t.kurzname} im Unterricht
                </Link>
              )}
              <Link
                href="/lehrplan-mapping"
                className="font-700 underline underline-offset-4"
                style={{ color: VIOLETT }}
              >
                Alle Schulformen im Vergleich
              </Link>
            </div>

            <nav aria-label="Andere Schulformen" className="mt-12 font-body">
              <p className="text-sm font-700 text-gray-600">Andere Schulformen</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {alleSchultypen()
                  .filter((x) => x.id !== typ)
                  .map((x) => (
                    <li key={x.id}>
                      <Link
                        href={`/lehrplan-mapping/${x.id}`}
                        className="inline-block rounded-2xl border px-3.5 py-1.5 text-sm font-700"
                        style={{ borderColor: '#d9d3ea', color: TINTE, background: '#ffffff' }}
                      >
                        {x.kurzname}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

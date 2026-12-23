import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import WillkommenVideos from '@/components/WillkommenVideos'
import LehrplanAtlas from './LehrplanAtlas'
import rohdaten from './daten/mapping.json'
import { MODULE, SIMULATIONEN, UEBUNGEN } from './daten/inventar'
import type { MappingDaten } from './daten/typen'

// Daten: scripts/import-lehrplan-befunde.mjs aus der Recherche vom Dezember 2026,
// geprüft mit scripts/check-lehrplan-daten.mjs (PROJ-4).
const daten = rohdaten as MappingDaten

const URL = 'https://www.digitale-zukunftsbildung.eu/lehrplan-mapping'

export const metadata: Metadata = {
  title: 'Lehrplanmapping Finanzbildung: Skills-UP! für MS, AHS, HAK, HAS, HTL, HLW, PTS und Berufsschule',
  description:
    'Welche Skills-UP!-Module, Simulationen und Übungsblätter passen zu welchem Lehrplanpunkt? Interaktives Mapping für elf Schultypen und jede Schulstufe, mit Fundstelle im Lehrplan.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Lehrplanmapping Finanzbildung: Skills-UP!',
    description: 'Elf Schultypen, jede Schulstufe, jede Zuordnung mit Fundstelle im Lehrplan.',
    url: URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lehrplanmapping Finanzbildung: Skills-UP!',
    description: 'Elf Schultypen, jede Schulstufe, jede Zuordnung mit Fundstelle im Lehrplan.',
  },
}

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Lehrplanmapping Finanzbildung Österreich',
  description:
    'Zuordnung der Skills-UP!-Module, Simulationen und Übungsblätter zu den Lehrplänen von elf österreichischen Schultypen.',
  url: URL,
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitale-zukunftsbildung.eu' },
      { '@type': 'ListItem', position: 2, name: 'Lehrplanmapping', item: URL },
    ],
  },
}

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

// Kernaussage je Schulform für den Seitenkopf, abgeleitet aus den stärksten Treffern im Mapping.
// Jeder Name springt zur Schulform in der Detailansicht (#id).
const STAERKEN: { wer: [string, string][]; was: string }[] = [
  {
    wer: [
      ['Mittelschule', 'ms'],
      ['AHS-Unterstufe', 'ahs-us'],
    ],
    was: '4. Klasse: Konsumfallen, Phishing und Finfluencer zum Übergreifenden Thema Wirtschafts-, Finanz- und Verbraucherbildung.',
  },
  { wer: [['AHS-Oberstufe', 'ahs']], was: 'Sparen, Investieren und Altersvorsorge, von der 5. bis zur 8. Klasse.' },
  {
    wer: [['Handelsakademie', 'hak']],
    was: 'Steuern, Finanzplanung, Bankkonten und Schulden, dazu der geplante Gegenstand Economic & Financial Literacy (Entwurf 2027).',
  },
  {
    wer: [['Handelsschule', 'has']],
    was: 'Ratenkauf, Sparen, Steuern und Schulden im geltenden Lehrplan, dazu die Projektwerkstatt im Lehrplanentwurf 2027.',
  },
  {
    wer: [
      ['HTL', 'htl'],
      ['HLW', 'hlw'],
      ['Tourismusschulen', 'tourismus'],
      ['BAfEP', 'bafep'],
    ],
    was: 'Gehalt, Steuern und Versicherungen für den Berufseinstieg.',
  },
  {
    wer: [
      ['Polytechnische Schule', 'pts'],
      ['Berufsschule', 'berufsschule'],
    ],
    was: 'Erstes Gehalt, Lohnzettel, Haushaltsplan und Schulden zum Berufsstart.',
  },
]

// Überschrift, unter der die geprüften Lehrpläne einer Schulform stehen.
const QUELLENGRUPPE: Record<string, string> = {
  ms: 'Mittelschule und AHS',
  'ahs-us': 'Mittelschule und AHS',
  ahs: 'Mittelschule und AHS',
  pts: 'Polytechnische Schule und Berufsschule',
  berufsschule: 'Polytechnische Schule und Berufsschule',
}

// Kurz erklärt für Leserinnen und Leser ohne Lehrplanwissen.
const BEGRIFFE: [string, string][] = [
  ['Lehrplanstelle', 'Ein Satz oder Spiegelstrich im Lehrplan, der ein Thema verlangt. Die Seite zählt diese Stellen.'],
  ['AHS', 'Allgemeinbildende höhere Schule (Gymnasium), Unterstufe 1. bis 4. Klasse, Oberstufe 5. bis 8. Klasse.'],
  ['HAK und HAS', 'Handelsakademie (5 Jahre, Matura) und Handelsschule (3 Jahre), kaufmännische Schulen.'],
  [
    'HTL, HLW, Tourismusschulen',
    'Höhere technische, wirtschaftliche und touristische Schulen mit 5 Jahrgängen und Matura, dazu Fachschulen.',
  ],
  ['BAfEP und BASOP', 'Bildungsanstalten für Elementarpädagogik und für Sozialpädagogik.'],
  ['Polytechnische Schule', 'Die 9. Schulstufe zwischen Pflichtschule und Lehre.'],
  ['Jahrgang', 'In höheren berufsbildenden Schulen heißt eine Klasse Jahrgang (I. bis V.).'],
  [
    'Übergreifendes Thema',
    'Ein Thema, das alle Fächer gemeinsam tragen, etwa Wirtschafts-, Finanz- und Verbraucherbildung.',
  ],
  [
    'Lehrplanentwurf 2027',
    'Begutachtungsentwurf neuer Lehrpläne für HAK und HAS, die ab dem Schuljahr 2027/28 aufsteigend gelten sollen. Maßgeblich ist die kundgemachte Fassung.',
  ],
]

export default function LehrplanMappingPage() {
  const punkte = daten.schultypen.flatMap((t) => t.stufen.flatMap((s) => s.faecher.flatMap((f) => f.punkte)))
  const entwurf = daten.schultypen.flatMap((t) =>
    t.stufen.flatMap((s) => s.faecher.filter((f) => f.entwurf).flatMap((f) => f.punkte)),
  ).length
  const lehrplaene = new Map<string, { titel: string; fundstelle: string; gruppe: string; schultypen: string[] }>()
  for (const t of daten.schultypen) {
    for (const l of t.lehrplaene) {
      const eintrag = lehrplaene.get(l.url) ?? { titel: l.titel, fundstelle: l.fundstelle, gruppe: QUELLENGRUPPE[t.schultyp_id] ?? 'Berufsbildende mittlere und höhere Schulen', schultypen: [] }
      if (!eintrag.schultypen.includes(t.kurzname)) eintrag.schultypen.push(t.kurzname)
      lehrplaene.set(l.url, eintrag)
    }
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <SiteNav />
      <main id="main-content" style={{ background: '#fbfaff' }}>
        <section className="px-6 pb-12 pt-32">
          <div className="mx-auto max-w-7xl">
            <h1
              className="max-w-4xl font-heading text-4xl font-bold leading-[1.08] md:text-6xl"
              style={{ color: '#1a1040' }}
            >
              Finanzbildung steht im Lehrplan. Skills-UP! liefert den Unterricht dazu.
            </h1>
            <p className="mt-6 max-w-3xl font-body text-lg leading-relaxed text-gray-700 md:text-xl">
              Wir haben {lehrplaene.size} Lehrpläne von elf Schulformen gelesen. An {punkte.length} Stellen verlangt der
              Lehrplan ein Thema, zu dem Skills-UP! fertiges Material hat, jeweils mit Wortlaut und Link zur Quelle.
              Wählen Sie Ihre Schulform:
            </p>
            <dl className="mt-8 grid max-w-6xl gap-x-10 gap-y-5 font-body md:grid-cols-2">
              {STAERKEN.map(({ wer, was }) => (
                <div key={was} className="border-l-2 pl-4" style={{ borderColor: '#9b7ed4' }}>
                  <dt className="font-heading text-lg font-bold">
                    {wer.map(([name, id], i) => (
                      <span key={id}>
                        {i > 0 && (i === wer.length - 1 ? ' und ' : ', ')}
                        <a
                          href={`#${id}`}
                          className="underline decoration-2 underline-offset-4"
                          style={{ color: '#4a2d8a', textDecorationColor: '#cbbde9' }}
                        >
                          {name}
                        </a>
                      </span>
                    ))}
                  </dt>
                  <dd className="text-gray-700">{was}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 max-w-3xl font-body text-sm text-gray-600">
              {entwurf} der {punkte.length} Stellen stammen aus den Lehrplanentwürfen 2027 für HAK und HAS, alle anderen
              aus den geltenden Lehrplänen. Stand {datum(daten.stand)}.
            </p>
            <details className="mt-4 max-w-3xl font-body text-sm text-gray-700">
              <summary className="cursor-pointer font-700" style={{ color: '#4a2d8a' }}>
                Begriffe kurz erklärt
              </summary>
              <dl className="mt-3 space-y-2">
                {BEGRIFFE.map(([begriff, text]) => (
                  <div key={begriff}>
                    <dt className="inline font-700 text-gray-900">{begriff}: </dt>
                    <dd className="inline">{text}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
        </section>

        <LehrplanAtlas daten={daten} />

        <section aria-labelledby="methode-titel" className="border-t border-gray-200 px-6 py-16">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="min-w-0">
              <h2
                id="methode-titel"
                className="font-heading text-2xl font-bold md:text-3xl"
                style={{ color: '#1a1040' }}
              >
                So ist das Mapping entstanden
              </h2>
              <div className="mt-4 space-y-4 font-body leading-relaxed text-gray-700">
                <p>
                  Grundlage sind die geltenden Lehrpläne im Rechtsinformationssystem des Bundes und im Portal der
                  berufsbildenden Schulen. Eigens gekennzeichnet zeigen wir zusätzlich den Begutachtungsentwurf 2026 für
                  HAK und HAS sowie die kundgemachte Neufassung der AHS-Lehrpläne (BGBl. II Nr. 323/2026), die ab dem
                  Schuljahr 2027/28 klassenweise aufsteigend gilt. Aus jedem Lehrplan haben wir die Punkte zur
                  Wirtschafts-, Finanz-, Verbraucher-, Arbeits- und Steuerbildung herausgeschrieben. Gezeigt werden die
                  Stellen, an denen Skills-UP! mit Modul, Simulation oder Übungsblatt ansetzt.
                </p>
                <p>
                  Jeden Punkt haben wir mit dem Volltext aller Module, Simulationen und Übungsblätter abgeglichen. Die
                  Einstufung hat das Skills-UP!-Team vorgenommen, zu jeder Stelle steht der konkrete Mehrwert in einem
                  Satz. Wie weit eine Klasse ein Lernziel erreicht, entscheidet der Unterricht.
                </p>
                <p>
                  Erfasst sind die bundesweiten Lehrpläne, schulautonome Bestimmungen kommen je Schule dazu. In der
                  Berufsschule hat jeder Lehrberuf einen eigenen Lehrplan, gezeigt werden die gemeinsamen Gegenstände
                  und die geprüften Lehrberufe.
                </p>
                <p>
                  Wie das für eine einzelne Schule aussieht, mit Stundentafel und Einsatzplan, zeigt das{' '}
                  <Link
                    href="/lehrplan-mapping/stiftsgymnasium-kremsmuenster"
                    className="font-700 underline underline-offset-2"
                    style={{ color: '#4a2d8a' }}
                  >
                    Beispiel Stiftsgymnasium Kremsmünster
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="min-w-0">
              <h3 className="font-heading text-xl font-bold" style={{ color: '#1a1040' }}>
                Geprüfte Lehrpläne
              </h3>
              <p className="mt-2 font-body text-gray-700">
                {lehrplaene.size} Dokumente, jedes mit Fundstelle und Link zum Original.
              </p>
              <div className="mt-4 divide-y divide-gray-200 border-y border-gray-200 font-body text-sm">
                {[...new Set([...lehrplaene.values()].map((l) => l.gruppe))].map((g) => {
                  const liste = [...lehrplaene.entries()].filter(([, l]) => l.gruppe === g)
                  return (
                    <details key={g} className="py-3">
                      <summary className="cursor-pointer text-base font-700" style={{ color: '#4a2d8a' }}>
                        {g} ({liste.length})
                      </summary>
                      <ul className="mt-2 divide-y divide-gray-200 pl-4">
                        {liste.map(([url, l]) => (
                          <li key={url} className="py-3">
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-700 underline underline-offset-2"
                              style={{ color: '#4a2d8a' }}
                            >
                              {l.titel}
                            </a>
                            <span className="block text-gray-700">{l.fundstelle}</span>
                            <span className="block text-gray-600">Für: {l.schultypen.join(', ')}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-14" style={{ background: 'var(--brand-gradient)' }}>
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-heading text-2xl font-bold leading-snug text-white">
                Skills-UP! im eigenen Unterricht ausprobieren
              </p>
              <p className="mt-1 font-body text-white/80">
                Wir zeigen Ihnen in einer Demo, welche Module zu Ihrem Fach und Ihrer Klasse passen.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/demo-anfragen"
                className="whitespace-nowrap rounded-xl btn-gold px-6 py-3 font-body text-sm font-bold transition-colors"
              >
                Demo anfragen
              </Link>
              <a
                href="https://www.marktplatz-lernapps.at/product-detail?product=859"
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap rounded-xl border border-white/40 px-6 py-3 font-body text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Im Marktplatz Lernapps bestellen
              </a>
            </div>
          </div>
        </section>
      </main>
      <WillkommenVideos anrede="sie" />
      <SiteFooter />
    </>
  )
}

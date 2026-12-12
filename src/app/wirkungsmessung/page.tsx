import type { Metadata } from 'next'
import Image from 'next/image'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import {
  BELEG, STAND, KETTE_LEISTUNG, KETTE_WIRKUNG, STAKEHOLDER, STAND_STIL, ZWECK, SCHRITTE, VERWENDUNG,
  MODELL, KETTEN_TABELLE, DIMENSION_FARBE, EBENEN, ZEITEN, WIRKUNGSBOX, OEKOLOGISCH_HINWEIS,
  KIRKPATRICK, MESSPLAN, GESCHICHTE, STIMMEN, QUELLEN, KENNZAHLEN, QUARTALE, GESAMT, Q_NAME, KPI_NAMEN,
  BEGRIFFE, VEREIN, ZIELE_2027, AUSGANGSLAGE, WIRKUNGSZIELE, WIRKUNGSZIELE_HINWEIS, AUSBLICK_MESSUNG, QUELLEN_ANLEHNUNG,
  STIMMEN_LERNENDE, LEHRKRAEFTE_HINWEIS,
  fmt, wert, quartalName,
  type Beleg, type KpiStatus, type KpiZelle,
} from './daten'
import { Chip, ErfahrungsVideo, GruppenKette, KapitelNav, KetteInteraktiv, KpiExplorer, PdfKnopf, StakeholderFilter, WirkungsboxFilter, type KettenStufe } from './interaktiv'

// Wirkungsbericht Skills-UP!, seit 18.11.2026 vorübergehend wieder passwortgeschützt (src/middleware.ts), nicht in Sitemap, noindex.
// Aufbau: runde-4-berichtsstruktur.md (strategisch oben, Zahlen unten). Druckfassung über @media print und print:-Klassen.

const URL = 'https://www.digitale-zukunftsbildung.eu/wirkungsmessung'

export const metadata: Metadata = {
  title: 'Wirkungsbericht Skills-UP! | Digitale Zukunftsbildung',
  description: 'Wirkungslogik, Ergebnisse und Kennzahlen von Skills-UP!.',
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Wirkungsbericht Skills-UP!',
    description: 'Wie Skills-UP! junge Menschen im Umgang mit Geld stärkt: Wirkungslogik, Ergebnisse und Kennzahlen.',
    url: URL,
    type: 'article',
  },
}

const INK = '#1a1040'
const TEXT2 = '#4c5260'
// Keine Karten: Inhalte stehen frei auf Weiß, ein farbiger Streifen links ordnet sie. Farbe wechselt je Position (STREIFEN_CSS).
const KARTE = 'streifen border-l-[3px] pl-5 md:pl-6 min-w-0 break-inside-avoid'
const STREIFEN_CSS = `
  .streifen { border-color: #4a2d8a; }
  .streifen:nth-child(4n+1) { border-color: #1a1040; }
  .streifen:nth-child(4n+2) { border-color: #4a2d8a; }
  .streifen:nth-child(4n+3) { border-color: #6b4db0; }
  .streifen:nth-child(4n) { border-color: #9b7ed4; }
`
const KAPITEL_FARBE = ['#1a1040', '#4a2d8a', '#6b4db0', '#1a1040', '#4a2d8a', '#6b4db0']

const KAPITEL = [
  { id: 'ansatz', titel: 'Ansatz', text: 'Warum es Skills-UP! gibt und wie es arbeitet.' },
  { id: 'wirkungslogik', titel: 'Wirkungslogik', text: 'Von Input bis Impact, für jede betroffene Gruppe.' },
  { id: 'erreicht', titel: 'Erreicht', text: 'Zwei Phasen, von Workshops zur Plattform.' },
  { id: 'zahlen', titel: 'Zahlen', text: 'Kennzahlen je Quartal zum Erkunden.' },
  { id: 'methode', titel: 'Methode', text: 'Wie wir messen und wie wir zählen.' },
  { id: 'ausblick', titel: 'Ausblick', text: 'Ziele bis Ende 2027 und die nächsten Schritte.' },
]

const PERSON: Record<string, { foto: string; position: string }> = {
  'Dr. Stefan Bauer': { foto: '/fotos/skillsUP-10.jpg', position: '50% 30%' },
  'Marina Winkler, MA': { foto: '/fotos/skillsUP-8.jpg', position: '50% 30%' },
}

function BelegChip({ beleg }: { beleg: Beleg }) {
  return <Chip beleg={beleg} />
}

function Capybara({ className }: { className: string }) {
  return (
    <Image src="/capybara-mascot.png" alt="" aria-hidden="true" width={540} height={675}
      className={`pointer-events-none select-none absolute opacity-[0.06] ${className}`} />
  )
}

/** Kapitel im Stil der Startseite: Pille, große Überschrift, gedämpfte Einleitung. Im Druck auf neuer Seite. */
function Kapitel({ id, nr, titel, intro, children }: { id: string; nr: number; titel: string; intro: string; children: React.ReactNode }) {
  return (
    <section id={id} className="kapitel relative scroll-mt-32 py-14 md:py-20 px-6 bg-white">
      <div className="relative max-w-6xl mx-auto">
        <div className="max-w-3xl mb-12 md:mb-16 border-l-[6px] pl-6 md:pl-8" style={{ borderColor: KAPITEL_FARBE[nr - 1] }}>
          <p className="font-body text-sm font-700 mb-2" style={{ color: KAPITEL_FARBE[nr - 1] }}>Kapitel {nr}</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-balance" style={{ color: INK }}>{titel}</h2>
          <p className="text-text-muted text-lg font-body">{intro}</p>
        </div>
        <div className="space-y-16 md:space-y-20">{children}</div>
      </div>
    </section>
  )
}

function Teil({ id, titel, intro, children }: { id: string; titel: string; intro?: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-36">
      <div className="max-w-3xl mb-8">
        <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3 text-balance" style={{ color: INK }}>{titel}</h3>
        {intro && <p className="font-body text-base md:text-lg" style={{ color: TEXT2 }}>{intro}</p>}
      </div>
      {children}
    </div>
  )
}

/** Zitatband zwischen den Kapiteln, Foto am Rand. */
function Zitat({ text, person, rolle, dunkel = false }: { text: string; person: string; rolle: string; dunkel?: boolean }) {
  const p = PERSON[person]
  return (
    <aside className={`zitat relative overflow-hidden px-6 py-12 md:py-14 break-inside-avoid ${dunkel ? 'text-white' : ''}`}
      style={{ background: dunkel ? '#4a2d8a' : '#f3f1f9' }}>
      <figure className={`relative max-w-5xl mx-auto grid gap-8 items-center ${p ? 'md:grid-cols-[9rem_minmax(0,1fr)]' : ''}`}>
        {p && (
          <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden mx-auto md:mx-0">
            <Image src={p.foto} alt={person} fill sizes="144px" className="object-cover" style={{ objectPosition: p.position }} />
          </div>
        )}
        <div>
          <span aria-hidden="true" className="block font-heading text-7xl leading-[0.6] h-10 text-primary-light">„</span>
          <blockquote className="font-heading text-2xl md:text-3xl leading-snug text-balance" style={{ color: dunkel ? '#fff' : INK }}>{text}“</blockquote>
          <figcaption className={`mt-5 font-body text-sm ${dunkel ? 'text-white/80' : ''}`} style={dunkel ? undefined : { color: TEXT2 }}>
            <strong className={dunkel ? 'text-white' : ''} style={dunkel ? undefined : { color: INK }}>{person}</strong>, {rolle}
          </figcaption>
        </div>
      </figure>
    </aside>
  )
}

const KPI_STIL: Record<KpiStatus, React.CSSProperties> = {
  gemessen: { color: '#212529' },
  eingeschränkt: { background: '#FDF0E6', color: '#8A4210' },
  fehlt: { color: '#6C757D' },
}

function zelle(z: KpiZelle | undefined, einheit: string) {
  if (!z || z.wert === null) return 'nicht erfasst'
  const s = fmt(z.wert, Number.isInteger(z.wert) ? 0 : 1)
  return einheit === 'Anzahl' ? s : `${s} ${einheit}`
}

const qKurz = (q: string) => quartalName(q).replace('. Quartal', '. Q.')

function Balken({ anteil, label }: { anteil: number; label: string }) {
  return (
    <div className="w-full h-3 rounded-full bg-primary-50" title={label}>
      <div className="h-full rounded-full bg-primary-medium" style={{ width: `${Math.max(2, Math.min(100, anteil))}%` }} />
    </div>
  )
}

function KennzahlenTabelle() {
  return (
    <div className="overflow-x-auto border-t-2 border-primary-dark">
      <table className="min-w-[860px] print:min-w-0 w-full text-left font-body text-sm print:text-[10px]">
        <caption className="sr-only">Plattformkennzahlen je Quartal und gesamt</caption>
        <thead className="text-gray-900 border-b border-gray-100">
          <tr>
            <th scope="col" className="px-4 py-3 print:px-2 print:py-1 font-heading">Bereich</th>
            <th scope="col" className="px-4 py-3 print:px-2 print:py-1 font-heading">Kennzahl</th>
            {QUARTALE.map((q) => <th key={q} scope="col" className="px-4 py-3 print:px-2 print:py-1 font-heading text-right whitespace-nowrap">{qKurz(q)}</th>)}
            <th scope="col" className="px-4 py-3 print:px-2 print:py-1 font-heading text-right bg-primary-50">Gesamt</th>
            <th scope="col" className="px-4 py-3 print:px-2 print:py-1 font-heading">Hinweis</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {KENNZAHLEN.kpis.map((k, i) => {
            const neu = i === 0 || KENNZAHLEN.kpis[i - 1].ast !== k.ast
            const letzt = k.werte[QUARTALE[QUARTALE.length - 1]]
            return (
              <tr key={k.kpi}>
                <td className="px-4 py-2.5 print:px-2 print:py-1 font-700 text-gray-900 whitespace-nowrap">{neu ? k.ast : ''}</td>
                <td className="px-4 py-2.5 print:px-2 print:py-1 text-gray-900">{k.kpi.replace('Nordstern: ', '')}</td>
                {[...QUARTALE, GESAMT].map((q) => (
                  <td key={q} className={`px-4 py-2.5 print:px-2 print:py-1 text-right tabular-nums whitespace-nowrap ${q === GESAMT ? 'font-700' : ''}`} style={KPI_STIL[k.werte[q]?.status ?? 'fehlt']}>
                    {zelle(k.werte[q], k.einheit)}
                  </td>
                ))}
                <td className="px-4 py-2.5 print:px-2 print:py-1 text-xs print:text-[9px]" style={{ color: TEXT2 }}>
                  {[...new Set([letzt?.hinweis && `${qKurz(QUARTALE[QUARTALE.length - 1])}: ${letzt.hinweis}`, k.werte[GESAMT]?.hinweis && `Gesamt: ${k.werte[GESAMT].hinweis}`].filter(Boolean))].join('; ')}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const DRUCK_CSS = `
@media print {
  @page { size: A4; margin: 14mm 12mm 16mm; }
  html { scroll-behavior: auto !important; }
  html, body { background: #fff !important; }
  * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body > header, header.fixed, footer { display: none !important; }
  .kapitel { break-before: page; padding-top: 0 !important; padding-bottom: 8mm !important; }
  .kapitel .space-y-16 > * + * { margin-top: 10mm !important; }
  .zitat { padding-top: 8mm !important; padding-bottom: 8mm !important; }
  .willkommen { break-after: page; padding-top: 0 !important; }
  .shadow-card { box-shadow: none !important; }
  article, figure, li, tr, dl > div { break-inside: avoid; }
  h2, h3, h4 { break-after: avoid; }
  /* A4 ist schmaler als der md-Breakpoint: Spalten und Größen für den Druck fest setzen */
  html { font-size: 10.5px !important; }
  .sm\\:grid-cols-2, .md\\:grid-cols-2, .lg\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
  .md\\:grid-cols-3, .lg\\:grid-cols-3, .xl\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
  .lg\\:grid-cols-4, .xl\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
  .lg\\:grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; }
  .md\\:grid-cols-\\[9rem_minmax\\(0\\2c 1fr\\)\\] { grid-template-columns: 7rem minmax(0, 1fr) !important; }
  .lg\\:grid-cols-\\[minmax\\(0\\2c 7fr\\)_minmax\\(0\\2c 5fr\\)\\] { grid-template-columns: 7fr 5fr !important; }
  .md\\:grid-cols-\\[minmax\\(0\\2c 1fr\\)_minmax\\(0\\2c 2fr\\)\\] { grid-template-columns: 1fr 2fr !important; }
  .md\\:grid-cols-\\[minmax\\(0\\2c 1fr\\)_auto\\] { grid-template-columns: 1fr auto !important; }
  .kapitel .mb-12 { margin-bottom: 6mm !important; }
  .kapitel .mb-8 { margin-bottom: 4mm !important; }
  .willkommen .mt-16 { margin-top: 8mm !important; }
  .p-8, .md\\:p-12 { padding: 4mm !important; }
}
`

export default function WirkungsberichtPage() {
  const w = KETTE_WIRKUNG
  const stufen: KettenStufe[] = [
    ...KETTE_LEISTUNG.map((g) => ({ id: g.id, titel: g.titel, frage: g.frage, ton: g.id === 'input' ? 'input' as const : 'leistung' as const, punkte: g.punkte })),
    {
      id: 'brutto', titel: 'Bruttowirkung', frage: 'Was verändert sich (Outcome)?', ton: 'wirkung',
      punkte: [...w.bruttoIntendiert.punkte, ...w.bruttoUnintendiert.punkte.map((p) => ({ ...p, text: `Unintendiert: ${p.text}` }))],
    },
    { id: 'deadweight', titel: w.deadweight.titel, frage: 'Was wäre ohnehin passiert?', ton: 'abzug', punkte: [], text: w.deadweight.text },
    { id: 'netto', titel: 'Nettowirkung', frage: 'Was geht auf Skills-UP! zurück (Impact)?', ton: 'netto', punkte: [], text: w.netto.text },
  ]
  const maxAktiv = Math.max(...QUARTALE.map((q) => wert(KPI_NAMEN.aktiv, q)))

  return (
    <>
      <style>{DRUCK_CSS}</style>
      <style>{STREIFEN_CSS}</style>
      <SiteNav />
      <main id="main-content" className="bg-white">
        {/* Willkommen */}
        <section id="willkommen" className="willkommen relative overflow-hidden pt-32 md:pt-40 pb-12 md:pb-16 px-6 bg-white">
          <Capybara className="-right-16 top-24 w-[26rem] hidden md:block" />
          <div className="relative max-w-7xl mx-auto">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <Image src="/fotos/Logo.png" alt="Skills-UP!" width={72} height={72} className="rounded-2xl" />
                </div>
                <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-balance" style={{ color: INK }}>
                  Willkommen beim Wirkungsbericht von <span className="text-primary-medium">Skills-UP!</span>
                </h1>
                <p className="text-text-muted text-lg md:text-xl font-body mb-6">
                  Wir wollen wissen, ob Skills-UP! junge Menschen im Umgang mit Geld tatsächlich stärkt. Dieser Bericht zeigt, wie
                  unsere Arbeit wirken soll, was wir bisher erreicht haben und wie wir es messen.
                </p>
                <p className="font-body text-base text-gray-900 mb-8">Stand {STAND}.</p>
                <div className="flex flex-wrap items-center gap-4">
                  <PdfKnopf />
                  <a href="#ansatz" className="print:hidden inline-flex items-center gap-2 text-sm font-body font-700 text-primary-dark hover:text-primary-medium">Zum Bericht</a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {(['Marina Winkler, MA', 'Dr. Stefan Bauer'] as const).map((n, i) => (
                  <figure key={n} className={`${i === 1 ? 'mt-12' : ''}`}>
                    <div className="relative aspect-[3/4] rounded-[4px] overflow-hidden">
                      <Image src={PERSON[n].foto} alt={n} fill sizes="(min-width: 1024px) 240px, 45vw" className="object-cover" style={{ objectPosition: '50% 25%' }} />
                    </div>
                    <figcaption className="mt-3 font-body text-sm">
                      <strong style={{ color: INK }}>{n}</strong>
                      <span className="block text-xs" style={{ color: TEXT2 }}>{STIMMEN.find((s) => s.person === n)?.rolle}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Auf einen Blick */}
            <div className="mt-16">
              <h2 className="font-heading font-bold text-2xl mb-8" style={{ color: INK }}>Auf einen Blick</h2>
              <div className="grid gap-x-8 gap-y-10 grid-cols-2 lg:grid-cols-5">
                {[
                  { n: fmt(VEREIN.lehrlinge), t: 'Lehrlinge in Workshops begleitet', h: 'Teilnehmende, 2022 bis Juni 2026', b: 'verein' as Beleg },
                  { n: fmt(VEREIN.lehrkraefte), t: 'Lehrkräfte und Ausbildungs\u00ADverantwortliche eingebunden', h: 'Personen, 2022 bis Juni 2026', b: 'verein' as Beleg },
                  { n: fmt(wert(KPI_NAMEN.reg)), t: 'Lernende auf der Plattform registriert', h: `Konten, April 2026 bis ${STAND}`, b: 'gemessen' as Beleg },
                  { n: fmt(VEREIN.lizenzen), t: 'Lizenzen abgeschlossen', h: 'Marktplatz Lern-Apps, bis Juni 2026', b: 'verein' as Beleg },
                  { n: fmt(VEREIN.lizenzenNeu), t: 'Lizenzen neu erteilt', h: 'Herbst 2026, Abschluss bis Ende Juni 2027. Erteilte Lizenzen, keine erreichten Lernenden', b: 'verein' as Beleg },
                ].map((k) => (
                  <div key={k.t} className="min-w-0">
                    <p className="font-heading font-bold text-4xl md:text-6xl text-primary-dark tabular-nums leading-none">{k.n}</p>
                    <p className="font-body text-sm md:text-base text-gray-900 mt-3 leading-snug">{k.t}</p>
                    <p className="font-body text-xs mt-1 mb-3" style={{ color: TEXT2 }}>{k.h}</p>
                    <BelegChip beleg={k.b} />
                  </div>
                ))}
              </div>
              <p className="font-body text-sm mt-8 max-w-3xl" style={{ color: TEXT2 }}>
                Die Zahlen sind seit 2022 aufsummiert und werden nicht zu einer Gesamtzahl addiert: Lizenzen und registrierte
                Lernende können sich überschneiden, weil viele Lernende über eine Lizenz auf die Plattform kommen.
              </p>
            </div>

            {/* Inhalt */}
            <nav aria-label="Inhalt des Berichts" className="mt-16">
              <h2 className="font-heading font-bold text-2xl mb-4" style={{ color: INK }}>Inhalt</h2>
              <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {KAPITEL.map((k, i) => (
                  <li key={k.id}>
                    <a href={`#${k.id}`} className="group flex items-baseline gap-4 py-4 border-b border-primary-medium/20 h-full hover:border-primary-dark transition-colors">
                      <span className="shrink-0 font-heading font-bold text-2xl tabular-nums" style={{ color: KAPITEL_FARBE[i] }}>{i + 1}</span>
                      <span>
                        <span className="block font-heading font-bold text-lg" style={{ color: INK }}>{k.titel}</span>
                        <span className="block font-body text-sm" style={{ color: TEXT2 }}>{k.text}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {(Object.keys(BELEG) as Beleg[]).filter((k) => k !== 'gemessen' && k !== 'verein').map((k) => (
                  <p key={k} className="font-body text-xs flex items-center gap-2" style={{ color: TEXT2 }}><BelegChip beleg={k} /> {BELEG[k].erklaerung}</p>
                ))}
              </div>
            </nav>
          </div>
        </section>

        <KapitelNav kapitel={KAPITEL} />

        {/* 1 Ansatz */}
        <Kapitel id="ansatz" nr={1} titel="Ausgangslage und Ansatz" intro="Wofür es Skills-UP! gibt, wen es erreichen will und auf welchen drei Wegen.">
          <div className="grid gap-10 lg:grid-cols-2 items-start">
            <div>
              <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4" style={{ color: INK }}>Das Problem</h3>
              <p className="font-body text-lg text-gray-900 leading-relaxed">{AUSGANGSLAGE.problem}</p>
            </div>
            <div>
              <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4" style={{ color: INK }}>Unser Ansatz</h3>
              <p className="font-body text-lg text-gray-900 leading-relaxed">{AUSGANGSLAGE.ansatz}</p>
            </div>
          </div>
          <div>
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-8" style={{ color: INK }}>Drei Wege zur Wirkung</h3>
            <ol className="grid gap-6 md:grid-cols-3">
              {AUSGANGSLAGE.saeulen.map((s, i) => (
                <li key={s.titel} className={`${KARTE}`}>
                  <span className="block font-heading font-bold text-3xl text-primary-dark mb-2 tabular-nums">{i + 1}</span>
                  <h4 className="font-heading font-bold text-xl mb-2" style={{ color: INK }}>{s.titel}</h4>
                  <p className="font-body text-sm text-gray-900 leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="border-l-[3px] border-primary-light pl-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center">
            <div>
              <h3 className="font-heading font-bold text-xl" style={{ color: INK }}>Für wen und wozu</h3>
              <p className="font-body text-sm mt-1" style={{ color: TEXT2 }}>{ZWECK}</p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {AUSGANGSLAGE.zielgruppen.map((z) => <li key={z} className="font-body text-sm font-700 text-primary-dark border border-primary-medium/30 rounded-full px-4 py-1.5">{z}</li>)}
            </ul>
          </div>
        </Kapitel>

        <Zitat {...STIMMEN[0]} />

        {/* 2 Wirkungslogik */}
        <Kapitel id="wirkungslogik" nr={2} titel="Unsere Wirkungslogik"
          intro="Von Input bis Impact, für jede betroffene Gruppe, nach Ebene, Zeit und Dimension.">
          <Teil id="kette" titel="Wirkungskette" intro="Sechs Stufen. Input ist das, was wir einsetzen. Aktivitäten und Output bilden die Leistung, die letzten drei Stufen die Wirkung. Nettowirkung ist Bruttowirkung minus nicht zurechenbarer Anteil. Stufe anklicken.">
            <KetteInteraktiv stufen={stufen} />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <p className="font-body text-sm border-l-[3px] border-primary-dark pl-5" style={{ color: TEXT2 }}>
                <strong className="text-gray-900">Gesellschaftlicher Wert:</strong> die Summe der Bruttowirkungen. Er lässt sich teilweise schon heute zeigen.
              </p>
              <p className="font-body text-sm border-l-[3px] border-primary-light pl-5" style={{ color: TEXT2 }}>
                <strong className="text-gray-900">Gesellschaftlicher Mehrwert:</strong> die Summe der Nettowirkungen. Er braucht den Vergleich mit Klassen ohne Skills-UP! und ist noch nicht belegt.
              </p>
            </div>
          </Teil>

          <Teil id="stakeholder" titel="Wer betroffen ist" intro="Zehn Gruppen aus dem Wirkungsmodell, dazu Lehrkräfte und Lehrbetriebe als eigene Gruppen. Priorität 1 messen wir zuerst.">
            <StakeholderFilter gruppen={STAKEHOLDER} />
          </Teil>

          <Teil id="wirkungsmodell" titel="Wirkungsmodell" intro="Was wir einsetzen und tun, was dabei herauskommt und welche Wirkungen wir je Gruppe erwarten.">
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                { titel: 'Input', farbe: '#1E6B5B', inhalt: MODELL.input.map((t) => ({ text: t, beleg: null as Beleg | null })) },
                { titel: 'Aktivitäten', farbe: '#4a2d8a', inhalt: MODELL.aktivitaeten.map((t) => ({ text: t, beleg: null as Beleg | null })) },
                { titel: 'Output', farbe: '#6b4db0', inhalt: MODELL.output.map((o) => ({ text: o.text, beleg: o.beleg as Beleg | null })) },
              ].map((b, i) => (
                <div key={b.titel} className="min-w-0 break-inside-avoid">
                  <h4 className="font-heading font-bold text-lg mb-4 flex items-center justify-between gap-3 border-b-2 pb-2" style={{ color: b.farbe, borderColor: b.farbe }}>{b.titel}{i < 2 && <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><line x1="4" y1="12" x2="20" y2="12" /><polyline points="14 6 20 12 14 18" /></svg>}</h4>
                  <ul className="flex flex-wrap gap-2">
                    {b.inhalt.map((x) => (
                      <li key={x.text} className="font-body text-[13px] text-gray-900 rounded-full px-3 py-1.5" style={{ background: `${b.farbe}10` }}>
                        {x.text}{x.beleg && <> <BelegChip beleg={x.beleg} /></>}
                      </li>
                    ))}
                  </ul>
                  {b.titel === 'Output' && <p className="font-body text-xs mt-3" style={{ color: TEXT2 }}>{LEHRKRAEFTE_HINWEIS}</p>}
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {MODELL.wirkungen.map((g) => (
                <div key={g.gruppe} className={KARTE}>
                  <h4 className="font-heading font-bold text-base mb-3" style={{ color: INK }}>{g.gruppe}</h4>
                  <ul className="space-y-2 font-body text-[13px] text-gray-900">
                    {g.punkte.map((p) => <li key={p} className="flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-light shrink-0" aria-hidden="true" />{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Teil>

          <Teil id="je-gruppe" titel="Wirkungskette je Gruppe" intro="Für die vier wichtigsten Gruppen, Stufe für Stufe. Gruppe wählen.">
            <GruppenKette zeilen={KETTEN_TABELLE} />
          </Teil>

          <Teil id="wirkungsbox" titel="Wirkungsbox" intro="Welche Wirkungen entstehen, wo sie strukturell entstehen und wann. Dimension wählen, um sie hervorzuheben. Alle Einträge sind Hypothesen.">
            <WirkungsboxFilter ebenen={EBENEN} zeiten={ZEITEN} box={WIRKUNGSBOX} farben={DIMENSION_FARBE} hinweis={OEKOLOGISCH_HINWEIS} />
          </Teil>
        </Kapitel>

        <Zitat {...STIMMEN[2]} dunkel />

        {/* 3 Erreicht */}
        <Kapitel id="erreicht" nr={3} titel="Was wir erreicht haben"
          intro="Zuerst haben wir vor allem Lehrlinge in Workshops begleitet. Heute lernen auf der Plattform vor allem Jugendliche an Schulen, die über den Marktplatz Lern-Apps kommen. Beide Phasen zeigen wir getrennt.">
          <Teil id="phasen" titel="Zwei Phasen, zwei Zielgruppen"
            intro="Seit 2022 Workshops mit Lehrlingen, seit April 2026 zusätzlich die Plattform für Schulen.">
            <div className="grid gap-6 lg:grid-cols-2">
              <figure className={`${KARTE}`}>
                <figcaption className="flex items-start justify-between gap-3 mb-6">
                  <div>
                    <p className="font-body text-xs font-700 uppercase tracking-widest text-primary-medium">Phase 1, 2022 bis Juni 2026</p>
                    <h4 className="font-heading font-bold text-xl mt-1" style={{ color: INK }}>Lehrlinge in Workshops</h4>
                  </div>
                  <BelegChip beleg="verein" />
                </figcaption>
                <div className="flex items-end gap-3 h-44" role="img" aria-label={VEREIN.lehrlingeJahr.map((j) => `${j.jahr}: ${j.n}`).join(', ')}>
                  {VEREIN.lehrlingeJahr.map((j) => (
                    <div key={j.jahr} className="flex-1 h-full flex flex-col justify-end items-center gap-2" title={`${j.jahr}: ${j.n} Lehrlinge`}>
                      <span className="font-heading font-bold text-base tabular-nums" style={{ color: INK }}>{j.n}</span>
                      <div className="w-full max-w-[3.5rem] rounded-t-lg bg-primary-medium" style={{ height: `${(j.n / 240) * 100}%` }} />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-2 border-t border-gray-200 pt-2">
                  {VEREIN.lehrlingeJahr.map((j) => <span key={j.jahr} className="flex-1 text-center font-body text-xs" style={{ color: TEXT2 }}>{j.jahr}</span>)}
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  {[
                    [fmt(VEREIN.lehrlinge), 'Lehrlinge direkt begleitet'],
                    [fmt(VEREIN.lehrkraefte), `Lehrkräfte eingebunden, ${VEREIN.lehrkraefteBerufsschule} an ${VEREIN.berufsschulen} Berufsschulen`],
                    [fmt(VEREIN.workshops), 'Workshops, drei je Berufsschule'],
                    [fmt(VEREIN.rueckmeldungen), 'Rückmeldungen seit 2022'],
                  ].map(([z, t]) => (
                    <div key={t}>
                      <dt className="font-heading font-bold text-2xl text-primary-dark tabular-nums">{z}</dt>
                      <dd className="font-body text-xs" style={{ color: TEXT2 }}>{t}</dd>
                    </div>
                  ))}
                </dl>
              </figure>
              <figure className={`${KARTE}`}>
                <figcaption className="flex items-start justify-between gap-3 mb-6">
                  <div>
                    <p className="font-body text-xs font-700 uppercase tracking-widest text-status-teal">Phase 2, ab April 2026</p>
                    <h4 className="font-heading font-bold text-xl mt-1" style={{ color: INK }}>Lernende an Schulen auf der Plattform</h4>
                  </div>
                  <BelegChip beleg="gemessen" />
                </figcaption>
                <div className="flex items-end gap-3 h-44" role="img" aria-label={QUARTALE.map((q) => `${quartalName(q)}: ${wert(KPI_NAMEN.aktiv, q)} aktive Lernende`).join(', ')}>
                  {QUARTALE.map((q) => {
                    const n = wert(KPI_NAMEN.aktiv, q)
                    return (
                      <div key={q} className="flex-1 h-full flex flex-col justify-end items-center gap-2" title={`${quartalName(q)}: ${n} aktive Lernende`}>
                        <span className="font-heading font-bold text-base tabular-nums" style={{ color: INK }}>{fmt(n)}</span>
                        <div className="w-full max-w-[3.5rem] rounded-t-lg bg-status-teal" style={{ height: `${(n / maxAktiv) * 100}%` }} />
                      </div>
                    )
                  })}
                </div>
                <div className="flex gap-3 mt-2 border-t border-gray-200 pt-2">
                  {QUARTALE.map((q) => <span key={q} className="flex-1 text-center font-body text-xs" style={{ color: TEXT2 }}>{qKurz(q)}</span>)}
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  {[
                    [fmt(wert(KPI_NAMEN.reg)), 'Lernende registriert'],
                    [fmt(wert(KPI_NAMEN.aktiv)), 'davon aktiv seit April'],
                    [fmt(wert(KPI_NAMEN.nordstern)), 'mit bestandenem Modulquiz'],
                    [fmt(VEREIN.standorte), 'Schulstandorte (Vereinsangabe)'],
                  ].map(([z, t]) => (
                    <div key={t}>
                      <dt className="font-heading font-bold text-2xl text-status-teal tabular-nums">{z}</dt>
                      <dd className="font-body text-xs" style={{ color: TEXT2 }}>{t}</dd>
                    </div>
                  ))}
                </dl>
                {KENNZAHLEN.laufend && <p className="font-body text-xs mt-5" style={{ color: TEXT2 }}>Das {Q_NAME.replace(' (', ' läuft noch (')}.</p>}
              </figure>
            </div>
          </Teil>
        </Kapitel>

        <Zitat text={GESCHICHTE.zitat} person="Lehrling bei TGW Logistics" rolle="hat im Workshop ein Sparziel gesetzt und den Führerschein angespart" />

        {/* 4 Zahlen */}
        <Kapitel id="zahlen" nr={4} titel="Die Zahlen im Detail"
          intro={`${KENNZAHLEN.kpis.length} Kennzahlen aus den Nutzerdaten der Plattform, je Quartal und gesamt. Gesamt zählt jede Person einmal, nicht die Summe der Quartale.`}>
          <Teil id="explorer" titel="Kennzahlen-Explorer" intro="Bereich wählen, Kennzahl anklicken, über die Säulen fahren für Basis und Hinweis.">
            <KpiExplorer kpis={KENNZAHLEN.kpis} quartale={QUARTALE} />
            <details className="mt-6 group print:hidden">
              <summary className="cursor-pointer list-none inline-flex items-center gap-2 font-body text-sm font-700 text-primary-dark hover:text-primary-medium">
                <span className="transition-transform group-open:rotate-90" aria-hidden="true">›</span> Kennzahlen als Tabelle
              </summary>
              <div className="mt-4"><KennzahlenTabelle /></div>
            </details>
            <div className="hidden print:block"><KennzahlenTabelle /></div>
          </Teil>
        </Kapitel>

        <ErfahrungsVideo id="xQAagmEsEiA" titel="Lena von TGW Logistics über ihre Erfahrung mit Skills-UP!"
          person="Lena" rolle="hat das Programm als Lehrling bei TGW Logistics durchlaufen und ist heute Alumna. Beleg: Erfahrungsbericht des Vereins, 2025." />

        <Zitat {...STIMMEN[3]} />

        {/* 5 Methode */}
        <Kapitel id="methode" nr={5} titel="Wie wir messen" intro="Das Vorgehen in sieben Schritten, was wir aus Nutzerdaten messen und wie die Begriffe gezählt werden. Quantitative und qualitative Erhebungen sind geplant, mit Schulbesuchen ab April 2027 im zweiten Semester.">
          <Teil id="vorgehen" titel="Wirkungsanalyse in sieben Schritten" intro="Der Stand je Schritt. Für eine Aussage zur Nettowirkung brauchen wir die Schritte 4 bis 6.">
            <ol className="relative border-l-2 border-primary-100 ml-4 space-y-6">
              {SCHRITTE.map((s) => {
                const st = STAND_STIL[s.stand]
                return (
                  <li key={s.nr} className={`relative pl-8 ${s.unter ? 'md:ml-10' : ''}`}>
                    <span className="absolute -left-[13px] top-1 w-6 h-6 rounded-full border-2 border-white" style={{ background: st.fg }} aria-hidden="true" />
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <span className="font-body text-xs font-700 uppercase tracking-widest" style={{ color: TEXT2 }}>Schritt {s.nr}{s.optional ? ', optional' : ''}</span>
                      <span className="font-body text-xs font-700 px-2.5 py-0.5 rounded-full" style={{ background: st.bg, color: st.fg }}>{st.label}</span>
                    </div>
                    <h4 className="font-heading font-bold text-lg" style={{ color: INK }}>{s.titel}</h4>
                    <p className="font-body text-sm text-gray-900 max-w-3xl">{s.text}{s.beleg && <> <BelegChip beleg={s.beleg} /></>}</p>
                  </li>
                )
              })}
            </ol>
            <div className="grid gap-6 md:grid-cols-3 mt-12">
              {VERWENDUNG.map((v) => (
                <div key={v.titel} className="bg-primary-50 p-6 min-w-0 break-inside-avoid">
                  <h4 className="font-heading font-bold text-base mb-1" style={{ color: INK }}>{v.titel}</h4>
                  <p className="font-body text-sm text-gray-900">{v.text}</p>
                </div>
              ))}
            </div>
          </Teil>

          <Teil id="messplan" titel="Messplan aus Nutzerdaten" intro="Die vier Ebenen nach Kirkpatrick zeigen, wie tief die Messung aus Nutzerdaten reicht.">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mb-10">
              {KIRKPATRICK.map((k, i) => (
                <article key={k.ebene} className={`${KARTE}`}>
                  <div className="flex items-center gap-2 mb-3" aria-hidden="true">
                    {[0, 1, 2, 3].map((j) => <span key={j} className={`h-1.5 flex-1 rounded-full ${j <= i ? 'bg-primary-medium' : 'bg-primary-50'}`} />)}
                  </div>
                  <h4 className="font-heading font-bold text-base mb-1" style={{ color: INK }}>{k.ebene}</h4>
                  <p className="font-body text-sm text-gray-900">{k.was}</p>
                  <p className="font-body text-xs mt-3" style={{ color: TEXT2 }}>{k.methode}</p>
                  <p className="font-body text-xs mt-3 text-gray-900">{k.stand} <BelegChip beleg={k.beleg} /></p>
                </article>
              ))}
            </div>
            <div className="overflow-x-auto border-t-2 border-primary-dark">
              <table className="min-w-[900px] print:min-w-0 w-full text-left font-body text-sm print:text-[10px]">
                <thead className="border-b border-gray-100 text-gray-900">
                  <tr>{['Wirkung', 'Indikator', 'Methode', 'Zeitpunkt', 'Quelle', 'Status'].map((t) => <th key={t} scope="col" className="px-4 py-3 print:px-2 font-heading">{t}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100 align-top">
                  {MESSPLAN.map((m) => (
                    <tr key={m.wirkung}>
                      <th scope="row" className="px-4 py-3 print:px-2 font-700 text-gray-900">{m.wirkung}</th>
                      <td className="px-4 py-3 print:px-2">{m.indikator}</td>
                      <td className="px-4 py-3 print:px-2">{m.methode}</td>
                      <td className="px-4 py-3 print:px-2">{m.zeitpunkt}</td>
                      <td className="px-4 py-3 print:px-2">{m.quelle}</td>
                      <td className="px-4 py-3 print:px-2"><BelegChip beleg={m.beleg} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Teil>

          <Teil id="begriffe" titel="Begriffe" intro="So werden die Zahlen in diesem Bericht gezählt.">
            <dl className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              {BEGRIFFE.map((b) => (
                <div key={b.begriff} className="border-t-2 border-primary-100 pt-4">
                  <dt className="font-heading font-bold text-lg" style={{ color: INK }}>{b.begriff}</dt>
                  <dd className="font-body text-sm text-gray-900 mt-1">{b.text}</dd>
                </div>
              ))}
            </dl>
          </Teil>

          <Teil id="stimmen" titel="Stimmen" intro="Was Lernende und das Team über Skills-UP! sagen. Zuerst die Lernenden, dann das Team.">
            <div className="space-y-10">
              <div>
                <h4 className="font-heading font-bold text-lg mb-4" style={{ color: INK }}>Stimmen der Lernenden</h4>
                <ul className="grid gap-6 md:grid-cols-2">
                  {STIMMEN_LERNENDE.map((s) => (
                    <li key={s.text} className={KARTE}>
                      <figure>
                        <blockquote className="font-heading text-lg leading-snug" style={{ color: INK }}>„{s.text}“</blockquote>
                        <figcaption className="mt-3 font-body text-sm flex flex-wrap items-center gap-2" style={{ color: TEXT2 }}>{s.rolle} <BelegChip beleg={s.beleg} /></figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg mb-4" style={{ color: INK }}>Stimmen aus dem Team</h4>
                <ul className="grid gap-6 md:grid-cols-2">
                  {STIMMEN.map((s) => (
                    <li key={s.text} className={KARTE}>
                      <figure>
                        <blockquote className="font-body text-sm text-gray-900">„{s.text}“</blockquote>
                        <figcaption className="mt-3 font-body text-xs" style={{ color: TEXT2 }}><strong style={{ color: INK }}>{s.person}</strong>, {s.rolle}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Teil>
        </Kapitel>

        <Zitat {...STIMMEN[1]} dunkel />

        {/* 6 Ausblick */}
        <Kapitel id="ausblick" nr={6} titel="Ausblick" intro="Wohin wir bis Ende 2027 wollen und was wir als Nächstes messen.">
          <Teil id="ziele" titel="Output-Ziele bis Ende 2027" intro="Die Ziele aus der Strategie des Vereins zählen, wen und wie viel wir erreichen (Output), verglichen mit dem Stand vor Sommer 2026.">
            <div className="grid gap-6 md:grid-cols-2">
              {ZIELE_2027.map((z) => {
                const anteil = z.ist !== null && z.soll !== null ? (z.ist / z.soll) * 100 : null
                return (
                  <article key={z.ziel} className={`${KARTE}`}>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <h4 lang="de" className="font-heading font-bold text-lg min-w-0 hyphens-auto break-words" style={{ color: INK }}>{z.ziel}</h4>
                      <BelegChip beleg={z.beleg} />
                    </div>
                    {anteil !== null && z.ist !== null && z.soll !== null ? (
                      <>
                        <p className="font-body text-sm text-gray-900 mb-3 tabular-nums">
                          <strong className="font-heading text-4xl text-primary-dark">{fmt(z.ist)}</strong> von {fmt(z.soll)}
                          {anteil >= 100 ? <span className="ml-2 font-700 text-status-teal">Ziel erreicht</span> : <span className="ml-2" style={{ color: TEXT2 }}>{fmt(anteil)} %</span>}
                        </p>
                        <Balken anteil={anteil} label={`${fmt(z.ist)} von ${fmt(z.soll)}`} />
                      </>
                    ) : z.ist !== null && 'sollText' in z ? (
                      <p className="font-body text-sm text-gray-900 tabular-nums">
                        <strong className="font-heading text-4xl text-primary-dark">{fmt(z.ist)}</strong> bisher
                        <span className="block mt-2 font-700" style={{ color: INK }}>Soll: {z.sollText}</span>
                      </p>
                    ) : (
                      <p className="font-body text-sm text-gray-900">
                        {z.soll !== null && <><strong className="font-heading text-4xl text-primary-dark">{fmt(z.soll)} {z.einheit}</strong>{' '}</>}
                        <span style={{ color: TEXT2 }}>{z.hinweis}</span>
                      </p>
                    )}
                  </article>
                )
              })}
            </div>
          </Teil>

          <Teil id="wirkungsziele" titel="Priorisierte Wirkungsziele" intro="Was sich bei Lernenden und Lehrkräften verändern soll. Wissenszuwachs ist die Kernwirkung.">
            <ul className="grid gap-6 md:grid-cols-3">
              {WIRKUNGSZIELE.map((z) => (
                <li key={z.ziel} className={KARTE}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="font-heading font-bold text-lg min-w-0" style={{ color: INK }}>{z.ziel}</h4>
                    <BelegChip beleg="geplant" />
                  </div>
                  {z.kern && <p className="font-body text-xs font-700 uppercase tracking-widest text-primary-medium mb-1">Kernwirkung</p>}
                  <p className="font-body text-sm text-gray-900">{z.text}</p>
                  <p className="font-body text-xs mt-2" style={{ color: TEXT2 }}>Indikator: {z.indikator}</p>
                </li>
              ))}
            </ul>
            <p className="font-body text-sm mt-6 max-w-3xl" style={{ color: TEXT2 }}>{WIRKUNGSZIELE_HINWEIS}</p>
          </Teil>

          <Teil id="naechste-schritte" titel="Nächste Schritte der Messung" intro="Was wir einführen, damit aus Hinweisen Belege werden.">
            <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {AUSBLICK_MESSUNG.map((n, i) => (
                <li key={n.titel} className={`${KARTE}`}>
                  <span className="font-heading font-bold text-sm text-primary-medium">{String(i + 1).padStart(2, '0')}</span>
                  <h4 className="font-heading font-bold text-base mt-1 mb-2" style={{ color: INK }}>{n.titel}</h4>
                  <p className="font-body text-sm text-gray-900">{n.text}</p>
                </li>
              ))}
            </ol>
          </Teil>

          <div className="relative p-8 md:p-12 text-white grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] items-center break-inside-avoid"
            style={{ background: '#1a1040' }}>
            <figure className="relative">
              <blockquote className="font-heading text-2xl md:text-4xl leading-snug text-balance">„{STIMMEN[4].text}“</blockquote>
              <figcaption className="mt-5 font-body text-sm text-white/80"><strong className="text-white">{STIMMEN[4].person}</strong>, {STIMMEN[4].rolle}</figcaption>
            </figure>
            <div className="relative flex flex-col items-start md:items-center gap-4">
              <Image src="/fotos/Logo.png" alt="Skills-UP!" width={96} height={96} className="rounded-2xl" />
              <PdfKnopf hell />
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg mb-3" style={{ color: INK }}>Quellen</h3>
            <p className="font-body text-sm mb-3 max-w-4xl text-gray-900">{QUELLEN_ANLEHNUNG}</p>
            <ul className="font-body text-sm space-y-2 max-w-4xl" style={{ color: TEXT2 }}>
              {QUELLEN.map((q) => <li key={q}>{q}</li>)}
            </ul>
          </div>
        </Kapitel>
      </main>
      <SiteFooter />
    </>
  )
}

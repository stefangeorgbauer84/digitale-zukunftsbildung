import type { Metadata } from 'next'
import Link from 'next/link'
import { alleSchultypen } from '@/app/lehrplan-mapping/daten/schulform'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import ItDsgvoFaq from '@/components/ItDsgvoFaq'
import WillkommenVideos from '@/components/WillkommenVideos'

export const metadata: Metadata = {
  title: 'Finanzbildung für alle Schultypen in Österreich | Skills-UP!',
  description: 'Skills-UP! ist das Finanzbildungsprogramm für AHS, HAK, HTL, HLW, BAfEP, BASOP, Tourismusschulen, PTS und Berufsschulen in Österreich. Lehrplankonform, DSGVO-sicher, sofort einsetzbar.',
  alternates: { canonical: 'https://www.digitale-zukunftsbildung.eu/schulen' },
  openGraph: {
    title: 'Finanzbildung für alle Schultypen in Österreich – Skills-UP!',
    description: 'Das Finanzbildungsprogramm für AHS, HAK, HTL, HLW, BAfEP, Tourismusschulen, PTS und Berufsschulen. Lehrplankonform, sofort einsetzbar.',
    url: 'https://www.digitale-zukunftsbildung.eu/schulen',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Finanzbildung für alle Schultypen Österreich – Skills-UP!',
    description: 'AHS, HAK, HTL, HLW, BAfEP, Tourismusschulen, PTS und Berufsschulen. Lehrplankonform, sofort einsetzbar.',
  },
}

const schultypen = [
  {
    slug: 'ahs',
    name: 'AHS-Oberstufe',
    kurzname: 'AHS',
    farbe: '#4a2d8a',
    farbeHell: '#ede9f8',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)',
    schulstufen: '9.–12. Schulstufe',
    fokus: 'Allgemeinbildung & Persönlichkeit',
    teaser: 'Finanzielle Selbstständigkeit, Konsumreflexion und Vorbereitung auf Studium, Beruf und eigenes Leben.',
    highlights: ['Budgetplanung', 'Konsumverhalten', 'Sparziele', 'Krypto-Mythen'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
  },
  {
    slug: 'hak',
    name: 'HAK & HAS',
    kurzname: 'HAK',
    farbe: '#4a2d8a',
    farbeHell: '#f3f1f9',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)',
    schulstufen: '9.–13. Schulstufe',
    fokus: 'Wirtschaft & persönliche Finanzen',
    teaser: 'Betriebswirtschaftliche Inhalte als persönliche Finanzbildung erleben, vom Lohnzettel bis zum Haushaltsbudget.',
    highlights: ['Lohnabrechnung', 'Haushaltsbudget', 'Investieren', 'Schuldenprävention'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        <line x1="12" y1="12" x2="12" y2="16"/>
        <line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    ),
  },
  {
    slug: 'htl',
    name: 'HTL',
    kurzname: 'HTL',
    farbe: '#4a2d8a',
    farbeHell: '#f3f1f9',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)',
    schulstufen: '9.–13. Schulstufe',
    fokus: 'Technik & Berufseinstieg',
    teaser: 'Technische Karrierechancen finanziell klug nutzen, von der Gehaltsverhandlung bis zum Vermögensaufbau.',
    highlights: ['Gehaltsverhandlung', 'Sparen & Investieren', 'Digitale Finanztools', 'Versicherungen'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
  },
  {
    slug: 'hlw',
    name: 'HLW & Fachschulen',
    kurzname: 'HLW',
    farbe: '#4a2d8a',
    farbeHell: '#f3f1f9',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)',
    schulstufen: '9.–13. Schulstufe',
    fokus: 'Alltag, Konsum & Lebensführung',
    teaser: 'Finanzbildung trifft Alltag: Konsum, Haushalt, nachhaltige Lebensführung und bewusste Geldentscheidungen.',
    highlights: ['Konsum & Haushalt', 'Nachhaltig wirtschaften', 'Schuldenfallen', 'Sparziele'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    slug: 'bafep',
    name: 'BAfEP & BASOP',
    kurzname: 'BAfEP',
    farbe: '#4a2d8a',
    farbeHell: '#f3f1f9',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)',
    schulstufen: '9.–13. Schulstufe',
    fokus: 'Pädagogik & Wissen weitergeben',
    teaser: 'Eigene Finanzkompetenz stärken und Finanzbildung weitergeben, in Schule, Familie und Beruf.',
    highlights: ['Geldbiografie', 'Konsumdruck', 'Pädagogische Methoden', 'Soziale Folgen'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    slug: 'pts',
    name: 'Polytechnische Schule',
    kurzname: 'PTS',
    farbe: '#4a2d8a',
    farbeHell: '#f3f1f9',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)',
    schulstufen: '9. Schulstufe',
    fokus: 'Berufsorientierung & Übergang',
    teaser: 'An der Schwelle zwischen Schule und Beruf: erstes Einkommen verstehen, Konsumfallen erkennen, Ziele setzen.',
    highlights: ['Erstes Einkommen', 'Berufsorientierung', 'Konsumfallen', 'Sparziele'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
      </svg>
    ),
  },
  {
    slug: 'tourismus',
    name: 'Tourismusschulen',
    kurzname: 'Tourismus',
    farbe: '#4a2d8a',
    farbeHell: '#f3f1f9',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)',
    schulstufen: '9.–13. Schulstufe',
    fokus: 'Saisoneinkommen & Selbstständigkeit',
    teaser: 'Betriebswirtschaftliches Denken aufs eigene Leben übertragen: schwankendes Saisoneinkommen, Trinkgeld und der Weg zum eigenen Betrieb.',
    highlights: ['Saisoneinkommen', 'Trinkgeld', 'Rücklagen bilden', 'Selbstständigkeit'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="2"/>
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
        <path d="M9 20v-9M15 20v-9"/>
      </svg>
    ),
  },
  {
    slug: 'berufsschule',
    name: 'Berufsschulen & Lehre',
    kurzname: 'Lehre',
    farbe: '#4a2d8a',
    farbeHell: '#f3f1f9',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)',
    schulstufen: 'Lehre / 9.–12. Schulstufe',
    fokus: 'Reale Geldentscheidungen',
    teaser: 'Lehrlinge stehen mitten im Finanzleben. Skills-UP! begleitet sie beim Umgang mit Einkommen, Verträgen und echten Entscheidungen.',
    highlights: ['Lehrlingseinkommen', 'Ratenkauf', 'Notgroschen', 'Schuldenprävention'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
  },
]

const schulstufen = [
  { stufe: '9. Schulstufe', themen: 'Orientierung, erstes eigenes Geld, Berufsentscheidung, Konsumverhalten' },
  { stufe: '10. Schulstufe', themen: 'Budget, Sparziele, Verträge, digitale Finanzentscheidungen' },
  { stufe: '11. Schulstufe', themen: 'Einkommen, Versicherungen, Investieren, Schuldenprävention' },
  { stufe: '12. Schulstufe', themen: 'Berufseinstieg, Studium, Selbstständigkeit, langfristige Finanzplanung' },
]

export default function SchulenUebersicht() {
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Skills-UP! Finanzbildung – Schultypen in Österreich',
    description: 'Übersicht aller Schultypen, für die Skills-UP! lehrplankonformes Finanzbildungsmaterial anbietet.',
    url: 'https://www.digitale-zukunftsbildung.eu/schulen',
    numberOfItems: 8,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'AHS-Oberstufe', url: 'https://www.digitale-zukunftsbildung.eu/schulen/ahs' },
      { '@type': 'ListItem', position: 2, name: 'HAK & HAS', url: 'https://www.digitale-zukunftsbildung.eu/schulen/hak' },
      { '@type': 'ListItem', position: 3, name: 'HTL', url: 'https://www.digitale-zukunftsbildung.eu/schulen/htl' },
      { '@type': 'ListItem', position: 4, name: 'HLW & Fachschulen', url: 'https://www.digitale-zukunftsbildung.eu/schulen/hlw' },
      { '@type': 'ListItem', position: 5, name: 'BAfEP & BASOP', url: 'https://www.digitale-zukunftsbildung.eu/schulen/bafep' },
      { '@type': 'ListItem', position: 6, name: 'Tourismusschulen', url: 'https://www.digitale-zukunftsbildung.eu/schulen/tourismus' },
      { '@type': 'ListItem', position: 7, name: 'Polytechnische Schule (PTS)', url: 'https://www.digitale-zukunftsbildung.eu/schulen/pts' },
      { '@type': 'ListItem', position: 8, name: 'Berufsschule & Lehre', url: 'https://www.digitale-zukunftsbildung.eu/schulen/berufsschule' },
    ],
  }

  const courseListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Skills-UP! Finanzbildungs-Module',
    description: '12 fertige Unterrichtsmodule für Finanzbildung an österreichischen Schulen.',
    numberOfItems: 12,
    itemListElement: [
      { '@type': 'ListItem', position: 1, item: { '@type': 'Course', name: 'Geldbiografie & Werte', description: 'Eigene Geldgeschichte reflektieren, Werte und Konsum verstehen.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 2, item: { '@type': 'Course', name: 'Haushaltsbudget & Ausgabenkontrolle', description: 'Einnahmen und Ausgaben planen, Budgetfallen erkennen.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 3, item: { '@type': 'Course', name: 'Lohnzettel & Sozialversicherung', description: 'Brutto zu netto, Sozialversicherung, Dienstnehmerrechte in Österreich.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 4, item: { '@type': 'Course', name: 'Ratenkauf, BNPL & Schuldenprävention', description: 'Konsumkredite und Buy-now-pay-later verstehen, Schuldenfallen erkennen.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 5, item: { '@type': 'Course', name: 'Sparen & Vermögensaufbau', description: 'Zinsen, Sparformen, Notgroschen und langfristiger Vermögensaufbau.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 6, item: { '@type': 'Course', name: 'Investieren & Depot', description: 'Aktien, ETFs, Depot, Diversifikation und Risikomanagement.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 7, item: { '@type': 'Course', name: 'Krypto-Mythen & digitale Finanztools', description: 'Kryptowährungen realistisch einschätzen, Scams erkennen, sichere Finanz-Apps nutzen.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 8, item: { '@type': 'Course', name: 'Versicherungen', description: 'Welche Versicherungen brauche ich wirklich? Überblick für Jugendliche.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 9, item: { '@type': 'Course', name: 'Steuern & Abgaben', description: 'Lohnsteuer, Negativsteuer, Arbeitnehmerveranlagung und Steuerrückerstattung.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 10, item: { '@type': 'Course', name: 'Gehaltsverhandlung & Berufseinstieg', description: 'Kollektivvertrag, Lohnstufen, Gehaltsverhandlung und erster Arbeitsvertrag.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 11, item: { '@type': 'Course', name: 'Konsum & Werbepsychologie', description: 'Manipulation erkennen, bewusst konsumieren, nachhaltige Kaufentscheidungen.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
      { '@type': 'ListItem', position: 12, item: { '@type': 'Course', name: 'Scams & Finanzbetrug erkennen', description: 'Phishing, Investment-Scams und Social Engineering im digitalen Alltag erkennen.', provider: { '@type': 'Organization', name: 'Digitale Zukunftsbildung' }, inLanguage: 'de-AT', educationalLevel: '9.-13. Schulstufe' } },
    ],
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListJsonLd) }}
      />
      <SiteNav />

      <main id="main-content">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-0"
        style={{ background: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 50%, #1a5c4e 100%)' }}>
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full animate-float-orb pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(155,126,212,0.35) 0%, transparent 70%)' }} />
        <div className="absolute bottom-[20%] left-[-5%] w-[400px] h-[400px] rounded-full animate-float-orb-reverse pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(42,138,118,0.3) 0%, transparent 70%)' }} />

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center pb-20">
          <div className="inline-flex items-center gap-2 glass text-white/80 text-xs font-body font-700 px-4 py-2 rounded-full mb-8 border border-white/20">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
            <span>9. bis 12. Schulstufe · Österreich</span>
          </div>
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Finanzbildung für<br />
            <span className="text-[#e4d4ff]">jede Schulform in Österreich.</span>
          </h1>
          <p className="text-white/85 font-body text-xl max-w-2xl mx-auto mb-6 leading-relaxed">
            Skills-UP! unterstützt Schulen dabei, Jugendliche ab 15 Jahren auf reale Finanzentscheidungen vorzubereiten. Praxisnah, digital und sofort einsetzbar.
          </p>
          <p className="text-white/80 font-body text-base max-w-xl mx-auto mb-12">
            Ob AHS, HAK, HTL, HLW, BAfEP, BASOP, Tourismusschule, PTS oder Berufsschule, für jede Zielgruppe gibt es passende Inhalte.
          </p>

          {/* Quick jump chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {schultypen.map((s) => (
              <Link key={s.slug} href={`/schulen/${s.slug}`}
                className="glass border border-white/25 text-white/90 text-sm font-body font-600 px-4 py-2 rounded-full hover:bg-white/15 transition-all hover:scale-105">
                {s.kurzname}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none" style={{ display: 'block' }}>
            <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,20 1440,40 L1440,80 L0,80 Z" fill="#f8f9fa" />
          </svg>
        </div>
      </section>

      {/* Schultypen Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-3" style={{ color: '#6b4db0' }}>Zielgruppen</p>
            <h2 className="font-heading text-4xl font-bold mb-4" style={{ color: '#1a1040' }}>
              Wähle deinen Schultyp.
            </h2>
            <p className="font-body text-text-muted text-lg max-w-xl mx-auto">
              Jede Schulform hat eigene Schwerpunkte. Hier findest du, was Skills-UP! konkret für deine Schule bedeutet.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schultypen.map((s) => (
              <Link key={s.slug} href={`/schulen/${s.slug}`}
                className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col">
                {/* Top strip */}
                <div className="h-2 w-full" style={{ background: s.gradient }} />
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-white"
                      style={{ background: s.gradient }}>
                      {s.icon}
                    </div>
                    <div>
                      <p className="font-heading font-700 text-lg leading-tight mb-0.5" style={{ color: '#1a1040' }}>{s.name}</p>
                      <p className="text-xs font-body font-600 uppercase tracking-wider" style={{ color: s.farbe }}>{s.schulstufen}</p>
                    </div>
                  </div>

                  <p className="font-body text-text-secondary text-sm leading-relaxed mb-5 flex-1">{s.teaser}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {s.highlights.map((h) => (
                      <span key={h} className="text-xs font-body font-600 px-3 py-1 rounded-full"
                        style={{ background: s.farbeHell, color: s.farbe }}>
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-sm font-body font-700 group-hover:gap-3 transition-all"
                    style={{ color: s.farbe }}>
                    Mehr erfahren
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lehrplan je Schulform (PROJ-5), auch die Mittelschule ohne eigene Schulseite */}
      <section aria-labelledby="lehrplan-je-schulform" className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 id="lehrplan-je-schulform" className="font-heading text-3xl font-bold mb-3" style={{ color: '#1a1040' }}>
            Was der Lehrplan Ihrer Schulform verlangt
          </h2>
          <p className="font-body text-gray-700 text-lg max-w-3xl mb-6">
            Für jede Schulform eine eigene Seite: alle Lehrplanstellen mit Wortlaut und Quelle, die passenden Lehrkräfte
            und Klassen und ein Fahrplan bis 2030/31.
          </p>
          <ul className="flex flex-wrap gap-2">
            {alleSchultypen().map((t) => (
              <li key={t.id}>
                <Link
                  href={`/lehrplan-mapping/${t.id}`}
                  className="inline-block rounded-2xl border px-4 py-2 font-body text-sm font-700"
                  style={{ borderColor: '#d9d3ea', color: '#1a1040' }}
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Schulstufen Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-3" style={{ color: '#2A8A76' }}>Jahrgangsstufen</p>
            <h2 className="font-heading text-3xl font-bold mb-4" style={{ color: '#1a1040' }}>
              Warum die 9. bis 12. Schulstufe entscheidend ist.
            </h2>
            <p className="font-body text-text-muted max-w-xl mx-auto">
              Ab etwa 15 Jahren verändert sich die Lebensrealität junger Menschen grundlegend. Sie treffen zunehmend eigene finanzielle Entscheidungen.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, #4a2d8a, #2A8A76)' }} />
            <div className="space-y-8 pl-16">
              {schulstufen.map((s, i) => (
                <div key={s.stufe} className="relative">
                  <div className="absolute -left-10 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-heading font-700 shadow-md"
                    style={{ background: `linear-gradient(135deg, #4a2d8a, #2A8A76)`, left: '-2.5rem' }}>
                    {i + 9}
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-5">
                    <p className="font-heading font-700 text-base mb-1" style={{ color: '#1a1040' }}>{s.stufe}</p>
                    <p className="font-body text-sm text-text-muted">{s.themen}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Für Lehrkräfte & Schulleitungen */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 50%, #1a5c4e 100%)' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
                title: 'Für Lehrkräfte',
                punkte: ['Fertige Module und Aufgaben', 'Interaktives Dashboard', 'Keine Vorbereitung nötig', 'Simulationen und Peer-Videos', 'Gamification inklusive'],
              },
              {
                icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
                title: 'Für Schulleitungen',
                punkte: ['Schulweites Rollout möglich', 'DSGVO-konform aus Österreich', 'Kein IT-Aufwand', 'Lehrplankonform integrierbar', 'Zertifikat für Jugendliche'],
              },
            ].map((block) => (
              <div key={block.title} className="glass rounded-2xl p-8 border border-white/20">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-white"
                  style={{ background: 'rgba(255,255,255,0.15)' }}>
                  {block.icon}
                </div>
                <h3 className="font-heading text-xl font-700 text-white mb-5">{block.title}</h3>
                <ul className="space-y-3">
                  {block.punkte.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-white/80 font-body text-sm">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/#kontakt"
              className="inline-flex items-center gap-2 font-body font-700 text-base px-8 py-4 rounded-xl text-white transition-all hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #2a8a76)', boxShadow: '0 8px 32px rgba(107,77,176,0.4)' }}>
              Jetzt Kontakt aufnehmen
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Argumentarium für Schulleitungen, der ROI der Schule */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-3" style={{ color: '#6b4db0' }}>
              Argumente für die Direktion
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1a1040' }}>
              Was hat die Schule davon?
            </h2>
            <p className="font-body text-text-muted text-lg max-w-2xl mx-auto">
              Drei Gründe, warum sich Skills-UP! für die Schule als Ganzes rechnet: nicht nur für die einzelne Klasse.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ),
                color: '#4a2d8a', bg: '#f3f1f9',
                title: 'Profilierung als moderne Schule',
                text: 'Ein zertifiziertes digitales Finanzbildungsprogramm ist ein sichtbares Signal an Eltern, Schulaufsicht und Jugendliche, die eine Schule suchen: Diese Schule bereitet aufs echte Leben vor. Ideal für Tag der offenen Tür, Schulhomepage und Schulprofil.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                ),
                color: '#1E6B5B', bg: '#e6f4f1',
                title: 'Einfache Finanzierung',
                text: 'Skills-UP! zahlt direkt auf die digitale Grundbildung und das Unterrichtsprinzip „Wirtschafts- und Verbraucher/innenbildung“ ein. Förderwege über MEGA Bildungsstiftung und die Nationale Finanzbildungsstrategie: wir finden gemeinsam ein leistbares Modell.',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                ),
                color: '#A84E12', bg: '#fdf0e6',
                title: 'Bereit für das Pflichtfach 2027',
                text: 'Ab 2027/28 ist Finanzbildung verbindlich im Lehrplan. Schulen, die jetzt starten, haben eingespielte Abläufe, geschulte Lehrkräfte und dokumentierten Lehrplanbezug, statt Zeitdruck auf den letzten Metern.',
              },
            ].map((r) => (
              <div key={r.title} className="rounded-2xl p-7 flex flex-col gap-4" style={{ background: r.bg }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ background: r.color }}>
                  {r.icon}
                </div>
                <h3 className="font-heading font-700 text-lg leading-tight" style={{ color: '#1a1040' }}>{r.title}</h3>
                <p className="font-body text-sm text-text-secondary leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vorstellungsvideos */}
      <WillkommenVideos anrede="du" />

      {/* IT & DSGVO: FAQ für die Schul-IT */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-body font-700 uppercase tracking-widest text-status-teal bg-status-teal-light px-4 py-2 rounded-full mb-5">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              IT &amp; Datenschutz
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1a1040' }}>
              Antworten für die Schul-IT.
            </h2>
            <p className="font-body text-text-muted text-lg max-w-xl mx-auto">
              Die Fragen, die das IT-Kustodiat und die Direktionen vor der Freigabe stellen: hier vorab beantwortet.
            </p>
          </div>
          <ItDsgvoFaq />
          <p className="text-center text-sm font-body text-text-muted mt-8">
            Detailfragen zu AVV, TOMs oder Hosting?{' '}
            <Link href="/#kontakt" className="text-primary-medium font-600 hover:text-primary-dark transition-colors">
              Wir schicken die Unterlagen.
            </Link>
          </p>
        </div>
      </section>
      </main>

      <SiteFooter />
    </div>
  )
}

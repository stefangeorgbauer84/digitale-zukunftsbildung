'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import SiteNav from '@/components/SiteNav'
import AktiengameCTA from '@/components/AktiengameCTA'
import SiteFooter from '@/components/SiteFooter'
import VideoSection from '@/components/VideoSection'
import BunnyVideoSektion, { type BunnyVideo } from '@/components/BunnyVideoSektion'
import LernzieleTeaser from '@/components/LernzieleTeaser'
import ContactForm from '@/components/ContactForm'

export interface UnterrichtsEinheit {
  schritt: string
  was: string
  zeitMinuten: number
}

export interface Modul {
  titel: string
  lernziel: string
  dauer: string
  level: 'Einstieg' | 'Mittel'
  kategorie: string
  icon: React.ReactNode
}

export interface Simulation {
  titel: string
  untertitel: string
  dauer: string
  icon: React.ReactNode
}

export interface LernpfadStufe {
  stufe: string
  badge: string
  icon: React.ReactNode
  module: string[]
  zeitMinuten: number
  ergebnis: string
}

export interface HighlightSimulation {
  titel: string
  untertitel: string
  dauer: string
  icon: React.ReactNode
  szenario: string
  schritte: { label: string; beschreibung: string }[]
  ergebnis: string
  mockUI: { zeile: string; typ: 'label' | 'wert' | 'bar' | 'divider' | 'highlight' }[]
}

export interface SchulPageProps {
  name: string
  kurzname: string
  gradient: string
  farbe: string
  farbeHell: string
  schulstufen: string
  lehrplanFach: string
  lehrerProblem: string
  intro: string
  lehrplanPassung: {
    fach: string
    kontext: string
    badge?: string
  }[]
  unterrichtsEinheiten: UnterrichtsEinheit[]
  module: Modul[]            // Passende Lernmodule für diesen Schultyp
  simulationen: Simulation[] // Passende Simulationen für diesen Schultyp
  themen: string[]
  features: {               // Features aus Lehrerperspektive
    titel: string
    nutzenfuerLehrer: string
    icon: React.ReactNode
  }[]
  lehrerZitat: { text: string; person: string }
  lehrerFoto?: string
  gruenderStatement: string
  icon: React.ReactNode
  highlightSimulation?: HighlightSimulation
  lernpfad?: LernpfadStufe[]
  kontaktStattMarktplatz?: boolean
  testimonials?: { text: string; person: string; rolle: string; schule?: string }[]
  verwandteSchultypen?: { slug: string; label: string; teaser: string }[]
  faqs?: { q: string; a: string }[]
}

const checkIcon = (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

const arrowIcon = (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)

export default function SchulPage({
  name, kurzname, gradient, farbe, farbeHell,
  schulstufen, lehrplanFach, lehrerProblem, intro,
  lehrplanPassung, unterrichtsEinheiten, module, simulationen, themen,
  features, lehrerZitat, lehrerFoto, gruenderStatement, icon,
  highlightSimulation, lernpfad, kontaktStattMarktplatz, testimonials, verwandteSchultypen, faqs,
}: SchulPageProps) {

  const totalMinuten = unterrichtsEinheiten.reduce((s, e) => s + e.zeitMinuten, 0)
  const pathname = usePathname()
  const canonicalUrl = `https://www.digitale-zukunftsbildung.eu${pathname}`

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.digitale-zukunftsbildung.eu' },
      { '@type': 'ListItem', position: 2, name: 'Schultypen', item: 'https://www.digitale-zukunftsbildung.eu/schulen' },
      { '@type': 'ListItem', position: 3, name: `Skills-UP! für ${name}`, item: canonicalUrl },
    ],
  }

  const faqJsonLd = faqs && faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <SiteNav />

      <main id="main-content">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-0" style={{ background: gradient }}>
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full animate-float-orb pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)' }} />
        <div className="absolute bottom-[15%] left-[-5%] w-[400px] h-[400px] rounded-full animate-float-orb-reverse pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)' }} />

        <div className="max-w-6xl mx-auto px-6 relative z-10 pb-20">
          {/* Breadcrumb */}
          <div className="flex items-center gap-3 mb-8">
            <Link href="/schulen" className="text-white/60 hover:text-white/90 text-sm font-body flex items-center gap-1.5 transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
              Alle Schultypen
            </Link>
            <span className="text-white/30" aria-hidden="true">/</span>
            <span className="text-white/70 text-sm font-body font-600">{kurzname}</span>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-white"
                  style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}>
                  {icon}
                </div>
                <div>
                  <p className="text-white/50 text-xs font-body font-700 uppercase tracking-widest">{schulstufen}</p>
                  <p className="text-white/70 text-xs font-body mt-0.5">{lehrplanFach}</p>
                </div>
              </div>

              {/* Capybara Maskottchen */}
              <div className="flex items-center gap-3 mb-5">
                <div className="relative">
                  <div className="absolute inset-0 blur-2xl scale-150 pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(155,126,212,0.5) 0%, transparent 70%)' }} />
                  <Image src="/capybara-mascot.png" alt="Skills-UP! Maskottchen" width={72} height={72}
                    className="relative drop-shadow-2xl" />
                </div>
                <Image src="/fotos/Logo.png" alt="Skills-UP!" width={44} height={44}
                  className="relative drop-shadow-xl rounded-xl opacity-90" />
              </div>

              <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                Skills-UP! für<br />{name}
              </h1>
              <p className="text-white/50 font-body text-base italic mb-5 leading-relaxed border-l-2 border-white/20 pl-4">
                &ldquo;{lehrerProblem}&rdquo;
              </p>
              <p className="text-white/75 font-body text-lg leading-relaxed mb-8">{intro}</p>

              <div className="flex flex-wrap gap-3">
                {kontaktStattMarktplatz ? (
                  <a href="mailto:info@digitale-zukunftsbildung.eu?subject=Individuelles%20Angebot%20Berufsschule&body=Hallo%2C%0A%0Awir%20interessieren%20uns%20f%C3%BCr%20Skills-UP!%20an%20unserer%20Berufsschule%20und%20m%C3%B6chten%20ein%20individuelles%20Angebot%20erhalten.%0A%0AMit%20freundlichen%20Gr%C3%BC%C3%9Fen"
                    className="inline-flex items-center gap-2 font-body font-700 text-sm px-6 py-3 rounded-xl text-white transition-all hover:scale-105 active:scale-95"
                    style={{ background: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.35)' }}>
                    Uns kontaktieren für ein individuelles Angebot
                    {arrowIcon}
                  </a>
                ) : (
                  <a href="https://www.marktplatz-lernapps.at/product-detail?product=859"
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body font-700 text-sm px-6 py-3 rounded-xl text-white transition-all hover:scale-105 active:scale-95"
                    style={{ background: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.35)' }}>
                    Skills-UP! am Marktplatz Lernapps für das Schuljahr 2026/27 auswählen
                    {arrowIcon}
                  </a>
                )}
                <a href="#unterricht"
                  className="inline-flex items-center gap-2 font-body font-600 text-sm px-6 py-3 rounded-xl text-white/80 hover:text-white transition-all"
                  style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
                  So funktioniert&apos;s
                </a>
              </div>
            </div>

            {/* Quick Wins für Lehrkräfte */}
            <div className="glass rounded-2xl p-6 border border-white/20">
              <p className="text-white/60 text-xs font-body font-700 uppercase tracking-widest mb-5">Was Lehrkräfte sofort haben</p>
              <ul className="space-y-4">
                {[
                  { text: '0 Minuten Vorbereitung pro Einheit', detail: 'Fertige Module, Aufgaben und Simulationen. Alles startklar.' },
                  { text: 'Klassen-Dashboard live im Blick', detail: 'Wer ist wo? Wer braucht Unterstützung? Ein Klick genügt.' },
                  { text: 'Passt in bestehende Stunden', detail: lehrplanFach + '. Kein Extra-Fach nötig.' },
                  { text: 'Jugendliche machen freiwillig weiter', detail: 'Gamification und Peer-Videos erzeugen echte Eigenmotivation.' },
                  { text: 'DSGVO-konform, kein IT-Aufwand', detail: 'Kein Antrag, keine Installation, kein Elternbrief zur Datenweitergabe.' },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0">{checkIcon}</span>
                    <div>
                      <p className="text-white font-body font-600 text-sm leading-tight">{item.text}</p>
                      <p className="text-white/55 font-body text-xs mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none" style={{ display: 'block' }}>
            <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,20 1440,40 L1440,80 L0,80 Z" fill="#f8f9fa" />
          </svg>
        </div>
      </section>

      {/* ── Video 16.1: Willkommen für Lehrkräfte ───────────── */}
      <BunnyVideoSektion
        eyebrow="Für Lehrkräfte"
        headline="So funktioniert Skills-UP! in deiner Klasse."
        lead="Kein Installationsaufwand, kein Vorbereitungsaufwand: einfach einloggen und loslegen. Hier siehst du, wie es geht."
        variante="hell"
        videos={[{
          guid: 'a214e3cf-15b9-4aa2-979b-7b84d18ded51',
          badge: 'Für Lehrkräfte',
          titel: 'Willkommen bei Skills-UP!',
          beschreibung: '15 Module, fix und fertig, flexibel über das ganze Jahr. Dazu didaktische Materialien und Simulationen für deine Klasse.',
          sekunden: 23,
          akzent: '#4a2d8a',
          poster: '/willkommen/lehrkraft.jpg',
        } satisfies BunnyVideo]}
      />

      {/* ── Lernziele Teaser ────────────────────────────────── */}
      <LernzieleTeaser
        anzahl={6}
        offset={3}
        headline="Was Jugendliche nach Skills-UP! wirklich können."
        eyebrow="Konkrete Lernziele aus den Modulen"
      />

      {/* ── Lehrer-Testimonial ───────────────────────────────── */}
            {(lehrerFoto || lehrerZitat) && (
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-8">
              <p className="text-xs font-body font-700 uppercase tracking-widest" style={{ color: farbe }}>
                Stimmen aus der Praxis
              </p>
            </div>

            <div className="rounded-3xl shadow-card-hover overflow-hidden border border-gray-100">
              <div className="grid md:grid-cols-[300px_1fr]">
                {/* Foto */}
                <div className="relative min-h-[360px] md:min-h-0" style={{ background: gradient }}>
                  {lehrerFoto && (
                    <Image
                      src={lehrerFoto}
                      alt={lehrerZitat.person}
                      fill
                      sizes="(min-width: 768px) 300px, 100vw"
                      className="object-cover object-top"
                    />
                  )}
                  <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)' }} />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-body font-700 px-3 py-1.5 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>
                      {name}
                    </span>
                  </div>
                </div>

                {/* Quote */}
                <div className="p-8 md:p-10 flex flex-col justify-center" style={{ background: farbeHell }}>
                  <svg width="40" height="30" viewBox="0 0 48 36" fill="none" className="mb-4 opacity-25" style={{ color: farbe }}>
                    <path d="M0 36V21.6C0 9.6 6.4 2.4 19.2 0l2.4 4.8C14.4 6.4 10.4 10.4 10.4 16.8H19.2V36H0ZM28.8 36V21.6C28.8 9.6 35.2 2.4 48 0l2.4 4.8C43.2 6.4 39.2 10.4 39.2 16.8H48V36H28.8Z" fill="currentColor"/>
                  </svg>
                  <p className="font-body text-lg md:text-xl leading-relaxed italic mb-6" style={{ color: '#2d1b69' }}>
                    &ldquo;{lehrerZitat.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-0.5 rounded-full shrink-0" style={{ background: farbe }} />
                    <div>
                      <p className="font-body font-700 text-sm leading-tight" style={{ color: farbe }}>
                        {lehrerZitat.person}
                      </p>
                      <p className="font-body text-xs text-text-muted mt-0.5">Skills-UP! Piloteinsatz</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Lehrplan-Passung ────────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-2" style={{ color: farbe }}>Lehrplan</p>
            <h2 className="font-heading text-2xl font-bold" style={{ color: '#1a1040' }}>
              Wo passt Skills-UP! konkret rein?
            </h2>
            <p className="font-body text-text-muted text-sm mt-2 max-w-lg mx-auto">
              Kein extra Fach nötig. Skills-UP! ergänzt bestehende Stunden und Themen, die du ohnehin unterrichtest.
            </p>
          </div>
          <div className={`grid gap-4 ${lehrplanPassung.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
            {lehrplanPassung.map((lp) => (
              <div key={lp.fach} className="bg-white rounded-2xl p-5 border-l-4 shadow-sm"
                style={{ borderColor: farbe }}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="font-heading font-700 text-sm" style={{ color: farbe }}>{lp.fach}</p>
                  {lp.badge && (
                    <span className="text-xs font-heading font-700 px-2 py-0.5 rounded-full ml-2 shrink-0" style={{ backgroundColor: farbe + '18', color: farbe }}>{lp.badge}</span>
                  )}
                </div>
                <p className="font-body text-sm text-text-muted leading-relaxed">{lp.kontext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marktplatz CTA Banner ───────────────────────────── */}
      <section className="py-10 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          {kontaktStattMarktplatz ? (
            <a href="mailto:info@digitale-zukunftsbildung.eu?subject=Individuelles%20Angebot%20Berufsschule&body=Hallo%2C%0A%0Awir%20interessieren%20uns%20f%C3%BCr%20Skills-UP!%20an%20unserer%20Berufsschule%20und%20m%C3%B6chten%20ein%20individuelles%20Angebot%20erhalten.%0A%0AMit%20freundlichen%20Gr%C3%BC%C3%9Fen"
              className="flex flex-col sm:flex-row items-center justify-between gap-5 rounded-2xl px-8 py-6 transition-all hover:scale-[1.01] active:scale-[0.99]"
              style={{ background: 'linear-gradient(135deg, #4a2d8a 0%, #2a8a76 100%)', boxShadow: '0 8px 40px rgba(74,45,138,0.25)' }}>
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-700 text-white text-lg leading-tight">Uns kontaktieren für ein individuelles Angebot</p>
                  <p className="font-body text-white/65 text-sm mt-0.5">Kein Marktplatz · Direkte Absprache · Individuell auf eure Schule zugeschnitten</p>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-2 font-body font-700 text-sm px-6 py-3 rounded-xl text-white"
                style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.35)' }}>
                Jetzt schreiben
                {arrowIcon}
              </span>
            </a>
          ) : (
            <a href="https://www.marktplatz-lernapps.at/product-detail?product=859"
              target="_blank" rel="noopener noreferrer"
              className="flex flex-col sm:flex-row items-center justify-between gap-5 rounded-2xl px-8 py-6 transition-all hover:scale-[1.01] active:scale-[0.99]"
              style={{ background: 'linear-gradient(135deg, #4a2d8a 0%, #2a8a76 100%)', boxShadow: '0 8px 40px rgba(74,45,138,0.25)' }}>
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-700 text-white text-lg leading-tight">Skills-UP! am Marktplatz Lernapps für das Schuljahr 2026/27 auswählen</p>
                  <p className="font-body text-white/65 text-sm mt-0.5">Offiziell zertifiziert · Sofort verfügbar · Für alle Schultypen</p>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-2 font-body font-700 text-sm px-6 py-3 rounded-xl text-white"
                style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.35)' }}>
                Jetzt auswählen
                {arrowIcon}
              </span>
            </a>
          )}
        </div>
      </section>

      {/* ── So läuft eine Unterrichtsstunde ─────────────────── */}
      <section id="unterricht" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-2" style={{ color: farbe }}>Praxisbeispiel</p>
            <h2 className="font-heading text-3xl font-bold mb-3" style={{ color: '#1a1040' }}>
              Eine echte Unterrichtseinheit mit Skills-UP!.
            </h2>
            <p className="font-body text-text-muted max-w-lg mx-auto">
              So sieht eine typische Unterrichtsstunde aus. Gesamtdauer: {totalMinuten} Minuten. Deine Vorbereitung: 0 Minuten.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-[28px] top-10 bottom-10 w-px" style={{ background: `linear-gradient(to bottom, ${farbe}, ${farbe}44)` }} />
            <div className="space-y-6">
              {unterrichtsEinheiten.map((e, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="shrink-0 w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-white shadow-md"
                    style={{ background: i === 0 ? gradient : i === unterrichtsEinheiten.length - 1 ? gradient : `${farbe}22` }}>
                    <span className="font-heading font-800 text-lg leading-none" style={{ color: i === 0 || i === unterrichtsEinheiten.length - 1 ? '#fff' : farbe }}>
                      {e.zeitMinuten}
                    </span>
                    <span className="text-[9px] font-body" style={{ color: i === 0 || i === unterrichtsEinheiten.length - 1 ? 'rgba(255,255,255,0.7)' : `${farbe}99` }}>
                      min
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-5 flex-1">
                    <p className="font-heading font-700 text-sm mb-1" style={{ color: '#1a1040' }}>{e.schritt}</p>
                    <p className="font-body text-sm text-text-muted leading-relaxed">{e.was}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Video ───────────────────────────────────────────────── */}
      <VideoSection variant="dark" farbe={farbe} />

      {/* ── Lehrer-Credibility: Plattform aus Lehrersicht ──────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-3" style={{ color: farbe }}>Für Lehrkräfte gemacht</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4" style={{ color: '#1a1040' }}>
              Alles, was du brauchst.<br />
              <span style={{ color: farbe }}>Nichts, was du nicht brauchst.</span>
            </h2>
            <p className="font-body text-text-muted text-lg max-w-xl mx-auto">
              Skills-UP! ist so gebaut, dass du in wenigen Minuten startklar bist. Ohne Schulung, ohne IT-Ticket, ohne Vorbereitung.
            </p>
          </div>

          {/* 3-Spalten Feature-Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Module */}
            <div className="rounded-3xl p-7 flex flex-col gap-4 border border-gray-100 hover:shadow-card transition-all" style={{ background: farbeHell }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0" style={{ background: farbe }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
              </div>
              <div>
                <p className="font-heading font-700 text-base mb-2" style={{ color: '#1a1040' }}>15 fertige Module</p>
                <p className="font-body text-sm text-text-muted leading-relaxed">
                  Jedes Modul ist eine komplett ausgearbeitete Unterrichtseinheit: Lernziele, Aufgaben, Reflexionsfragen und Hinweise für Lehrkräfte sind dabei. Kurzversion (15 Min) oder Langversion (50 Min), je nach Stunde.
                </p>
              </div>
              <ul className="space-y-1.5 mt-auto">
                {['Sofort im Browser öffnen', 'Kein Ausdrucken, kein Kopieren', 'Lehrplankonform dokumentiert'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-xs font-body" style={{ color: farbe }}>
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Simulationen */}
            <div className="rounded-3xl p-7 flex flex-col gap-4 border border-gray-100 hover:shadow-card transition-all" style={{ background: farbeHell }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0" style={{ background: farbe }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
              </div>
              <div>
                <p className="font-heading font-700 text-base mb-2" style={{ color: '#1a1040' }}>17 Simulationen</p>
                <p className="font-body text-sm text-text-muted leading-relaxed">
                  Jugendliche erleben echte Finanzentscheidungen in sicherer Umgebung: vom Gehaltszettel lesen bis zur Gehaltsverhandlung. Du startest die Simulation, der Rest läuft von allein.
                </p>
              </div>
              <ul className="space-y-1.5 mt-auto">
                {['Selbstständiges Arbeiten', 'Kein Scheitern mit echtem Geld', 'Österreichische Alltagsszenarien'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-xs font-body" style={{ color: farbe }}>
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quizze */}
            <div className="rounded-3xl p-7 flex flex-col gap-4 border border-gray-100 hover:shadow-card transition-all" style={{ background: farbeHell }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0" style={{ background: farbe }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </div>
              <div>
                <p className="font-heading font-700 text-base mb-2" style={{ color: '#1a1040' }}>Automatische Quizze</p>
                <p className="font-body text-sm text-text-muted leading-relaxed">
                  Nach jedem Modul folgt ein kurzes Quiz, automatisch ausgewertet, ohne Korrektur durch dich. Du siehst sofort, wer was verstanden hat, ohne einen einzigen Test einzusammeln.
                </p>
              </div>
              <ul className="space-y-1.5 mt-auto">
                {['Automatische Auswertung', 'Kein Korrekturaufwand', 'Ergebnisse live im Dashboard'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-xs font-body" style={{ color: farbe }}>
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Breitere 2-Spalten Karten: Analytics + Setup/Support */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Analytics */}
            <div className="rounded-3xl p-8 flex gap-6 items-start border-2" style={{ borderColor: farbe, background: '#fff' }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0" style={{ background: `linear-gradient(135deg, ${farbe} 0%, ${farbe}cc 100%)` }}>
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
              </div>
              <div>
                <span className="inline-block text-xs font-body font-700 px-2.5 py-1 rounded-full mb-3 text-white" style={{ background: farbe }}>Analytics-Dashboard</span>
                <p className="font-heading font-700 text-lg mb-2" style={{ color: '#1a1040' }}>Lernfortschritt auf einen Blick.</p>
                <p className="font-body text-sm text-text-muted leading-relaxed mb-4">
                  Dein Dashboard zeigt dir den Lernfortschritt deiner ganzen Klasse, Person für Person, in Echtzeit. Welches Modul wurde abgeschlossen? Welches Quiz hat wer nicht bestanden? Einfach öffnen und sehen, ohne Excel, ohne Rückfragen.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Fortschritt pro Person', icon: '📊' },
                    { label: 'Quiz-Ergebnisse live', icon: '✅' },
                    { label: 'Klassenvergleich', icon: '🏫' },
                    { label: 'Export für Zeugnis', icon: '📄' },
                  ].map((i) => (
                    <div key={i.label} className="flex items-center gap-2 text-xs font-body text-text-muted">
                      <span aria-hidden="true">{i.icon}</span>
                      {i.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Setup + Support */}
            <div className="rounded-3xl p-8 flex flex-col gap-6" style={{ background: 'linear-gradient(135deg, #1a1040 0%, #2d1b69 100%)' }}>
              {/* Setup */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.15)' }}>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-700 text-base text-white mb-1">Setup in unter 5 Minuten</p>
                  <p className="font-body text-sm text-white/65 leading-relaxed">
                    Kein IT-Ticket, keine Installation, kein Antrag. Du meldest deine Klasse an, schickst den Link. Am nächsten Tag kann der erste Unterricht starten. Wirklich.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {['Browser öffnen', 'Klasse anlegen', 'Loslegen'].map((s, i) => (
                      <span key={s} className="flex items-center gap-1.5 text-xs font-body font-700 px-3 py-1.5 rounded-full text-white/80" style={{ background: 'rgba(255,255,255,0.1)' }}>
                        <span className="w-4 h-4 rounded-full flex items-center justify-center text-xs font-700 text-white" style={{ background: farbe }}>{i + 1}</span>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10" />

              {/* Support */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.15)' }}>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-700 text-base text-white mb-1">Persönlicher Support, immer erreichbar</p>
                  <p className="font-body text-sm text-white/65 leading-relaxed">
                    Fragen zur Lehrplanintegration, zum Rollout oder zu einem bestimmten Modul? Du bekommst eine Antwort von einem Menschen, innerhalb von 24 Stunden. Kein Helpdesk-Ticket, kein Chatbot.
                  </p>
                  <Link href="/#kontakt" className="inline-flex items-center gap-1.5 mt-3 text-xs font-body font-700 transition-colors hover:opacity-80" style={{ color: '#9b7ed4' }}>
                    Jetzt anfragen
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Module & Simulationen ────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-2" style={{ color: farbe }}>Inhalte der Plattform</p>
            <h2 className="font-heading text-3xl font-bold mb-3" style={{ color: '#1a1040' }}>
              Module &amp; Simulationen für {name}
            </h2>
            <p className="font-body text-text-muted text-sm max-w-md mx-auto">
              Alle Inhalte sind fertig aufbereitet: Lernmodule mit Quiz, Checklisten und Reflexion, dazu interaktive Simulationen mit österreichischen Alltagsszenarien.
            </p>
          </div>

          {/* Module */}
          <div className="mb-14">
            <p className="font-heading font-700 text-sm uppercase tracking-widest mb-5" style={{ color: farbe }}>
              Lernmodule, je 15 oder 50 Minuten
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {module.map((m) => (
                <div key={m.titel} className="rounded-2xl border border-gray-100 p-5 hover:border-gray-200 hover:shadow-sm transition-all bg-white">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white"
                      style={{ background: gradient }}>
                      {m.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <span className="text-xs font-body font-700 px-2 py-0.5 rounded-full"
                          style={{ background: farbeHell, color: farbe }}>
                          {m.dauer}
                        </span>
                        <span className="text-xs font-body text-text-muted">{m.level}</span>
                      </div>
                      <p className="font-heading font-700 text-sm leading-tight" style={{ color: '#1a1040' }}>{m.titel}</p>
                    </div>
                  </div>
                  <p className="font-body text-xs text-text-muted leading-relaxed">{m.lernziel}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Simulationen */}
          <div>
            <p className="font-heading font-700 text-sm uppercase tracking-widest mb-5" style={{ color: farbe }}>
              Interaktive Simulationen mit österreichischen Alltagsszenarien
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {simulationen.map((s) => (
                <div key={s.titel} className="flex items-start gap-4 p-5 rounded-2xl border-2 transition-all"
                  style={{ borderColor: `${farbe}22`, background: farbeHell }}>
                  <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white"
                    style={{ background: farbe }}>
                    {s.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-heading font-700 text-sm" style={{ color: '#1a1040' }}>{s.titel}</p>
                      <span className="text-xs font-body text-text-muted">{s.dauer}</span>
                    </div>
                    <p className="font-body text-xs leading-relaxed" style={{ color: farbe, opacity: 0.8 }}>{s.untertitel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Highlight-Simulation (schul-spezifisch) ─────────── */}
      {highlightSimulation && (
        <section className="py-20 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f0a2e 0%, #1a1040 50%, #0d2e27 100%)' }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-body font-700 uppercase tracking-widest px-4 py-2 rounded-full mb-4"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.15)' }}>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                Simulation im Fokus
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-3">
                {highlightSimulation.titel}
              </h2>
              <p className="font-body text-white/60 text-lg max-w-xl mx-auto">{highlightSimulation.untertitel}</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Left: Szenario + Schritte */}
              <div className="flex flex-col gap-6">
                {/* Szenario-Karte */}
                <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: farbe }}>
                      {highlightSimulation.icon}
                    </div>
                    <span className="text-xs font-body font-700 uppercase tracking-widest text-white/40">Ausgangssituation</span>
                  </div>
                  <p className="font-body text-white/80 text-base leading-relaxed italic">
                    &ldquo;{highlightSimulation.szenario}&rdquo;
                  </p>
                </div>

                {/* Schritte */}
                <div className="space-y-3">
                  {highlightSimulation.schritte.map((s, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-white font-700 text-sm"
                        style={{ background: i === 0 ? farbe : 'rgba(255,255,255,0.1)', border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.15)' }}>
                        {i + 1}
                      </div>
                      <div className="pt-1">
                        <p className="font-heading font-700 text-sm text-white leading-tight">{s.label}</p>
                        <p className="font-body text-xs text-white/50 mt-0.5 leading-relaxed">{s.beschreibung}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Ergebnis */}
                <div className="rounded-2xl p-5 flex items-start gap-3" style={{ background: `${farbe}22`, border: `1px solid ${farbe}44` }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={farbe} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                    <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                  </svg>
                  <div>
                    <p className="font-body font-700 text-sm text-white/80 mb-0.5">Was Jugendliche mitnehmen</p>
                    <p className="font-body text-sm leading-relaxed" style={{ color: `${farbe}cc` }}>{highlightSimulation.ergebnis}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-xs font-body text-white/40">
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {highlightSimulation.dauer}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-xs font-body text-white/40">Kein Vorbereiten nötig</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-xs font-body text-white/40">Sofort einsetzbar</span>
                </div>
              </div>

              {/* Right: Mock-UI */}
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl blur-3xl pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${farbe}30 0%, transparent 70%)` }} />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl"
                  style={{ background: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}>
                  {/* Browser chrome */}
                  <div className="flex items-center gap-2 px-4 py-3" style={{ background: '#f1f0f8', borderBottom: '1px solid #e0ddf0' }}>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400/60" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                      <div className="w-3 h-3 rounded-full bg-green-400/60" />
                    </div>
                    <div className="flex-1 mx-2 rounded-md px-3 py-1 text-xs font-body text-gray-400" style={{ background: '#e8e6f5' }}>
                      skills-up.at / simulation
                    </div>
                  </div>
                  {/* App header */}
                  <div className="px-5 py-4" style={{ background: gradient }}>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white" style={{ background: 'rgba(255,255,255,0.2)' }}>
                        {highlightSimulation.icon}
                      </div>
                      <div>
                        <p className="font-heading font-700 text-white text-sm leading-tight">{highlightSimulation.titel}</p>
                        <p className="font-body text-white/60 text-xs">{highlightSimulation.dauer}</p>
                      </div>
                    </div>
                  </div>
                  {/* Mock content */}
                  <div className="p-5 space-y-2.5">
                    {highlightSimulation.mockUI.map((zeile, i) => {
                      if (zeile.typ === 'divider') return <div key={i} className="border-t border-gray-100 my-1" />
                      if (zeile.typ === 'label') return (
                        <p key={i} className="font-body text-xs text-gray-400 font-600 uppercase tracking-wider">{zeile.zeile}</p>
                      )
                      if (zeile.typ === 'wert') return (
                        <div key={i} className="flex items-center justify-between">
                          <p className="font-body text-sm text-gray-600">{zeile.zeile.split('|')[0]}</p>
                          <p className="font-body font-700 text-sm text-gray-800">{zeile.zeile.split('|')[1]}</p>
                        </div>
                      )
                      if (zeile.typ === 'bar') return (
                        <div key={i}>
                          <div className="flex justify-between mb-1">
                            <p className="font-body text-xs text-gray-500">{zeile.zeile.split('|')[0]}</p>
                            <p className="font-body text-xs font-700" style={{ color: farbe }}>{zeile.zeile.split('|')[1]}</p>
                          </div>
                          <div className="h-2 rounded-full bg-gray-100">
                            <div className="h-2 rounded-full transition-all" style={{ width: zeile.zeile.split('|')[2] ?? '60%', background: gradient }} />
                          </div>
                        </div>
                      )
                      if (zeile.typ === 'highlight') return (
                        <div key={i} className="rounded-xl p-3 flex items-center justify-between"
                          style={{ background: farbeHell, border: `1px solid ${farbe}33` }}>
                          <p className="font-body font-700 text-sm" style={{ color: farbe }}>{zeile.zeile.split('|')[0]}</p>
                          <p className="font-heading font-800 text-lg" style={{ color: farbe }}>{zeile.zeile.split('|')[1]}</p>
                        </div>
                      )
                      return null
                    })}
                    <div className="pt-2">
                      <div className="w-full rounded-xl py-3 text-center font-body font-700 text-sm text-white"
                        style={{ background: gradient }}>
                        Weiter zur nächsten Aufgabe
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Lernpfad ────────────────────────────────────────── */}
      {lernpfad && lernpfad.length > 0 && (
        <section className="py-20 bg-white overflow-hidden">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 text-xs font-body font-700 uppercase tracking-widest px-4 py-2 rounded-full mb-4"
                style={{ background: farbeHell, color: farbe, border: `1px solid ${farbe}33` }}>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                Lernpfad
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3" style={{ color: '#1a1040' }}>
                Von Null zum Finanzprofi.<br />
                <span style={{ color: farbe }}>In deinem eigenen Tempo.</span>
              </h2>
              <p className="font-body text-text-muted text-lg max-w-xl mx-auto">
                Jugendliche starten dort, wo sie stehen, und arbeiten sich Schritt für Schritt vor. Jede Stufe baut auf der vorherigen auf.
              </p>
            </div>

            {/* Stufen-Grid */}
            <div className="relative">
              {/* Verbindungslinie (Desktop) */}
              <div className="hidden md:block absolute top-[52px] left-[calc(16.67%+20px)] right-[calc(16.67%+20px)] h-0.5 z-0"
                style={{ background: `linear-gradient(to right, ${farbe}33, ${farbe}, ${farbe}33)` }} />

              <div className="grid md:grid-cols-3 gap-6 relative z-10">
                {lernpfad.map((stufe, i) => {
                  const isFirst = i === 0
                  const isLast = i === lernpfad.length - 1
                  return (
                    <div key={stufe.stufe} className="flex flex-col">
                      {/* Stufen-Nummer oben */}
                      <div className="flex justify-center mb-6">
                        <div className="relative">
                          <div className="w-[104px] h-[104px] rounded-full flex flex-col items-center justify-center shadow-lg border-4"
                            style={{
                              background: isFirst ? gradient : isLast ? gradient : '#fff',
                              borderColor: farbe,
                              color: isFirst || isLast ? '#fff' : farbe,
                            }}>
                            <div className="mb-1">{stufe.icon}</div>
                            <span className="font-body font-700 text-xs uppercase tracking-wide"
                              style={{ color: isFirst || isLast ? 'rgba(255,255,255,0.8)' : farbe }}>
                              {stufe.badge}
                            </span>
                          </div>
                          {/* Checkmark für erste Stufe (sofort machbar) */}
                          {isFirst && (
                            <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center shadow-md"
                              style={{ background: '#34d399' }}>
                              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"/>
                              </svg>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Karten-Inhalt */}
                      <div className="flex-1 rounded-2xl p-6 border-2 flex flex-col gap-4"
                        style={{
                          borderColor: isFirst ? farbe : `${farbe}44`,
                          background: isFirst ? farbeHell : '#fafafa',
                        }}>
                        <div>
                          <p className="font-body text-xs font-700 uppercase tracking-widest mb-1" style={{ color: `${farbe}88` }}>Stufe {i + 1}</p>
                          <p className="font-heading font-700 text-lg leading-tight" style={{ color: '#1a1040' }}>{stufe.stufe}</p>
                        </div>

                        {/* Module-Pills */}
                        <div className="flex flex-wrap gap-2">
                          {stufe.module.map((m) => (
                            <span key={m} className="text-xs font-body font-600 px-3 py-1.5 rounded-full"
                              style={{ background: isFirst ? `${farbe}18` : '#efefef', color: isFirst ? farbe : '#555' }}>
                              {m}
                            </span>
                          ))}
                        </div>

                        {/* Lernziel */}
                        <div className="flex items-start gap-2.5 mt-auto pt-3 border-t" style={{ borderColor: `${farbe}22` }}>
                          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={farbe} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                          <p className="font-body text-sm leading-relaxed text-text-muted">{stufe.ergebnis}</p>
                        </div>

                        {/* Zeit */}
                        <div className="flex items-center gap-1.5">
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
                            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                          </svg>
                          <span className="text-xs font-body text-text-muted">{stufe.zeitMinuten} Min. Lernzeit</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Gesamtzeit + CTA */}
            <div className="mt-10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
              style={{ background: farbeHell, border: `1px solid ${farbe}33` }}>
              <div className="text-center sm:text-left">
                <p className="font-heading font-700 text-base" style={{ color: '#1a1040' }}>
                  Vollständiger Lernpfad: {lernpfad.reduce((s, l) => s + l.zeitMinuten, 0)} Minuten
                </p>
                <p className="font-body text-sm text-text-muted mt-0.5">
                  Aufgeteilt in {lernpfad.length} Stufen, je nach Tempo auch über mehrere Unterrichtsstunden verteilt.
                </p>
              </div>
              {kontaktStattMarktplatz ? (
                <a href="mailto:info@digitale-zukunftsbildung.eu?subject=Individuelles%20Angebot%20Berufsschule&body=Hallo%2C%0A%0Awir%20interessieren%20uns%20f%C3%BCr%20Skills-UP!%20an%20unserer%20Berufsschule%20und%20m%C3%B6chten%20ein%20individuelles%20Angebot%20erhalten.%0A%0AMit%20freundlichen%20Gr%C3%BC%C3%9Fen"
                  className="shrink-0 inline-flex items-center gap-2 font-body font-700 text-sm px-6 py-3 rounded-xl text-white transition-all hover:scale-105 active:scale-95"
                  style={{ background: gradient }}>
                  Uns kontaktieren für ein individuelles Angebot
                  {arrowIcon}
                </a>
              ) : (
                <a href="https://www.marktplatz-lernapps.at/product-detail?product=859"
                  target="_blank" rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 font-body font-700 text-sm px-6 py-3 rounded-xl text-white transition-all hover:scale-105 active:scale-95"
                  style={{ background: gradient }}>
                  Skills-UP! am Marktplatz Lernapps für das Schuljahr 2026/27 auswählen
                  {arrowIcon}
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── Features aus Lehrerperspektive ──────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-2" style={{ color: farbe }}>Werkzeuge</p>
            <h2 className="font-heading text-3xl font-bold" style={{ color: '#1a1040' }}>
              Kein Aufwand. Mehr Wirkung im Unterricht.
            </h2>
            <p className="font-body text-text-muted text-sm mt-2 max-w-md mx-auto">Alles, was du brauchst, ist bereits fertig. Du bringst die Klasse mit.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.titel} className="flex gap-5 p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all">
                <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white"
                  style={{ background: gradient }}>
                  {f.icon}
                </div>
                <div>
                  <p className="font-heading font-700 text-base mb-1.5" style={{ color: '#1a1040' }}>{f.titel}</p>
                  <p className="font-body text-sm text-text-muted leading-relaxed">{f.nutzenfuerLehrer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Alle Vorteile ───────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-body font-700 uppercase tracking-widest px-4 py-2 rounded-full mb-4"
              style={{ background: farbeHell, color: farbe, border: `1px solid ${farbe}33` }}>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              Alle Vorteile
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3" style={{ color: '#1a1040' }}>
              Gut für alle Beteiligten.<br />
              <span style={{ color: farbe }}>Ohne Kompromisse.</span>
            </h2>
            <p className="font-body text-text-muted text-lg max-w-xl mx-auto">
              Skills-UP! wurde so entwickelt, dass alle drei Gruppen profitieren: Jugendliche, Lehrkräfte und die Schule als Institution.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Schüler:innen */}
            <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-card transition-all">
              <div className="px-6 py-5 flex items-center gap-3" style={{ background: gradient }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <div>
                  <p className="font-body text-white/60 text-xs font-700 uppercase tracking-widest">Perspektive</p>
                  <p className="font-heading font-700 text-white text-base leading-tight">Jugendliche</p>
                </div>
              </div>
              <div className="p-6 bg-white">
                <ul className="space-y-4">
                  {[
                    { titel: 'Eigenes Tempo', text: 'Module in 15 oder 50 Minuten: du entscheidest, wann du wie viel lernst.' },
                    { titel: 'Echte Szenarien', text: 'Nur österreichische Zahlen, Gesetze und Alltagssituationen, keine Theorie aus dem Lehrbuch.' },
                    { titel: 'Sicher scheitern', text: 'Fehler machen ohne echtes Geld zu riskieren. Die Simulation zeigt, was im echten Leben passiert wäre.' },
                    { titel: 'Sofort sichtbarer Fortschritt', text: 'Nach jedem Quiz siehst du direkt, was du kannst und was noch fehlt.' },
                    { titel: 'Zertifikat', text: 'Nach Abschluss bekommst du ein Zertifikat: für Lebenslauf, Portfolio und Bewerbung.' },
                    { titel: 'Freiwillig weitermachen', text: 'Gamification und Peer-Videos machen Weitermachen attraktiver als Aufhören.' },
                  ].map((v) => (
                    <li key={v.titel} className="flex items-start gap-3">
                      <div className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: `${farbe}18` }}>
                        <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={farbe} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </div>
                      <div>
                        <span className="font-body font-700 text-sm" style={{ color: '#1a1040' }}>{v.titel}: </span>
                        <span className="font-body text-sm text-text-muted">{v.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Lehrkräfte */}
            <div className="rounded-3xl overflow-hidden border-2 shadow-card-hover"
              style={{ borderColor: farbe }}>
              <div className="px-6 py-5 flex items-center gap-3" style={{ background: gradient }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-body text-white/60 text-xs font-700 uppercase tracking-widest">Perspektive</p>
                    <span className="text-xs font-body font-700 px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.25)', color: '#fff' }}>Empfohlen</span>
                  </div>
                  <p className="font-heading font-700 text-white text-base leading-tight">Lehrkräfte</p>
                </div>
              </div>
              <div className="p-6 bg-white">
                <ul className="space-y-4">
                  {[
                    { titel: '0 Minuten Vorbereitung', text: 'Jedes Modul ist vollständig ausgearbeitet: Lernziele, Aufgaben, Reflexionsfragen und Hinweise für Lehrkräfte inklusive.' },
                    { titel: 'Kein IT-Aufwand', text: 'Kein Ticket, keine Installation, kein Elternbrief. Klasse anmelden, Link schicken, fertig.' },
                    { titel: 'Live-Dashboard', text: 'Du siehst auf einen Blick, wer wo steht, welche Themen Probleme machen und wer Unterstützung braucht.' },
                    { titel: 'Keine Korrektur', text: 'Quizze werden automatisch ausgewertet. Kein einziger Test zum Einsammeln oder Korrigieren.' },
                    { titel: 'Lernziele & Lehrplanbezug', text: 'Jedes Modul hat klare, messbare Lernziele: für Schulberichte, Elterngespräche und den Lehrplannachweis.' },
                    { titel: 'Persönlicher Support', text: 'Bei Fragen erreichst du einen Menschen, innerhalb von 24 Stunden, kein Chatbot.' },
                  ].map((v) => (
                    <li key={v.titel} className="flex items-start gap-3">
                      <div className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: `${farbe}18` }}>
                        <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={farbe} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </div>
                      <div>
                        <span className="font-body font-700 text-sm" style={{ color: '#1a1040' }}>{v.titel}: </span>
                        <span className="font-body text-sm text-text-muted">{v.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Schule */}
            <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-card transition-all">
              <div className="px-6 py-5 flex items-center gap-3" style={{ background: gradient }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                </div>
                <div>
                  <p className="font-body text-white/60 text-xs font-700 uppercase tracking-widest">Perspektive</p>
                  <p className="font-heading font-700 text-white text-base leading-tight">Schule & Institution</p>
                </div>
              </div>
              <div className="p-6 bg-white">
                <ul className="space-y-4">
                  {[
                    { titel: 'DSGVO-konform', text: 'Entwickelt in Österreich, Daten bleiben in der EU. Kein Datenschutz-Risiko für die Schule.' },
                    { titel: 'Offiziell geprüft', text: 'Gütesiegel für digitale Qualitäts-Lern-Apps, Teil der nationalen Finanzbildungsstrategie.' },
                    { titel: 'Ausgezeichnet', text: 'Top-3 Projekt der MEGA Bildungsmillion 2025, unter hunderten Einreichungen österreichweit.' },
                    { titel: 'Kein Extra-Fach', text: 'Skills-UP! ergänzt bestehende Stunden, braucht keine eigene Stunde im Stundenplan.' },
                    { titel: 'Nachweisbare Wirkung', text: 'Zertifikate für Jugendliche, Dashboard-Auswertungen für die Schule, alles dokumentierbar.' },
                    { titel: 'Skalierbar', text: 'Ob eine Klasse oder der ganze Jahrgang: Setup-Aufwand bleibt gleich, egal wie viele mitmachen.' },
                  ].map((v) => (
                    <li key={v.titel} className="flex items-start gap-3">
                      <div className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: `${farbe}18` }}>
                        <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={farbe} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </div>
                      <div>
                        <span className="font-body font-700 text-sm" style={{ color: '#1a1040' }}>{v.titel}: </span>
                        <span className="font-body text-sm text-text-muted">{v.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Vergleichs-Banner */}
          <div className="mt-10 rounded-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10"
              style={{ background: 'linear-gradient(135deg, #1a1040 0%, #2d1b69 100%)' }}>
              <div className="p-8">
                <p className="font-body text-white/40 text-xs font-700 uppercase tracking-widest mb-3">Ohne Skills-UP!</p>
                <ul className="space-y-3">
                  {[
                    'Lehrkraft erklärt Lohnzettel selbst von der Tafel',
                    'Die Klasse schläft bei Finanzthemen ein',
                    'Kein Lehrplanbezug dokumentiert',
                    'Eltern fragen nach dem Nutzen',
                    'Kein Nachweis was wirklich gelernt wurde',
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                      <span className="font-body text-sm text-white/40">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8">
                <p className="font-body text-xs font-700 uppercase tracking-widest mb-3" style={{ color: `${farbe}cc` }}>Mit Skills-UP!</p>
                <ul className="space-y-3">
                  {[
                    'Simulation startet, Jugendliche rechnen selbst',
                    'Engagement durch Peer-Videos und Gamification',
                    '15 messbare Lernziele + Lehrplanbezug bereits dokumentiert',
                    'Zertifikat für Jugendliche als sichtbares Ergebnis',
                    'Dashboard zeigt live, wer was wirklich gelernt hat',
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span className="font-body text-sm text-white/80">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust Stats ─────────────────────────────────────── */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>, accent: '#6b4db0', bg: '#f3f1f9', headline: 'Top-3 Österreich', detail: 'MEGA Bildungsmillion 2025' },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>, accent: '#2a8a76', bg: '#e6f4f1', headline: 'Nationale Strategie', detail: 'Teil der nationalen Finanzbildungsstrategie' },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, accent: '#4a2d8a', bg: '#f3f1f9', headline: 'Gütesiegel', detail: 'Qualitäts-Lern-Apps zertifiziert' },
              { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>, accent: '#2A8A76', bg: '#e6f4f1', headline: 'DSGVO-konform', detail: 'Aus Österreich, für Österreich' },
            ].map((f) => (
              <div key={f.headline} className="rounded-2xl p-5 flex items-start gap-4" style={{ background: f.bg }}>
                <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: f.accent, color: '#fff' }}>
                  {f.icon}
                </div>
                <div>
                  <p className="font-heading font-700 text-sm leading-tight" style={{ color: f.accent }}>{f.headline}</p>
                  <p className="font-body text-xs text-text-muted mt-0.5 leading-snug">{f.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Awards Strip ────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-2" style={{ color: '#6b4db0' }}>Ausgezeichnet &amp; zertifiziert</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold" style={{ color: '#1a1040' }}>
              Von unabhängigen Stellen geprüft und empfohlen.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white rounded-3xl p-6 flex flex-col items-center text-center gap-4 shadow-card hover:shadow-card-hover transition-all border-2" style={{ borderColor: '#4a2d8a' }}>
              <div className="h-24 flex items-center justify-center bg-primary-50 rounded-2xl w-full px-4">
                <Image src="/fotos/logo-guetesiegel.png" alt="Gütesiegel Qualitäts-Lern-Apps" width={200} height={96} className="max-h-20 w-auto object-contain" />
              </div>
              <div>
                <span className="inline-block text-xs font-body font-700 px-3 py-1 rounded-full mb-2" style={{ background: '#4a2d8a', color: '#fff' }}>Qualitätszertifiziert</span>
                <p className="font-body text-sm text-text-muted leading-relaxed">Gütesiegel für digitale Qualitäts-Lern-Apps. Geprüft nach pädagogischen und technischen Qualitätskriterien.</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 flex flex-col items-center text-center gap-4 shadow-card hover:shadow-card-hover transition-all">
              <div className="h-24 flex items-center justify-center w-full px-2">
                <Image src="/fotos/logo-finanzbildungsstrategie.png" alt="Nationale Finanzbildungsstrategie" width={280} height={96} className="max-h-24 w-auto object-contain" />
              </div>
              <div>
                <span className="inline-block text-xs font-body font-700 px-3 py-1 rounded-full mb-2" style={{ background: '#1E6B5B', color: '#fff' }}>Bundesministerium</span>
                <p className="font-body text-sm text-text-muted leading-relaxed">Teil der Nationalen Finanzbildungsstrategie der österreichischen Bundesregierung.</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 flex flex-col items-center text-center gap-4 shadow-card hover:shadow-card-hover transition-all">
              <div className="h-16 flex items-center justify-center">
                <Image src="/fotos/MEGA%20Bildungsstiftung%20Logo.jpeg" alt="MEGA Bildungsstiftung" width={180} height={64} className="max-h-14 w-auto object-contain" />
              </div>
              <div>
                <span className="inline-block text-xs font-body font-700 px-3 py-1 rounded-full mb-2" style={{ background: '#A84E12', color: '#fff' }}>Top-3 Österreich</span>
                <p className="font-body text-sm text-text-muted leading-relaxed">Top-3 Projekt der MEGA Bildungsmillion 2025, unter hunderten Einreichungen österreichweit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Award Photo ─────────────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-3xl overflow-hidden shadow-2xl relative">
            <Image
              src="/fotos/Top 3 MEGA Bildungsstiftung.jpg"
              alt="Skills-UP! gewinnt Top-3 MEGA Bildungsmillion 2025, das Team auf der Bühne mit dem Preischeck"
              width={1200}
              height={675}
              className="w-full object-cover"
              style={{ maxHeight: '480px' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-block text-xs font-body font-700 px-3 py-1 rounded-full" style={{ background: '#A84E12', color: '#fff' }}>Top-3 Österreich</span>
                <span className="text-white/80 text-xs font-body">MEGA Bildungsmillion 2025</span>
              </div>
              <p className="font-heading text-white text-xl md:text-2xl font-bold leading-snug max-w-xl">
                Skills-UP! überzeugt die Jury: Top-3 unter hunderten Bildungsprojekten österreichweit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partner-Logo-Marquee ─────────────────────────────── */}
      <section className="py-12 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
          <p className="text-xs font-body font-700 uppercase tracking-widest text-text-muted">Partner &amp; Kooperationen</p>
        </div>
        {/* Screen-reader-only partner list */}
        <ul className="sr-only">
          {['Hochschule Burgenland','MEGA Bildungsstiftung','Nationale Finanzbildungsstrategie','Gütesiegel Lern-Apps','Ovos','TGW Future Wings','TGW Logistics','Bildungsdirektion Burgenland'].map((n) => <li key={n}>{n}</li>)}
        </ul>
        <div className="relative marquee-track" aria-hidden="true">
          <div className="flex animate-marquee gap-20 items-center">
            {[
              { src: '/fotos/Logo%20Hochschule%20Burgenland.jpg', alt: 'Hochschule Burgenland' },
              { src: '/fotos/MEGA%20Bildungsstiftung%20Logo.jpeg', alt: 'MEGA Bildungsstiftung' },
              { src: '/fotos/logo-finanzbildungsstrategie.png', alt: 'Nationale Finanzbildungsstrategie' },
              { src: '/fotos/logo-guetesiegel.png', alt: 'Gütesiegel Lern-Apps', highlight: true },
              { src: '/fotos/Logo%20Ovos.jpeg', alt: 'Ovos' },
              { src: '/fotos/TGW%20Future%20Wings.png', alt: 'TGW Future Wings' },
              { src: '/fotos/TGW%20Logistics%20Logo.png', alt: 'TGW Logistics' },
              { src: '/fotos/Bildungsdirketion%20Burgenland.jpg', alt: 'Bildungsdirektion Burgenland' },
            ].flatMap((logo, _, arr) => [logo, ...arr]).slice(0, 18).map((logo, i) => (
              <div key={i}
                className="shrink-0 flex items-center justify-center px-5 rounded-2xl"
                style={{
                  height: '80px',
                  background: logo.alt === 'Gütesiegel Lern-Apps' ? '#f3f1f9' : 'transparent',
                  padding: logo.alt === 'Gütesiegel Lern-Apps' ? '10px 20px' : '0 20px',
                }}>
                <Image
                  src={logo.src}
                  alt=""
                  width={200}
                  height={logo.alt === 'Gütesiegel Lern-Apps' ? 60 : 80}
                  style={{
                    height: logo.alt === 'Gütesiegel Lern-Apps' ? '60px' : '80px',
                    width: 'auto',
                    objectFit: 'contain',
                    filter: 'grayscale(20%)',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gründer-Statement ───────────────────────────────── */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #1a1040 0%, #2d1b69 60%, #1a5c4e 100%)' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-[260px_1fr] gap-10 items-center">
            {/* Foto */}
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl blur-2xl scale-110 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(155,126,212,0.4) 0%, transparent 70%)' }} />
                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
                  <Image
                    src="/fotos/skillsUP-10.jpg"
                    alt="Dr. Stefan Bauer, Gründer Skills-UP!"
                    fill
                    sizes="(min-width: 768px) 224px, 192px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="text-center md:text-left">
                <p className="font-heading font-700 text-white text-base leading-tight">Dr. Stefan Bauer</p>
                <p className="font-body text-white/75 text-xs mt-0.5">Stellvertretender Vorsitz &amp; Vorstand</p>
                <p className="font-body text-white/70 text-xs">Verein digitale Zukunftsbildung</p>
              </div>
            </div>

            {/* Quote */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Image src="/fotos/Logo.png" alt="Skills-UP!" width={32} height={32} className="rounded-lg opacity-80" />
                <span className="text-xs font-body font-700 uppercase tracking-widest text-white/75">Qualitätsversprechen</span>
              </div>
              <svg width="44" height="33" viewBox="0 0 48 36" fill="none" className="mb-5 opacity-30">
                <path d="M0 36V21.6C0 9.6 6.4 2.4 19.2 0l2.4 4.8C14.4 6.4 10.4 10.4 10.4 16.8H19.2V36H0ZM28.8 36V21.6C28.8 9.6 35.2 2.4 48 0l2.4 4.8C43.2 6.4 39.2 10.4 39.2 16.8H48V36H28.8Z" fill="white"/>
              </svg>
              <p className="font-body text-xl md:text-2xl leading-relaxed text-white/90 italic mb-8">
                &ldquo;{gruenderStatement}&rdquo;
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: 'Top-3 MEGA Bildungsmillion', icon: '★' },
                  { label: 'Gütesiegel Lern-Apps', icon: '✓' },
                  { label: 'Nationale Finanzbildungsstrategie', icon: '⊕' },
                ].map((b) => (
                  <span key={b.label} className="inline-flex items-center gap-1.5 text-xs font-body font-700 px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.75)', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <span style={{ color: '#9b7ed4' }}>{b.icon}</span> {b.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 my-14" />

          {/* Marina Winkler */}
          <div className="grid md:grid-cols-[1fr_220px] gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xs font-body font-700 uppercase tracking-widest text-white/40">Aus dem Klassenzimmer</span>
              </div>
              <svg width="36" height="27" viewBox="0 0 48 36" fill="none" className="mb-4 opacity-30">
                <path d="M0 36V21.6C0 9.6 6.4 2.4 19.2 0l2.4 4.8C14.4 6.4 10.4 10.4 10.4 16.8H19.2V36H0ZM28.8 36V21.6C28.8 9.6 35.2 2.4 48 0l2.4 4.8C43.2 6.4 39.2 10.4 39.2 16.8H48V36H28.8Z" fill="white"/>
              </svg>
              <p className="font-body text-lg md:text-xl leading-relaxed text-white/85 italic mb-6">
                &ldquo;Als Lehrerin habe ich jeden Tag gesehen, wie wenig Zeit ich hatte, Finanzthemen wirklich zu vertiefen. Skills-UP! gibt Lehrkräften genau das Werkzeug, das mir damals gefehlt hat: fertig aufbereitet, sofort einsetzbar.&rdquo;
              </p>
              <div className="flex flex-wrap gap-2">
                {['Ehemalige Lehrerin', 'Vereinsleitung', 'Kursleitung Skills-UP!'].map((tag) => (
                  <span key={tag} className="text-xs font-body font-700 px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.15)' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center md:items-end gap-3">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl blur-2xl scale-110 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(42,138,118,0.4) 0%, transparent 70%)' }} />
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden border-2 border-white/15 shadow-xl">
                  <Image src="/fotos/skillsUP-8.jpg" alt="Marina Winkler, MA" fill sizes="(min-width: 768px) 192px, 160px" className="object-cover object-top" />
                </div>
              </div>
              <div className="text-center md:text-right">
                <p className="font-heading font-700 text-white text-sm leading-tight">Marina Winkler, MA</p>
                <p className="font-body text-white/75 text-xs mt-0.5">Vereinsleitung &amp; Kursleitung</p>
                <p className="font-body text-white/70 text-xs">Ehemalige Lehrerin</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Video 16.3: Für deine Klasse ────────────────────── */}
      <BunnyVideoSektion
        eyebrow="Für deine Klasse"
        headline="Was Jugendliche über Skills-UP! sagen."
        lead="Echte Stimmen, echte Reaktionen, so erlebt die Klasse Skills-UP!."
        variante="dunkel"
        videos={[{
          guid: '1c0ebf68-0799-42f2-a324-cbbbd936b333',
          badge: 'Für deine Klasse',
          titel: 'Skills-UP! aus Sicht der Jugendlichen',
          beschreibung: 'Wie Jugendliche über Skills-UP! und Finanzbildung sprechen.',
          sekunden: 54,
          akzent: '#2a8a76',
          poster: '/willkommen/schueler.jpg',
        } satisfies BunnyVideo]}
      />

      {/* ── Themen ──────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-body font-700 uppercase tracking-widest mb-2" style={{ color: farbe }}>Inhalte</p>
            <h2 className="font-heading text-2xl font-bold mb-3" style={{ color: '#1a1040' }}>
              Diese Themen deckt Skills-UP! ab.
            </h2>
            <p className="font-body text-text-muted text-sm max-w-md mx-auto">
              Alle Module sind fertig aufbereitet. Du wählst, welche du wann einsetzen möchtest.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {themen.map((t, i) => (
              <span key={t} className="font-body font-600 text-sm px-4 py-2.5 rounded-full border-2"
                style={{
                  borderColor: farbe,
                  color: i % 3 === 0 ? '#fff' : farbe,
                  background: i % 3 === 0 ? farbe : (i % 3 === 1 ? farbeHell : 'white'),
                }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Aktiengame CTA ──────────────────────────────────── */}
      <AktiengameCTA />

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #2d1b69 0%, #4a2d8a 50%, #1a5c4e 100%)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          {/* Capybara im CTA */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 blur-3xl scale-150 pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(155,126,212,0.4) 0%, transparent 70%)' }} />
              <Image src="/capybara-mascot.png" alt="Skills-UP! Maskottchen" width={100} height={100}
                className="relative drop-shadow-2xl" />
            </div>
          </div>
          <h2 className="font-heading text-3xl font-bold text-white mb-4">
            Bereit für Skills-UP! an deiner Schule?
          </h2>
          <p className="font-body text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Kein Ausfüllen langer Formulare. Ein kurzes Gespräch reicht, um zu wissen, ob Skills-UP! zu deiner Schule passt.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {kontaktStattMarktplatz ? (
              <a href="mailto:info@digitale-zukunftsbildung.eu?subject=Individuelles%20Angebot%20Berufsschule&body=Hallo%2C%0A%0Awir%20interessieren%20uns%20f%C3%BCr%20Skills-UP!%20an%20unserer%20Berufsschule%20und%20m%C3%B6chten%20ein%20individuelles%20Angebot%20erhalten.%0A%0AMit%20freundlichen%20Gr%C3%BC%C3%9Fen"
                className="inline-flex items-center gap-2 font-body font-700 text-base px-8 py-4 rounded-xl text-white transition-all hover:scale-105 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #4a2d8a, #2a8a76)', boxShadow: '0 8px 32px rgba(107,77,176,0.4)' }}>
                Uns kontaktieren für ein individuelles Angebot
                {arrowIcon}
              </a>
            ) : (
              <a href="https://www.marktplatz-lernapps.at/product-detail?product=859"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body font-700 text-base px-8 py-4 rounded-xl text-white transition-all hover:scale-105 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #4a2d8a, #2a8a76)', boxShadow: '0 8px 32px rgba(107,77,176,0.4)' }}>
                Skills-UP! am Marktplatz Lernapps für das Schuljahr 2026/27 auswählen
                {arrowIcon}
              </a>
            )}
            <Link href="/schulen"
              className="inline-flex items-center gap-2 font-body font-600 text-base px-8 py-4 rounded-xl text-white/80 hover:text-white transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
              Skills-UP! auch für andere Schultypen
            </Link>
          </div>

          {/* Verwandte Schultypen */}
          <div className="border-t border-white/10 pt-10">
            <p className="text-white/40 text-xs font-body uppercase tracking-widest mb-5 text-center">Skills-UP! auch für andere Schultypen</p>
            {verwandteSchultypen && verwandteSchultypen.length > 0 ? (
              <div className="grid sm:grid-cols-3 gap-4">
                {verwandteSchultypen.map((s) => (
                  <Link key={s.slug} href={`/schulen/${s.slug}`}
                    className="rounded-2xl p-5 flex flex-col gap-2 transition-all hover:scale-[1.02]"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                    <p className="font-heading font-700 text-white text-sm">{s.label}</p>
                    <p className="font-body text-white/50 text-xs leading-relaxed">{s.teaser}</p>
                    <span className="text-xs font-body font-700 mt-1 flex items-center gap-1" style={{ color: '#9b7ed4' }}>
                      Mehr erfahren
                      <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { slug: 'ahs', label: 'AHS' },
                  { slug: 'hak', label: 'HAK & HAS' },
                  { slug: 'htl', label: 'HTL' },
                  { slug: 'hlw', label: 'HLW' },
                  { slug: 'bafep', label: 'BAfEP & BASOP' },
                  { slug: 'pts', label: 'PTS' },
                  { slug: 'berufsschule', label: 'Berufsschule' },
                ].map((s) => (
                  <Link key={s.slug} href={`/schulen/${s.slug}`}
                    className="text-white/60 hover:text-white text-sm font-body font-600 px-4 py-2 rounded-xl hover:bg-white/10 transition-all">
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      {faqs && faqs.length > 0 && (
        <section className="py-14" style={{ background: 'linear-gradient(135deg, #f3f1f9 0%, #e6f4f1 100%)' }}>
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-center text-xs font-body font-700 uppercase tracking-widest mb-6" style={{ color: farbe }}>
              Häufige Fragen
            </p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-center mb-8" style={{ color: '#1a1040' }}>
              Skills-UP! für {name}, die wichtigsten Fragen.
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <p className="font-heading font-700 text-base mb-2" style={{ color: '#1a1040' }}>{faq.q}</p>
                  <p className="font-body text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ─────────────────────────────────────── */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-14 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-center text-xs font-body font-700 uppercase tracking-widest mb-8" style={{ color: farbe }}>
              Was Lehrkräfte sagen
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="rounded-2xl p-6 border border-gray-100 bg-gray-50 flex flex-col gap-4">
                  <svg aria-hidden="true" width="28" height="22" viewBox="0 0 48 36" fill="none">
                    <path d="M0 36V21.6C0 9.6 6.4 2.4 19.2 0l2.4 4.8C14.4 6.4 10.4 10.4 10.4 16.8H19.2V36H0ZM28.8 36V21.6C28.8 9.6 35.2 2.4 48 0l2.4 4.8C43.2 6.4 39.2 10.4 39.2 16.8H48V36H28.8Z"
                      fill={farbe} opacity="0.2"/>
                  </svg>
                  <p className="font-body text-gray-700 text-sm leading-relaxed flex-1 italic">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="font-heading font-700 text-sm" style={{ color: '#1a1040' }}>{t.person}</p>
                    <p className="font-body text-xs text-gray-400 mt-0.5">{t.rolle}{t.schule ? ` · ${t.schule}` : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Kontakt direkt auf der Schulseite ───────────────── */}
      <section
        id="kontakt"
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #1a1040 0%, #2d1b69 60%, #1a5c4e 100%)' }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-body font-700 uppercase tracking-widest px-4 py-2 rounded-full mb-4"
              style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.15)' }}>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              Direkt anfragen
            </span>
            <h2 className="font-heading text-3xl font-bold text-white mb-3">
              Skills-UP! für {name} starten?
            </h2>
            <p className="font-body text-white/60 text-base max-w-md mx-auto mb-6">
              Meld dich direkt bei uns: wir antworten innerhalb von 24 Stunden. Kein Chatbot, kein Helpdesk.
            </p>
            <a
              href={`mailto:info@digitale-zukunftsbildung.eu?subject=Demo-Anfrage%20Skills-UP!%20f%C3%BCr%20${encodeURIComponent(name)}&body=Hallo%20Marina%2C%0A%0Awir%20unterrichten%20an%20einer%20${encodeURIComponent(name)}%20und%20m%C3%B6chten%20gerne%20eine%20kurze%20Demo%20von%20Skills-UP!%20vereinbaren.%0A%0AMit%20freundlichen%20Gr%C3%BC%C3%9Fen`}
              className="inline-flex items-center gap-2 font-body font-700 text-sm px-6 py-3 rounded-xl text-white transition-all hover:opacity-90 active:scale-95 mb-8"
              style={{ background: farbe, border: `1px solid ${farbe}` }}
            >
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Kostenlose Demo für {kurzname} anfragen
            </a>
          </div>
          <div className="rounded-2xl p-8" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <ContactForm light />
          </div>
        </div>
      </section>
      </main>

      <SiteFooter />
    </div>
  )
}

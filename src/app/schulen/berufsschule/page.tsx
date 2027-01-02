import type { Metadata } from 'next'
import SchulPage from '@/components/SchulPage'
import { kurzfassung } from '@/app/lehrplan-mapping/daten/schulform'

export const metadata: Metadata = {
  title: 'Finanzbildung Berufsschule & Lehre Österreich | Skills-UP!: Schuldenprävention',
  description: 'Skills-UP! für Berufsschulen und Lehrbetriebe in Österreich: Lehrlingseinkommen, Ratenkauf, Schuldenprävention, finanzielle Selbstständigkeit. Kurze Module, 0 Vorbereitung.',
  alternates: { canonical: 'https://www.digitale-zukunftsbildung.eu/schulen/berufsschule' },
  openGraph: {
    title: 'Finanzbildung für Berufsschulen | Skills-UP! Österreich',
    description: 'Praxisnahe Finanzbildung für Lehrlinge in Berufsschule und Betrieb. Schuldenprävention, Lehrlingseinkommen, Ratenkauf. Sofort einsetzbar.',
    url: 'https://www.digitale-zukunftsbildung.eu/schulen/berufsschule',
    images: ['/fotos/skillsUP-1.jpg'],
  },
  twitter: { card: 'summary_large_image' },
}

const icon = (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
)

const moneyIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
const bookIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
const alertIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
const taxIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
const piggyIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8.5 3.3 1.5 4.5L5 21h6l1-1 1 1h6l-1.5-4.5C19.5 15.3 20 13.8 20 12c0-1-.3-2-.5-2.5.5-.7 1-2.5.5-4.5z"/></svg>
const playIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
const chartIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>

export default function BerufsschulePage() {
  return (
    <SchulPage
      name="Berufsschulen & Lehre"
      kurzname="Lehre"
      gradient="linear-gradient(135deg, #2d1b69 0%, #4a2d8a 60%, #6b4db0 100%)"
      farbe="#4a2d8a"
      farbeHell="#f3f1f9"
      schulstufen="Lehre / 9.–12. Schulstufe"
      lehrplanFach="Politische Bildung · Lebenskunde · AWL (Angewandte Wirtschaftslehre)"
      icon={icon}
      lehrerProblem="Was bleibt von meinem Lehrlingseinkommen übrig?"
      intro="Die Lehrlinge planen mit ihrem eigenen Einkommen. An einem Ratenkauf prüfen sie, wie lange eine Anschaffung ihr Budget belastet."
      lehrplan={['berufsschule'].map(kurzfassung)}
      unterrichtsEinheiten={[
        {
          schritt: 'Monatsbilanz',
          was: 'Die Lehrlinge vergleichen Einnahmen und Ausgaben des letzten Monats. Wo bleibt Spielraum zum Sparen?',
          zeitMinuten: 10,
        },
        {
          schritt: 'Budget für den nächsten Monat',
          was: 'Die Lehrlinge planen den nächsten Monat. Die App zeigt, wo das Geld knapp wird.',
          zeitMinuten: 20,
        },
        {
          schritt: 'Video zum Ratenkauf',
          was: 'Ein Lehrling erzählt im Video von seinem E-Bike auf Raten. Die Klasse bespricht, wie Schulden entstehen.',
          zeitMinuten: 10,
        },
        {
          schritt: 'Notgroschen-Ziel',
          was: 'Alle setzen sich ein Sparziel bis zum Ende des Lehrjahres. Auf Wunsch erinnert die App daran.',
          zeitMinuten: 10,
        },
      ]}
      module={[
        { titel: 'Gehalt & Einkommen', lernziel: 'Lohnzettel lesen, Brutto-Netto mit österreichischen Zahlen berechnen, Kollektivvertrag kennen, und die Negativsteuer (bis €110) via FinanzOnline holen.', level: 'Einstieg', kategorie: 'Einkommen', icon: moneyIcon },
        { titel: 'Steuern in Österreich', lernziel: 'Arbeitnehmerveranlagung selbst durchführen: Was ist die Lohnsteuergrenze? Was ist die Negativsteuer? FinanzOnline in 10 Minuten nutzen.', level: 'Mittel', kategorie: 'Steuern', icon: taxIcon },
        { titel: 'Ratenkauf & BNPL', lernziel: 'Klarna, Afterpay und Ratenkauf mit realen Zahlen durchrechnen: Effektivzins, Mahngebühren, KSV-Eintrag, und Widerrufsrecht als Schutz.', level: 'Einstieg', kategorie: 'Konsumentenschutz', icon: alertIcon },
        { titel: 'Risiko & Krisen', lernziel: 'Notgroschen aufbauen (3 Monatsgehälter), Eskalationskette von Mahnung bis Pfändung kennen, und wissen, wo man kostenlos Hilfe bekommt.', level: 'Einstieg', kategorie: 'Krisenmanagement', icon: piggyIcon },
        { titel: 'Schulden & Geld leihen', lernziel: 'Warnsignale für problematische Schulden früh erkennen: Was darf Inkasso wirklich? Welche Schulden sind gefährlich? AK und Schuldnerberatung als Anlaufstelle.', level: 'Einstieg', kategorie: 'Schuldenprävention', icon: chartIcon },
        { titel: 'Finanzplanung', lernziel: 'Monatlichen Finanzplan für Lehrlinge erstellen: Lehrlingslohn einteilen, Dauerauftrag fürs Sparen einrichten, Fixkosten im Griff behalten.', level: 'Einstieg', kategorie: 'Budgetplanung', icon: bookIcon },
      ]}
      simulationen={[
        { titel: 'Arbeitnehmerveranlagung', untertitel: 'Steuerausgleich Schritt für Schritt durchführen: Negativsteuer beantragen, Werbungskosten eintragen, mit FinanzOnline-Simulation.', dauer: '15–25 Min', icon: taxIcon },
        { titel: 'Kredit-Falle', untertitel: 'Konsumkredit, Ratenkauf, BNPL. Fallstricke und Gesamtkosten berechnen, VKrG-Rechte als Lehrling kennen.', dauer: '15–20 Min', icon: alertIcon },
        { titel: 'Konsumfallen-Parcours', untertitel: 'FOMO, Dark Patterns, Abo-Fallen und BNPL-Versuchungen erleben, mit Widerrufsrecht nach FAGG als Schutz.', dauer: '15–20 Min', icon: playIcon },
        { titel: 'Nebenjob & Geringfügigkeit', untertitel: 'Geringfügigkeitsgrenze kennen, SV-Pflicht verstehen, Steuerpflicht bei Mehrfachbeschäftigung, mit konkreten Zahlen 2026.', dauer: '15–20 Min', icon: moneyIcon },
      ]}
      themen={[
        'Lehrlingseinkommen verstehen',
        'Budget erstellen & führen',
        'Fixkosten vs. Impulskäufe',
        'Ratenkauf kritisch bewerten',
        'Buy-Now-Pay-Later einschätzen',
        'Schuldenspirale früh stoppen',
        'Notgroschen aufbauen',
        'Sparziele konkret verfolgen',
        'Versicherungen als Lehrling',
        'Handy- und Streaming-Verträge',
        'Onlinekäufe & Rückgaberecht',
        'Digitale Zahlungsmittel',
        'Girokonto & Überziehungsrahmen',
        'Finanzielle Selbstständigkeit',
      ]}
      features={[
        {
          titel: 'Kurze Module (10–20 Min.)',
          nutzenfuerLehrer: 'Sie wählen eine kurze Einheit von 20 Minuten oder füllen einen ganzen Unterrichtsblock.',
          icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
        },
        {
          titel: 'Individuelles Angebot für Ihre Schule',
          nutzenfuerLehrer: 'Für Berufsschulen ist der Marktplatz Lern-Apps nicht zugänglich. Fragen Sie uns nach einem individuellen Angebot.',
          icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
        },
        {
          titel: 'Lehrlings-spezifische Szenarien',
          nutzenfuerLehrer: 'Die Aufgaben greifen typische Kosten für Lehrlinge auf, etwa für ein Moped oder ein WG-Zimmer.',
          icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
        },
        {
          titel: 'Auch für Lehrbetriebe',
          nutzenfuerLehrer: 'Betriebe können Skills-UP! zum Lehrbeginn oder zwischen Berufsschulblöcken einsetzen.',
          icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>,
        },
        {
          titel: 'Punkte sammeln',
          nutzenfuerLehrer: 'Punkte und erreichte Stufen zeigen den Lehrlingen ihren Fortschritt.',
          icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
        },
        {
          titel: 'Dashboard für Lehrkräfte & Betriebe',
          nutzenfuerLehrer: 'Sie und der Lehrbetrieb sehen, welche Module abgeschlossen sind und wo etwa beim Thema Schulden noch Fragen bleiben.',
          icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
        },
      ]}
      lehrerZitat={{
        text: 'Ich hab Skills-UP! in einer Blockwoche eingesetzt. Am dritten Tag haben Lehrlinge angefangen, sich gegenseitig beim Budget-Tool zu helfen. Ich musste fast nichts tun. Das war das erste Mal seit Jahren, dass ich in einer Berufsschulstunde wirklich ruhig dasitzen konnte.',
        person: 'Lehrer für Politische Bildung, Berufsschule Linz',
      }}
      lehrerFoto="/fotos/lehrer/berufsschule.png"
      gruenderStatement="Lehrlinge verdienen echtes Geld, oft das erste Mal in ihrem Leben. Die meisten haben niemanden, der ihnen erklärt, was man damit macht. Skills-UP! springt genau dort ein: praxisnah, in kurzen Einheiten, und mit Szenarien, die Lehrlinge aus ihrem eigenen Alltag kennen."
      lernpfad={[
        {
          stufe: 'Lehrlingseinstieg',
          badge: 'Level 1',
          icon: moneyIcon,
          module: ['Gehalt & Einkommen', 'Finanzplanung'],
          zeitMinuten: 45,
          ergebnis: 'Lehrlingslohn nach KV berechnen, Lohnzettel prüfen und ersten Monatsplan erstellen.',
        },
        {
          stufe: 'Alltagskompetenz',
          badge: 'Level 2',
          icon: alertIcon,
          module: ['Ratenkauf & BNPL', 'Konsumfallen', 'Schulden & Geld leihen'],
          zeitMinuten: 65,
          ergebnis: 'Konsumfallen und Klarna-Fallen erkennen, Gesamtkosten eines Ratenkaufs selbst ausrechnen.',
        },
        {
          stufe: 'Zukunftssicherung',
          badge: 'Level 3',
          icon: taxIcon,
          module: ['Steuern in Österreich', 'Sparen & Geldentscheidungen'],
          zeitMinuten: 55,
          ergebnis: 'Negativsteuer zurückholen, Notgroschen aufbauen und ersten Sparplan in die Praxis umsetzen.',
        },
      ]}
      kontaktStattMarktplatz
      highlightSimulation={{
        titel: 'Nebenjob & Geringfügigkeits-Check',
        untertitel: 'Was passiert, wenn man neben der Lehre dazuverdient? SV-Pflicht, Steuer, Geringfügigkeitsgrenze 2026: alles in einer Simulation.',
        dauer: '15–20 Min',
        icon: moneyIcon,
        szenario: 'Du machst deine Lehre in der Kfz-Technik und willst am Wochenende im Supermarkt dazuverdienen. 4 Stunden, 12 € / Stunde. Ist das noch geringfügig? Zahlst du Steuern? Und was passiert mit deiner Lehrlingskrankenversicherung?',
        schritte: [
          { label: 'Geringfügigkeitsgrenze prüfen', beschreibung: 'Die App zeigt die aktuelle Grenze für 2026 und berechnet sofort, ob der geplante Job darunter oder darüber liegt.' },
          { label: 'SV-Pflicht verstehen', beschreibung: 'Über der Grenze: Was bedeutet das für Kranken- und Pensionsversicherung bei Mehrfachbeschäftigung?' },
          { label: 'Lohnzettel vergleichen', beschreibung: 'Nettoverdienst mit und ohne Nebenjob gegenüberstellen. Wie viel kommt wirklich mehr rein?' },
          { label: 'Steuerausgleich planen', beschreibung: 'Zwei Dienstverhältnisse? Die App erklärt, wann Arbeitnehmerveranlagung Pflicht wird und wie die Negativsteuer funktioniert.' },
        ],
        ergebnis: 'Lehrlinge können eigenständig einschätzen, ob ein Nebenjob geringfügig ist, was er netto bringt und wann sie eine Steuererklärung abgeben müssen.',
        mockUI: [
          { zeile: 'Nebenjob-Check 2026', typ: 'label' },
          { zeile: 'Geringfügigkeitsgrenze|551,10 €/Monat', typ: 'wert' },
          { zeile: 'Geplanter Verdienst (48 h)|+ 576,00 €', typ: 'wert' },
          { zeile: 'divider', typ: 'divider' },
          { zeile: 'Status', typ: 'label' },
          { zeile: 'SV-pflichtig ab|551,11 €', typ: 'wert' },
          { zeile: 'Nebenjob|über der Grenze', typ: 'wert' },
          { zeile: 'SV-Abzug Nebenjob|− 115,20 €', typ: 'wert' },
          { zeile: 'divider', typ: 'divider' },
          { zeile: 'Netto-Zugewinn|460,80 €', typ: 'highlight' },
          { zeile: 'Deckung Geringfügigkeit|96 %|96%', typ: 'bar' },
        ],
      }}
      faqs={[
        { q: 'Eignet sich Skills-UP! für Berufsschulen mit Blockwochen-Unterricht?', a: 'Besonders gut. In Block-Schulwochen fehlt die Zeit für lange Vorbereitung. Skills-UP! ist sofort startbereit: Modul öffnen, Klasse starten lassen, fertig.' },
        { q: 'Gibt es Inhalte speziell für Lehrlinge?', a: 'Ja. Lohnzettel und Sozialversicherung, Geringfügigkeitsgrenze, Lehrlingsentgelt nach KV, Schuldenprävention und Notgroschen, das sind Module, die gezielt auf die Lebenssituation von Lehrlingen ausgerichtet sind.' },
        { q: 'Können auch Ausbildungsbetriebe Skills-UP! nutzen?', a: 'Ja. Für Unternehmen mit Lehrlingsprogrammen gibt es ein eigenes Angebot. Skills-UP! wurde bei TGW Logistics in der Lehrlingsausbildung erprobt.' },
      ]}
      verwandteSchultypen={[
        { slug: 'pts', label: 'PTS', teaser: 'Ein Jahr Übergang: Berufsorientierung und Finanzbildung für den nächsten Schritt.' },
        { slug: 'hak', label: 'HAK & HAS', teaser: 'Betriebswirtschaftliche Grundlagen persönlich gemacht: Lohnzettel bis Investieren.' },
        { slug: 'htl', label: 'HTL', teaser: 'Technische Karriere finanziell klug planen: Gehaltsverhandlung bis Depot.' },
      ]}
      testimonials={[
        {
          text: 'Lehrlinge bekommen von Tag 1 Geld, aber niemand erklärt ihnen Lohnzettel oder Sozialversicherung. Skills-UP! füllt genau diese Lücke: in 15 Minuten, ohne dass ich etwas vorbereiten muss.',
          person: 'Josef K.',
          rolle: 'Berufsschullehrer Politische Bildung',
          schule: 'BS Tirol',
        },
        {
          text: 'Die Krypto-Simulation war ein Augenöffner. Meine Lehrlinge haben alle schon über Krypto geredet, aber niemand hat je gefragt: "Wie viel verlierst du, wenn der Kurs 40% fällt?" Jetzt wissen sie es.',
          person: 'Ing. Walter P.',
          rolle: 'Fachlehrer Berufsschule',
        },
        {
          text: 'Ich unterrichte in Block-Schulwochen. Mit Skills-UP! kann ich ein Modul starten und die Lehrlinge arbeiten selbstständig. Das gibt mir Raum, individuelle Fragen zu beantworten.',
          person: 'Mag. Susanne E.',
          rolle: 'Klassenlehrerin Berufsschule',
          schule: 'BS Steiermark',
        },
      ]}
    />
  )
}

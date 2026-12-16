// Inhalte der Wirkungsmessung Skills-UP!, Darstellung in Anlehnung an die Modelle des Kompetenzzentrums
// für Nonprofit-Organisationen und Social Entrepreneurship der WU Wien (Quellen am Ende, PROJ-2).
// Spec: CLAUDE-COWORK/CLAUDE-OUTPUTS/digitale-zukunftsbildung/wirkungsmessung-2026-11-04/ (spec.md, runde-2-vorgaben.md)
// Plattformzahlen: kennzahlen.json, erzeugt mit `kennzahlen_quartal.py --website` (gleiche SQL wie der Quartalsbericht).
// Vereinsangaben: Stand vor Sommer 2026, bei Widerspruch der höhere Wert (Vorgabe Stefan, 04.11.2026).

import roh from './kennzahlen.json'

export type Beleg = 'gemessen' | 'verein' | 'geplant' | 'hypothese'

export const BELEG: Record<Beleg, { label: string; erklaerung: string; bg: string; fg: string; rand: string }> = {
  gemessen: { label: 'gemessen', erklaerung: 'aus den Nutzerdaten der Plattform, automatisch je Quartal', bg: '#E6F4F1', fg: '#1E6B5B', rand: 'solid' },
  verein: { label: 'Vereinsangabe', erklaerung: 'Zählung des Vereins, Stand Juni 2026, extern nicht geprüft', bg: '#EDE9F7', fg: '#4a2d8a', rand: 'solid' },
  geplant: { label: 'geplant', erklaerung: 'Ziel oder vorgesehene Messung, noch nicht umgesetzt', bg: '#FDF0E6', fg: '#8A4210', rand: 'solid' },
  hypothese: { label: 'Hypothese', erklaerung: 'erwartete Wirkung im Wirkungsmodell, noch nicht gemessen', bg: '#F1F3F5', fg: '#495057', rand: 'dashed' },
}

/* ------------------------------------------------------------------ */
/* Plattformdaten                                                       */
/* ------------------------------------------------------------------ */

export type KpiStatus = 'gemessen' | 'eingeschränkt' | 'fehlt'
export type KpiZelle = { wert: number | null; basis: number | null; status: KpiStatus; hinweis: string }
export type KpiDaten = { ast: string; kpi: string; einheit: string; definition?: string; werte: Record<string, KpiZelle> }

// Nur intern für die Steuerung, nicht im öffentlichen Bericht (Entscheidung 18.11.2026).
const INTERN = [
  'Wiederkehr an zwei oder mehr Lerntagen',
  'Themenbreite (Modul außerhalb Grundlagen)',
  'Anteil mit Modulquiz an allen Registrierten',
  'Abschlussquote je Modulstart',
  'Klassen mit aktiven Lernenden',
  'Anteil Klassen mit aktiven Lernenden',
  'Klassen mit Modulfrist (Stand Quartalsende)',
  'Klassen mit Lernpfad (Stand Quartalsende)',
  'Anteil der größten Klasse an Aktiven',
]
const alle = roh as { stand: string; quartale: string[]; laufend: boolean; kpis: KpiDaten[] }
export const KENNZAHLEN = { ...alle, kpis: alle.kpis.filter((k) => !INTERN.includes(k.kpi)) }
export const QUARTALE = KENNZAHLEN.quartale
export const Q = QUARTALE[QUARTALE.length - 1]
export const Q_VOR = QUARTALE[QUARTALE.length - 2]
export const GESAMT = 'Gesamt'
export const STAND = new Date(KENNZAHLEN.stand).toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' })

export function kpi(name: string): KpiDaten {
  const k = KENNZAHLEN.kpis.find((x) => x.kpi === name)
  if (!k) throw new Error(`Kennzahl fehlt in kennzahlen.json: ${name}`)
  return k
}

/** Wert einer Kennzahl; bricht den Build ab, wenn er fehlt, statt eine falsche Zahl zu zeigen. */
export function wert(name: string, q: string = GESAMT): number {
  const v = kpi(name).werte[q]?.wert
  if (v === null || v === undefined) throw new Error(`Kein Wert für ${name} in ${q}`)
  return v
}

export function fmt(n: number, stellen = 0) {
  // de-DE: Tausenderpunkt wie im restlichen Auftritt (de-AT setzt ein Leerzeichen)
  return n.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen })
}

export function quartalName(q: string) {
  if (q === GESAMT) return 'Gesamt'
  const [jahr, nr] = q.split('-')
  return `${nr.replace('Q', '')}. Quartal ${jahr}`
}

export const Q_NAME = `${quartalName(Q)}${KENNZAHLEN.laufend ? ' (bis ' + new Date(KENNZAHLEN.stand).toLocaleDateString('de-AT', { day: 'numeric', month: 'long' }) + ')' : ''}`

const K = {
  reg: 'Lernende registriert (Stand Quartalsende)',
  neu: 'Neue Lernende im Quartal',
  aktiv: 'Aktive Lernende im Quartal',
  aktivAnteil: 'Anteil aktiv an Registrierten',
  gestartet: 'Lernende mit gestartetem Modul',
  nordstern: 'Nordstern: Lernende mit bestandenem Modulquiz',
  quiz: 'Lernende mit Modulquiz',
  abgeschlossen: 'Lernende mit abgeschlossenem Modul',
  drei: 'Lernende mit drei oder mehr abgeschlossenen Modulen',
  erstBestanden: 'Quiz im ersten Versuch bestanden',
  erstRichtig: 'Erstversuch: Anteil richtiger Antworten',
  median: 'Zeit bis Modulabschluss (Median)',
  lehrkraefte: 'Lehrkräfte registriert (Stand Quartalsende)',
} as const
export const KPI_NAMEN = K

/* ------------------------------------------------------------------ */
/* Vereinsangaben (Stand vor Sommer 2026, höherer Wert bei Widerspruch) */
/* ------------------------------------------------------------------ */

export const VEREIN = {
  lehrlingeJahr: [
    { jahr: '2022', n: 46 },
    { jahr: '2023', n: 53 },
    { jahr: '2024', n: 49 },
    { jahr: '2025', n: 55 },
    { jahr: '2026 bis Juni', n: 240 },
  ],
  lehrlinge: 443,
  // Lizenzen über den Marktplatz Lern-Apps, getrennt nach Status (Entscheidung Stefan Bauer 10.12.2026, PROJ-2).
  lizenzen: 1387, // abgeschlossen bis Juni 2026
  lizenzenNeu: 3300, // neu erteilt im Herbst 2026, Abschluss bis Ende Juni 2027; erteilte Lizenzen, nicht erreichte Lernende
  lehrkraefte: 45,
  lehrkraefteBerufsschule: 24,
  berufsschulen: 4,
  workshops: 12,
  standorte: 42,
  rueckmeldungen: 312,
  jugendbeirat: 5,
}

// Gesamtzahlen seit der Vereinsgründung (13.12.2021), Entscheidung Stefan Bauer 16.12.2026.
// Ohne Doppelzählung: Vereinsangaben reichen bis Juni 2026, von der Plattform zählen nur Konten,
// die danach angelegt wurden. Wächst mit jedem Lauf von kennzahlen_quartal.py --website mit.
const VEREIN_BIS = '2026-Q2'
const plattformSeitJuli = (name: string) => wert(name) - wert(name, VEREIN_BIS)
export const GESAMTZAHLEN = {
  jugendliche: VEREIN.lehrlinge + VEREIN.lizenzen + plattformSeitJuli(K.reg),
  lehrkraefte: VEREIN.lehrkraefte + plattformSeitJuli(K.lehrkraefte),
  seit: 2021,
  erklaerung:
    'Geprüfte Gesamtzahlen seit der Gründung 2021: Lehrlinge aus Workshops und abgeschlossene Lizenzen bis Juni 2026, dazu alle Konten, die seit Juli 2026 auf der Plattform angelegt wurden. Die beiden Zeiträume überschneiden sich nicht.',
}

export const ZIELE_2027 = [
  { ziel: 'Direkt erreichte Lehrlinge', ist: VEREIN.lehrlinge, soll: 740, beleg: 'verein' as Beleg },
  // Lehrkräfte: noch keine Sollzahl festgelegt (Entscheidung Stefan Bauer 11.12.2026, PROJ-3 AK-1).
  { ziel: 'Eingebundene Lehrkräfte und Ausbildungsverantwortliche', ist: VEREIN.lehrkraefte, soll: null, sollText: 'Ziel bis Ende 2027', beleg: 'verein' as Beleg },
  { ziel: 'Lernende mit bestandenem Modulquiz auf der Plattform', ist: null as number | null, soll: null as number | null, beleg: 'geplant' as Beleg, hinweis: 'Noch kein Ziel festgelegt. Vorschlag: aus dem Nordstern ableiten, sobald zwei volle Quartale vorliegen.' },
  { ziel: 'Inhalte erweitern', ist: null as number | null, soll: 25, einheit: '%', beleg: 'geplant' as Beleg, hinweis: 'Ausgangsbasis: 15 Module. Ziel entspricht etwa vier weiteren Modulen.' },
]

/* ------------------------------------------------------------------ */
/* Ausgangslage und Ansatz                                              */
/* ------------------------------------------------------------------ */

export const AUSGANGSLAGE = {
  problem:
    'Jugendliche ab etwa 15 Jahren treffen erste echte Geldentscheidungen: eigenes Einkommen, Konsumdruck, Onlinekäufe, Verträge, Ratenzahlungen, oft ohne Sparziel. Geld ist für sie Alltag, aber selten Lerngegenstand. Wer hier früh ansetzt, beugt Konsumfallen und Verschuldung vor, bevor sie entstehen.',
  ansatz:
    'Skills-UP! macht Einkommen, Budget, Konsum, Ratenkauf und Vorsorge alltagsnah lernbar: mit Peer-Videos, kurzen Lerneinheiten, Simulationen echter Entscheidungen wie dem ersten Konto oder der ersten Wohnung, Quiz und Reflexion. Lehrlinge und Lernende an Schulen haben eigene Lernpfade.',
  saeulen: [
    { titel: 'Direkt bei Jugendlichen', text: 'Workshops an Berufsschulen und in Lehrbetrieben, drei je Berufsschule, damit Finanzbildung wiederkehrt statt einmal vorbeizukommen.' },
    { titel: 'Über Lehrkräfte', text: 'Lehrkräfte setzen Module selbst im Unterricht ein, mit Klassen, Lernpfaden und Fristen. Fortbildung und Pädagogische Hochschulen tragen den Ansatz weiter.' },
    { titel: 'Digital in ganz Österreich', text: 'Die Plattform ist über den Marktplatz Lern-Apps des Bildungsministeriums mit Gütesiegel für Schulen in ganz Österreich verfügbar.' },
  ],
  zielgruppen: ['Lehrlinge an Berufsschulen und in Lehrbetrieben', 'Lernende ab 15 an AHS, BHS und PTS', 'Lehrkräfte und Ausbildungsverantwortliche'],
}

/* ------------------------------------------------------------------ */
/* 1. Wirkungskette                                                     */
/* ------------------------------------------------------------------ */

export type Kettenglied = { id: string; titel: string; frage: string; punkte: { text: string; beleg: Beleg }[] }

export const KETTE_LEISTUNG: Kettenglied[] = [
  {
    id: 'input',
    titel: 'Input',
    frage: 'Was setzen wir ein?',
    punkte: [
      { text: 'Finanzielle Mittel von Stiftungen, öffentlicher Hand und eigenen Erlösen', beleg: 'verein' },
      { text: `Kernteam 2 Vollzeitäquivalente, Trainingsteam 4 Personen, technisch-didaktische Unterstützung 2 Personen, ${VEREIN.jugendbeirat} Jugendliche im ehrenamtlichen Jugendbeirat`, beleg: 'verein' },
      { text: 'Zeit der Lehrkräfte und bereitgestellte Unterrichtsstunden der Schulen', beleg: 'verein' },
      { text: 'Zeit, Interesse und Mitmachen der Lernenden, oft mit eigenem Gerät', beleg: 'verein' },
    ],
  },
  {
    id: 'aktivitaeten',
    titel: 'Aktivitäten',
    frage: 'Was tun wir?',
    punkte: [
      { text: `15 veröffentlichte Module in sechs Themenbereichen, Median bis zum Abschluss ${fmt(wert(K.median, Q), 1)} Minuten im ${Q_NAME}`, beleg: 'gemessen' },
      { text: 'Peer-Videos, Simulationen, Modulquiz am Ende jedes Moduls', beleg: 'gemessen' },
      { text: `Workshops an Berufsschulen und in Lehrbetrieben: ${VEREIN.workshops} Workshops an ${VEREIN.berufsschulen} Berufsschulen, drei je Schule`, beleg: 'verein' },
      { text: 'Lehrkraft-Dashboard mit Klassen, Lernpfaden und Fristen', beleg: 'gemessen' },
      { text: 'Fortbildung von Lehrkräften und Lehrauftrag an der PH Burgenland', beleg: 'verein' },
    ],
  },
  {
    id: 'output',
    titel: 'Output',
    frage: 'Wie viel und wen erreichen wir?',
    punkte: [
      { text: `${fmt(wert(K.reg))} registrierte Lernende auf der Plattform, ${fmt(wert(K.aktiv))} davon aktiv`, beleg: 'gemessen' },
      { text: `${fmt(wert(K.nordstern))} Lernende mit bestandenem Modulquiz`, beleg: 'gemessen' },
      { text: `${VEREIN.lehrlinge} Lehrlinge 2022 bis Juni 2026 direkt in Workshops begleitet`, beleg: 'verein' },
      { text: `${fmt(VEREIN.lizenzen)} abgeschlossene Lizenzen über den Marktplatz Lern-Apps bis Juni 2026, ${VEREIN.standorte} Schulstandorte`, beleg: 'verein' },
      { text: `${fmt(VEREIN.lizenzenNeu)} neu erteilte Lizenzen im Herbst 2026, Abschluss bis Ende Juni 2027 (erteilt, noch keine erreichten Lernenden)`, beleg: 'verein' },
      { text: `${VEREIN.lehrkraefte} eingebundene Lehrkräfte, davon ${VEREIN.lehrkraefteBerufsschule} an ${VEREIN.berufsschulen} Berufsschulen`, beleg: 'verein' },
    ],
  },
]

export const KETTE_WIRKUNG = {
  bruttoIntendiert: {
    titel: 'Intendierte Bruttowirkungen',
    punkte: [
      { text: `Wissen am Modulende: ${fmt(wert(K.erstRichtig), 1)} % richtige Antworten im ersten Quizversuch (ohne Quizfragen am Modulstart)`, beleg: 'gemessen' as Beleg },
      { text: `Entscheidungen in Simulationen wie erste Wohnung, Konto, Gehaltsverhandlung: ${fmt(wert('Simulationsmissionen bestanden'), 1)} % der Missionen bestanden (ohne Ausgangswert)`, beleg: 'gemessen' as Beleg },
      { text: 'Lernende budgetieren, sparen auf ein Ziel, vergleichen vor dem Kauf (Alltagsverhalten, aus Nutzerdaten nicht messbar)', beleg: 'hypothese' as Beleg },
      { text: 'Lehrkräfte unterrichten Finanzbildung regelmäßig und mit weniger Vorbereitung', beleg: 'hypothese' as Beleg },
    ],
  },
  bruttoUnintendiert: {
    titel: 'Unintendierte Bruttowirkungen',
    punkte: [
      { text: 'Geld wird in der Familie zum Gesprächsthema (positiv)', beleg: 'hypothese' as Beleg },
      { text: 'Druck oder Scham bei Lernenden mit Schulden in der Familie (negativ)', beleg: 'hypothese' as Beleg },
      { text: 'Selbstüberschätzung nach dem Modul Investieren oder Krypto (negativ)', beleg: 'hypothese' as Beleg },
    ],
  },
  deadweight: {
    titel: 'Nicht zurechenbarer Anteil',
    text: 'Was wäre ohne Skills-UP! ohnehin passiert? Lernende, die das Wissen schon vorher hatten oder es aus Elternhaus, Bank oder ab dem Schuljahr 2027/28 aus dem Unterricht bekommen hätten, wenn Finanzbildung im Lehrplan verankert ist. Wird heute nicht gemessen: es fehlen Quizfragen am Modulstart und Vergleichsklassen.',
    beleg: 'geplant' as Beleg,
  },
  netto: {
    titel: 'Nettowirkung (Impact)',
    text: 'Der Anteil der Veränderung, der auf Skills-UP! zurückgeht. Rechnung: Zuwachs der Skills-UP!-Klassen minus Zuwachs vergleichbarer Klassen ohne Skills-UP!. Erst mit Vergleichsgruppe belegbar.',
    beleg: 'geplant' as Beleg,
  },
}

/* ------------------------------------------------------------------ */
/* 2. Stakeholder                                                       */
/* ------------------------------------------------------------------ */

export type Stakeholder = {
  kategorie: string
  akteure: string
  wirkung: string
  prioritaet: 1 | 2 | 3
  eigene?: boolean
  akteureBeleg?: Beleg
}

// Reihenfolge entspricht dem Ring im Uhrzeigersinn, beginnend oben links.
export const STAKEHOLDER: Stakeholder[] = [
  { kategorie: 'Begünstigte', akteure: 'Lehrlinge an Berufsschulen und in Lehrbetrieben, Jugendliche ab 15 an AHS, BHS und PTS', wirkung: 'Finanzwissen, Sicherheit und Verhalten im Umgang mit Geld', prioritaet: 1 },
  { kategorie: 'Lehrkräfte', akteure: 'Lehrkräfte an Berufsschulen, AHS, BHS und PTS', wirkung: 'Weniger Vorbereitung, Sicherheit im Thema, Finanzbildung im Jahresplan', prioritaet: 1, eigene: true },
  { kategorie: 'Angehörige der Begünstigten', akteure: 'Eltern und Erziehungsberechtigte, Geschwister', wirkung: 'Geld wird zu Hause besprochen, weniger Konflikte um Geld', prioritaet: 3 },
  { kategorie: 'Mitarbeitende', akteure: 'Kernteam des Vereins, Trainingsteam, technisch-didaktische Unterstützung', wirkung: 'Kompetenzaufbau, Professionalisierung der Wirkungsmessung', prioritaet: 3 },
  { kategorie: 'Lehrbetriebe', akteure: 'Ausbildungsbetriebe wie TGW Logistics, überbetriebliche Lehrwerkstätten', wirkung: 'Finanzbildung wird Teil der Lehrlingsausbildung, weniger Geldsorgen im Betrieb', prioritaet: 2, eigene: true },
  { kategorie: 'Freiwillige', akteure: 'Jugendbeirat mit fünf Jugendlichen aus Wien, Oberösterreich und Kärnten, seit 2024', akteureBeleg: 'verein', wirkung: 'Mitsprache, Inhalte in der Sprache der Zielgruppe', prioritaet: 3 },
  { kategorie: 'Geldgebende', akteure: 'MEGA Bildungsstiftung, öffentliche Mittel, Unternehmenspartner', wirkung: 'Belegter Gegenwert für eingesetzte Mittel', prioritaet: 2 },
  { kategorie: 'Staat, Länder, Gemeinden', akteure: 'Bildungsministerium mit Marktplatz Lern-Apps, Bildungsdirektionen, Nationale Finanzbildungsstrategie', wirkung: 'Praxisevidenz für die Strategie, geprüftes Angebot für die Lehrplanverankerung ab 2027/28', prioritaet: 2 },
  { kategorie: 'Zulieferung', akteure: 'Hosting, Videoplattform, Video- und Grafikproduktion', wirkung: 'Aufträge aus dem Bildungsbereich', prioritaet: 3 },
  { kategorie: 'Kooperationspartner', akteure: 'Berufsschulen, Hochschule Burgenland, FH CAMPUS 02, PH Burgenland, Schuldnerberatung Burgenland, AK Wien, 180 Degrees Consulting', wirkung: 'Zugang zu Schulen, Forschung und Fachwissen, Anschluss an Lehrkräftebildung', prioritaet: 2 },
  { kategorie: 'Sozialversicherung', akteure: 'Österreichische Gesundheitskasse, Pensionsversicherung, Arbeitslosenversicherung über das AMS', wirkung: 'Langfristig weniger Folgekosten von Überschuldung junger Menschen', prioritaet: 3 },
  { kategorie: 'Allgemeine Bevölkerung', akteure: 'Jugendliche und junge Erwachsene in Österreich, die Skills-UP! nicht selbst nutzen', wirkung: 'Beitrag zu höherer finanzieller Allgemeinbildung', prioritaet: 3 },
]

/* ------------------------------------------------------------------ */
/* 3. Sieben Schritte                                                   */
/* ------------------------------------------------------------------ */

export type Stand = 'erledigt' | 'entwurf' | 'teilweise' | 'offen'

export const STAND_STIL: Record<Stand, { label: string; bg: string; fg: string }> = {
  erledigt: { label: 'erledigt', bg: '#E6F4F1', fg: '#1E6B5B' },
  entwurf: { label: 'Entwurf', bg: '#EDE9F7', fg: '#4a2d8a' },
  teilweise: { label: 'teilweise', bg: '#FDF0E6', fg: '#8A4210' },
  offen: { label: 'offen', bg: '#F1F3F5', fg: '#495057' },
}

export type Schritt = { nr: string; titel: string; stand: Stand; text: string; optional?: boolean; unter?: boolean; beleg?: Beleg }

export const ZWECK =
  'Wir wollen wissen, ob Skills-UP! Jugendliche im Umgang mit Geld tatsächlich stärkt, und das gegenüber Schulen, Geldgebenden und dem Bildungsministerium belegen. Die Messung dient der Steuerung im Quartal, der Strategie bis Ende 2027 und der Kommunikation der Wirkung.'

export const SCHRITTE: Schritt[] = [
  { nr: '1', titel: 'Wirkungslogik', stand: 'erledigt', text: 'Wirkungskette von Input bis Impact beschrieben.' },
  { nr: '2', titel: 'Stakeholder', stand: 'erledigt', text: 'Zwölf Gruppen mit Priorität benannt.' },
  { nr: '3', titel: 'Wirkungsmodell', stand: 'erledigt', text: 'Erwartete Wirkungen je Gruppe in der Wirkungsbox.' },
  { nr: '4', titel: 'Priorisierung und Ziele', stand: 'teilweise', optional: true, text: 'Lernende und Lehrkräfte zuerst. Ziele im Ausblick.' },
  { nr: '5', titel: 'Datenerhebung', stand: 'teilweise', optional: true, text: 'Kennzahlen aus Nutzerdaten je Quartal, Erhebungen an Schulen geplant.' },
  { nr: '6', titel: 'Bewertung', stand: 'offen', optional: true, text: 'Möglich, sobald der nicht zurechenbare Anteil gemessen ist.' },
  { nr: '7', titel: 'Darstellung', stand: 'erledigt', text: 'Dieser Bericht und der Quartalsbericht.' },
]

export const VERWENDUNG = [
  { titel: 'Kommunikation der Wirkungen', text: 'Berichte an MEGA Bildungsstiftung, Marktplatz Lern-Apps, Schulen und Bildungsdirektionen.' },
  { titel: 'Strategiearbeit anhand der Wirkungen', text: 'Welche Module, Zielgruppen und Bundesländer zuerst ausbauen, Strategie bis Ende 2027.' },
  { titel: 'Steuerung anhand der Wirkungen', text: 'Quartalskennzahlen: welche Module gut ankommen und welche Inhalte als Nächstes fehlen.' },
]

/* ------------------------------------------------------------------ */
/* 4. Wirkungsmodell                                                    */
/* ------------------------------------------------------------------ */

export const MODELL = {
  input: ['Finanzielle Mittel', 'Zeit und Engagement des Teams', 'Netzwerk zu Schulen und Betrieben', 'Know-how Finanzbildung und Didaktik', 'Digitale Plattform', 'Gütesiegel Lern-Apps', 'Jugendbeirat'],
  aktivitaeten: ['Module und Peer-Videos', 'Simulationen', 'Modulquiz', 'Workshops an Berufsschulen', 'Workshops in Lehrbetrieben', 'Lehrkraft-Dashboard', 'Fortbildung von Lehrkräften', 'Lehrplanmapping je Schulart', 'Mitarbeit in der Nationalen Finanzbildungsstrategie', 'Forschung mit Hochschulen'],
  output: [
    { text: `${fmt(wert(K.reg))} registrierte Lernende`, beleg: 'gemessen' as Beleg },
    { text: `${fmt(wert(K.aktiv))} aktive Lernende`, beleg: 'gemessen' as Beleg },
    { text: `${fmt(wert(K.nordstern))} Lernende mit bestandenem Modulquiz`, beleg: 'gemessen' as Beleg },
    { text: '15 Module, sechs Themenbereiche', beleg: 'gemessen' as Beleg },
    { text: `${fmt(wert(K.lehrkraefte))} Konten von Lehrkräften`, beleg: 'gemessen' as Beleg },
    { text: `${VEREIN.lehrlinge} direkt begleitete Lehrlinge`, beleg: 'verein' as Beleg },
    { text: `${fmt(VEREIN.lizenzen)} Lizenzen abgeschlossen bis Juni 2026`, beleg: 'verein' as Beleg },
    { text: `${fmt(VEREIN.lizenzenNeu)} Lizenzen neu erteilt im Herbst 2026`, beleg: 'verein' as Beleg },
    { text: `${VEREIN.standorte} Schulstandorte`, beleg: 'verein' as Beleg },
    { text: `${VEREIN.lehrkraefte} eingebundene Lehrkräfte`, beleg: 'verein' as Beleg },
    { text: `${VEREIN.berufsschulen} Berufsschulen, ${VEREIN.workshops} Workshops`, beleg: 'verein' as Beleg },
  ],
  wirkungen: [
    { gruppe: 'Lernende', punkte: ['Verstehen Lohnzettel, Budget, Kredit- und Ratenkosten', 'Erkennen Konsumfallen und Phishing', 'Setzen sich ein Sparziel und halten es ein', 'Vergleichen vor dem Kauf', 'Treffen Geldentscheidungen sicherer und mit weniger Stress'] },
    { gruppe: 'Lehrkräfte', punkte: ['Sparen Vorbereitungszeit', 'Fühlen sich sicher im Thema', 'Bauen Finanzbildung fest in den Jahresplan ein', 'Sehen, wo die Klasse steht'] },
    { gruppe: 'Schulen und Lehrbetriebe', punkte: ['Erfüllen das übergreifende Thema Wirtschafts-, Finanz- und Verbraucherbildung', 'Sind vorbereitet auf die Lehrplanverankerung ab 2027/28', 'Machen Finanzbildung zum Teil der Ausbildung'] },
    { gruppe: 'Eltern und Familien', punkte: ['Sprechen öfter über Geld', 'Erleben weniger Konflikte um Geld'] },
    { gruppe: 'Bildungssystem und Staat', punkte: ['Bekommen Praxisdaten für die Nationale Finanzbildungsstrategie', 'Haben ein geprüftes Angebot im Marktplatz Lern-Apps'] },
    { gruppe: 'Hochschulen und Forschung', punkte: ['Gewinnen Daten zur Wirkung von Peer-Learning', 'Bringen den Ansatz in die Ausbildung künftiger Lehrkräfte'] },
    { gruppe: 'Geldgebende', punkte: ['Sehen nachvollziehbar, was ihre Mittel bewirken', 'Können Skalierung gezielt fördern'] },
    { gruppe: 'Gesellschaft', punkte: ['Beitrag zu weniger Überschuldung junger Menschen', 'Beitrag zu höherer finanzieller Allgemeinbildung'] },
  ],
}

/* ------------------------------------------------------------------ */
/* 5. Wirkungskette je Stakeholder                                      */
/* ------------------------------------------------------------------ */

export type KettenZeile = {
  stakeholder: string
  input: string[]
  aktivitaeten: string[]
  output: string[]
  brutto: string[]
  deadweight: string[]
  netto: string[]
}

export const KETTEN_TABELLE: KettenZeile[] = [
  {
    stakeholder: 'Lernende (Lehrlinge, Jugendliche ab 15)',
    input: [`Zeit: Median ${fmt(wert(K.median, Q), 1)} Minuten bis zum Modulabschluss (${quartalName(Q)})`, 'Interesse am Thema', 'Commitment: mitmachen und dranbleiben', 'Eigenes Smartphone oder Schulgerät'],
    aktivitaeten: ['Module mit Peer-Videos', 'Simulationen wie erste Wohnung, Konto, Gehaltsverhandlung', 'Modulquiz', 'Workshops'],
    output: ['Anzahl aktiver Lernender je Quartal', 'Anzahl abgeschlossener Module', 'Anzahl bestandener Modulquiz', 'Anzahl Workshop-Teilnahmen'],
    brutto: ['Wissen am Modulende zu Budget, Lohnzettel, Kredit (Zuwachs erst mit Fragen am Modulstart belegbar)', 'Bestandene Missionen in den Simulationen', 'Mehr Sicherheit bei Geldentscheidungen (noch nicht gemessen, Erhebungen geplant)', 'Unintendiert: Gespräche zu Hause über Geld'],
    deadweight: ['Anteil der Lernenden, die die Fragen schon am Modulstart richtig beantworten', 'Zuwachs in Vergleichsklassen ohne Skills-UP!'],
    netto: ['Auf Skills-UP! zurückführbarer Wissenszuwachs', 'Auf Skills-UP! zurückführbar bessere Entscheidungen in den Simulationen'],
  },
  {
    stakeholder: 'Lehrkräfte',
    input: ['Zeit zum Anlegen einer Klasse', 'Bereitgestellte Unterrichtsstunden', 'Fortbildungszeit'],
    aktivitaeten: ['Lehrkraft-Dashboard', 'Lernpfade und Fristen', 'Unterrichtsmaterial', 'Fortbildung'],
    output: ['Anzahl registrierter Lehrkräfte', 'Anzahl Fortbildungen'],
    brutto: ['Weniger Vorbereitungszeit', 'Mehr Sicherheit im Thema', 'Finanzbildung fest im Jahresplan'],
    deadweight: ['Lehrkräfte, die Finanzbildung ohnehin unterrichten würden, ab 2027/28 auch wegen der Lehrplanverankerung'],
    netto: ['Auf Skills-UP! zurückführbar mehr Sicherheit im Thema und regelmäßiger Einsatz von Finanzbildung'],
  },
  {
    stakeholder: 'Schulen und Lehrbetriebe',
    input: ['Lizenz- oder Workshopkosten', 'Räume und Geräte'],
    aktivitaeten: ['Workshops vor Ort, drei je Berufsschule', 'Plattformzugang', 'Lehrplanmapping'],
    output: ['Anzahl Schulstandorte', 'Anzahl Workshops', 'Anzahl Lehrbetriebe'],
    brutto: ['Finanzbildung als fester Teil von Unterricht und Ausbildung', 'Lehrplan Thema Wirtschafts-, Finanz- und Verbraucherbildung abgedeckt'],
    deadweight: ['Andere Angebote, die die Schule sonst genutzt hätte, etwa Bankworkshops oder Schuldnerberatung'],
    netto: ['Schulen und Betriebe, die Finanzbildung nur wegen Skills-UP! dauerhaft verankern'],
  },
  {
    stakeholder: 'Bildungssystem und Staat',
    input: ['Öffentliche Mittel und Marktplatz Lern-Apps', 'Prüfung für das Gütesiegel'],
    aktivitaeten: ['Mitarbeit in der Nationalen Finanzbildungsstrategie', 'Angebot im Marktplatz Lern-Apps'],
    output: ['Anzahl abgeschlossener und neu erteilter Lizenzen', 'Anzahl eingebrachter Empfehlungen'],
    brutto: ['Praxisevidenz für die Strategie', 'Geprüftes Angebot für die Lehrplanverankerung ab 2027/28'],
    deadweight: ['Hoch: Marktplatz und Strategie bestehen auch ohne Skills-UP!'],
    netto: ['Empfehlungen und Unterrichtspraxis, die nachweislich auf Daten von Skills-UP! beruhen'],
  },
]

/* ------------------------------------------------------------------ */
/* 6. Wirkungsbox                                                       */
/* ------------------------------------------------------------------ */

export type Dimension = 'ökonomisch' | 'sozial' | 'politisch' | 'ökologisch' | 'kulturell' | 'psychisch'

export const DIMENSION_FARBE: Record<Dimension, string> = {
  ökonomisch: '#1E6B5B',
  sozial: '#4a2d8a',
  politisch: '#8A4210',
  ökologisch: '#495057',
  kulturell: '#6b4db0',
  psychisch: '#9b3b3b',
}

export type BoxZelle = { text: string; dim: Dimension }[]

export const EBENEN = ['Mikroebene (einzelne Person)', 'Mesoebene (Schule, Betrieb, Verein)', 'Makroebene (Gesellschaft)'] as const
export const ZEITEN = ['kurzfristig', 'mittelfristig', 'langfristig'] as const

export const WIRKUNGSBOX: BoxZelle[][] = [
  [
    [
      { text: 'Versteht Lohnzettel, Budget und Ratenkosten', dim: 'ökonomisch' },
      { text: 'Traut sich zu, über Geld zu reden', dim: 'psychisch' },
    ],
    [
      { text: 'Hält ein Sparziel ein, vergleicht vor dem Kauf', dim: 'ökonomisch' },
      { text: 'Weniger Geldstress', dim: 'psychisch' },
    ],
    [
      { text: 'Vorsorge begonnen, Überschuldung vermieden', dim: 'ökonomisch' },
      { text: 'Finanzielle Selbstwirksamkeit', dim: 'psychisch' },
    ],
  ],
  [
    [
      { text: 'Klasse angelegt, Modul im Unterricht eingesetzt', dim: 'sozial' },
      { text: 'Workshop im Jahresplan des Betriebs', dim: 'kulturell' },
    ],
    [
      { text: 'Lehrkräfte setzen Skills-UP! jedes Jahr ein', dim: 'sozial' },
      { text: 'Finanzbildung gehört zur Lehrlingsausbildung', dim: 'kulturell' },
    ],
    [
      { text: 'Schulen erfüllen den Lehrplan 2027/28 mit geprüftem Angebot', dim: 'sozial' },
    ],
  ],
  [
    [{ text: 'Praxisdaten fließen in die Nationale Finanzbildungsstrategie', dim: 'politisch' }],
    [
      { text: 'Finanzbildung im Lehrplan der Berufsschulen', dim: 'politisch' },
      { text: 'Geld ist unter Jugendlichen kein Tabu', dim: 'kulturell' },
    ],
    [
      { text: 'Beitrag zu höherer Financial Literacy in Österreich', dim: 'sozial' },
      { text: 'Beitrag zu weniger Privatkonkursen junger Menschen', dim: 'ökonomisch' },
    ],
  ],
]

export const OEKOLOGISCH_HINWEIS =
  'Ökologisch: keine eigene Wirkung erwartet. Das Modul Konsumfallen kann nachhaltigen Konsum fördern, das ist nicht Ziel und wird nicht gemessen.'

export const BEGRIFFE = [
  { begriff: 'Lizenz', text: 'Ein über den Marktplatz Lern-Apps vergebener Zugang. Abgeschlossen: Lizenzen bis Juni 2026. Neu erteilt: im Herbst 2026 vergebene Lizenzen, Abschluss bis Ende Juni 2027; sie zählen vergebene Zugänge, nicht erreichte Lernende. Zählt der Verein.' },
  { begriff: 'Nicht zurechenbarer Anteil', text: 'Der Teil einer Veränderung, der auch ohne Skills-UP! eingetreten wäre (Fachbegriff: Deadweight). Er wird von der Bruttowirkung abgezogen.' },
  { begriff: 'Lehrkraft-Konto', text: 'Ein Konto mit der Rolle Lehrkraft auf der Plattform. Es zählen auch Test- und Workshopkonten mit, darum weicht die Zahl der Konten von den eingebundenen Lehrkräften ab, die der Verein zählt.' },
  { begriff: 'Registriert', text: 'Eine Person hat ein Konto mit der Rolle Lernende angelegt. Lehrkräfte und Testkonten zählen nicht mit.' },
  { begriff: 'Aktiv', text: 'Mindestens ein Modulstart, Modulabschluss, Quiz oder eine Simulationsmission im Zeitraum.' },
  { begriff: 'Abgeschlossen', text: 'Modul bestanden. Bis 12. August 2026 auch ohne Quiz möglich, darum in frühen Quartalen eingeschränkt.' },
  { begriff: 'Nordstern', text: 'Personen mit bestandenem Modulquiz im Zeitraum, jede Person einmal. Die Hauptkennzahl der Wirkung auf der Plattform.' },
  { begriff: 'Gesamt', text: 'Ganzer Zeitraum seit April 2026, jede Person einmal gezählt. Nicht die Summe der Quartale.' },
  { begriff: 'Eingeschränkt', text: 'Weniger als 20 Fälle oder eine bekannte Datenlücke. Der Wert gilt, die Aussage ist vorsichtig zu lesen.' },
]

/* ------------------------------------------------------------------ */
/* Messplan und Kirkpatrick                                             */
/* ------------------------------------------------------------------ */

export const KIRKPATRICK = [
  { ebene: 'Ebene 1: Reaktion', was: 'Zufriedenheit, wahrgenommene Nützlichkeit', methode: 'Quantitative und qualitative Erhebungen geplant, mit Schulbesuchen ab April 2027 im zweiten Semester', stand: `In Workshops über Übungen, Reflexion und Feedback, ${fmt(VEREIN.rueckmeldungen)} Rückmeldungen seit 2022`, beleg: 'verein' as Beleg },
  { ebene: 'Ebene 2: Lernen', was: 'Wissen und Wissenszuwachs', methode: 'Modulquiz, künftig mit Quizfragen am Modulstart', stand: 'Wissen am Modulende gemessen seit 12. August 2026, Zuwachs noch nicht', beleg: 'gemessen' as Beleg },
  { ebene: 'Ebene 3: Verhalten', was: 'Verhaltensänderung im Alltag', methode: 'Angenähert über Entscheidungen in Simulationen', stand: 'Simulationsergebnisse gemessen, Alltagsverhalten aus Nutzerdaten nicht messbar', beleg: 'gemessen' as Beleg },
  { ebene: 'Ebene 4: Ergebnisse', was: 'Wirkung in der Gesellschaft', methode: 'Nicht aus Nutzerdaten messbar, nur über Forschung mit Hochschulen', stand: 'Nicht gemessen', beleg: 'hypothese' as Beleg },
]

export const MESSPLAN = [
  { wirkung: 'Finanzwissen steigt', indikator: 'Differenz zwischen Fragen vor und nach dem Modul', methode: 'Zwei parallele Fragensets zum selben Inhalt, etwa fünf Einstiegsfragen', zeitpunkt: 'jedes Modul', quelle: 'Plattform', beleg: 'geplant' as Beleg },
  { wirkung: 'Wissen bleibt', indikator: 'Richtige Antworten bei parallelen Fragen zum selben Inhalt vier Wochen später', methode: 'Wiederholungsfragen im nächsten Modul', zeitpunkt: 'nach vier Wochen', quelle: 'Plattform', beleg: 'geplant' as Beleg },
  { wirkung: 'Entscheidungen in Simulationen gelingen', indikator: 'Anteil bestandener Simulationsmissionen (Zuwachs erst mit Vergleich der Versuche)', methode: 'Simulationsdaten im Quartalsbericht', zeitpunkt: 'je Quartal', quelle: 'Plattform', beleg: 'gemessen' as Beleg },
  { wirkung: 'Lernende bleiben dran', indikator: 'Aktive Lernende, Lernende mit bestandenem Modulquiz', methode: 'Quartalsbericht', zeitpunkt: 'je Quartal', quelle: 'Plattform', beleg: 'gemessen' as Beleg },
  { wirkung: 'Nicht zurechenbarer Anteil', indikator: 'Zuwachs in Vergleichsklassen ohne Skills-UP!', methode: 'Vergleichsklassen bzw. Kontrollgruppe mit denselben Fragen', zeitpunkt: 'je Schuljahr', quelle: 'Plattform und Partnerschulen', beleg: 'geplant' as Beleg },
  { wirkung: 'Lehrkräfte bleiben dabei', indikator: 'Anteil der Lehrkräfte mit aktiver Klasse im Folgejahr', methode: 'Plattformdaten', zeitpunkt: 'je Schuljahr, erstmals im Herbst 2027', quelle: 'Plattform', beleg: 'geplant' as Beleg },
]

// Priorisierte Wirkungsziele (PROJ-2): ohne Zahlenziele, Wissenszuwachs als Kernwirkung.
export const WIRKUNGSZIELE = [
  { ziel: 'Wissenszuwachs', kern: true, text: 'Lernende wissen nach dem Modul mehr über Budget, Lohnzettel, Kredit und Vorsorge als davor.', indikator: 'Gemessen an der Differenz paralleler Fragen vor und nach dem Modul' },
  { ziel: 'Sicherere Geldentscheidungen', kern: false, text: 'Lernende entscheiden in Simulationen und im Alltag überlegter.', indikator: 'Gemessen am Anteil bestandener Simulationsmissionen' },
  { ziel: 'Finanzbildung im Unterricht', kern: false, text: 'Lehrkräfte setzen Skills-UP! jedes Schuljahr wieder ein.', indikator: 'Gemessen an den Lehrkräften mit aktiver Klasse im Folgejahr' },
]

export const WIRKUNGSZIELE_HINWEIS =
  'Die Indikatoren orientieren sich an etablierten Instrumenten wie OECD Financial Literacy. Wir passen deren Items an den eigenen Kontext an, statt einen eigenen Fragebogen von null zu entwickeln. Weitere Wirkungsebenen erschließen wir über Sekundärdaten vergleichbarer Programme.'

// Ausblick der Messung (PROJ-2, AK-9): knapp, ohne Zeitversprechen zur OeNB. Interna wie Kontenbereinigung nicht öffentlich (PROJ-3, AK-10).
export const AUSBLICK_MESSUNG = [
  { titel: 'Wissenszuwachs messen', text: 'Zwei parallele Fragensets zum selben Inhalt vor und nach dem Modul, damit die Vorfrage nicht schon übt. Etwa fünf Einstiegsfragen statt drei, damit Raten weniger ins Gewicht fällt.' },
  { titel: 'Vergleichsklassen', text: 'Vergleichsklassen bzw. eine Kontrollgruppe planen wir vor der regulären Aufnahme in den Unterricht. Das braucht Vorlauf für die Gewinnung von Klassen und den Datenschutz.' },
  { titel: 'Erhebungen an Schulen', text: 'Quantitative und qualitative Erhebungen mit Schulbesuchen ab April 2027 im zweiten Semester.' },
  { titel: 'Neue Schulstufen', text: 'Ausweitung auf die 4. Klasse Mittelschule und Gymnasium.' },
  { titel: 'Anschluss an die OeNB', text: 'Die OeNB arbeitet im Rahmen der Nationalen Finanzbildungsstrategie an einer Wirkungsmessung. Daran wollen wir uns anschließen.' },
]

export const QUELLEN_ANLEHNUNG = 'Wirkungskette, Stakeholder, Wirkungsmodell, Wirkungsbox und Vorgehen in Anlehnung an Grünhaus & Rauscher (2020, 2021).'

export const GESCHICHTE = {
  titel: 'Wie aus Wissen Handlung wird',
  text: 'Eine junge Frau in der Lehre bei TGW Logistics wollte den Führerschein machen. Im Workshop lernte sie, fixe Kosten von spontanen Ausgaben zu trennen und ein Sparziel zu setzen. Einige Monate später hatte sie das Geld beisammen.',
  zitat: 'Durch Skills-UP! habe ich gelernt, mir mein Geld besser einzuteilen und wirklich auf meinen Führerschein hinzusparen.',
  beleg: 'verein' as Beleg,
}

// Stimmen der Lernenden (PROJ-3, AK-7): nur belegte Zitate, ohne Nachnamen. Erste Stimme im Stimmenbereich.
export const STIMMEN_LERNENDE = [
  { text: GESCHICHTE.zitat, rolle: 'Lehrling bei TGW Logistics', beleg: GESCHICHTE.beleg },
]

// Hinweis, wo Vereinszahl und Plattformkonten der Lehrkräfte nebeneinander stehen (PROJ-3, AK-8).
export const LEHRKRAEFTE_HINWEIS =
  'Konten von Lehrkräften und eingebundene Lehrkräfte weichen voneinander ab: Die Konten auf der Plattform enthalten auch Test- und Workshopkonten, die eingebundenen Lehrkräfte zählt der Verein.'

// Episodische Evidenz: Zitate von Stefan Bauer und Marina Winkler, wortgleich aus der Startseite,
// den Schulseiten und dem Hearing vom 25.06.2026 (Gedankenstriche durch Satzzeichen ersetzt).
export const STIMMEN = [
  { text: 'Junge Menschen treffen heute echte Geldentscheidungen, oft ohne jemanden, der ihnen erklärt wie. Das wollten wir ändern.', person: 'Dr. Stefan Bauer', rolle: 'Gründer Skills-UP!' },
  { text: 'Die erste Idee für Skills-UP! entstand während des Lockdowns, als ich über Teach for Austria unterrichtete und hautnah sah, wie wenig Jugendliche über Finanzen wussten.', person: 'Marina Winkler, MA', rolle: 'Obfrau, Pädagogische Leitung' },
  { text: 'Lehrlinge erklären Lehrlingen. Keine Bank, keine Lehrkräfte: echte Peers, in ihrer Sprache. Das wirkt, weil Vertrauen der entscheidende Lernfaktor ist.', person: 'Marina Winkler, MA', rolle: 'Obfrau, Pädagogische Leitung' },
  { text: 'Lehrlinge verdienen echtes Geld, oft das erste Mal in ihrem Leben. Die meisten haben niemanden, der ihnen erklärt, was man damit macht. Skills-UP! springt genau dort ein: praxisnah, in kurzen Einheiten, und mit Szenarien, die Lehrlinge aus ihrem eigenen Alltag kennen.', person: 'Dr. Stefan Bauer', rolle: 'Gründer Skills-UP!' },
  { text: 'Zusammen haben wir dieses Projekt ins Leben gerufen, um es irgendwann abzuschaffen, weil Finanzbildung so selbstverständlich sein soll wie das ABC.', person: 'Marina Winkler, MA', rolle: 'Obfrau, Pädagogische Leitung' },
]

export const QUELLEN = [
  'Grünhaus, C. & Rauscher, O. (2021): Impact und Wirkungsanalyse in Nonprofit Organisationen, Unternehmen und Organisationen mit gesellschaftlichem Mehrwert. Working Paper, NPO & SE Kompetenzzentrum der WU Wien.',
  'Grünhaus, C. & Rauscher, O. (2020): Ein Tool, das helfen könnte: Die Wirkungsbox. In: Burmester, M., Friedemann, J., Funk, C. S. & Kühnert, S. (Hg.): Die Wirkungsdebatte in der Quartiersarbeit. Wiesbaden: Springer VS, S. 135 bis 153.',
  'Kirkpatrick, J. D. & Kirkpatrick, W. K. (2016): Kirkpatrick’s Four Levels of Training Evaluation. ATD Press.',
  'Plattformdaten Skills-UP!: eigene Auswertung der Nutzerdaten, nur Summen, keine Personen.',
]

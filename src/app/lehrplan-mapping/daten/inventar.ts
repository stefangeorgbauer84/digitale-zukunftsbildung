// Skills-UP!-Inventar für das Lehrplanmapping. Quelle: Repo Skills-UP-, src/lib/topics.ts und
// src/lib/unterrichtsmaterial-content.ts auf main (Commit 1933718, 14.12.2026). IDs sind dieselben wie
// in den Befunden unter CLAUDE-OUTPUTS/skillsup/lehrplan-mapping-2026-12/befunde/.

export type Welt = 1 | 2 | 3

export interface Modul {
  slug: string
  titel: string
  welt: Welt
  /** Stichworte zum Inhalt (aus dem Inventar der Recherche). */
  inhalt: string
}

export interface Simulation {
  key: string
  titel: string
  modul: string
}

export interface Uebung {
  id: string
  titel: string
  modul: string
}

export const WELTEN: Record<Welt, string> = {
  1: 'Grundlagen',
  2: 'Schützen und Überstehen',
  3: 'Vermehren und Vorsorgen',
}

export const MODULE: Modul[] = [
  { slug: 'bankkonten', titel: 'Bankkonten in Österreich', welt: 1, inhalt: 'Girokonto, Entgeltinformation, AK-Bankenrechner, Überziehung, Kündigungsrecht, Kontowechsel, Lastschrift-Rückbuchung, Zahlungsverkehr, Karten' },
  { slug: 'gehalt-einkommen', titel: 'Gehalt & Einkommen', welt: 1, inhalt: 'Brutto-Netto, Lohnzettel, SV-Sätze (Lehrlinge), Sonderzahlungen, Sechstelvorteil, Kollektivvertrag, Günstigkeitsprinzip, Lehrlingsrechte, Lohnfortzahlung, Betriebsrat, Sozialpartnerschaft, Marktgehalt recherchieren' },
  { slug: 'finanzplanung', titel: 'Finanzplanung', welt: 1, inhalt: 'Wochen-, Monats-, Jahresplan, Fixkosten/variable Kosten, Zwölftel-Strategie, Haushaltsbudget, 50/30/20' },
  { slug: 'sparen', titel: 'Sparen & Geldentscheidungen', welt: 1, inhalt: 'Sparziele, Notgroschen, Zinseszins, Realzins, Inflation, SMART-Ziele, Gesamtkostenrechnung' },
  { slug: 'steuern', titel: 'Steuern in Österreich', welt: 1, inhalt: 'Lohnsteuer, Tarif 2026, Grenz- vs. Durchschnittssteuersatz, USt, Abgabenquote, Staatshaushalt, FinanzOnline, ID Austria, Arbeitnehmerveranlagung, Werbungskosten, Pendlerpauschale, Absetzbeträge, Geringfügigkeit' },
  { slug: 'konsumfallen', titel: 'Konsumfallen', welt: 2, inhalt: 'Kauftrigger, Zahlungsschmerz, Dark Patterns, Abo-Fallen, Werbung, Konsumentenschutz (KSchG, FAGG), Gewährleistung vs. Garantie, VKI, Refurbished' },
  { slug: 'ratenkauf-bnpl', titel: 'Ratenkauf & BNPL', welt: 2, inhalt: 'Buy now pay later, Effektivzins, Kreditvertrag, Widerruf, VKrG, KSV-Selbstauskunft' },
  { slug: 'finfluencer', titel: 'Finfluencer in Österreich', welt: 2, inhalt: 'Influencer-Marketing, Werbekennzeichnung, Finanz-Desinformation, Quellenkritik, Regulierung im EU-Vergleich' },
  { slug: 'phishing-finanzbetrug', titel: 'Phishing & Finanzbetrug', welt: 2, inhalt: 'Phishing, Smishing, Betrugsmaschen, Datenschutz, Sicherheitsverhalten, Schlichtung, Rückbuchung' },
  { slug: 'schulden', titel: 'Schulden & Geld leihen', welt: 2, inhalt: 'Kredit, Tilgung, Eskalationskette Mahnung/Inkasso/Exekution, Pfändung, Existenzminimum, Privatkonkurs, Schuldenberatung' },
  { slug: 'risiko-krisen', titel: 'Risiko & Krisen', welt: 2, inhalt: 'Jobverlust, AMS-Meldung, Arbeitslosengeld, Krisenbudget, Hilfsstellen, Umgang mit Geld (Geldtyp)' },
  { slug: 'investieren', titel: 'Investieren', welt: 3, inhalt: 'Aktie, ETF, Anleihe, Depot, Börse als Markt, KESt, Kosten, Risiko/Rendite/Streuung, Risikotyp, Crashs, CFD-Warnung' },
  { slug: 'kryptowaehrungen', titel: 'Krypto & Kryptoassets', welt: 3, inhalt: 'Blockchain, MiCAR, Steuer auf Gewinne, Rug Pull, Betrug, Energieverbrauch PoW/PoS' },
  { slug: 'altersvorsorge', titel: 'Altersvorsorge', welt: 3, inhalt: 'Drei Säulen, Pensionskonto, Umlageverfahren, Generationenvertrag, Zukunftsvorsorge, Pensionsmythen' },
  { slug: 'versicherungen', titel: 'Versicherungen verstehen', welt: 3, inhalt: 'Pflicht- und freiwillige Versicherungen, Sozialversicherung vs. Privatversicherung, Kfz, Haushalt, Haftpflicht, Berufsunfähigkeit, AVB, Vergleichen' },
]

export const SIMULATIONEN: Simulation[] = [
  { key: 'bank', titel: 'Bank-Simulation', modul: 'bankkonten' },
  { key: 'gehalt', titel: 'Gehaltsverhandlung', modul: 'gehalt-einkommen' },
  { key: 'wohnung', titel: 'Erste eigene Wohnung', modul: 'finanzplanung' },
  { key: 'fuehrerschein', titel: 'Mission Führerschein', modul: 'finanzplanung' },
  { key: 'sparen', titel: 'Spar-Rechner', modul: 'sparen' },
  { key: 'steuer', titel: 'Arbeitnehmerveranlagung', modul: 'steuern' },
  { key: 'nebenjob', titel: 'Nebenjob & Geringfügigkeit', modul: 'steuern' },
  { key: 'konsumfallen', titel: 'Konsumfallen-Parcours', modul: 'konsumfallen' },
  { key: 'auto', titel: 'Auto-Kauf-Kalkulator', modul: 'ratenkauf-bnpl' },
  { key: 'finfluencer', titel: 'Finfluencer-Check', modul: 'finfluencer' },
  { key: 'phishing', titel: 'Phishing-Postfach', modul: 'phishing-finanzbetrug' },
  { key: 'kredit', titel: 'Kredit-Falle', modul: 'schulden' },
  { key: 'geldtyp', titel: 'Geldtyp-Test', modul: 'risiko-krisen' },
  { key: 'aktien', titel: 'Aktienmarkt-Langläufer', modul: 'investieren' },
  { key: 'crypto', titel: 'Krypto-Handel', modul: 'kryptowaehrungen' },
  { key: 'cryptogame', titel: 'Cryptogame (Klassenspiel)', modul: 'kryptowaehrungen' },
  { key: 'pension', titel: 'Altersvorsorge-Simulator', modul: 'altersvorsorge' },
  { key: 'versicherung', titel: 'Versicherungs-Entscheider', modul: 'versicherungen' },
]

export const UEBUNGEN: Uebung[] = [
  { id: 'ue-1.1', titel: 'Geld zurückholen, wenn ein Abo einfach weiterläuft', modul: 'bankkonten' },
  { id: 'ue-1.2', titel: 'Zehn Fragen, bevor du ein Konto eröffnest', modul: 'bankkonten' },
  { id: 'ue-2.1', titel: 'Die erste Lohnabrechnung lesen', modul: 'gehalt-einkommen' },
  { id: 'ue-2.2', titel: 'Kollektivvertrag-Detektiv: Arbeitszeit und Überstunden', modul: 'gehalt-einkommen' },
  { id: 'ue-3.1', titel: '800 Euro, drei Leben', modul: 'sparen' },
  { id: 'ue-3.2', titel: 'Ein Ziel, das hält: SMART im eigenen Alltag', modul: 'sparen' },
  { id: 'ue-4.1', titel: 'Was kostet geliehenes Geld?', modul: 'schulden' },
  { id: 'ue-4.2', titel: 'Theresas Überblick: was bleibt am Monatsende?', modul: 'schulden' },
  { id: 'ue-5.1', titel: 'Eine Haushalts- und Haftpflichtversicherung lesen', modul: 'versicherungen' },
  { id: 'ue-5.2', titel: 'Groß oder nur ärgerlich? Risiken sortieren', modul: 'versicherungen' },
  { id: 'ue-5.3', titel: 'Metes Unfall: Fremdschaden und Eigenschaden trennen', modul: 'versicherungen' },
  { id: 'ue-6.1', titel: 'Von brutto zu frei verfügbar, und wofür das Geld weggeht', modul: 'steuern' },
  { id: 'ue-6.2', titel: 'Lenas Arbeitnehmerveranlagung: was zählt, was nicht', modul: 'steuern' },
  { id: 'ue-7.1', titel: 'Passt die 50/30/20-Regel für alle?', modul: 'finanzplanung' },
  { id: 'ue-7.2', titel: 'Zwölf Monate vorausdenken', modul: 'finanzplanung' },
  { id: 'ue-7.3', titel: 'Eine Woche voller kleiner Ausgaben', modul: 'finanzplanung' },
  { id: 'ue-8.1', titel: 'Welt-ETF, Branchen-ETF oder eigene Aktienauswahl?', modul: 'investieren' },
  { id: 'ue-8.2', titel: 'Begleitblatt zum Börsespiel: Fachwörter und Wertschwankungen', modul: 'investieren' },
  { id: 'ue-9.1', titel: 'Krypto-Begriffe, erklärt für die Oma', modul: 'kryptowaehrungen' },
  { id: 'ue-9.2', titel: 'Drei Angebote im Betrugscheck', modul: 'kryptowaehrungen' },
  { id: 'ue-10.1', titel: 'Früh beginnen: was Zeit wirklich bringt', modul: 'altersvorsorge' },
  { id: 'ue-10.2', titel: 'Fünf Pensionsmythen prüfen', modul: 'altersvorsorge' },
  { id: 'ue-11.1', titel: 'Gleich viel Geld, anderes Gefühl', modul: 'konsumfallen' },
  { id: 'ue-11.2', titel: 'Dark Patterns aufdecken', modul: 'konsumfallen' },
  { id: 'ue-12.1', titel: 'Was kostet der Laptop wirklich?', modul: 'ratenkauf-bnpl' },
  { id: 'ue-12.2', titel: 'Das Handy für null Euro', modul: 'ratenkauf-bnpl' },
  { id: 'ue-13.1', titel: 'Ein Posting zerlegen, Text und Bild', modul: 'finfluencer' },
  { id: 'ue-13.2', titel: 'Bildung, Werbung oder Beratung? Die Grenze finden', modul: 'finfluencer' },
  { id: 'ue-14.1', titel: 'Wann wird es ernst?', modul: 'risiko-krisen' },
  { id: 'ue-14.2', titel: 'Wer hilft wobei? Deine Landkarte für den Ernstfall', modul: 'risiko-krisen' },
  { id: 'ue-15.1', titel: 'Täuschend echte Nachricht', modul: 'phishing-finanzbetrug' },
  { id: 'ue-15.2', titel: 'Nach dem Klick: die ersten zehn Minuten', modul: 'phishing-finanzbetrug' },
]

export const MODUL_BY_SLUG = new Map(MODULE.map((m) => [m.slug, m]))
export const SIM_BY_KEY = new Map(SIMULATIONEN.map((s) => [s.key, s]))
export const UEBUNG_BY_ID = new Map(UEBUNGEN.map((u) => [u.id, u]))

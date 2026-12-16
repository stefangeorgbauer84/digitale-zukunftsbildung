export type Grad = 'voll' | 'gut' | 'teil' | 'keine'

export interface Punkt {
  id: string
  lehrplanpunkt: string
  zitat: string
  fundstelle: string
  grad: Grad
  module: string[]
  simulationen: string[]
  uebungen: string[]
  /** Was Skills-UP! zu dieser Lehrplanstelle konkret bietet (nur abgedeckte Stellen stehen auf der Seite). */
  mehrwert: string
  /** Wo der Wortlaut steht: Dokument und Link (PDF mit #page, RIS-HTML mit Textanker). */
  beleg: Beleg
}

export interface Beleg {
  dokument: string
  url: string
  /** Seite im PDF; fehlt bei RIS-HTML-Seiten (dort springt ein Textanker zur Stelle). */
  seite?: number
}

export interface Fach {
  fach: string
  /** Fach stammt aus einem Lehrplanentwurf und gilt 2026/27 noch nicht. */
  entwurf: boolean
  punkte: Punkt[]
}

export interface Stufe {
  id: string
  label: string
  schulstufe: number
  faecher: Fach[]
}

export interface Lehrplan {
  titel: string
  fundstelle: string
  gilt_fuer: string
  url: string
}

export interface Quelle {
  titel: string
  fundstelle: string
  url: string
  abgerufen: string
}

export interface Empfehlung {
  modul: string
  stufe: string
  warum: string
}

export interface Schultyp {
  schultyp_id: string
  name: string
  kurzname: string
  gruppe: string
  beschreibung: string
  hinweis: string
  lehrplaene: Lehrplan[]
  stufen: Stufe[]
  empfehlung: Empfehlung[]
  quellen: Quelle[]
}

export interface MappingDaten {
  stand: string
  schultypen: Schultyp[]
}

/** Rangfolge der Grade, höher ist besser. */
export const GRAD_RANG: Record<Grad, number> = { keine: 0, teil: 1, gut: 2, voll: 3 }

export const GRAD_TEXT: Record<Grad, { kurz: string; klar: string; lang: string; zeichen: string }> = {
  voll: {
    kurz: 'voll',
    klar: 'deckt das Thema ab',
    lang: 'Das Lehrplanthema ist Hauptthema eines Moduls oder einer Simulation, das Material behandelt die im Wortlaut genannten Teilaspekte.',
    zeichen: '●',
  },
  gut: {
    kurz: 'gut',
    klar: 'deckt den Kern ab',
    lang: 'Skills-UP! deckt den Kern des Lehrplanthemas mit Modul, Simulation oder Übungsblatt ab.',
    zeichen: '◐',
  },
  teil: {
    kurz: 'teilweise',
    klar: 'liefert einen Einstieg',
    lang: 'Skills-UP! liefert einen Einstieg, ein Beispiel oder eine Übung zu diesem Lehrplanthema.',
    zeichen: '◔',
  },
  keine: {
    kurz: 'nicht abgedeckt',
    klar: 'kein Material',
    lang: 'Das Thema steht im Lehrplan, Skills-UP! hat dazu kein Material.',
    zeichen: '○',
  },
}

/** Fahrplan je Schulform (PROJ-5), aus fahrplan.json. */
export interface FuerWen {
  wer: string
  wo: string
  alter: string
  warum: string
}

export interface FahrplanJahr {
  schuljahr: string
  gilt: string
  empfehlung: string
  beleg: { titel: string; url: string }
}

export interface Fahrplan {
  schultyp_id: string
  kernpunkte: string[]
  fuer_wen: FuerWen[]
  fahrplan: FahrplanJahr[]
}

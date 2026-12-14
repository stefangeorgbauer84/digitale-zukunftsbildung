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
  begruendung: string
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
  luecken: string[]
  quellen: Quelle[]
  annahmen: string[]
}

export interface MappingDaten {
  stand: string
  schultypen: Schultyp[]
}

/** Rangfolge der Grade, höher ist besser. */
export const GRAD_RANG: Record<Grad, number> = { keine: 0, teil: 1, gut: 2, voll: 3 }

export const GRAD_TEXT: Record<Grad, { kurz: string; lang: string; zeichen: string }> = {
  voll: { kurz: 'voll', lang: 'Schwerpunkt eines Moduls oder einer Simulation', zeichen: '●' },
  gut: { kurz: 'gut', lang: 'Wesentliche Teile abgedeckt, einzelne Aspekte fehlen', zeichen: '◐' },
  teil: { kurz: 'teilweise', lang: 'Randbezug, die Lehrkraft ergänzt', zeichen: '◔' },
  keine: { kurz: 'nicht abgedeckt', lang: 'Lehrplanthema ohne passendes Material', zeichen: '○' },
}

import { expect, test } from 'vitest'
import { suchmaschine } from './volltextsuche'

test('Volltextsuche: Umlaute, Wortanfang und Rangfolge', () => {
  const suche = suchmaschine([
    { id: '/faq', titel: 'Fragen und Antworten', kurz: 'Für Lehrkräfte', text: 'Datenschutz, Kosten, Technik' },
    { id: '/schulen/hak', titel: 'HAK und HAS', kurz: 'Finanzbildung', text: 'Betriebswirtschaft und Rechnungswesen' },
  ])
  expect(suche('Kosten für Lehrkraefte', 5)[0].id).toBe('/faq')
  expect(suche('Rechnungswesen HAK', 5)[0].id).toBe('/schulen/hak')
  expect(suche('Fahrrad', 5)).toHaveLength(0)
})

import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('nennt die Vorteile bei der kostenlosen Demo', () => {
  const page = readFileSync('src/app/page.tsx', 'utf8')
  const demo = page.indexOf('Gratis Demo starten')
  expect(demo).toBeGreaterThan(0)
  const hero = page.slice(page.indexOf('<h1'), demo + 1300)
  for (const benefit of [
    '17 interaktive Simulationen',
    'Keine Unterrichtsvorbereitung',
    'Lehrplankonform ab 15 Jahren',
    'Direkt im Browser',
  ]) expect(hero.includes(benefit), benefit).toBe(true)
})

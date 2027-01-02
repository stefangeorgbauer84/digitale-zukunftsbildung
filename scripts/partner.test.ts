import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it.each([
  'src/app/page.tsx',
  'src/components/SchulPage.tsx',
  'src/app/schulen/berufsschule/page.tsx',
])('%s nennt TGW Logistics und führt OVOS nicht als Referenz', (path) => {
  const page = readFileSync(path, 'utf8')
  expect(page.match(/ovos/gi)).toBeNull()
  expect(page).toContain('TGW Logistics')
  if (!path.includes('berufsschule')) {
    expect(page).toContain('TGW Future Wings')
  }
})

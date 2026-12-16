import { MetadataRoute } from 'next'
import { SCHULFORM_IDS } from './lehrplan-mapping/daten/schulform'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.digitale-zukunftsbildung.eu'
  const lastModified = new Date('2026-11-21')

  return [
    { url: base, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/ueber-uns`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/schulen`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/schulen/ahs`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/schulen/hak`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/schulen/htl`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/schulen/hlw`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/schulen/bafep`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/schulen/tourismus`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/schulen/pts`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/schulen/berufsschule`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/aktuelles`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/aktuelles/l2bgreen-lernplattform-oeffentlich`, lastModified: new Date('2026-11-18'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/aktuelles/finanzbildung-pflichtfach-2027`, lastModified: new Date('2025-03-01'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/aktuelles/finanzbildung-berufsschule`, lastModified: new Date('2025-04-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/aktuelles/finanzbildung-10-minuten-unterricht`, lastModified: new Date('2025-05-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/aktuelles/finanzbildung-kosten-schule`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/faq`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/blog`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/blog/inflation-einfach-erklaert-unterrichtsmaterial`, lastModified: new Date('2026-08-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/lehrplan-mapping`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...SCHULFORM_IDS.map((id) => ({ url: `${base}/lehrplan-mapping/${id}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${base}/lernziele`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/demo-anfragen`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/demo`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/aktiengame`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/impressum`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ]
}

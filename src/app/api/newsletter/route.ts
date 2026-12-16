import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'
import { createRateLimiter, getClientIp, isValidEmail } from '@/lib/api'

// Max 2 signups per 10 minutes per IP
const isRateLimited = createRateLimiter(2, 10 * 60 * 1000)

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: 'Nicht konfiguriert' }, { status: 503 })
  }

  if (isRateLimited(getClientIp(req))) {
    return NextResponse.json(
      { error: 'Zu viele Anfragen' },
      { status: 429, headers: { 'Retry-After': '600' } }
    )
  }

  let body: unknown
  try { body = await req.json() } catch {
    return NextResponse.json({ error: 'Ungültige Anfrage' }, { status: 400 })
  }

  const { email, website } = body as Record<string, unknown>
  if (website) return NextResponse.json({ ok: true }) // honeypot

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'Ungültige E-Mail-Adresse' }, { status: 400 })
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: 'Skills-UP! Website <info@digitale-zukunftsbildung.eu>',
      to: [process.env.CONTACT_EMAIL ?? 'info@digitale-zukunftsbildung.eu'],
      subject: `Neue Newsletter-Anmeldung: ${email}`,
      text: `Neue Anmeldung für den Newsletter:\n\nE-Mail: ${email}\n\nBitte in die Newsletter-Liste aufnehmen und das Lehrplanmapping-PDF schicken.`,
    })
    if (error) {
      return NextResponse.json({ error: 'Fehler beim Senden' }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Fehler beim Senden' }, { status: 500 })
  }
}

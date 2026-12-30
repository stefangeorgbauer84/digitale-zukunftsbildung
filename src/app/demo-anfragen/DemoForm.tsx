'use client'

import { useEffect, useState } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

const schultypen = [
  'AHS-Oberstufe',
  'HAK & HAS',
  'HTL',
  'HLW & Fachschule',
  'Tourismusschule',
  'BAfEP & BASOP',
  'Polytechnische Schule (PTS)',
  'Berufsschule',
  'Unternehmen / Lehrlingsprogramm',
  'Sonstiges',
]

// Seiten unter /schulen/* verlinken mit ?schule=<slug>
const SCHULE: Record<string, string> = {
  ahs: 'AHS-Oberstufe',
  hak: 'HAK & HAS',
  htl: 'HTL',
  hlw: 'HLW & Fachschule',
  tourismus: 'Tourismusschule',
  bafep: 'BAfEP & BASOP',
  pts: 'Polytechnische Schule (PTS)',
  berufsschule: 'Berufsschule',
}

export default function DemoForm() {
  const [schultyp, setSchultyp] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [nachricht, setNachricht] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    const s = SCHULE[new URLSearchParams(window.location.search).get('schule') ?? '']
    if (s) setSchultyp(s)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!consent) return
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message: `Demo-Anfrage${schultyp ? `: Schultyp: ${schultyp}` : ''}\n\n${nachricht}`,
          website: honeypot,
          consent: true,
        }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm font-body bg-white/10 border border-white/20 text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.3)' }}>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2 className="font-heading text-2xl font-bold text-white mb-3">Danke, {name.split(' ')[0]}!</h2>
        <p className="font-body text-white/80 text-base leading-relaxed">
          Wir haben deine Anfrage erhalten. Marina meldet sich innerhalb von 24 Stunden bei dir.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Friction-Killer Microcopy */}
      <div className="flex flex-wrap gap-2 -mt-1">
        {['⚡ In 10 Sekunden startklar', '🖥️ Keine Installation', '💳 Keine Kreditkarte nötig'].map((t) => (
          <span key={t} className="text-xs font-body font-600 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(52,211,153,0.12)', color: '#a7f3d0', border: '1px solid rgba(52,211,153,0.25)' }}>
            {t}
          </span>
        ))}
      </div>

      {/* Honeypot */}
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
      />

      {/* Schultyp */}
      <div>
        <label htmlFor="demo-schultyp" className="block text-xs font-body font-700 text-white/80 uppercase tracking-widest mb-2">
          Schultyp <span className="font-400 normal-case tracking-normal opacity-80">(optional)</span>
        </label>
        <select
          id="demo-schultyp"
          value={schultyp}
          onChange={(e) => setSchultyp(e.target.value)}
          className={inputClass}
          style={{ appearance: 'none' }}
        >
          <option value="" disabled>Bitte auswählen…</option>
          {schultypen.map((s) => (
            <option key={s} value={s} style={{ background: '#1a1040', color: '#fff' }}>{s}</option>
          ))}
        </select>
      </div>

      {/* Name */}
      <div>
        <label htmlFor="demo-name" className="block text-xs font-body font-700 text-white/80 uppercase tracking-widest mb-2">
          Dein Name *
        </label>
        <input
          id="demo-name"
          type="text"
          autoComplete="name"
          required
          placeholder="Mag. Muster"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="demo-email" className="block text-xs font-body font-700 text-white/80 uppercase tracking-widest mb-2">
          E-Mail-Adresse *
        </label>
        <input
          id="demo-email"
          type="email"
          autoComplete="email"
          required
          placeholder="marina@meineschule.at"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Nachricht */}
      <div>
        <label htmlFor="demo-nachricht" className="block text-xs font-body font-700 text-white/80 uppercase tracking-widest mb-2">
          Kurze Nachricht <span className="font-400 normal-case tracking-normal opacity-80">(optional)</span>
        </label>
        <textarea
          id="demo-nachricht"
          rows={3}
          placeholder="z.B. Anzahl der Klassen, gewünschter Starttermin, Fragen zum Programm…"
          value={nachricht}
          onChange={(e) => setNachricht(e.target.value)}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Consent */}
      <label className="flex items-start gap-3 cursor-pointer group">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 shrink-0 w-4 h-4 accent-purple-400"
        />
        <span className="text-xs font-body text-white/80 leading-relaxed group-hover:text-white transition-colors">
          Ich stimme zu, dass meine Daten zur Beantwortung dieser Demo-Anfrage gespeichert und verarbeitet werden.{' '}
          <a href="/impressum#datenschutz" className="underline hover:text-white transition-colors">Datenschutzerklärung</a>
        </span>
      </label>

      {status === 'error' && (
        <p className="text-red-300 text-xs font-body">
          Etwas hat nicht geklappt. Schreib uns direkt: info@digitale-zukunftsbildung.eu
        </p>
      )}

      <button
        type="submit"
        disabled={!consent || status === 'loading'}
        className="w-full py-4 rounded-xl font-body font-700 text-base btn-gold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Wird gesendet…' : 'Demo kostenlos anfragen →'}
      </button>
    </form>
  )
}

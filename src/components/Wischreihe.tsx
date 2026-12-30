'use client'

import { useEffect, useRef, useState } from 'react'

/** Kartenreihe: am Handy seitlich wischen (Klasse .wisch in globals.css), ab 768 px das übergebene Raster. */
export default function Wischreihe({ name, className, children }: { name: string; className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scrollbar, setScrollbar] = useState(false)

  // Nur wenn wirklich gescrollt werden kann, braucht die Reihe einen Tastaturfokus.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const o = new ResizeObserver(() => setScrollbar(el.scrollWidth > el.clientWidth + 1))
    o.observe(el)
    return () => o.disconnect()
  }, [])

  return (
    <div ref={ref} role="group" aria-label={name} tabIndex={scrollbar ? 0 : undefined} className={`wisch ${className}`}>
      {children}
    </div>
  )
}

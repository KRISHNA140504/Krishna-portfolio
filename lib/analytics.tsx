"use client"
import { useEffect, useState } from 'react'

const KEY = 'analytics-consent'

export function ConsentGate() {
  const [consented, setConsented] = useState<boolean | null>(null)
  useEffect(() => {
    const v = localStorage.getItem(KEY)
    setConsented(v === 'true')
  }, [])

  useEffect(() => {
    if (!consented) return
    const enabled = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
    if (!enabled) return
    const s = document.createElement('script')
    s.defer = true
    s.setAttribute('data-domain', String(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN))
    s.src = 'https://plausible.io/js/script.js'
    document.body.appendChild(s)
    return () => { document.body.removeChild(s) }
  }, [consented])

  if (consented !== false) return null

  return (
    <div className="fixed bottom-3 inset-x-0 mx-auto w-[min(92%,680px)] rounded-xl border border-white/10 bg-bg/95 p-3 backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm">We use privacy-friendly analytics to improve this site.</p>
        <div className="flex gap-2">
          <button className="rounded-md bg-accent px-3 py-1.5 text-sm text-accent-contrast" onClick={() => { localStorage.setItem(KEY, 'true'); setConsented(true) }}>Allow</button>
          <button className="rounded-md border border-white/20 px-3 py-1.5 text-sm" onClick={() => { localStorage.setItem(KEY, 'false'); setConsented(false) }}>Decline</button>
        </div>
      </div>
    </div>
  )
}


'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const KEY = 'cookie_consent'
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182
const SPLINE = 'https://my.spline.design/untitled-f680ea749fc30deeb5eff5a8b15b2f63'

type Choice = 'accepted' | 'declined'

export default function CookieBanner() {
  const [choice, setChoice] = useState<Choice | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
      if (saved && Date.now() - saved.at < SIX_MONTHS) setChoice(saved.value)
      else setOpen(true)
    } catch {
      setOpen(true)
    }
    const reopen = () => setOpen(true)
    window.addEventListener('cookie-open', reopen)
    return () => window.removeEventListener('cookie-open', reopen)
  }, [])

  const save = (value: Choice) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() }))
    } catch {}
    setChoice(value)
    setOpen(false)
  }

  return (
    <>
      {/* lo sfondo di terze parti parte solo con il consenso */}
      {choice === 'accepted' && (
        <div className="global-spline-bg">
          <iframe src={SPLINE} title="Sfondo animato" tabIndex={-1} />
        </div>
      )}

      {open && (
        <div className="ck" role="dialog" aria-labelledby="ck-title">
          <style>{`
            .ck {
              position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 9999;
              width: min(560px, calc(100vw - 24px)); padding: 26px; border-radius: 22px; color: #f4f7ff;
              border: 1px solid transparent; box-shadow: 0 24px 70px rgba(0, 0, 0, .55);
              background: linear-gradient(#08101f, #08101f) padding-box,
                linear-gradient(120deg, #32d5ff, #398cff, #a276ff) border-box;
            }
            .ck h2 { margin-bottom: 12px; font-size: .9rem; }
            .ck p { font-size: .66rem; line-height: 2; color: rgba(222, 233, 255, .72); }
            .ck a { color: #45d9ff; text-decoration: underline; }
            .ck-actions { display: flex; gap: 12px; margin-top: 18px; }
            .ck-actions .btn { flex: 1; }
            .ck-close { position: absolute; top: 12px; right: 16px; border: 0; background: none; color: #fff; font-size: 1.2rem; cursor: pointer; }
          `}</style>
          <button type="button" className="ck-close" aria-label="Chiudi e rifiuta" onClick={() => save('declined')}>×</button>
          <h2 id="ck-title">Privacy e cookie</h2>
          <p>
            Lo sfondo animato è fornito da Spline, un servizio esterno: lo carico solo se accetti.
            Non uso strumenti di analisi o profilazione. <Link href="/privacy">Informativa</Link>
          </p>
          <div className="ck-actions">
            <button type="button" className="btn" onClick={() => save('declined')}>Rifiuta</button>
            <button type="button" className="btn" onClick={() => save('accepted')}>Accetta</button>
          </div>
        </div>
      )}
    </>
  )
}
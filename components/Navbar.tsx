'use client'

import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const NAV_LINKS = [
  { href: '/#home', label: 'Home', description: "Torna all'inizio" },
  { href: '/#about', label: 'About', description: 'Chi sono' },
  { href: '/#services', label: 'Servizi', description: 'Cosa posso fare' },
  { href: '/#skills', label: 'Skills', description: 'Competenze tecniche' },
  { href: '/zen-particles', label: 'AI Experience', description: 'Interazione 3D con le mani' },
  { href: '/contatti', label: 'Contatti', description: 'Parliamo del tuo progetto' },
]

const EASE = [0.76, 0, 0.24, 1] as const

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false)

    const hash = href.split('#')[1]
    if (!hash || window.location.pathname !== '/') return

    const target = document.getElementById(hash)
    if (!target) return

    event.preventDefault()
    window.history.replaceState(null, '', href)
    window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 350)
  }

  const format = (options: Intl.DateTimeFormatOptions) =>
    now
      ? new Intl.DateTimeFormat('it-IT', { ...options, timeZone: 'Europe/Rome' }).format(now)
      : '—'

  return (
    <>
      <style>{`
        .nv-toggle {
          position: fixed; top: 18px; right: 28px; z-index: 80;
          display: flex; align-items: center; gap: 14px;
          height: 54px; padding: 0 26px;
          border: 1px solid transparent; border-radius: 999px;
          background:
            linear-gradient(#08101f, #08101f) padding-box,
            linear-gradient(110deg, #32d5ff, #398cff, #a276ff) border-box;
          box-shadow: 0 0 26px rgba(0, 102, 255, .35);
          color: #fff; font: 700 .9rem var(--font-syne), sans-serif;
          cursor: pointer; transition: box-shadow .25s, transform .25s;
        }
        .nv-toggle:hover { transform: translateY(-2px); box-shadow: 0 0 40px rgba(0, 163, 255, .65); }
        .nv-icon { position: relative; width: 20px; height: 8px; }
        .nv-icon i {
          position: absolute; left: 0; width: 100%; height: 1.5px;
          background: currentColor; transition: transform .35s, top .35s;
        }
        .nv-icon i:first-child { top: 0; }
        .nv-icon i:last-child { top: 7px; }
        .is-open .nv-icon i:first-child { top: 3.5px; transform: rotate(45deg); }
        .is-open .nv-icon i:last-child { top: 3.5px; transform: rotate(-45deg); }

        .nv-backdrop {
          position: fixed; inset: 0; z-index: 60;
          background: rgba(0, 0, 0, .58); backdrop-filter: blur(5px);
        }
        .nv-menu {
          position: fixed; top: 0; right: 0; z-index: 70;
          width: min(440px, 100vw); height: 100dvh; box-sizing: border-box;
          overflow-y: auto; display: flex; flex-direction: column;
          padding: 96px 38px 24px;
          border-left: 1px solid rgba(0, 163, 255, .2);
          background:
            radial-gradient(ellipse at 85% 12%, rgba(0, 102, 255, .16), transparent 45%),
            linear-gradient(145deg, #0d1225, #050812);
          box-shadow: -25px 0 80px rgba(0, 0, 0, .45);
        }
        .nv-links { flex: 1; display: flex; flex-direction: column; }
        .nv-link {
          flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 7px 0;
          border-bottom: 1px solid rgba(255, 255, 255, .09);
          color: #f0f4ff; text-decoration: none; transition: padding .3s, border-color .3s;
        }
        .nv-link:hover { padding-left: 8px; border-color: rgba(0, 163, 255, .5); }
        .nv-label {
          font: 800 clamp(1.25rem, 3.4vh, 1.7rem)/1.1 var(--font-syne), sans-serif;
          text-transform: uppercase; letter-spacing: -.045em; transition: color .3s;
        }
        .nv-link:hover .nv-label { color: #00a3ff; }
        .nv-desc {
          margin-top: 4px; font: .55rem var(--font-space-mono), monospace;
          color: rgba(192, 200, 216, .5);
        }
        .nv-foot {
          padding-top: 15px; margin-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, .12);
          font: .6rem var(--font-space-mono), monospace; color: rgba(192, 200, 216, .7);
        }
        .nv-clock { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
        .nv-clock strong {
          font-size: 1.2rem; font-weight: 400; color: #00a3ff;
          letter-spacing: .08em; font-variant-numeric: tabular-nums;
        }
        .nv-date { text-transform: capitalize; }
        .nv-toggle:focus-visible,
        .nv-link:focus-visible { outline: 2px solid #00a3ff; outline-offset: 4px; }

        @media (max-width: 600px) {
          .nv-toggle { top: 14px; right: 16px; }
          .nv-menu { padding: 86px 26px 20px; }
        }
      `}</style>

      <button
        type="button"
        className={`nv-toggle ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="nv-menu"
      >
        {open ? 'Chiudi' : 'Menu'}
        <span className="nv-icon" aria-hidden="true"><i /><i /></span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            className="nv-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
        {open && (
          <motion.aside
            key="menu"
            id="nv-menu"
            className="nv-menu"
            initial={{ x: '105%' }}
            animate={{ x: 0 }}
            exit={{ x: '105%' }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <nav className="nv-links" aria-label="Navigazione principale">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="nv-link" onClick={(e) => go(e, link.href)}>
                  <span className="nv-label">{link.label}</span>
                  <span className="nv-desc">{link.description}</span>
                </a>
              ))}
            </nav>

            <footer className="nv-foot">
              <div className="nv-clock">
                <span>ORA LOCALE · ITALIA</span>
                <strong>{format({ hour: '2-digit', minute: '2-digit', second: '2-digit' })}</strong>
              </div>
              <div className="nv-date">
                {format({ weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
              </div>
            </footer>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
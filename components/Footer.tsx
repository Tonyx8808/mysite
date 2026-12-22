'use client'

import { useEffect, useState } from 'react'
import type { PointerEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const NAV_LINKS = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Servizi' },
  { href: '/#skills', label: 'Skills' },
  { href: '/zen-particles', label: 'AI Experience' },
  { href: '/contatti', label: 'Contatti' },
]

const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/antonio-russo88/' },
  { label: 'GitHub', href: 'https://github.com/Tonyx8808' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@john.the.ripper8' },
]

export default function Footer() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  // la luce sul nome segue il mouse
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * 1000
    e.currentTarget.querySelector('#ft-light')?.setAttribute('cx', String(x))
  }

  const time = now
    ? new Intl.DateTimeFormat('it-IT', { timeStyle: 'medium', timeZone: 'Europe/Rome' }).format(now)
    : '--:--:--'

  return (
    <footer className="ft">
      <style>{`
        .ft {
          position: relative; overflow: hidden; color: #f0f4ff;
          padding: clamp(80px, 10vw, 140px) 6% 0;
          background: radial-gradient(ellipse at 50% 0, rgba(0, 102, 255, .2), transparent 55%), #030817;
          border-top: 1px solid rgba(80, 160, 255, .16);
        }
        .ft a { color: inherit; text-decoration: none; transition: color .25s; }
        .ft a:hover { color: #32d5ff; }
        .ft a:focus-visible { outline: 2px solid #32d5ff; outline-offset: 4px; }

        .ft-cta-wrap { display: flex; justify-content: center; }
        .ft .ft-cta {
          padding: 18px 38px; border-radius: 999px; color: #fff;
          background: linear-gradient(110deg, #0066ff, #00a3ff 55%, #7b5cff);
          box-shadow: 0 10px 40px rgba(0, 102, 255, .4);
          font: 700 .95rem var(--font-syne), sans-serif; transition: transform .25s, box-shadow .25s;
        }
        .ft .ft-cta:hover { color: #fff; transform: translateY(-3px); box-shadow: 0 16px 55px rgba(0, 163, 255, .6); }

        .ft-grid {
          display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 40px;
          margin-top: clamp(70px, 8vw, 120px); padding-top: 48px;
          border-top: 1px solid rgba(255, 255, 255, .09);
          font: .76rem/2.2 var(--font-space-mono), monospace; color: rgba(220, 232, 255, .72);
        }
        .ft-logo { width: 150px; height: auto; filter: drop-shadow(0 0 18px rgba(0, 163, 255, .5)); }
        .ft-links { display: grid; grid-template-columns: 1fr 1fr; align-content: start; column-gap: 24px; }
        .ft-contacts { display: flex; flex-direction: column; align-items: flex-end; }

        .ft-meta {
          display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px;
          margin-top: 56px; font: .65rem var(--font-space-mono), monospace; color: rgba(220, 232, 255, .5);
        }
        .ft-meta button { border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
        .ft-meta button:hover { color: #32d5ff; }

        .ft-name {
          display: block; width: 100%; max-width: 1100px; height: auto;
          margin: 32px auto 24px; user-select: none;
        }
        .ft-name text { font: 800 100px var(--font-syne), sans-serif; }

        @media (max-width: 800px) {
          .ft-grid { grid-template-columns: 1fr; }
          .ft-contacts { align-items: flex-start; }
        }
      `}</style>

     
      <div className="ft-grid">
        <div>
          <Image src="/logo.png" alt="Antonio Russo" width={300} height={300} className="ft-logo" />
          <div>Front-End Designer &amp; Developer</div>
        </div>

        <nav className="ft-links" aria-label="Link del footer">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <div className="ft-contacts">
         
          {SOCIAL.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </div>
      </div>

      <div className="ft-meta">
        <span>Napoli, {time}</span>
        <span>© {now?.getFullYear() ?? 2026} Antonio Russo</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Torna su ↑
        </button>
      </div>

      <svg className="ft-name" viewBox="0 0 1000 100" onPointerMove={move} aria-hidden="true">
        <defs>
          <radialGradient id="ft-light" gradientUnits="userSpaceOnUse" cx="500" cy="45" r="220">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".35" stopColor="#32d5ff" />
            <stop offset="1" stopColor="#24447c" />
          </radialGradient>
        </defs>
        <text x="0" y="85" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#ft-light)">
          ANTONIO RUSSO
        </text>
      </svg>
    </footer>
  )
}

'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const NAV_LINKS = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Servizi' },
  { href: '/#skills', label: 'Skills' },
  { href: '/zen-particles', label: 'AI Experience' },
  { href: '/contatti', label: 'Contatti' },
  { href: '/privacy', label: 'Privacy' },
]

const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/antonio-russo88/' },
  { label: 'GitHub', href: 'https://github.com/Tonyx8808' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@john.the.ripper8' },
]

export default function Footer() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const update = () => setNow(new Date())
    update()

    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const time = now
    ? new Intl.DateTimeFormat('it-IT', {
        timeStyle: 'medium',
        timeZone: 'Europe/Rome',
      }).format(now)
    : '--:--:--'

  return (
    <footer className="ar-footer">
      <style>{`
        .ar-footer {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 105px 7% 25px;
          color: #eef4ff;
          background: transparent;
          border-top: 1px solid rgba(69, 217, 255, .13);
        }

        .ar-footer::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 750px;
          height: 500px;
          top: 5%;
          left: 50%;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse,
            rgba(0, 130, 255, .09),
            rgba(123, 92, 255, .035) 45%,
            transparent 72%
          );
          filter: blur(55px);
          pointer-events: none;
        }

        .ar-footer a {
          color: inherit;
          text-decoration: none;
        }

        .ar-footer-top,
        .ar-footer-main,
        .ar-footer-bottom {
          width: min(1200px, 100%);
          margin-inline: auto;
        }

        /* INTRO */

        .ar-footer-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 45px;
          padding-bottom: 75px;
          border-bottom: 1px solid rgba(255,255,255,.09);
        }

        .ar-footer-kicker {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 23px;
          color: #45d9ff;
          font: 400 .62rem var(--font-michroma), sans-serif;
          letter-spacing: .16em;
        }

        .ar-footer-kicker::before {
          content: "";
          width: 30px;
          height: 1px;
          background: #45d9ff;
          box-shadow: 0 0 12px rgba(69,217,255,.8);
        }

        .ar-footer-heading {
          max-width: 720px;
          margin: 0;
          font: 400 clamp(1.65rem, 3.2vw, 2.8rem)/1.3 var(--font-michroma), sans-serif;
          letter-spacing: -.035em;
        }

        .ar-footer-heading span {
          display: block;
          width: fit-content;
          color: transparent;
          background: linear-gradient(100deg, #32d5ff 0%, #398cff 52%, #a276ff 100%);
          background-clip: text;
          -webkit-background-clip: text;
        }

        /* CTA */

        .ar-footer-action {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          gap: 18px;
          min-height: 54px;
          padding: 0 25px;
          border: 1px solid transparent;
          border-radius: 999px;
          background:
            linear-gradient(#08101f, #08101f) padding-box,
            linear-gradient(110deg, #32d5ff, #398cff, #a276ff) border-box;
          box-shadow: 0 0 26px rgba(0,102,255,.25);
          color: #fff;
          font: 400 .58rem var(--font-michroma), sans-serif;
          letter-spacing: .04em;
          transition: box-shadow .3s ease, transform .3s ease;
        }

        .ar-footer-action span {
          color: #45d9ff;
          font-size: 17px;
          transition: transform .3s ease;
        }

        .ar-footer-action:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 38px rgba(0,163,255,.48);
        }

        .ar-footer-action:hover span {
          transform: translate(4px, -4px);
        }

        /* COLONNE */

        .ar-footer-main {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 45px;
          padding: 65px 0 55px;
        }

        .ar-footer-brand img {
          display: block;
          width: 125px;
          height: auto;
          object-fit: contain;
          filter:
            drop-shadow(0 0 10px rgba(0,155,255,.25))
            drop-shadow(0 0 25px rgba(123,92,255,.12));
        }

        .ar-footer-role {
          margin-top: 21px;
          color: rgba(220,232,255,.53);
          font: 400 .57rem/2 var(--font-michroma), sans-serif;
          letter-spacing: .04em;
        }

        .ar-footer-label {
          display: block;
          margin-bottom: 24px;
          color: #45d9ff;
          font: 400 .58rem var(--font-michroma), sans-serif;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        .ar-footer-list {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 15px;
        }

        .ar-footer-list a,
        .ar-footer-list > span {
          color: rgba(220,232,255,.62);
          font: 400 .58rem/1.8 var(--font-michroma), sans-serif;
          letter-spacing: 0;
          transition: color .25s ease, transform .25s ease;
        }

        .ar-footer-list a:hover {
          color: #45d9ff;
          transform: translateX(4px);
        }

        .ar-footer-online {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #45d9ff !important;
        }

        .ar-footer-online::before {
          content: "";
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #45d9ff;
          box-shadow: 0 0 10px #45d9ff;
          animation: ar-footer-pulse 1.8s ease-in-out infinite;
        }

        @keyframes ar-footer-pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 10px #45d9ff; }
          50% { opacity: .4; box-shadow: 0 0 3px #45d9ff; }
        }

        /* BOTTOM */

        .ar-footer-bottom {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding-top: 25px;
          border-top: 1px solid rgba(255,255,255,.09);
          color: rgba(200,218,245,.43);
          font: 400 .52rem var(--font-michroma), sans-serif;
          letter-spacing: .04em;
        }

        .ar-footer-bottom button {
          padding: 0;
          border: 0;
          background: none;
          color: inherit;
          font: inherit;
          cursor: pointer;
          transition: color .25s ease;
        }

        .ar-footer-bottom button:hover {
          color: #45d9ff;
        }

        /* FIRMA */

        .ar-footer-signature {
          position: relative;
          width: 100%;
          max-width: 1450px;
          margin: 55px auto 0;
          padding: 0 8px;
          overflow: visible;
          text-align: center;
          white-space: nowrap;
          user-select: none;
          font-family: var(--font-michroma), sans-serif;
          font-size: clamp(2rem, 9.2vw, 8.5rem);
          font-weight: 400;
          line-height: 1.2;
          letter-spacing: -.065em;
          color: rgba(255,255,255,.045);
          -webkit-text-stroke: 1px rgba(83,158,255,.3);
          filter: drop-shadow(0 0 25px rgba(0,105,255,.15));
          animation: ar-signature-breathe 5s ease-in-out infinite;
        }

        .ar-footer-signature span {
          color: transparent;
          background: linear-gradient(
            110deg,
            #32d5ff 0%,
            #398cff 25%,
            #a276ff 50%,
            #32d5ff 75%,
            #398cff 100%
          );
          background-size: 250% 100%;
          background-position: 0% 50%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-stroke: 0;
          animation: ar-signature-shimmer 6s ease-in-out infinite;
        }

        @keyframes ar-signature-shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes ar-signature-breathe {
          0%, 100% {
            filter: drop-shadow(0 0 18px rgba(0,105,255,.10));
            opacity: .82;
          }
          50% {
            filter: drop-shadow(0 0 34px rgba(50,190,255,.24));
            opacity: 1;
          }
        }

        /* RESPONSIVE */

        @media(max-width: 950px) {
          .ar-footer {
            padding: 85px 6% 22px;
          }

          .ar-footer-top {
            align-items: flex-start;
            flex-direction: column;
            gap: 30px;
            padding-bottom: 55px;
          }

          .ar-footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 42px 30px;
          }
        }

        @media(max-width: 520px) {
          .ar-footer {
            padding: 70px 6% 20px;
          }

          .ar-footer-heading {
            font-size: clamp(1.45rem, 7vw, 2rem);
          }

          .ar-footer-action {
            width: 100%;
            min-height: 50px;
            justify-content: space-between;
            padding-inline: 20px;
            font-size: .53rem;
          }

          .ar-footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 36px 16px;
            padding: 45px 0;
          }

          .ar-footer-brand {
            grid-column: 1 / -1;
          }

          .ar-footer-brand img {
            width: 110px;
          }

          .ar-footer-label {
            font-size: .52rem;
            margin-bottom: 18px;
          }

          .ar-footer-list {
            gap: 12px;
          }

          .ar-footer-list a,
          .ar-footer-list > span {
            font-size: .5rem;
          }

          .ar-footer-bottom {
            flex-wrap: wrap;
            justify-content: space-between;
            font-size: .45rem;
            gap: 14px;
          }

          .ar-footer-signature {
            margin-top: 35px;
            font-size: 8.2vw;
            letter-spacing: -.07em;
            padding-inline: 0;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .ar-footer *,
          .ar-footer *::before,
          .ar-footer *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="ar-footer-top">
        <div>
          <div className="ar-footer-kicker">IL PROSSIMO PASSO</div>
          <h2 className="ar-footer-heading">
            HAI UN'IDEA?
            <span>DIAMOLE FORMA.</span>
          </h2>
        </div>

        <Link href="/contatti" className="ar-footer-action">
          PARLIAMO DEL TUO PROGETTO
          <span>↗</span>
        </Link>
      </div>

      <div className="ar-footer-main">
        <div className="ar-footer-brand">
          <Image
            src="/logo.png"
            alt="Antonio Russo"
            width={300}
            height={300}
          />
          <div className="ar-footer-role">
            FRONT-END DESIGNER
            <br />
            &amp; DEVELOPER
          </div>
        </div>

        <div>
          <span className="ar-footer-label">Esplora</span>
          <nav className="ar-footer-list" aria-label="Navigazione footer">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <span className="ar-footer-label">Social</span>
          <div className="ar-footer-list">
            {SOCIAL.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label} ↗
              </a>
            ))}
          </div>
        </div>

        <div>
          <span className="ar-footer-label">Disponibilità</span>
          <div className="ar-footer-list">
            <span>Napoli, Italia</span>
            <span>Freelance</span>
            <span>Nuovi progetti</span>
            <span className="ar-footer-online">ONLINE</span>
          </div>
        </div>
      </div>

      <div className="ar-footer-bottom">
        <span>© {now?.getFullYear() ?? 2026} ANTONIO RUSSO</span>
        <span>NAPOLI · {time}</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          TORNA SU ↑
        </button>
      </div>

      <div className="ar-footer-signature" aria-hidden="true">
        ANTONIO <span>RUSSO</span>
      </div>
    </footer>
  )
}

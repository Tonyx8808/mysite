'use client'

import { useEffect, useState } from 'react'

const SLIDES = [
  {
    number: '01',
    category: 'DIGITAL EXPERIENCE',
    title: 'Front-End Design',
    description: 'Trasformo idee e identità in interfacce digitali curate, intuitive e riconoscibili. Ogni dettaglio contribuisce a creare un’esperienza visiva unica.',
    detail: 'DESIGN · HTML · CSS',
  },
  {
    number: '02',
    category: 'DEVELOPMENT',
    title: 'React & JavaScript',
    description: 'Sviluppo esperienze web dinamiche e interattive, costruendo componenti solidi e funzionali. Il codice diventa lo strumento per dare vita alle idee.',
    detail: 'REACT · NEXT.JS · JAVASCRIPT',
  },
  {
    number: '03',
    category: 'USER EXPERIENCE',
    title: 'UI / UX Design',
    description: 'Progetto interfacce intuitive e percorsi digitali semplici. Metto al centro l’esperienza dell’utente, senza rinunciare all’identità visiva.',
    detail: 'INTERFACE · USABILITY · DESIGN',
  },
  {
    number: '04',
    category: 'INTERACTIVE DESIGN',
    title: 'Motion & Animation',
    description: 'Aggiungo movimento alle interfacce attraverso animazioni fluide e transizioni curate, rendendo ogni interazione naturale e coinvolgente.',
    detail: 'FRAMER MOTION · INTERACTION',
  },
  {
    number: '05',
    category: 'OPTIMIZATION',
    title: 'Web Performance',
    description: 'Lavoro sulle prestazioni per realizzare siti veloci, reattivi e accessibili. Perché un’esperienza digitale deve essere bella, ma anche efficiente.',
    detail: 'SPEED · SEO · OPTIMIZATION',
  },
  {
    number: '06',
    category: 'ENGINEERING',
    title: 'Clean Architecture',
    description: 'Organizzo il codice con una struttura chiara e scalabile. Progetto soluzioni ordinate, facili da mantenere e pronte a evolvere.',
    detail: 'STRUCTURE · LOGIC · SCALABILITY',
  },
]

const MARQUEE_ITEMS = [
  'FRONT-END DESIGN',
  'REACT',
  'JAVASCRIPT',
  'UI/UX DESIGN',
  'NEXT.JS',
  'MOTION DESIGN',
  'WEB PERFORMANCE',
  'CLEAN ARCHITECTURE',
]

export default function Marquee() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const slide = SLIDES[active]

  useEffect(() => {
    if (paused) return

    const timer = window.setInterval(() => {
      setActive(current => (current + 1) % SLIDES.length)
    }, 7000)

    return () => window.clearInterval(timer)
  }, [paused, active])

  const previous = () => {
    setActive(current => (current - 1 + SLIDES.length) % SLIDES.length)
  }

  const next = () => {
    setActive(current => (current + 1) % SLIDES.length)
  }

  return (
    <section
      className="ar-expertise"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Le mie competenze"
    >
      <style>{`
        .ar-expertise {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 105px 5.5% 85px;
          color: #fff;
          background:
            radial-gradient(ellipse at 75% 35%, rgba(40,105,255,.10), transparent 48%),
            radial-gradient(ellipse at 15% 70%, rgba(105,65,255,.09), transparent 45%);
          isolation: isolate;
        }

        .ar-expertise-main {
          position: relative;
          max-width: 1500px;
          min-height: 440px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 105px 1fr;
          align-items: stretch;
        }

        .ar-expertise-side {
          position: relative;
          border-right: 1px solid rgba(120,180,255,.19);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ar-expertise-side span {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          font-family: var(--font-michroma), sans-serif;
          font-size: .66rem;
          letter-spacing: .35em;
          color: rgba(165,200,255,.7);
        }

        .ar-expertise-content {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 30px 9% 30px 8%;
          min-width: 0;
          animation: arExpertiseEnter 1.1s cubic-bezier(.22,1,.36,1) both;
        }

        @keyframes arExpertiseEnter {
          from {
            opacity: 0;
            transform: translate3d(35px, 0, 0);
            filter: blur(7px);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
            filter: blur(0);
          }
        }

        .ar-expertise-number {
          position: absolute;
          z-index: -1;
          left: 3%;
          top: 50%;
          transform: translateY(-53%);
          font-family: var(--font-michroma), sans-serif;
          font-size: clamp(17rem, 34vw, 34rem);
          line-height: .8;
          font-weight: 400;
          letter-spacing: -.12em;
          color: rgba(110,155,255,.045);
          pointer-events: none;
          user-select: none;
        }

        .ar-expertise-tag {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          width: fit-content;
          padding: 9px 16px;
          margin-bottom: 32px;
          border: 1px solid rgba(95,180,255,.23);
          border-radius: 30px;
          background: rgba(35,90,160,.10);
          backdrop-filter: blur(12px);
          font-family: var(--font-michroma), sans-serif;
          font-size: .58rem;
          letter-spacing: .15em;
          color: #83dfff;
        }

        .ar-expertise-tag::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #45d9ff;
          box-shadow: 0 0 12px #45d9ff;
        }

        .ar-expertise-title {
          max-width: 1050px;
          margin: 0;
          font-family: var(--font-michroma), sans-serif;
          font-size: clamp(2.2rem, 5.1vw, 5.2rem);
          line-height: 1.25;
          font-weight: 400;
          letter-spacing: -.065em;
          color: #f3f7ff;
          text-wrap: balance;
        }

        .ar-expertise-description {
          max-width: 750px;
          margin: 27px 0 0;
          font-family: var(--font-michroma), sans-serif;
          font-size: clamp(.72rem, 1vw, .88rem);
          line-height: 2.1;
          letter-spacing: .015em;
          color: rgba(194,211,239,.73);
        }

        .ar-expertise-detail {
          margin-top: 35px;
          font-family: var(--font-michroma), sans-serif;
          font-size: .59rem;
          letter-spacing: .16em;
          color: rgba(105,200,255,.78);
          text-transform: uppercase;
        }

        .ar-expertise-controls {
          position: absolute;
          right: 2%;
          bottom: 30px;
          display: flex;
          gap: 15px;
          z-index: 3;
        }

        .ar-expertise-arrow {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          border: 1px solid rgba(140,185,255,.25);
          color: #dceaff;
          background: rgba(30,55,100,.18);
          backdrop-filter: blur(15px);
          cursor: pointer;
          transition: .3s ease;
        }

        .ar-expertise-arrow:hover {
          border-color: rgba(65,205,255,.8);
          background: rgba(45,130,220,.2);
          box-shadow: 0 0 25px rgba(40,155,255,.17);
          color: #63dcff;
          transform: translateY(-3px);
        }

        .ar-expertise-arrow svg {
          width: 19px;
          height: 19px;
        }

        .ar-expertise-marquee {
          position: relative;
          width: 100%;
          overflow: hidden;
          margin-top: 75px;
          padding: 25px 0;
          border-top: 1px solid rgba(120,170,255,.12);
          border-bottom: 1px solid rgba(120,170,255,.12);
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }

        .ar-expertise-track {
          display: flex;
          width: max-content;
          animation: arExpertiseMarquee 38s linear infinite;
          will-change: transform;
        }

        .ar-expertise-marquee:hover .ar-expertise-track {
          animation-play-state: paused;
        }

        .ar-expertise-marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 30px;
          padding: 0 28px;
          white-space: nowrap;
          font-family: var(--font-michroma), sans-serif;
          font-size: clamp(1.3rem, 3.2vw, 3rem);
          font-weight: 400;
          letter-spacing: -.045em;
          color: rgba(165,190,235,.16);
          transition: color .3s ease;
        }

        .ar-expertise-marquee-item:hover {
          color: rgba(105,205,255,.65);
        }

        .ar-expertise-star {
          font-size: .65em;
          color: rgba(73,190,255,.65);
          text-shadow: 0 0 15px rgba(45,155,255,.5);
        }

        @keyframes arExpertiseMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @media (max-width: 768px) {
          .ar-expertise {
            padding: 70px 5% 55px;
          }

          .ar-expertise-main {
            grid-template-columns: 43px 1fr;
            min-height: 440px;
          }

          .ar-expertise-content {
            padding: 25px 5% 95px 8%;
          }

          .ar-expertise-number {
            left: 0;
            font-size: 58vw;
          }

          .ar-expertise-tag {
            margin-bottom: 25px;
            font-size: .49rem;
          }

          .ar-expertise-title {
            font-size: clamp(2rem, 8vw, 3.5rem);
          }

          .ar-expertise-description {
            margin-top: 20px;
            font-size: .68rem;
            line-height: 1.9;
          }

          .ar-expertise-detail {
            font-size: .49rem;
            line-height: 1.9;
          }

          .ar-expertise-controls {
            right: 5%;
            bottom: 15px;
          }

          .ar-expertise-arrow {
            width: 46px;
            height: 46px;
          }

          .ar-expertise-marquee {
            margin-top: 45px;
            padding: 19px 0;
          }

          .ar-expertise-marquee-item {
            padding: 0 17px;
            gap: 19px;
            font-size: 1.45rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ar-expertise-track {
            animation: none;
          }
          .ar-expertise-content {
            animation: none;
          }
          .ar-expertise-arrow {
            transition: none;
          }
        }
      `}</style>

      <div className="ar-expertise-main">
        <div className="ar-expertise-side">
          <span>LE MIE COMPETENZE</span>
        </div>

        <div className="ar-expertise-content" key={slide.number}>
          <div className="ar-expertise-number">{slide.number}</div>
          <div className="ar-expertise-tag">{slide.category}</div>
          <h2 className="ar-expertise-title">{slide.title}</h2>
          <p className="ar-expertise-description">{slide.description}</p>
          <div className="ar-expertise-detail">{slide.detail}</div>
        </div>

        <div className="ar-expertise-controls">
          <button
            className="ar-expertise-arrow"
            onClick={previous}
            aria-label="Competenza precedente"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            className="ar-expertise-arrow"
            onClick={next}
            aria-label="Competenza successiva"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="ar-expertise-marquee">
        <div className="ar-expertise-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div className="ar-expertise-marquee-item" key={index}>
              <span>{item}</span>
              <span className="ar-expertise-star">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

const QUOTE = 'Creo siti che respirano, scorrono e raccontano storie.'

const PILLARS = [
  { title: 'Respirano', body: 'Spazi ariosi, gerarchie chiare e una tipografia che lascia parlare i contenuti.' },
  { title: 'Scorrono', body: 'Animazioni fluide che accompagnano lo sguardo, senza rallentare la navigazione.' },
  { title: 'Raccontano', body: 'Ogni sezione ha un ruolo: presenta chi sei, mostra cosa fai e invita a contattarti.' },
]

function Word({ children, progress, range }: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

export default function QuoteSection() {
  const ref = useRef<HTMLQuoteElement>(null)
  // le parole si accendono mentre si scorre
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })
  const words = QUOTE.split(' ')

  return (
    <section className="qt">
      <style>{`
        .qt {
          position: relative; padding: clamp(90px, 12vw, 170px) 6%; color: #f4f7ff;
          background: radial-gradient(ellipse at 50% 30%, rgba(0, 102, 255, .18), transparent 60%), var(--navy);
        }
        .qt blockquote {
          max-width: 1100px; margin: 0 auto; text-align: center; text-wrap: balance;
          font: 800 clamp(2.1rem, 5.6vw, 5rem)/1.08 var(--font-syne), sans-serif;
          letter-spacing: -.05em;
        }
        .qt-intro {
          max-width: 640px; margin: 32px auto 0; text-align: center;
          color: rgba(215, 228, 255, .7);
          font: 1rem/1.85 var(--font-syne), sans-serif;
        }
        .qt-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px;
          max-width: 1100px; margin: 80px auto 0;
        }
        .qt-grid div { padding-top: 24px; border-top: 1px solid rgba(80, 160, 255, .3); }
        .qt-grid h3 {
          width: fit-content; margin: 0 0 10px; color: transparent;
          font: 800 1.7rem var(--font-syne), sans-serif;
          background: linear-gradient(100deg, #32d5ff, #398cff 50%, #a276ff);
          -webkit-background-clip: text; background-clip: text;
        }
        .qt-grid p {
          margin: 0; color: rgba(215, 228, 255, .66);
          font: .9rem/1.75 var(--font-syne), sans-serif;
        }
        @media (max-width: 760px) { .qt-grid { grid-template-columns: 1fr; gap: 28px; margin-top: 56px; } }
      `}</style>

      <blockquote ref={ref}>
        {words.map((word, i) => (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          >
            {word}
          </Word>
        ))}
      </blockquote>

      <p className="qt-intro">
        Un sito non è solo una vetrina: è il primo incontro con chi ti cerca.
        Unisco design, codice e movimento per renderlo chiaro, veloce e riconoscibile.
      </p>

      <div className="qt-grid">
        {PILLARS.map((p) => (
          <div key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
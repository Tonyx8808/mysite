'use client'

import { useEffect, useRef, useState } from 'react'

const FRAME_COUNT = 176
const framePath = (i: number) =>
  `/heroimg/ezgif-frame-${String(i).padStart(3, '0')}.jpg`

// ── Singleton preload cache — sopravvive ai remount (StrictMode, navigazione) ──
const _frames: string[] = Array.from({ length: FRAME_COUNT }, (_, i) => framePath(i + 1))
const _loaded = new Set<number>()
let   _listeners: Array<(pct: number, done: boolean) => void> = []
let   _started = false
let   _done    = false

export function subscribePreload(cb: (pct: number, done: boolean) => void) {
  if (_done) { cb(1, true); return () => {} }

  _listeners.push(cb)

  if (!_started) {
    _started = true
    const CONCURRENCY = 6
    const queue = Array.from({ length: FRAME_COUNT }, (_, i) => i)
    let qIdx   = 0
    let active = 0

    const loadNext = () => {
      while (active < CONCURRENCY && qIdx < queue.length) {
        const i = queue[qIdx++]
        active++
        const img = new Image()
        img.src   = _frames[i]
        img.onload = img.onerror = () => {
          active--
          if (!_loaded.has(i)) {
            _loaded.add(i)
            const pct  = _loaded.size / FRAME_COUNT
            const done = _loaded.size === FRAME_COUNT
            _listeners.forEach(fn => fn(pct, done))
            if (done) { _done = true; _listeners = [] }
          }
          loadNext()
        }
      }
    }
    loadNext()
  }

  return () => { _listeners = _listeners.filter(fn => fn !== cb) }
}

const DIALOGUES = [
  {
    id: 'd1', show: 0.08, hide: 0.38,
    code: 'AR // WORK',
    quote: 'Il codice è architettura. Ogni riga ha un peso.',
    speaker: 'Antonio Russo — Front-End Designer',
    tag: 'Design System',
    // posizione verticale su mobile (% dall'alto del viewport sticky)
    mobileTop: '18%',
  },
  {
    id: 'd2', show: 0.35, hide: 0.65,
    code: 'AR // MOTION',
    quote: "L'interfaccia respira. L'utente sente la differenza.",
    speaker: 'Principio — Framer Motion',
    tag: 'Interaction',
    mobileTop: '18%',
  },
  {
    id: 'd3', show: 0.62, hide: 0.92,
    code: 'AR // STACK',
    quote: 'Next.js. TypeScript. Tailwind. Il minimo per fare il massimo.',
    speaker: 'Il mio stack',
    tag: 'Tech',
    mobileTop: '18%',
  },
]

export default function HeroScroll() {
  const wrapRef     = useRef<HTMLDivElement>(null)
  const imgRef      = useRef<HTMLImageElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const bigTextRef  = useRef<HTMLDivElement>(null)
  const barRef      = useRef<HTMLDivElement>(null)

  const currentFrame = useRef(0)
  const targetFrame = useRef(0)
  const tweenRef = useRef<number | null>(null)
  const rafRef       = useRef<number | null>(null)

  const wrapTopRef    = useRef(0)
  const wrapHeightRef = useRef(0)

  const [loadPct, setLoadPct]           = useState(() => _done ? 1 : _loaded.size / FRAME_COUNT)
  const [ready, setReady]               = useState(() => _done)
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set())

  useEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current
      if (!wrap) return
      let top = 0
      let el: HTMLElement | null = wrap
      while (el) { top += el.offsetTop; el = el.offsetParent as HTMLElement | null }
      wrapTopRef.current    = top
      wrapHeightRef.current = wrap.offsetHeight
    }

    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('orientationchange', () => setTimeout(measure, 300))
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('orientationchange', () => setTimeout(measure, 300))
    }
  }, [])

  useEffect(() => {
    return subscribePreload((pct, done) => {
      setLoadPct(pct)
      if (done) setReady(true)
    })
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null

        const scrollY  = window.scrollY
        const total    = wrapHeightRef.current - window.innerHeight
        const rawProg  = total <= 0 ? 0 : (scrollY - wrapTopRef.current) / total
        const prog     = Math.min(1, Math.max(0, rawProg))

        targetFrame.current = Math.min(FRAME_COUNT - 1, Math.floor(prog * FRAME_COUNT))
        if (!tweenRef.current) {
          const step = () => {
            const diff = targetFrame.current - currentFrame.current
            if (!diff || !imgRef.current) { tweenRef.current = null; return }
            currentFrame.current += Math.sign(diff) * Math.max(1, Math.round(Math.abs(diff) * 0.14))
            imgRef.current.src = _frames[currentFrame.current]
            tweenRef.current = requestAnimationFrame(step)
          }
          tweenRef.current = requestAnimationFrame(step)
        }

        if (heroTextRef.current) {
          const op = Math.max(0, 1 - prog / 0.18)
          heroTextRef.current.style.opacity   = String(op)
          heroTextRef.current.style.transform = `translateY(${(1 - op) * 16}px)`
        }

        if (bigTextRef.current) {
          const op = Math.min(1, Math.max(0, (prog - 0.22) / 0.08))
          bigTextRef.current.style.opacity   = String(op)
          bigTextRef.current.style.transform = `translateY(${(1 - op) * 14}px)`
        }

        if (barRef.current) barRef.current.style.transform = `scaleX(${prog})`
      

        const next = new Set<string>()
        DIALOGUES.forEach(d => { if (prog >= d.show && prog <= d.hide) next.add(d.id) })
        setVisibleCards(prev => prev.size === next.size && [...next].every(id => prev.has(id)) ? prev : next)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (tweenRef.current) cancelAnimationFrame(tweenRef.current)
      tweenRef.current = null
    }
  }, [])

  return (
    <div ref={wrapRef} id="home" style={{ height: 'var(--hero-scroll-height, 320vh)', position: 'relative' }}>
      <style>{`
        @media (max-width: 767px) {
          #home { --hero-scroll-height: 300vh; }
        }

        /* ── Desktop dialogue cards ── */
        .hero-card-desktop { display: none; }
        @media (min-width: 768px) {
          .hero-card-desktop { display: block !important; }
        }

        /* ── HUD labels: nascondi su mobile stretto ── */
        .hero-hud-label { display: flex; }
        @media (max-width: 480px) {
          .hero-hud-label { display: none; }
        }

        /* ── Hero title ── */
        .hero-title {
          font-size: clamp(1.8rem, 6.4vw, 6rem);
          letter-spacing: -1px;
          width: 100%;
        }
        @media (max-width: 767px) {
          .hero-title {
            font-size: clamp(1.7rem, 8.6vw, 3.6rem);
            letter-spacing: -0.5px;
          }
        }

        /* ── Big text ── */
        .hero-big-text-wrap {
          max-width: 90%;
          left: 1.5rem;
          bottom: 6rem;
        }
        .hero-big-title {
          font-size: clamp(1.8rem, 7vw, 4.5rem);
        }

        /* ── Progress bottom ── */
        .hero-progress-wrap { margin: 0 2.5rem; }
        @media (max-width: 480px) {
          .hero-progress-wrap { margin: 0 1.2rem; }
          .hero-bottom-text { font-size: 0.5rem !important; }
        }

        /* ── Hero bottom copy area ── */
        .hero-bottom-area { padding: 0 2.5rem 4.5rem; }
        @media (max-width: 480px) {
          .hero-bottom-area { padding: 0 1.2rem 3.5rem; }
        }

        /* ── Frame image ── */
        .hero-frame-img {
          object-fit: cover;
          object-position: center center;
        }
        @media (max-width: 640px) and (orientation: portrait) {
          .hero-frame-img {
            object-position: 60% center;
          }
        }

        /* ── Mobile dialogue card — una sola card visibile alla volta ── */
        /*
          Ogni card occupa la stessa posizione assoluta (top: 18%, left/right).
          Solo quella con .is-visible viene mostrata, le altre hanno opacity 0
          e pointer-events none. Non si sovrappongono perché una sola è visibile.
        */
        .hero-mobile-card {
          display: none;
          position: absolute;
          top: 18%;
          left: 1.2rem;
          right: 1.2rem;
          z-index: 20;
          pointer-events: none;
        }
        @media (max-width: 767px) {
          .hero-mobile-card { display: block; }
        }

        .hero-mobile-card-inner {
          background: linear-gradient(135deg, rgba(5,8,16,0.96), rgba(0,20,50,0.93));
          border: 1px solid rgba(0,102,255,0.35);
          padding: 0.85rem 1rem;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 380ms ease, transform 380ms ease;
        }
        .hero-mobile-card.is-visible .hero-mobile-card-inner {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* STICKY VIEWPORT */}
      <div style={{
        position: 'sticky', top: 0,
        height: '100vh', width: '100vw',
        marginLeft: 'calc(50% - 50vw)',
        overflow: 'hidden', background: '#050810',
      }}>

        {/* Frame image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={_frames[0]}
          alt="" aria-hidden
          className="hero-frame-img"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            display: 'block', pointerEvents: 'none', userSelect: 'none',
          }}
        />

        {/* Vignette */}
        <div style={{
          pointerEvents: 'none', position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(5,8,16,0.95) 0%, rgba(5,8,16,0.3) 25%, transparent 55%)',
        }} />

        {/* Fog laterali */}
        <div style={{
          pointerEvents: 'none', position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(5,8,16,0.7) 0%, transparent 20%, transparent 80%, rgba(5,8,16,0.7) 100%)',
        }} />

        {/* Hero text — fades on scroll */}
        <div ref={heroTextRef} className="hero-bottom-area" style={{
          position: 'absolute', insetInline: 0, bottom: 0, zIndex: 10,
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1.2rem',
          transition: 'opacity 60ms linear, transform 60ms linear',
        }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.7rem',
            fontFamily: 'var(--font-space-mono)', fontSize: '0.68rem',
            color: 'var(--chrome)',
            border: '1px solid rgba(0,102,255,0.35)', padding: '0.35rem 1rem',
            borderRadius: '50px', background: 'rgba(0,102,255,0.06)', letterSpacing: '0.06em',
          }}>
            <span style={{
              width: '6px', height: '6px', background: '#00FF88', borderRadius: '50%',
              boxShadow: '0 0 8px rgba(0,255,136,0.8)', display: 'inline-block',
            }} />
            Disponibile per nuovi progetti
          </div>

          <h1 className="hero-title" style={{
            fontFamily: 'var(--font-syne)', fontWeight: 800,
            lineHeight: 0.92,
            color: 'var(--white)',
            textShadow: '0 2px 32px rgba(0,0,0,0.95)', margin: 0,
            maxWidth: '100%', overflow: 'hidden',
          }}>
            ANTONIO<br />
            <span style={{
              background: 'linear-gradient(135deg, #0066FF 0%, #00A3FF 60%, #00FF88 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>RUSSO</span>
          </h1>

          <p style={{
            fontFamily: 'var(--font-space-mono)', fontSize: 'clamp(0.6rem, 1.5vw, 0.7rem)',
            textTransform: 'uppercase', letterSpacing: '0.18em', lineHeight: 1.75,
            color: 'var(--chrome-dark)', maxWidth: '42ch',
          }}>
            Front-End Designer & Developer.<br />Siti e interfacce che si muovono con te.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <a href="/contatti" className="btn">Parliamo del tuo progetto</a>
            <a href="#about" className="btn">Scopri chi sono</a>
          </div>
        </div>

        {/* Big text — appare a metà scroll */}
        <div ref={bigTextRef} className="hero-big-text-wrap" style={{
          pointerEvents: 'none',
          position: 'absolute', bottom: '5rem', zIndex: 10,
          display: 'flex', flexDirection: 'column', gap: '1rem',
          opacity: 0,
          transition: 'opacity 60ms linear, transform 60ms linear',
        }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
            fontFamily: 'var(--font-space-mono)', fontSize: '0.62rem',
            textTransform: 'uppercase', letterSpacing: '0.3em', color: '#0066FF',
          }}>
            <span style={{ display: 'inline-block', width: '6px', height: '6px', background: '#0066FF', boxShadow: '0 0 8px rgba(0,102,255,0.9)' }} />
            Experience — Active
          </span>
          <h2 className="hero-big-title" style={{
            fontFamily: 'var(--font-syne)', fontWeight: 800,
            textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-1.5px',
            color: 'var(--white)', textShadow: '0 2px 32px rgba(0,0,0,0.95)', margin: 0,
          }}>
            Il Design<br />che{' '}
            <span style={{
              background: 'linear-gradient(135deg, #0066FF, #00A3FF)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Respira</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-space-mono)', fontSize: '0.62rem',
            textTransform: 'uppercase', letterSpacing: '0.22em',
            color: 'var(--muted)', maxWidth: '34ch',
          }}>
            Next.js · TypeScript · Tailwind · Framer Motion
          </p>
        </div>

        {/* Progress bar */}
        <div style={{ pointerEvents: 'none', position: 'absolute', insetInline: 0, bottom: 0, zIndex: 10 }}>
          <div className="hero-progress-wrap" style={{ marginBottom: '0.75rem', height: '1px', background: 'rgba(255,255,255,0.06)' }}>
            <div ref={barRef} style={{
              height: '100%', transformOrigin: 'left', transform: 'scaleX(0)',
              transition: 'transform 60ms linear',
              background: 'linear-gradient(90deg, #0066FF, #00A3FF)',
              boxShadow: '0 0 8px 1px rgba(0,102,255,0.6)',
            }} />
          </div>
          
        </div>

        {/* ── Dialogue cards — DESKTOP only ── */}
        {DIALOGUES.map((d, i) => {
          const vis = visibleCards.has(d.id)
          const pos: React.CSSProperties =
            i === 0 ? { top: '22%', right: '2.5rem' } :
            i === 1 ? { top: '50%', right: '2.5rem' } :
                      { bottom: '6rem', right: '2.5rem' }
          return (
            <div
              key={d.id}
              className="hero-card-desktop"
              style={{
                position: 'absolute', ...pos, zIndex: 20,
                width: '400px', maxWidth: '42vw',
                transition: 'opacity 500ms ease, transform 500ms ease',
                opacity: vis ? 1 : 0,
                transform: i === 1
                  ? (vis ? 'translateY(-50%)' : 'translateY(calc(-50% + 20px))')
                  : (vis ? 'translateY(0)' : 'translateY(20px)'),
              }}
            >
              <div style={{
                background: 'rgba(6,12,30,.55)', backdropFilter: 'blur(18px)', borderRadius: 20,
                border: '1px solid rgba(0,102,255,0.35)',
                boxShadow: '0 0 32px -8px rgba(0,102,255,0.35), 0 8px 40px rgba(0,0,0,0.7)',
                padding: '1.25rem 1.5rem',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  borderBottom: '1px solid rgba(0,102,255,0.2)',
                  paddingBottom: '0.75rem', marginBottom: '0.75rem',
                }}>
                  <span style={{ fontFamily: 'var(--font-space-mono)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.28em', color: '#0066FF' }}>{d.code}</span>
                  <span style={{ marginLeft: 'auto', width: '6px', height: '6px', background: '#0066FF', boxShadow: '0 0 6px rgba(0,102,255,0.9)', display: 'inline-block' }} />
                </div>
                <blockquote style={{
                  margin: 0, fontFamily: 'var(--font-syne)', fontSize: '1rem',
                  fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.3,
                  color: 'var(--white)', textShadow: '0 1px 4px rgba(0,0,0,0.8)',
                }}>&ldquo;{d.quote}&rdquo;</blockquote>
                <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-space-mono)', fontSize: '0.65rem', color: 'var(--chrome)' }}>{d.speaker}</span>
                  <span style={{
                    fontFamily: 'var(--font-space-mono)', fontSize: '0.58rem',
                    textTransform: 'uppercase', letterSpacing: '0.22em', color: '#00A3FF',
                    background: 'rgba(0,102,255,0.1)', border: '1px solid rgba(0,102,255,0.25)',
                    padding: '2px 8px',
                  }}>{d.tag}</span>
                </div>
              </div>
            </div>
          )
        })}

        {/* ── Dialogue cards — MOBILE only ──
            Una card alla volta, stessa posizione assoluta (top: 18%).
            La visibilità è gestita dalla classe .is-visible, non dal DOM.
            Così non c'è mai sovrapposizione e non servono z-index acrobatici. */}
        {DIALOGUES.map((d) => {
          const vis = visibleCards.has(d.id)
          return (
            <div
              key={`mob-${d.id}`}
              className={`hero-mobile-card${vis ? ' is-visible' : ''}`}
              aria-hidden
            >
              <div className="hero-mobile-card-inner">
                {/* Header: code + tag */}
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(0,102,255,0.18)',
                  paddingBottom: '0.5rem', marginBottom: '0.6rem',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-space-mono)', fontSize: '0.55rem',
                    textTransform: 'uppercase', letterSpacing: '0.3em', color: '#0066FF',
                  }}>{d.code}</span>
                  <span style={{
                    fontFamily: 'var(--font-space-mono)', fontSize: '0.52rem',
                    textTransform: 'uppercase', letterSpacing: '0.18em', color: '#00A3FF',
                    background: 'rgba(0,102,255,0.1)', border: '1px solid rgba(0,102,255,0.25)',
                    padding: '2px 8px',
                  }}>{d.tag}</span>
                </div>

                {/* Quote */}
                <p style={{
                  margin: 0,
                  fontFamily: 'var(--font-syne)', fontSize: 'clamp(0.85rem, 3.8vw, 1.05rem)',
                  fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.25,
                  color: 'var(--white)',
                }}>{d.quote}</p>

                {/* Speaker */}
                <p style={{
                  margin: '0.55rem 0 0',
                  fontFamily: 'var(--font-space-mono)', fontSize: '0.55rem',
                  letterSpacing: '0.12em', color: 'var(--chrome)',
                }}>{d.speaker}</p>
              </div>
            </div>
          )
        })}

      {/* Loading overlay */}
{/* Loading overlay */}
<div style={{
  position: 'absolute', inset: 0, zIndex: 50,
  display: 'flex', flexDirection: 'column',
  alignItems: 'center', justifyContent: 'center',
  gap: '1.5rem', background: '#050810',
  opacity: ready ? 0 : 1,
  pointerEvents: ready ? 'none' : 'all',
  transition: 'opacity 0.8s ease',
}}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.7rem',
              fontFamily: 'var(--font-space-mono)', fontSize: '0.68rem',
              color: 'var(--chrome)', border: '1px solid rgba(0,102,255,0.35)',
              padding: '0.35rem 1rem', borderRadius: '50px',
              background: 'rgba(0,102,255,0.06)', letterSpacing: '0.06em',
            }}>
              <span style={{ width: '6px', height: '6px', background: '#0066FF', borderRadius: '50%', boxShadow: '0 0 8px rgba(0,102,255,0.9)', display: 'inline-block' }} />
              AR // PORTFOLIO INIT
            </div>
            <div style={{ width: '18rem', maxWidth: '80vw', height: '1px', background: 'rgba(255,255,255,0.06)' }}>
              <div style={{
                height: '100%', width: `${Math.round(loadPct * 100)}%`,
                transition: 'width 120ms ease-out',
                background: 'linear-gradient(90deg, #0066FF, #00A3FF)',
                boxShadow: '0 0 8px rgba(0,102,255,0.7)',
              }} />
            </div>
            <p style={{
              fontFamily: 'var(--font-space-mono)', fontSize: '0.62rem',
              textTransform: 'uppercase', letterSpacing: '0.28em', color: 'var(--muted)',
            }}>
              Loading Experience · {Math.round(loadPct * 100)}%
            </p>
          </div>
        
      </div>
    </div>
  )
}


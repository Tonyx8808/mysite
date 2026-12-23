'use client'

import { useEffect, useRef, useState } from 'react'
import { subscribePreload } from './HeroSection'

const PHOTO = '/foto.png'
const MIN_TIME = 3200

type Dot = { x: number; y: number; tx: number; ty: number; delay: number; color: string; phase: number }

const shade = (l: number) =>
  l < 0.22 ? '#1c3f8f' : l < 0.45 ? '#2f74ff' : l < 0.65 ? '#32c8ff' : l < 0.82 ? '#b9e4ff' : '#ffffff'

export default function Loader({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [pct, setPct] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [removed, setRemoved] = useState(false)

  // A ogni caricamento la pagina riparte dall'inizio.
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])


  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const w = window.innerWidth
    const h = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let dots: Dot[] = []
    let size = 2
    let real = 0
    let raf = 0
    let exitAt = 0
    const start = performance.now()
    const unsubscribe = subscribePreload((p) => { real = p })

    // il ritratto viene campionato in punti
    const img = new Image()
    img.onload = () => {
      const cols = w < 600 ? 90 : 130
      const rows = Math.round((cols * img.height) / img.width)
      const off = document.createElement('canvas')
      off.width = cols
      off.height = rows
      const o = off.getContext('2d', { willReadFrequently: true })
      if (!o) return
      o.drawImage(img, 0, 0, cols, rows)
      const data = o.getImageData(0, 0, cols, rows).data

      const boxH = Math.min(h * 0.66, (w * 0.95 * rows) / cols)
      const cell = boxH / rows
      const left = (w - cell * cols) / 2
      const top = h * 0.43 - boxH / 2
      size = Math.max(1.2, cell * 0.72)

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4
          if (data[i + 3] < 130) continue
          const lum = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255
          const angle = Math.random() * Math.PI * 2
          const far = Math.max(w, h) * (0.35 + Math.random() * 0.6)
          const tx = left + x * cell
          const ty = top + y * cell
          dots.push({
            tx, ty,
            x: still ? tx : w / 2 + Math.cos(angle) * far,
            y: still ? ty : h / 2 + Math.sin(angle) * far,
            delay: (y / rows) * 0.3 + Math.random() * 0.15,
            color: lum > 0.4 && Math.random() < 0.05 ? '#a276ff' : shade(lum),
            phase: Math.random() * 6.28,
          })
        }
      }
    }
    img.src = PHOTO

    let shown = -1
    const tick = (now: number) => {
      const elapsed = now - start
      const value = elapsed > 15000 ? 1 : Math.min(real, elapsed / MIN_TIME)
      const next = Math.floor(value * 100)
      if (next !== shown) { shown = next; setPct(next) }

      if (!exitAt && value >= 1 && elapsed > MIN_TIME + 500) {
        exitAt = now
        setLeaving(true)
        onDone()
      }
      const exit = exitAt ? Math.min(1, (now - exitAt) / 1100) : 0

      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        const t = Math.min(1, Math.max(0, (value - d.delay) / 0.55))
        const e = 1 - Math.pow(1 - t, 3)
        const wave = still ? 0 : Math.sin(now / 600 + d.phase) * 0.7
        let x = d.x + (d.tx - d.x) * e + wave
        let y = d.y + (d.ty - d.y) * e
        if (exit && !still) {
          const boost = exit * exit * (2 + d.phase)
          x += (x - w / 2) * boost
          y += (y - h * 0.43) * boost
        }
        ctx.globalAlpha = (0.2 + 0.8 * e) * (1 - exit)
        ctx.fillStyle = d.color
        ctx.fillRect(x, y, size, size)
      }

      if (exit >= 1) setRemoved(true)
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      img.onload = null
      dots = []
      unsubscribe()
    }
  }, [onDone])

  if (removed) return null

  return (
    <div className={`ld ${leaving ? 'out' : ''}`} role="status" aria-label={`Caricamento ${pct}%`}>
      <style>{`
        .ld { position: fixed; inset: 0; z-index: 9998; }
        .ld.out { pointer-events: none; }
        .ld-bg {
          position: absolute; inset: 0; transition: opacity 1s ease;
          background: radial-gradient(ellipse 60% 55% at 50% 42%, #0c2054, #030817 70%, #01030a);
        }
        .ld.out .ld-bg, .ld.out .ld-ui { opacity: 0; }
        .ld canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
        .ld-ui {
          position: absolute; left: 0; right: 0; bottom: 8vh; text-align: center;
          transition: opacity .4s ease;
        }
        .ld-name { font-size: clamp(.9rem, 2.4vw, 1.5rem); letter-spacing: .5em; text-indent: .5em; color: #fff; text-shadow: 0 0 24px rgba(50, 213, 255, .7); }
        .ld-role { margin-top: 12px; font-size: .55rem; letter-spacing: .34em; color: rgba(190, 215, 255, .6); }
        .ld-line { width: min(360px, 70vw); height: 1px; margin: 26px auto 12px; background: rgba(120, 180, 255, .18); }
        .ld-line i { display: block; height: 100%; background: linear-gradient(90deg, transparent, #32d5ff, #a276ff); box-shadow: 0 0 16px #32d5ff; }
        .ld-pct { font-size: .65rem; letter-spacing: .25em; color: #45d9ff; }
      `}</style>

      <div className="ld-bg" />
      <canvas ref={canvasRef} />
      <div className="ld-ui">
        <div className="ld-name">ANTONIO RUSSO</div>
        <div className="ld-role">FRONT-END DESIGNER &amp; DEVELOPER</div>
        <div className="ld-line"><i style={{ width: `${pct}%` }} /></div>
        <div className="ld-pct">{pct}%</div>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

type Category = 'FRONTEND' | 'BACKEND' | 'STRUMENTI'

interface Skill {
  label: string
  icon: string
  category: Category
  desc: string
  tag: string
  features: {
    title: string
    body: string
  }[]
}

const SKILLS: Skill[] = [
  // FRONTEND
  {
    label: 'HTML5',
    icon: 'html.png',
    category: 'FRONTEND',
    tag: 'Fondamenta',
    desc: 'Architettura semantica avanzata, accessibilità WCAG 2.1, microdata e structured data. Ogni DOM è costruito per essere leggibile da screen reader e crawler allo stesso modo.',
    features: [
      { title: 'Semantica & a11y', body: 'Struttura DOM pensata per screen reader, crawler e performance.' },
      { title: 'Structured data', body: 'Microdata e JSON-LD per massimizzare la visibilità nei risultati di ricerca.' },
    ],
  },
  {
    label: 'CSS3',
    icon: 'css3.png',
    category: 'FRONTEND',
    tag: 'Stile',
    desc: 'Container queries, cascade layers, animazioni GPU-accelerate e sistemi di design token. CSS che scala senza specificity wars e si legge come prosa.',
    features: [
      { title: 'Container queries', body: 'Layout adattivi basati sul contenitore, non sul viewport.' },
      { title: 'Design token', body: 'Sistemi di variabili custom per temi coerenti e scalabili.' },
    ],
  },
  {
    label: 'JavaScript',
    icon: 'javascript.png',
    category: 'FRONTEND',
    tag: 'Core',
    desc: 'ES2024, pattern funzionali, Web APIs native e ottimizzazione delle performance. Nessuna dipendenza aggiunta se il browser lo fa già.',
    features: [
      { title: 'ES2024+', body: 'Pattern funzionali moderni e Web APIs native senza dipendenze extra.' },
      { title: 'Performance', body: 'Event loop, lazy loading e ottimizzazione del runtime browser.' },
    ],
  },
  {
    label: 'TypeScript',
    icon: 'typescript.png',
    category: 'FRONTEND',
    tag: 'Type Safety',
    desc: 'Generics avanzati, utility types, discriminated unions e strict mode sempre attivo. Il tipo è documentazione: se compila, è corretto.',
    features: [
      { title: 'Strict mode', body: 'Zero any: ogni valore ha un tipo esplicito e verificato.' },
      { title: 'Generics avanzati', body: 'Utility types e discriminated unions per API robuste e auto-documentate.' },
    ],
  },
  {
    label: 'React',
    icon: 'react.png',
    category: 'FRONTEND',
    tag: 'UI Framework',
    desc: 'Architetture component-driven con hooks custom, Suspense, Server Components e pattern di composizione. Next.js App Router è il mio ambiente naturale.',
    features: [
      { title: 'Server Components', body: 'Rendering ibrido con Next.js App Router per performance ottimali.' },
      { title: 'Hooks custom', body: 'Logica riutilizzabile estratta in hook testabili e componibili.' },
    ],
  },
  {
    label: 'Tailwind',
    icon: 'tailwindcss.png',
    category: 'FRONTEND',
    tag: 'Utility CSS',
    desc: 'Design systems scalabili con token custom, varianti responsive e temi dinamici. Productivity x3 senza sacrificare la precisione pixel-perfect.',
    features: [
      { title: 'Utility-first', body: 'Nessun CSS custom: tutto inline, leggibile e predicibile.' },
      { title: 'Temi dinamici', body: 'Token custom e dark mode senza una riga di override.' },
    ],
  },
  {
    label: 'GSAP',
    icon: 'gsap.png',
    category: 'FRONTEND',
    tag: 'Animazione',
    desc: 'ScrollTrigger per storytelling on-scroll, timeline orchestrate e morphing SVG. Le animazioni che creo comunicano gerarchia, non distrazione.',
    features: [
      { title: 'ScrollTrigger', body: 'Narrazioni on-scroll sincronizzate con la posizione del viewport.' },
      { title: 'Timeline orchestrate', body: 'Sequenze complesse controllate al millisecondo, mai una jank.' },
    ],
  },

  // BACKEND
  {
    label: 'Node.js',
    icon: 'nodejs.png',
    category: 'BACKEND',
    tag: 'Runtime',
    desc: 'API REST e GraphQL con Express/Fastify, middleware pipeline, streaming e worker threads. Architetture event-driven che non bloccano mai il thread principale.',
    features: [
      { title: 'Event-driven', body: 'Architetture non bloccanti con worker threads e streaming.' },
      { title: 'API REST & GraphQL', body: 'Endpoint robusti con Express/Fastify e middleware pipeline.' },
    ],
  },
  {
    label: 'MongoDB',
    icon: 'mongodb.png',
    category: 'BACKEND',
    tag: 'Database NoSQL',
    desc: 'Modellazione document-oriented, aggregation pipeline complesse e indici geospaziali. Mongoose come ODM con validazione schema rigorosa.',
    features: [
      { title: 'Aggregation pipeline', body: 'Query complesse e trasformazioni dati direttamente nel database.' },
      { title: 'Schema rigorosi', body: 'Mongoose con validazione forte per dati sempre consistenti.' },
    ],
  },
  {
    label: 'MySQL',
    icon: 'mysql.png',
    category: 'BACKEND',
    tag: 'Database SQL',
    desc: 'Database relazionale per gestire e organizzare dati in modo strutturato, sicuro ed efficiente.',
    features: [
      { title: 'Database relazionali', body: 'Organizzazione dei dati attraverso tabelle e relazioni.' },
      { title: 'Query SQL', body: 'Interrogazione, inserimento e gestione dei dati.' },
    ],
  },
  {
    label: 'Redux',
    icon: 'redux.png',
    category: 'BACKEND',
    tag: 'State Management',
    desc: 'Redux Toolkit per state management prevedibile, RTK Query per data fetching e caching intelligente. Pattern slice-based che si leggono da soli.',
    features: [
      { title: 'Redux Toolkit', body: 'State management prevedibile con slice-based pattern leggibili.' },
      { title: 'RTK Query', body: 'Data fetching e caching intelligente senza boilerplate.' },
    ],
  },

  // STRUMENTI
  {
    label: 'Git',
    icon: 'git.png',
    category: 'STRUMENTI',
    tag: 'Version Control',
    desc: 'Conventional commits, git flow, rebase interattivo e hook pre-commit. Una storia git pulita è rispetto per il team che leggerà il codice dopo di te.',
    features: [
      { title: 'Conventional commits', body: 'Storia git leggibile come un changelog automatico.' },
      { title: 'Rebase interattivo', body: 'Cronologia pulita e PR facili da revisionare.' },
    ],
  },
  {
    label: 'GitHub',
    icon: 'github.png',
    category: 'STRUMENTI',
    tag: 'Collaboration',
    desc: 'Actions per CI/CD automatizzate, code review strutturate e gestione issue strategica.',
    features: [
      { title: 'GitHub Actions', body: 'CI/CD automatizzata: test, build e deploy ad ogni push.' },
      { title: 'Code review', body: 'Review strutturate e gestione issue per team asincroni.' },
    ],
  },
  {
    label: 'VS Code',
    icon: 'vscode.png',
    category: 'STRUMENTI',
    tag: 'Editor',
    desc: "L'editor scompare, resta solo il problema. Multi-cursor, debugging integrato, snippet custom e workspace settings sincronizzati.",
    features: [
      { title: 'Multi-cursor', body: "Editing parallelo su decine di righe: l'editor lavora con te." },
      { title: 'Debug integrato', body: "Breakpoint, watch e call stack senza uscire dall'editor." },
    ],
  },
  {
    label: 'Vercel',
    icon: 'vercel.png',
    category: 'STRUMENTI',
    tag: 'Deploy',
    desc: 'Edge network globale, preview deployments per ogni PR e Analytics real-time. Push e in 30 secondi è live.',
    features: [
      { title: 'Preview deployments', body: 'Ogni PR ha il suo URL di anteprima: review senza ambiente locale.' },
      { title: 'Edge network', body: 'Distribuzione globale con latenza minima su ogni continente.' },
    ],
  },
  {
    label: 'npm',
    icon: 'npm.png',
    category: 'STRUMENTI',
    tag: 'Package Manager',
    desc: 'Gestione dipendenze con lockfile rigorosi, scripts personalizzati e workspace monorepo. Zero dipendenze superflue.',
    features: [
      { title: 'Lockfile rigorosi', body: 'Dipendenze deterministiche: stesso risultato su ogni macchina.' },
      { title: 'Monorepo workspace', body: 'Gestione multi-package con scripts condivisi e zero duplicati.' },
    ],
  },
  {
    label: 'SEO',
    icon: 'seo.png',
    category: 'STRUMENTI',
    tag: 'Visibilità',
    desc: 'Core Web Vitals, structured data, sitemap dinamiche e meta ottimizzati. Il codice migliore è inutile se Google non riesce a indicizzarlo.',
    features: [
      { title: 'Core Web Vitals', body: 'LCP, CLS e FID ottimizzati per ranking e UX di qualità.' },
      { title: 'Sitemap dinamiche', body: 'Indicizzazione automatica di ogni pagina con meta e canonical.' },
    ],
  },
]

const CATEGORIES: Category[] = [
  'FRONTEND',
  'BACKEND',
  'STRUMENTI',
]

const CENTER_ICON: Record<Category, string> = {
  FRONTEND: '/icon/frontend.png',
  BACKEND: '/icon/backend.png',
  STRUMENTI: '/icon/services.png',
}

const ORBIT_RADIUS = 210
const CENTER_X = 300
const CENTER_Y = 300
const AUTO_INTERVAL = 4500

function getPositioned(skills: Skill[]) {
  return skills.map((skill, index) => {
    const angle =
      ((index / skills.length) * 360 - 90) * (Math.PI / 180)

    return {
      ...skill,
      x: CENTER_X + ORBIT_RADIUS * Math.cos(angle),
      y: CENTER_Y + ORBIT_RADIUS * Math.sin(angle),
    }
  })
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] =
    useState<Category>('FRONTEND')

  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const visibleSkills = useMemo(
    () => SKILLS.filter(skill => skill.category === activeCategory),
    [activeCategory]
  )

  const positioned = useMemo(
    () => getPositioned(visibleSkills),
    [visibleSkills]
  )

  const activeSkill = visibleSkills[activeIndex] ?? visibleSkills[0]

  // Rilevamento preferenza animazioni ridotte
  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const updateMotion = () => {
      setReducedMotion(media.matches)
    }

    updateMotion()
    media.addEventListener('change', updateMotion)

    return () => {
      media.removeEventListener('change', updateMotion)
    }
  }, [])

  // Rotazione automatica con cleanup
  useEffect(() => {
    if (
      isPaused ||
      reducedMotion ||
      visibleSkills.length < 2
    ) {
      return
    }

    const timer = window.setInterval(() => {
      setActiveIndex(current => (
        current + 1
      ) % visibleSkills.length)
    }, AUTO_INTERVAL)

    return () => window.clearInterval(timer)
  }, [
    activeCategory,
    isPaused,
    reducedMotion,
    visibleSkills.length,
  ])

  const changeCategory = (category: Category) => {
    setActiveCategory(category)
    setActiveIndex(0)
    setIsPaused(false)
  }

  const selectSkill = (index: number) => {
    setActiveIndex(index)
  }

  return (
    <section id="skills" className="sk-section">

      <style>{`
        .sk-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(90px, 10vw, 140px) 7%;
          background: var(--navy-light, #080d19);
        }

        .sk-section::before {
          content: '';
          position: absolute;
          z-index: -1;
          width: 650px;
          height: 650px;
          top: 5%;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(0,102,255,.09),
            rgba(0,102,255,.025) 45%,
            transparent 70%
          );
          filter: blur(55px);
          pointer-events: none;
        }

        .sk-container {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
        }

        .sk-main-grid {
          display: grid;
          grid-template-columns: minmax(0,.85fr) minmax(0,1.15fr);
          gap: clamp(2rem,5vw,5rem);
          align-items: center;
        }

        .sk-left {
          min-width: 0;
        }

        .sk-heading {
          margin: 0 0 1rem;
          color: rgba(255,255,255,.94);
          font-family: var(--font-syne,'Syne',sans-serif);
          font-size: clamp(2.2rem,4vw,3.5rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -1.8px;
        }

        .sk-heading span {
          background: linear-gradient(
            125deg,
            #0066FF 0%,
            #00A3FF 50%,
            #00D4FF 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .sk-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 1.5rem;
          color: rgba(255,255,255,.38);
          font-family: var(--font-space-mono,'Space Mono',monospace);
          font-size: .65rem;
          letter-spacing: .22em;
          text-transform: uppercase;
        }

        .sk-eyebrow::before {
          content: '';
          width: 28px;
          height: 1px;
          background: #0066FF;
          box-shadow: 0 0 10px rgba(0,102,255,.7);
        }

        .sk-intro {
          max-width: 420px;
          margin: 0;
          color: var(--chrome-dark,#a5b0c5);
          font-family: var(--font-space-mono,'Space Mono',monospace);
          font-size: .7rem;
          line-height: 1.9;
        }

        .sk-category-list {
          display: flex;
          flex-wrap: wrap;
          gap: .65rem;
          margin: 2rem 0;
        }

        .sk-pill {
          padding: .7rem 1.1rem;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 999px;
          background: rgba(255,255,255,.025);
          color: rgba(255,255,255,.48);
          font-family: var(--font-space-mono,'Space Mono',monospace);
          font-size: .6rem;
          letter-spacing: .12em;
          cursor: pointer;
          transition:
            background .25s ease,
            border-color .25s ease,
            color .25s ease,
            box-shadow .25s ease;
        }

        .sk-pill:hover,
        .sk-pill.active {
          color: #fff;
          border-color: rgba(45,143,255,.65);
          background: rgba(0,102,255,.12);
          box-shadow: 0 0 22px rgba(0,102,255,.1);
        }

        .sk-pill:focus-visible,
        .sk-node:focus-visible,
        .sk-contact-link:focus-visible,
        .sk-project-link:focus-visible {
          outline: 2px solid #36c8f4;
          outline-offset: 5px;
        }

        .sk-detail-card {
          position: relative;
          min-height: 220px;
          padding: clamp(1.3rem,3vw,2rem);
          overflow: hidden;
          border: 1px solid rgba(45,143,255,.2);
          border-radius: 20px;
          background: linear-gradient(
            145deg,
            rgba(255,255,255,.055),
            rgba(255,255,255,.015)
          );
          box-shadow:
            0 20px 60px rgba(0,0,0,.2),
            inset 0 1px 0 rgba(255,255,255,.06);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .sk-detail-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 12%;
          right: 12%;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(45,143,255,.7),
            transparent
          );
        }

        .sk-detail-content {
          animation: sk-content-in .35s ease both;
        }

        @keyframes sk-content-in {
          from {
            opacity: 0;
            transform: translateY(9px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .sk-tag {
          display: inline-flex;
          padding: .35rem .8rem;
          border: 1px solid rgba(45,143,255,.25);
          border-radius: 999px;
          background: rgba(0,102,255,.08);
          color: #69b5ff;
          font-family: var(--font-space-mono,'Space Mono',monospace);
          font-size: .58rem;
          letter-spacing: .12em;
        }

        .sk-skill-title {
          margin: 1rem 0 .8rem;
          color: #fff;
          font-family: var(--font-syne,'Syne',sans-serif);
          font-size: 1.6rem;
          font-weight: 800;
          letter-spacing: -.5px;
        }

        .sk-description {
          margin: 0;
          color: var(--chrome-dark,#a5b0c5);
          font-family: var(--font-dm-sans,'DM Sans',sans-serif);
          font-size: .84rem;
          line-height: 1.85;
        }

        .sk-panel {
          position: relative;
          min-width: 0;
          padding: clamp(1.2rem,3vw,2rem);
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 28px;
          background: linear-gradient(
            145deg,
            rgba(20,30,51,.88),
            rgba(8,14,27,.95)
          );
          box-shadow:
            0 30px 90px rgba(0,0,0,.3),
            inset 0 1px 0 rgba(255,255,255,.06);
        }

        .sk-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .sk-panel-title {
          color: #fff;
          font-family: var(--font-syne,'Syne',sans-serif);
          font-size: 1.1rem;
          font-weight: 700;
        }

        .sk-status {
          display: inline-flex;
          align-items: center;
          gap: .5rem;
          color: rgba(255,255,255,.45);
          font-family: var(--font-space-mono,'Space Mono',monospace);
          font-size: .55rem;
          letter-spacing: .1em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .sk-live-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #36c8f4;
          box-shadow: 0 0 10px #36c8f4;
        }

        .sk-orbit {
          position: relative;
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
          aspect-ratio: 1;
          touch-action: manipulation;
        }

        .sk-orbit-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }

        .sk-node {
          position: absolute;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 9px;
          padding: 0;
          border: 0;
          background: transparent;
          transform: translate(-50%,-50%);
          cursor: pointer;
          color: inherit;
          -webkit-tap-highlight-color: transparent;
        }

        .sk-node-box {
          display: flex;
          align-items: center;
          justify-content: center;
          width: clamp(48px,8vw,66px);
          height: clamp(48px,8vw,66px);
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 18px;
          background: linear-gradient(
            145deg,
            rgba(30,44,70,.98),
            rgba(12,20,36,.98)
          );
          box-shadow:
            0 12px 28px rgba(0,0,0,.3),
            inset 0 1px 0 rgba(255,255,255,.06);
          transition:
            transform .3s ease,
            border-color .3s ease,
            box-shadow .3s ease,
            background .3s ease;
        }

        .sk-node-box img {
          width: 32px;
          height: 32px;
          object-fit: contain;
          transition: transform .3s ease;
        }

        .sk-node:hover .sk-node-box,
        .sk-node:focus-visible .sk-node-box,
        .sk-node.active-node .sk-node-box {
          transform: translateY(-5px) scale(1.1);
          border-color: rgba(45,143,255,.85);
          background: linear-gradient(
            145deg,
            rgba(35,58,91,.98),
            rgba(13,28,51,.98)
          );
          box-shadow:
            0 0 25px rgba(45,143,255,.22),
            0 15px 35px rgba(0,0,0,.4);
        }

        .sk-node.active-node img {
          transform: scale(1.08);
        }

        .sk-node-label {
          max-width: 95px;
          overflow: hidden;
          color: rgba(255,255,255,.45);
          font-family: var(--font-space-mono,'Space Mono',monospace);
          font-size: .52rem;
          letter-spacing: .025em;
          text-align: center;
          text-overflow: ellipsis;
          white-space: nowrap;
          transition: color .25s ease;
        }

        .sk-node.active-node .sk-node-label,
        .sk-node:hover .sk-node-label,
        .sk-node:focus-visible .sk-node-label {
          color: #fff;
        }

        .sk-center {
          position: absolute;
          top: 50%;
          left: 50%;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 88px;
          height: 88px;
          border: 1px solid rgba(45,143,255,.65);
          border-radius: 25px;
          background: linear-gradient(
            145deg,
            rgba(26,42,69,.98),
            rgba(8,17,33,.98)
          );
          box-shadow:
            0 0 35px rgba(0,102,255,.18),
            inset 0 1px 0 rgba(255,255,255,.1);
          transform: translate(-50%,-50%) rotate(45deg);
        }

        .sk-center img {
          width: 42px;
          height: 42px;
          object-fit: contain;
          transform: rotate(-45deg);
          filter: drop-shadow(0 0 10px rgba(45,143,255,.35));
        }

        .sk-ring {
          position: absolute;
          inset: -14px;
          border: 1px dashed rgba(45,143,255,.25);
          border-radius: 30px;
          animation: sk-ring-spin 25s linear infinite;
          pointer-events: none;
        }

        @keyframes sk-ring-spin {
          to {
            transform: rotate(360deg);
          }
        }

        .sk-features {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 1.2rem;
          margin-top: 1.4rem;
          padding-top: 1.4rem;
          border-top: 1px solid rgba(255,255,255,.08);
        }

        .sk-feature-title {
          margin: 0 0 .4rem;
          color: #fff;
          font-family: var(--font-syne,'Syne',sans-serif);
          font-size: .88rem;
          font-weight: 700;
        }

        .sk-feature-body {
          margin: 0;
          color: rgba(255,255,255,.48);
          font-family: var(--font-dm-sans,'DM Sans',sans-serif);
          font-size: .75rem;
          line-height: 1.7;
        }

        .sk-contact-link {
          display: inline-flex;
          align-items: center;
          gap: .6rem;
          margin-top: 1.5rem;
          padding: .8rem 1.5rem;
          border-radius: 999px;
          background: linear-gradient(110deg,#0066FF,#00A3FF);
          box-shadow: 0 8px 28px rgba(0,102,255,.2);
          color: #fff;
          font-family: var(--font-space-mono,'Space Mono',monospace);
          font-size: .68rem;
          text-decoration: none;
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .sk-contact-link:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(0,102,255,.35);
        }

        .sk-project-link {
          display: inline-flex;
          align-items: center;
          gap: .5rem;
          margin-top: 1.2rem;
          color: rgba(255,255,255,.48);
          font-family: var(--font-space-mono,'Space Mono',monospace);
          font-size: .65rem;
          text-decoration: none;
          transition: color .2s ease;
        }

        .sk-project-link:hover {
          color: #55aaff;
        }

        @media (max-width: 1000px) {
          .sk-main-grid {
            grid-template-columns: 1fr;
          }

          .sk-left {
            max-width: 700px;
          }

          .sk-panel {
            max-width: 720px;
            width: 100%;
            margin: 0 auto;
          }
        }

        @media (max-width: 600px) {
          .sk-section {
            padding: 90px 5%;
          }

          .sk-panel {
            padding: 1rem;
            border-radius: 20px;
          }

          .sk-orbit {
            max-width: 440px;
          }

          .sk-center {
            width: 65px;
            height: 65px;
            border-radius: 19px;
          }

          .sk-center img {
            width: 32px;
            height: 32px;
          }

          .sk-node-box {
            width: 45px;
            height: 45px;
            border-radius: 13px;
          }

          .sk-node-box img {
            width: 25px;
            height: 25px;
          }

          .sk-node-label {
            max-width: 75px;
            font-size: .45rem;
          }

          .sk-features {
            gap: .9rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sk-section *,
          .sk-section *::before,
          .sk-section *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="sk-container">
        <div className="sk-main-grid">

          {/* COLONNA SINISTRA */}

          <div className="sk-left">
            <div className="sk-eyebrow">
              Technology stack & expertise
            </div>

            <h2 className="sk-heading">
              Tecnologie
              <br />
              <span>e competenze.</span>
            </h2>

            <p className="sk-intro">
              Gli strumenti e le tecnologie che utilizzo per progettare,
              sviluppare e realizzare esperienze digitali moderne.
            </p>

            <div
              className="sk-category-list"
              aria-label="Categorie tecnologiche"
            >
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  type="button"
                  className={`sk-pill ${
                    activeCategory === category ? 'active' : ''
                  }`}
                  aria-pressed={activeCategory === category}
                  onClick={() => changeCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {activeSkill && (
              <div className="sk-detail-card" aria-live="polite">
                <div
                  key={activeSkill.label}
                  className="sk-detail-content"
                >
                  <span className="sk-tag">
                    {activeSkill.tag}
                  </span>

                  <h3 className="sk-skill-title">
                    {activeSkill.label}
                  </h3>

                  <p className="sk-description">
                    {activeSkill.desc}
                  </p>
                </div>
              </div>
            )}

           <Link href="/contatti" className="sk-contact-link">
              Parliamo del tuo progetto
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* COLONNA DESTRA */}

          <div
            className="sk-panel"
            onPointerEnter={() => setIsPaused(true)}
            onPointerLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={event => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null
                )
              ) {
                setIsPaused(false)
              }
            }}
          >
            <div className="sk-panel-header">
              <span className="sk-panel-title">
                {activeCategory === 'FRONTEND'
                  ? 'Frontend Stack'
                  : activeCategory === 'BACKEND'
                    ? 'Backend Stack'
                    : 'Development Tools'}
              </span>

              <span className="sk-status">
                <span className="sk-live-dot" />
                {isPaused ? 'In pausa' : 'Stack attivo'}
              </span>
            </div>

            <div className="sk-orbit">
              <svg
                className="sk-orbit-svg"
                viewBox="0 0 600 600"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="sk-orbit-glow">
                    <stop
                      offset="0%"
                      stopColor="#0066FF"
                      stopOpacity=".14"
                    />
                    <stop
                      offset="100%"
                      stopColor="#0066FF"
                      stopOpacity="0"
                    />
                  </radialGradient>
                </defs>

                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="125"
                  fill="url(#sk-orbit-glow)"
                />

                {[85, 145, 210].map(radius => (
                  <circle
                    key={radius}
                    cx={CENTER_X}
                    cy={CENTER_Y}
                    r={radius}
                    fill="none"
                    stroke="rgba(45,143,255,.12)"
                    strokeWidth="1"
                    strokeDasharray={
                      radius === 210 ? '4 7' : '2 8'
                    }
                  />
                ))}

                {activeSkill && positioned[activeIndex] && (
                  <circle
                    cx={positioned[activeIndex].x}
                    cy={positioned[activeIndex].y}
                    r="43"
                    fill="none"
                    stroke="rgba(45,143,255,.55)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                )}
              </svg>

              {/* ICONA CENTRALE */}

              <div className="sk-center" aria-hidden="true">
                <div className="sk-ring" />

                <Image
                  key={activeCategory}
                  src={CENTER_ICON[activeCategory]}
                  alt=""
                  width={42}
                  height={42}
                />
              </div>

              {/* TECNOLOGIE ORBITALI */}

              {positioned.map((skill, index) => {
                const isActive = index === activeIndex

                return (
                  <button
                    key={`${activeCategory}-${skill.label}`}
                    type="button"
                    className={`sk-node ${
                      isActive ? 'active-node' : ''
                    }`}
                    style={{
                      left: `${(skill.x / 600) * 100}%`,
                      top: `${(skill.y / 600) * 100}%`,
                    }}
                    onClick={() => selectSkill(index)}
                    aria-label={`Mostra dettagli ${skill.label}`}
                    aria-pressed={isActive}
                    title={skill.label}
                  >
                    <span className="sk-node-box">
                      <Image
                        src={`/icon/${skill.icon}`}
                        alt=""
                        width={34}
                        height={34}
                        sizes="34px"
                      />
                    </span>

                    <span className="sk-node-label">
                      {skill.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* FUNZIONALITÀ */}

            {activeSkill && (
              <div
                key={`${activeSkill.label}-features`}
                className="sk-features"
              >
                {activeSkill.features.map(feature => (
                  <div key={feature.title}>
                    <h4 className="sk-feature-title">
                      {feature.title}
                    </h4>

                    <p className="sk-feature-body">
                      {feature.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <a href="#projects" className="sk-project-link">
              Esplora i progetti
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

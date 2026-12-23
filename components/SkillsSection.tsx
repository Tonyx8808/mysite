'use client'

import { useState } from 'react'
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

const CATEGORIES: Category[] = ['FRONTEND', 'BACKEND', 'STRUMENTI']

export default function SkillsSection() {
  const [category, setCategory] = useState<Category>('FRONTEND')
  const [index, setIndex] = useState(0)
  const list = SKILLS.filter((s) => s.category === category)
  const skill = list[index] ?? list[0]

  return (
    <section id="skills" className="tk">
      <style>{`
        .tk { padding: clamp(80px, 9vw, 130px) 6%; color: #f4f7ff; }
        .tk-wrap { max-width: 1240px; margin: 0 auto; }
        .tk-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px; margin-bottom: 48px; }
        .tk-kicker { margin-bottom: 16px; font-size: .65rem; letter-spacing: .24em; color: #45d9ff; }
        .tk h2 { font-size: clamp(1.5rem, 2.6vw, 2.3rem); line-height: 1.3; }
        .tk-tabs { display: flex; flex-wrap: wrap; gap: 10px; }
        .tk-tab { padding: 14px 22px; border-radius: 999px; border: 1px solid rgba(130, 180, 255, .22); background: transparent; color: rgba(225, 235, 255, .7); font-size: .6rem; cursor: pointer; transition: .3s; }
        .tk-tab.on { border-color: transparent; color: #fff; background: linear-gradient(110deg, #0066ff, #00a3ff 55%, #7b5cff); box-shadow: 0 0 28px rgba(0, 102, 255, .45); }

        .tk-body { display: grid; grid-template-columns: .8fr 1.2fr; gap: clamp(24px, 5vw, 72px); align-items: start; }
        .tk-list { list-style: none; border-top: 1px solid rgba(130, 180, 255, .16); }
        .tk-item { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 19px 4px; border: 0; border-bottom: 1px solid rgba(130, 180, 255, .16); background: none; color: rgba(225, 235, 255, .48); font-size: .85rem; text-align: left; cursor: pointer; transition: color .3s, padding .3s; }
        .tk-item:hover, .tk-item.on { color: #fff; padding-left: 16px; }
        .tk-item.on { border-bottom-color: #32d5ff; }
        .tk-item span:last-child { opacity: 0; color: #32d5ff; transition: opacity .3s; }
        .tk-item.on span:last-child { opacity: 1; }

        .tk-card { position: sticky; top: 100px; overflow: hidden; min-height: 440px; padding: clamp(26px, 4vw, 52px); border-radius: 24px; border: 1px solid transparent; background: linear-gradient(rgba(6, 13, 32, .9), rgba(6, 13, 32, .9)) padding-box, linear-gradient(140deg, rgba(50, 213, 255, .6), rgba(57, 140, 255, .1) 45%, rgba(162, 118, 255, .55)) border-box; }
        .tk-card::before { content: ''; position: absolute; top: -120px; right: -100px; width: 380px; height: 380px; border-radius: 50%; background: radial-gradient(circle, rgba(0, 140, 255, .3), transparent 68%); }
        .tk-in { position: relative; animation: tk-in .45s ease both; }
        @keyframes tk-in { from { opacity: 0; transform: translateY(12px); } }
        .tk-logo { width: 76px; height: 76px; object-fit: contain; filter: drop-shadow(0 0 22px rgba(50, 213, 255, .55)); }
        .tk-tag { margin: 30px 0 10px; font-size: .6rem; letter-spacing: .2em; text-transform: uppercase; color: #45d9ff; }
        .tk h3 { margin-bottom: 18px; font-size: 1.6rem; }
        .tk-desc { font-size: .76rem; line-height: 2.1; color: rgba(222, 233, 255, .76); }
        .tk-feats { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 32px; padding-top: 26px; border-top: 1px solid rgba(130, 180, 255, .16); }
        .tk h4 { margin-bottom: 10px; font-size: .72rem; line-height: 1.6; }
        .tk-feats p { font-size: .65rem; line-height: 2; color: rgba(222, 233, 255, .58); }
        .tk-foot { display: flex; justify-content: center; margin-top: 44px; }

        @media (max-width: 860px) { .tk-body { grid-template-columns: 1fr; } .tk-card { position: relative; top: 0; order: -1; } }
        @media (max-width: 520px) { .tk-feats { grid-template-columns: 1fr; } }
        @media (prefers-reduced-motion: reduce) { .tk * { animation: none !important; transition: none !important; } }
      `}</style>

      <div className="tk-wrap">
        <header className="tk-head">
          <div>
            <p className="tk-kicker">STACK & STRUMENTI</p>
            <h2>Tecnologie e competenze</h2>
          </div>
          <div className="tk-tabs">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" className={`tk-tab ${category === c ? 'on' : ''}`}
                aria-pressed={category === c} onClick={() => { setCategory(c); setIndex(0) }}>
                {c}
              </button>
            ))}
          </div>
        </header>

        <div className="tk-body">
          <ul className="tk-list">
            {list.map((item, i) => (
              <li key={item.label}>
                <button type="button" className={`tk-item ${i === index ? 'on' : ''}`}
                  aria-pressed={i === index} onClick={() => setIndex(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setIndex(i)}>
                  <span>{item.label}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="tk-card">
            <div key={skill.label} className="tk-in">
              <Image src={`/icon/${skill.icon}`} alt="" width={152} height={152} className="tk-logo" />
              <p className="tk-tag">{skill.tag}</p>
              <h3>{skill.label}</h3>
              <p className="tk-desc">{skill.desc}</p>
              <div className="tk-feats">
                {skill.features.map((feature) => (
                  <div key={feature.title}>
                    <h4>{feature.title}</h4>
                    <p>{feature.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="tk-foot">
          <Link href="/contatti" className="btn">Parliamo del tuo progetto</Link>
        </div>
      </div>
    </section>
  )
}

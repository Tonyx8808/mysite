
'use client'

import { useState } from 'react'
import Image from 'next/image'

const SERVICES = [
  {
  
    title: 'Siti Web',
    subtitle: 'Websites & Landing Pages',
    image: '/service/siti-web.webp',
    body: 'Realizzo siti web moderni, veloci e responsive. Dalle vetrine aziendali alle landing page, ogni progetto nasce per comunicare valore e trasformare i visitatori in opportunità.',
    tags: ['HTML / CSS', 'JavaScript', 'React', 'Next.js'],
  },
  {
  
    title: 'UI/UX Design',
    subtitle: 'Design with purpose',
    image: '/service/ui-ux.webp',
    body: 'Progetto interfacce intuitive e curate nei dettagli. Gerarchie visive, navigazione e identità grafica lavorano insieme per creare esperienze semplici, efficaci e piacevoli.',
    tags: ['UI Design', 'UX Design', 'Figma', 'Design System'],
  },
  {
  
    title: 'Restyling',
    subtitle: 'A new digital identity',
    image: '/service/restyling.webp',
    body: 'Rinnovo siti web esistenti migliorandone estetica, usabilità e prestazioni. Conservo ciò che funziona e ricostruisco ciò che limita l’esperienza digitale.',
    tags: ['Redesign', 'UX Audit', 'Performance', 'SEO'],
  },
  {
  
    title: 'Architetture Pulite',
    subtitle: 'Code that lasts',
    image: '/service/architetture.webp',
    body: 'Sviluppo strutture software ordinate, modulari e manutenibili. Componenti riutilizzabili e codice organizzato permettono ai progetti di evolversi nel tempo.',
    tags: ['Clean Code', 'Modularità', 'Scalabilità', 'Git'],
  },
  {

    title: 'Gestionali',
    subtitle: 'Business Management Systems',
    image: '/service/gestionali.webp',
    body: 'Creo applicazioni gestionali personalizzate per organizzare attività, dati e processi aziendali. Strumenti digitali pensati per semplificare il lavoro quotidiano.',
    tags: ['Dashboard', 'Automazione', 'Database', 'Business'],
  },
  {
  
    title: 'CRM',
    subtitle: 'Customer Relationship Management',
    image: '/service/crm.webp',
    body: 'Sviluppo sistemi CRM per centralizzare contatti, aziende, lead, opportunità e attività. Una piattaforma unica per gestire le relazioni con i clienti e monitorare il lavoro.',
    tags: ['CRM', 'Clienti', 'Lead Management', 'Analytics'],
  },
  {
  
    title: 'E-commerce',
    subtitle: 'Digital Commerce',
    image: '/service/e-commerce.webp',
    body: 'Realizzo esperienze di vendita online moderne e intuitive. Cataloghi, schede prodotto e percorsi d’acquisto progettati per rendere semplice ogni interazione.',
    tags: ['Online Store', 'Product Design', 'Responsive', 'E-commerce'],
  },
]

export default function ServicesSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const selected = SERVICES[active]

  const previous = () => {
    setActive((current) =>
      current === 0 ? SERVICES.length - 1 : current - 1
    )
  }

  const next = () => {
    setActive((current) => (current + 1) % SERVICES.length)
  }

  return (
    <section className="ar-services" id="services">
      <style>{`
        .ar-services {
          position: relative;
          width: 100%;
          padding: clamp(90px, 10vw, 145px) 0;
          overflow: hidden;
          background: #040710;
          color: rgba(255,255,255,.92);
        }

        .ar-services-inner {
          width: min(1320px, 100%);
          margin: 0 auto;
          padding: 0 clamp(20px, 5vw, 64px);
        }

        .ar-services-label {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: clamp(35px, 5vw, 60px);
        }

        .ar-services-label-num {
          font-family: var(--font-space-mono), monospace;
          font-size: clamp(.6rem, 1.5vw, .72rem);
          color: #0066FF;
          letter-spacing: .25em;
        }

        .ar-services-label-line {
          width: 32px;
          height: 1px;
          background: rgba(0,102,255,.35);
        }

        .ar-services-label-text {
          font-family: var(--font-space-mono), monospace;
          font-size: clamp(.55rem, 1.3vw, .62rem);
          text-transform: uppercase;
          letter-spacing: .32em;
          color: rgba(255,255,255,.3);
        }

        .ar-services-heading {
          margin: 0 0 65px;
          font-family: var(--font-syne), sans-serif;
          font-weight: 700;
          font-size: clamp(2.8rem, 7vw, 5.8rem);
          line-height: .96;
          letter-spacing: -.065em;
          color: rgba(255,255,255,.94);
        }

        .ar-services-heading span {
          display: block;
          width: fit-content;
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

        .ar-services-intro {
          max-width: 470px;
          margin: -38px 0 70px auto;
          color: rgba(220,230,255,.48);
          font-family: var(--font-dm-sans), sans-serif;
          font-size: .95rem;
          line-height: 1.8;
        }

        /* CAROUSEL */

        .ar-services-carousel {
          position: relative;
          width: 100%;
          height: clamp(390px, 48vw, 570px);
          margin: 0 auto;
          perspective: 1300px;
          isolation: isolate;
        }

        .ar-services-carousel::before,
        .ar-services-carousel::after {
          content: '';
          position: absolute;
          z-index: 5;
          top: 0;
          bottom: 0;
          width: clamp(35px, 10vw, 150px);
          pointer-events: none;
        }

        .ar-services-carousel::before {
          left: 0;
          background: linear-gradient(90deg, #040710, transparent);
        }

        .ar-services-carousel::after {
          right: 0;
          background: linear-gradient(270deg, #040710, transparent);
        }

        .ar-services-track {
          position: absolute;
          top: 50%;
          left: 0;
          display: flex;
          align-items: center;
          gap: clamp(15px, 2vw, 28px);
          width: max-content;
          transform: translateY(-50%);
          animation: ar-services-travel 65s linear infinite;
          will-change: transform;
        }

        .ar-services-carousel:hover .ar-services-track,
        .ar-services-carousel.is-paused .ar-services-track {
          animation-play-state: paused;
        }

        @keyframes ar-services-travel {
          from {
            transform: translate3d(0, -50%, 0);
          }
          to {
            transform: translate3d(-50%, -50%, 0);
          }
        }

        .ar-service-card {
          position: relative;
          flex: 0 0 clamp(230px, 25vw, 330px);
          height: clamp(290px, 35vw, 430px);
          overflow: hidden;
          padding: 0;
          border: 1px solid rgba(135,180,255,.16);
          border-radius: 20px;
          background: #0c1425;
          box-shadow: 0 25px 65px rgba(0,0,0,.4);
          transform-style: preserve-3d;
          transition:
            transform .55s cubic-bezier(.2,.8,.2,1),
            border-color .4s ease,
            box-shadow .4s ease;
          cursor: pointer;
          isolation: isolate;
          text-align: left;
        }

        .ar-service-card:nth-child(7n + 1) {
          transform: translateY(36px) rotate(-5deg) rotateY(8deg) scale(.91);
        }

        .ar-service-card:nth-child(7n + 2) {
          transform: translateY(-42px) rotate(3deg) rotateY(-7deg) scale(1.02);
        }

        .ar-service-card:nth-child(7n + 3) {
          transform: translateY(20px) rotate(-3deg) rotateY(5deg) scale(.95);
        }

        .ar-service-card:nth-child(7n + 4) {
          transform: translateY(-32px) rotate(5deg) rotateY(-8deg) scale(1.04);
        }

        .ar-service-card:nth-child(7n + 5) {
          transform: translateY(44px) rotate(-4deg) rotateY(7deg) scale(.92);
        }

        .ar-service-card:nth-child(7n + 6) {
          transform: translateY(-15px) rotate(2deg) rotateY(-5deg) scale(.98);
        }

        .ar-service-card:nth-child(7n) {
          transform: translateY(28px) rotate(-2deg) rotateY(6deg) scale(.96);
        }

        .ar-service-card:hover {
          z-index: 4;
          transform: translateY(-12px) rotate(0) rotateY(0) scale(1.055);
          border-color: rgba(0,163,255,.65);
          box-shadow:
            0 30px 80px rgba(0,0,0,.55),
            0 0 35px rgba(0,102,255,.16);
        }

        .ar-service-card.is-active {
          border-color: rgba(0,163,255,.65);
          box-shadow:
            0 25px 65px rgba(0,0,0,.45),
            0 0 28px rgba(0,102,255,.13);
        }

        .ar-service-image {
          position: absolute;
          inset: 0;
          z-index: -2;
          overflow: hidden;
        }

        .ar-service-image img {
          object-fit: cover;
          transition: transform .9s cubic-bezier(.2,.8,.2,1);
        }

        .ar-service-card:hover .ar-service-image img {
          transform: scale(1.1);
        }

        .ar-service-image::after {
          content: '';
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              180deg,
              rgba(4,7,16,.05) 0%,
              rgba(4,7,16,.05) 35%,
              rgba(4,7,16,.9) 100%
            ),
            linear-gradient(135deg, rgba(0,102,255,.12), transparent 55%);
        }

        .ar-service-top {
          position: absolute;
          top: 20px;
          left: 20px;
          right: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .ar-service-number {
          font-family: var(--font-space-mono), monospace;
          font-size: .68rem;
          letter-spacing: .18em;
          color: rgba(255,255,255,.8);
          padding: 8px 11px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 30px;
          background: rgba(4,7,16,.35);
          backdrop-filter: blur(12px);
        }

        .ar-service-arrow {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,.22);
          border-radius: 50%;
          color: white;
          background: rgba(4,7,16,.35);
          backdrop-filter: blur(12px);
          font-size: 1rem;
          transition: transform .3s ease, background .3s ease;
        }

        .ar-service-card:hover .ar-service-arrow {
          transform: rotate(45deg);
          background: rgba(0,102,255,.65);
        }

        .ar-service-content {
          position: absolute;
          left: 23px;
          right: 23px;
          bottom: 25px;
        }

        .ar-service-subtitle {
          display: block;
          margin-bottom: 10px;
          color: #54baff;
          font-family: var(--font-space-mono), monospace;
          font-size: .58rem;
          letter-spacing: .17em;
          text-transform: uppercase;
        }

        .ar-service-title {
          margin: 0;
          color: #fff;
          font-family: var(--font-syne), sans-serif;
          font-size: clamp(1.35rem, 2.2vw, 1.8rem);
          line-height: 1.08;
          font-weight: 700;
          letter-spacing: -.045em;
        }

        /* DETAIL PANEL */

        .ar-service-detail {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 30px;
          margin-top: 40px;
          padding: clamp(24px, 4vw, 42px);
          border: 1px solid rgba(110,160,255,.14);
          border-radius: 20px;
          background:
            radial-gradient(
              ellipse at 0% 0%,
              rgba(0,102,255,.1),
              transparent 55%
            ),
            linear-gradient(
              135deg,
              rgba(16,25,46,.78),
              rgba(7,12,25,.82)
            );
          box-shadow: inset 0 1px 0 rgba(255,255,255,.035);
          backdrop-filter: blur(20px);
        }

        .ar-service-detail-label {
          display: block;
          margin-bottom: 13px;
          color: #00A3FF;
          font-family: var(--font-space-mono), monospace;
          font-size: .62rem;
          letter-spacing: .2em;
          text-transform: uppercase;
        }

        .ar-service-detail h3 {
          margin: 0 0 12px;
          font-family: var(--font-syne), sans-serif;
          font-size: clamp(1.35rem, 3vw, 2rem);
          letter-spacing: -.04em;
          color: rgba(255,255,255,.95);
        }

        .ar-service-detail p {
          max-width: 720px;
          margin: 0;
          color: rgba(220,230,255,.55);
          font-family: var(--font-dm-sans), sans-serif;
          font-size: .94rem;
          line-height: 1.8;
        }

        .ar-service-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 22px;
        }

        .ar-service-tag {
          padding: 8px 12px;
          border: 1px solid rgba(0,163,255,.2);
          border-radius: 30px;
          color: rgba(200,225,255,.72);
          background: rgba(0,102,255,.07);
          font-family: var(--font-space-mono), monospace;
          font-size: .61rem;
          letter-spacing: .04em;
        }

        .ar-service-controls {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ar-service-control {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(0,163,255,.3);
          border-radius: 50%;
          color: #fff;
          background: rgba(0,102,255,.09);
          font-size: 1.2rem;
          cursor: pointer;
          transition: .3s ease;
        }

        .ar-service-control:hover {
          border-color: #00A3FF;
          background: rgba(0,102,255,.25);
          box-shadow: 0 0 22px rgba(0,102,255,.18);
        }

        .ar-service-counter {
          margin-top: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255,255,255,.3);
          font-family: var(--font-space-mono), monospace;
          font-size: .62rem;
          letter-spacing: .12em;
        }

        .ar-service-counter-line {
          width: 90px;
          height: 2px;
          overflow: hidden;
          background: rgba(255,255,255,.1);
        }

        .ar-service-counter-progress {
          height: 100%;
          background: linear-gradient(90deg, #0066FF, #00D4FF);
          transition: width .35s ease;
        }

        @media (max-width: 700px) {
          .ar-services-intro {
            margin: -35px 0 48px;
            font-size: .88rem;
          }

          .ar-services-carousel {
            height: 390px;
          }

          .ar-service-card {
            flex-basis: 245px;
            height: 320px;
          }

          .ar-service-detail {
            grid-template-columns: 1fr;
          }

          .ar-service-controls {
            justify-content: flex-end;
          }
        }

        @media (max-width: 420px) {
          .ar-services-heading {
            font-size: 2.7rem;
          }

          .ar-services-carousel {
            height: 350px;
          }

          .ar-service-card {
            flex-basis: 225px;
            height: 290px;
          }

          .ar-service-detail {
            padding: 22px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ar-services-track {
            animation: none;
          }

          .ar-service-card,
          .ar-service-image img {
            transition: none;
          }
        }
      `}</style>

      <div className="ar-services-inner">
        <div className="ar-services-label">
          <span className="ar-services-label-num">03</span>
          <span className="ar-services-label-line" />
          <span className="ar-services-label-text">
                   Cosa faccio
          </span>
        </div>

        <h2 className="ar-services-heading">
          Le mie
          <span>competenze</span>
        </h2>

        <p className="ar-services-intro">
          Dall’idea al risultato: progetto esperienze digitali curate
          nei dettagli, dove design, tecnologia e funzionalità
          lavorano insieme.
        </p>
      </div>

      <div
        className={`ar-services-carousel ${paused ? 'is-paused' : ''}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
       <div className="ar-services-track">
  {[...SERVICES, ...SERVICES].map((service, index) => {
    const originalIndex = index % SERVICES.length

    return (
      <button
        key={index}
        type="button"
        className={`ar-service-card ${
          active === originalIndex ? 'is-active' : ''
        }`}
        onClick={() => setActive(originalIndex)}
        aria-label={`Seleziona ${service.title}`}
      >
                <div className="ar-service-image">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 700px) 245px, 330px"
                  />
                </div>

                <div className="ar-service-top">
  <span className="ar-service-arrow">↗</span>
</div>

                <div className="ar-service-content">
                  <span className="ar-service-subtitle">
                    {service.subtitle}
                  </span>
                  <h3 className="ar-service-title">
                    {service.title}
                  </h3>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="ar-services-inner">
        <div className="ar-service-detail" aria-live="polite">
          <div>
            <span className="ar-service-detail-label">
           
            </span>

            <h3>{selected.title}</h3>
            <p>{selected.body}</p>

            <div className="ar-service-tags">
              {selected.tags.map((tag) => (
                <span className="ar-service-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="ar-service-controls">
            <button
              type="button"
              className="ar-service-control"
              aria-label="Competenza precedente"
              onClick={previous}
            >
              ←
            </button>

            <button
              type="button"
              className="ar-service-control"
              aria-label="Competenza successiva"
              onClick={next}
            >
              →
            </button>
          </div>
        </div>

        <div className="ar-service-counter">
        

          <div className="ar-service-counter-line">
            <div
              className="ar-service-counter-progress"
              style={{
                width: `${((active + 1) / SERVICES.length) * 100}%`,
              }}
            />
          </div>

          <span>— Esplora i miei servizi</span>
        </div>
      </div>
    </section>
  )
}

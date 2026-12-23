'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const SERVICES = [
  { title: 'Siti Web', image: 'siti-web', tags: ['React', 'Next.js', 'JavaScript'],
    body: 'Siti e landing page veloci e responsive, pensati per comunicare valore e trasformare i visitatori in contatti.' },
  { title: 'UI/UX Design', image: 'ui-ux', tags: ['Figma', 'UI', 'Design System'],
    body: 'Interfacce intuitive e curate nei dettagli, con gerarchie chiare e una navigazione semplice.' },
  { title: 'Restyling', image: 'restyling', tags: ['Redesign', 'Performance', 'SEO'],
    body: 'Rinnovo siti esistenti migliorando estetica, usabilità e prestazioni, conservando ciò che funziona.' },
  { title: 'Architetture Pulite', image: 'architetture', tags: ['Clean Code', 'Scalabilità', 'Git'],
    body: 'Codice modulare e manutenibile, con componenti riutilizzabili che crescono insieme al progetto.' },
  { title: 'Gestionali', image: 'gestionali', tags: ['Dashboard', 'Database', 'Automazione'],
    body: 'Applicazioni su misura per organizzare attività, dati e processi aziendali.' },
  { title: 'CRM', image: 'crm', tags: ['Clienti', 'Lead', 'Analytics'],
    body: 'Contatti, lead, opportunità e attività in un’unica piattaforma, per seguire ogni relazione.' },
  { title: 'E-commerce', image: 'e-commerce', tags: ['Online Store', 'Cataloghi', 'Responsive'],
    body: 'Negozi online chiari, con schede prodotto e percorsi d’acquisto semplici.' },
]

export default function ServicesSection() {
  const [active, setActive] = useState(0)

  return (
    <section className="sv" id="services">
      <style>{`
        .sv { padding: clamp(80px, 9vw, 130px) 6%; color: #f4f7ff; }
        .sv-wrap { max-width: 1320px; margin: 0 auto; }

        .sv-head {
          display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between;
          gap: 24px; margin-bottom: 48px;
        }
        .sv-kicker { margin-bottom: 16px; font-size: .65rem; letter-spacing: .24em; color: #45d9ff; }
        .sv h2 { font-size: clamp(1.5rem, 2.6vw, 2.3rem); line-height: 1.3; }
        .sv-intro { max-width: 420px; font-size: .74rem; line-height: 2; color: rgba(220, 232, 255, .66); }

        .sv-panels { display: flex; gap: 8px; height: 540px; }
        .sv-panel {
          position: relative; flex: 1 1 0; min-width: 0; overflow: hidden; cursor: pointer;
          border: 1px solid rgba(130, 180, 255, .16); border-radius: 18px; background: #08101f;
          transition: flex-grow .6s cubic-bezier(.2, .8, .2, 1), border-color .4s;
        }
        .sv-panel.on { flex-grow: 5.5; border-color: rgba(50, 213, 255, .55); }
        .sv-panel img { object-fit: cover; filter: saturate(.5) brightness(.55); transition: filter .5s, transform .8s; }
        .sv-panel.on img { filter: none; transform: scale(1.04); }
        .sv-shade { position: absolute; inset: 0; background: linear-gradient(transparent 30%, rgba(3, 8, 23, .96)); }

        .sv-hit {
          position: absolute; inset: 0; z-index: 2; width: 100%;
          border: 0; border-radius: inherit; background: none; cursor: pointer;
        }
        .sv-hit:focus-visible { outline: 2px solid #32d5ff; outline-offset: -4px; }

        .sv-side {
          position: absolute; bottom: 24px; left: 50%; white-space: nowrap;
          transform-origin: left center; transform: rotate(-90deg);
          font-size: .72rem; transition: opacity .25s;
        }
        .sv-panel.on .sv-side { opacity: 0; }

        .sv-info {
          position: absolute; left: 28px; bottom: 28px; width: min(470px, 36vw);
          opacity: 0; visibility: hidden; transform: translateY(14px); transition: .35s;
        }
        .sv-panel.on .sv-info { opacity: 1; visibility: visible; transform: none; transition-delay: .25s; }
        .sv h3 { margin-bottom: 12px; font-size: 1.25rem; }
        .sv-info p { font-size: .72rem; line-height: 2; color: rgba(230, 239, 255, .82); }
        .sv-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; list-style: none; }
        .sv-tags li {
          padding: 7px 12px; border-radius: 999px; font-size: .58rem;
          border: 1px solid rgba(120, 200, 255, .3); background: rgba(3, 8, 23, .6);
        }

        .sv-foot { display: flex; justify-content: center; margin-top: 40px; }

        @media (max-width: 900px) {
          .sv-panels { flex-direction: column; height: auto; }
          .sv-panel { flex: none; height: 64px; transition: height .5s; }
          .sv-panel.on { height: 390px; }
          .sv-side { top: 50%; bottom: auto; left: 20px; transform: translateY(-50%); }
          .sv-info { left: 20px; right: 20px; bottom: 20px; width: auto; }
        }
        @media (prefers-reduced-motion: reduce) { .sv * { transition: none !important; } }
      `}</style>

      <div className="sv-wrap">
        <header className="sv-head">
          <div>
            <p className="sv-kicker">COSA FACCIO</p>
            <h2>Le mie competenze</h2>
          </div>
          <p className="sv-intro">
            Dall’idea al risultato: design, tecnologia e funzionalità che lavorano insieme.
          </p>
        </header>

        <div className="sv-panels">
          {SERVICES.map((service, i) => {
            const on = active === i
            return (
              <article key={service.title} className={`sv-panel ${on ? 'on' : ''}`}>
                <Image
                  src={`/service/${service.image}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 700px"
                />
                <div className="sv-shade" />
                <button
                  type="button"
                  className="sv-hit"
                  aria-label={service.title}
                  aria-expanded={on}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                />
                <span className="sv-side" aria-hidden="true">{service.title}</span>
                <div className="sv-info">
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <ul className="sv-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>

        <div className="sv-foot">
          <Link href="/contatti" className="btn">Parliamo del tuo progetto</Link>
        </div>
      </div>
    </section>
  )
}
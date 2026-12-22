
import Image from 'next/image'

const TAGS: string[] = [
  'Modularità creativa',
  'Precisione visiva',
  'Esperienza fluida',
]

function SocialIcon({
  type,
}: {
  type: 'github' | 'linkedin' | 'tiktok' | 'mail'
}) {
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.99 1.98 3.04 1.5.1-.73.39-1.23.7-1.51-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.59 5.21-5.07 5.49.4.34.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    )
  }

  if (type === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .59.05.88.13V9.4a6.33 6.33 0 0 0-5.34 10.86 6.34 6.34 0 0 0 10.86-4.43V8.69a8.18 8.18 0 0 0 4.77 1.52V6.75c-.34 0-.7-.02-1.06-.06Z" />
      </svg>
    )
  }

  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.96V9.2h2.97v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85h-2.96V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.2-1.79 2.46v4.73H9.49V9.2h2.84v1.3h.04c.4-.75 1.36-1.55 2.8-1.55 3 0 3.58 1.98 3.58 4.56v5.24Z" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  )
}

export default function AboutSection() {
  return (
    <section id="about" className="ar-about">

      <style>{String.raw`

        .ar-about {
          --ar-cyan: #00c8ff;
          --ar-blue: #1677ff;

          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 45px 2.7% 55px;
          color: #f7f9ff;

          /* Sfondo completamente trasparente */
          background: transparent;
        }

        .ar-about,
        .ar-about * {
          box-sizing: border-box;
        }

        /* HEADER */

        .ar-about-top {
          position: relative;
          z-index: 8;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;

          font-family: var(--font-space-mono);
          font-size: .68rem;
          letter-spacing: .19em;
          text-transform: uppercase;
          color: #cbd6f3;
        }

        .ar-about-top strong {
          color: var(--ar-cyan);
          font-size: .9rem;
        }

        .ar-about-top-right {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .ar-about-line {
          width: 35px;
          height: 1px;
          background: var(--ar-cyan);
          opacity: .8;
        }

        /* HERO */

        .ar-about-stage {
          position: relative;
          min-height: 730px;
          margin-top: 20px;
        }

        /* NOME DIETRO AL RITRATTO */

        .ar-about-name {
          position: absolute;
          z-index: 1;
          inset: 20px 0 auto;

          display: flex;
          flex-direction: column;
          align-items: center;

          font-family: var(--font-syne);
          font-size: clamp(7rem, 15vw, 15rem);
          font-weight: 800;
          letter-spacing: -.085em;
          line-height: .78;
          text-transform: uppercase;
          white-space: nowrap;

          pointer-events: none;
          user-select: none;
        }

        .ar-about-name-first {
          color: #f7f8ff;
          text-shadow: 0 0 35px rgba(255,255,255,.12);
        }

        .ar-about-name-last {
          color: transparent;
          -webkit-text-stroke: 2px #168cff;
          text-shadow: 0 0 30px rgba(0,125,255,.3);
        }

        /* RITRATTO DAVANTI ALLA SCRITTA */

        .ar-about-portrait {
          position: absolute;
          z-index: 4;

          width: min(66vw, 900px);
          height: 760px;

          left: 50%;
          bottom: 0;
          transform: translateX(-50%);

          pointer-events: none;
        }

        .ar-about-portrait img {
          object-fit: contain;
          object-position: center bottom;

          filter:
            drop-shadow(0 0 25px rgba(0,110,255,.45))
            drop-shadow(0 0 55px rgba(0,90,255,.25))
            drop-shadow(0 0 90px rgba(0,70,255,.15));
        }

        /* TESTO A SINISTRA */

        .ar-about-copy {
          position: absolute;
          z-index: 5;

          left: 0;
          top: 42%;
          width: min(29%, 440px);
        }

        .ar-about-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 17px;

          font-family: var(--font-space-mono);
          font-size: .7rem;
          letter-spacing: .16em;
          text-transform: uppercase;
          color: var(--ar-cyan);
        }

        .ar-about-eyebrow::before {
          content: "";
          width: 34px;
          height: 2px;
          background: var(--ar-cyan);
          box-shadow: 0 0 10px var(--ar-cyan);
          flex-shrink: 0;
        }

        .ar-about-heading {
          font-family: var(--font-syne);
          font-size: clamp(1.35rem, 2.15vw, 2.2rem);
          line-height: 1.12;
          font-weight: 700;
          letter-spacing: -.045em;
          margin: 0 0 20px;
        }

        .ar-about-heading span {
          color: var(--ar-cyan);
          text-shadow: 0 0 20px rgba(0,190,255,.28);
        }

        .ar-about-description {
          color: #c2cce1;
          font-size: .94rem;
          line-height: 1.65;
          margin: 0;
        }

        /* SOCIAL */

        .ar-about-socials {
          display: flex;
          gap: 15px;
          margin-top: 25px;
        }

        .ar-about-social {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;

          color: var(--ar-cyan);
          text-decoration: none;

          font-family: var(--font-space-mono);
          font-size: .62rem;

          transition: .3s ease;
        }

        .ar-about-social-icon {
          width: 59px;
          height: 59px;

          display: grid;
          place-items: center;

          border: 1px solid rgba(0,190,255,.8);
          border-radius: 50%;

          background: rgba(0,105,255,.09);

          box-shadow:
            0 0 15px rgba(0,140,255,.18),
            inset 0 0 12px rgba(0,140,255,.1);

          transition: .3s ease;
        }

        .ar-about-social-icon svg {
          width: 25px;
          height: 25px;
        }

        .ar-about-social:hover {
          color: white;
          transform: translateY(-4px);
        }

        .ar-about-social:hover .ar-about-social-icon {
          background: rgba(0,150,255,.25);
          box-shadow: 0 0 28px rgba(0,180,255,.55);
          border-color: white;
        }

        /* SCHEDE A DESTRA */

        .ar-about-cards {
          position: absolute;
          z-index: 6;

          right: 0;
          top: 43%;
          width: min(23%, 360px);

          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .ar-about-card {
          position: relative;
          padding: 23px 22px;

          border: 1px solid rgba(93,169,255,.8);
          border-radius: 19px;

          background: linear-gradient(
            135deg,
            rgba(13,40,90,.8),
            rgba(4,14,40,.75)
          );

          backdrop-filter: blur(18px);

          box-shadow:
            0 0 22px rgba(0,105,255,.2),
            inset 0 0 20px rgba(0,100,255,.08);

          transition: .35s ease;
        }

        .ar-about-card:hover {
          transform: translateY(-5px);
          border-color: var(--ar-cyan);
          box-shadow: 0 0 35px rgba(0,155,255,.35);
        }

        .ar-about-card-number {
          color: var(--ar-cyan);
          font-family: var(--font-space-mono);
          font-size: .67rem;
          letter-spacing: .1em;
          margin-bottom: 13px;
        }

        .ar-about-card-title {
          font-family: var(--font-syne);
          font-size: 1.15rem;
          font-weight: 700;
          margin: 0 0 8px;
        }

        .ar-about-card-description {
          color: #d0d9ed;
          font-size: .82rem;
          line-height: 1.55;
          margin: 0;
          max-width: 90%;
        }

        .ar-about-card-icon {
          position: absolute;
          right: 20px;
          top: 28px;

          color: #8edfff;
          font-size: 2.4rem;
          font-weight: 700;

          text-shadow: 0 0 16px #168cff;
        }

        /* MANIFESTO */

        .ar-about-bottom {
          position: relative;
          z-index: 7;

          display: grid;
          grid-template-columns: 1.05fr 1.25fr auto;
          align-items: center;
          gap: 30px;

          padding-top: 25px;
          border-top: 1px solid rgba(75,158,255,.5);
        }

        .ar-about-manifesto {
          font-family: var(--font-syne);
          font-size: clamp(1rem, 1.55vw, 1.55rem);
          font-weight: 600;
          line-height: 1.4;
          margin: 0;
        }

        .ar-about-manifesto span {
          color: var(--ar-cyan);
        }

        .ar-about-tags {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;

          padding-left: 25px;
          border-left: 1px solid rgba(100,170,255,.7);
        }

        .ar-about-tag {
          padding: 10px 15px;

          border: 1px solid rgba(45,145,255,.8);
          border-radius: 50px;

          color: #e5edff;
          background: rgba(0,75,170,.15);

          font-size: .68rem;
          white-space: nowrap;

          box-shadow: 0 0 12px rgba(0,110,255,.12);
          transition: .3s ease;
        }

        .ar-about-tag:hover {
          background: rgba(0,130,255,.22);
          border-color: var(--ar-cyan);
          box-shadow: 0 0 18px rgba(0,180,255,.3);
        }

        .ar-about-location {
          color: #cbd6ed;
          font-family: var(--font-space-mono);
          font-size: .63rem;
          letter-spacing: .08em;
          white-space: nowrap;
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .ar-about-stage {
            min-height: 690px;
          }

          .ar-about-copy {
            width: 28%;
          }

          .ar-about-cards {
            width: 25%;
          }

          .ar-about-portrait {
            width: 68vw;
            height: 690px;
          }

          .ar-about-bottom {
            grid-template-columns: 1fr 1fr;
          }

          .ar-about-location {
            grid-column: 2;
            text-align: right;
          }
        }

        /* MOBILE */

        @media (max-width: 760px) {
          .ar-about {
            padding: 35px 5% 45px;
          }

          .ar-about-top {
            font-size: .55rem;
            letter-spacing: .1em;
          }

          .ar-about-top-right {
            gap: 8px;
          }

          .ar-about-stage {
            display: flex;
            flex-direction: column;
            min-height: auto;
            margin-top: 50px;
          }

          .ar-about-name {
            position: relative;
            inset: auto;
            font-size: clamp(4.5rem, 19vw, 8rem);
            align-items: center;
            line-height: .84;
          }

          .ar-about-portrait {
            position: relative;
            z-index: 4;

            left: auto;
            bottom: auto;
            transform: none;

            width: min(110%, 520px);
            height: 480px;

            margin: -5px auto -10px;
          }

          .ar-about-copy,
          .ar-about-cards {
            position: relative;
            left: auto;
            right: auto;
            top: auto;
            width: 100%;
          }

          .ar-about-copy {
            margin-top: 15px;
          }

          .ar-about-heading {
            font-size: clamp(1.7rem, 7vw, 2.3rem);
          }

          .ar-about-cards {
            margin-top: 30px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .ar-about-card {
            padding: 17px;
          }

          .ar-about-card-icon {
            display: none;
          }

          .ar-about-bottom {
            grid-template-columns: 1fr;
            gap: 25px;
            margin-top: 35px;
          }

          .ar-about-tags {
            justify-content: flex-start;
            padding: 0;
            border: 0;
          }

          .ar-about-location {
            grid-column: auto;
            text-align: left;
          }
        }

        /* SMARTPHONE PICCOLI */

        @media (max-width: 430px) {
          .ar-about-top-right span:last-child {
            display: none;
          }

          .ar-about-name {
            font-size: 18vw;
          }

          .ar-about-portrait {
            height: 390px;
          }

          .ar-about-cards {
            grid-template-columns: 1fr;
          }

          .ar-about-card-description {
            max-width: 100%;
          }

          .ar-about-tags {
            gap: 8px;
          }

          .ar-about-tag {
            font-size: .6rem;
            padding: 8px 11px;
          }
        }

        /* ACCESSIBILITÀ */

        @media (prefers-reduced-motion: reduce) {
          .ar-about *,
          .ar-about *::before,
          .ar-about *::after {
            transition-duration: .01ms !important;
            animation-duration: .01ms !important;
          }
        }

      `}</style>

      {/* HEADER */}

      <div className="ar-about-top">
        <div>
          <strong>01</strong> / CHI SONO
        </div>

        <div className="ar-about-top-right">
          <span>Independent creative developer</span>
          <span className="ar-about-line" />
        </div>
      </div>

      {/* HERO */}

      <div className="ar-about-stage">

        {/* NOME DIETRO */}

        <div className="ar-about-name" aria-label="Antonio Russo">
          <span className="ar-about-name-first">ANTONIO</span>
          <span className="ar-about-name-last">RUSSO</span>
        </div>

        {/* IMMAGINE DAVANTI AL NOME */}

        <div className="ar-about-portrait">
          <Image
            src="/foto.png"
            alt="Ritratto di Antonio Russo"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 70vw"
          />
        </div>

        {/* PRESENTAZIONE */}

        <div className="ar-about-copy">

          <div className="ar-about-eyebrow">
            Front-End Developer
          </div>

          <h2 className="ar-about-heading">
            Sono Antonio Russo — trasformo idee in{' '}
            <span>esperienze digitali vive.</span>
          </h2>

          <p className="ar-about-description">
            Mi muovo tra design, sviluppo e animazione con un approccio
            artigianale: ogni progetto è un piccolo ecosistema che deve
            respirare, fluire e avere un ritmo suo. Lavoro con JavaScript,
            React, HTML, CSS e Tailwind.
          </p>

          {/* SOCIAL CLICCABILI */}

          <div className="ar-about-socials">

            <a
              className="ar-about-social"
              href="https://github.com/Tonyx8808"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visita il profilo GitHub"
            >
              <span className="ar-about-social-icon">
                <SocialIcon type="github" />
              </span>
              GitHub
            </a>

            <a
              className="ar-about-social"
              href="https://www.linkedin.com/in/antonio-russo88/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visita il profilo LinkedIn"
            >
              <span className="ar-about-social-icon">
                <SocialIcon type="linkedin" />
              </span>
              LinkedIn
            </a>

            <a
              className="ar-about-social"
              href="https://www.tiktok.com/@john.the.ripper8"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visita il profilo TikTok"
            >
              <span className="ar-about-social-icon">
                <SocialIcon type="tiktok" />
              </span>
              TikTok
            </a>

          

          </div>
        </div>

        {/* SCHEDE LATERALI */}

        <div className="ar-about-cards">

          <div className="ar-about-card">
            <div className="ar-about-card-number">
              01 — APPROCCIO
            </div>

            <span className="ar-about-card-icon">⬡</span>

            <h3 className="ar-about-card-title">
              Design &amp; Vision
            </h3>

            <p className="ar-about-card-description">
              Ogni dettaglio ha uno scopo. Estetica, usabilità e identità.
            </p>
          </div>

          <div className="ar-about-card">
            <div className="ar-about-card-number">
              02 — TECNOLOGIE
            </div>

            <span className="ar-about-card-icon">&lt;/&gt;</span>

            <h3 className="ar-about-card-title">
              Code &amp; Motion
            </h3>

            <p className="ar-about-card-description">
              HTML, CSS, JavaScript, React e strumenti moderni.
            </p>
          </div>

        </div>
      </div>

      {/* MANIFESTO */}

      <div className="ar-about-bottom">

        <div>
          <div className="ar-about-eyebrow">
            La mia filosofia
          </div>

          <p className="ar-about-manifesto">
            Non mi limito a costruire siti. Creo{' '}
            <span>esperienze digitali</span> che comunicano,
            coinvolgono e lasciano il segno.
          </p>
        </div>

        <div className="ar-about-tags">
          {TAGS.map((tag) => (
            <span className="ar-about-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

       

      </div>

    </section>
  )
}

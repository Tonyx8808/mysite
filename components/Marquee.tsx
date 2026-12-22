
'use client'

const ITEMS = [
  'Front-End Design',
  'React & JavaScript',
  'UI/UX Design',
  'Motion & Animation',
  'Web Performance',
  'Architetture Pulite',
]

export default function Marquee() {
  return (
    <section className="ar-marquee">
      <style>{`
        .ar-marquee {
          position: relative;
          overflow: hidden;
          padding: 1.15rem 0;
          background:
            linear-gradient(110deg,
              rgba(12, 19, 38, .96),
              rgba(18, 30, 55, .82),
              rgba(8, 15, 31, .96));
          border-top: 1px solid rgba(120, 170, 255, .18);
          border-bottom: 1px solid rgba(120, 170, 255, .18);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.035),
            inset 0 -1px 0 rgba(255,255,255,.025),
            0 12px 35px rgba(0,0,0,.18);
          perspective: 900px;
        }

        .ar-marquee::before,
        .ar-marquee::after {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          width: 10%;
          z-index: 2;
          pointer-events: none;
        }

        .ar-marquee::before {
          left: 0;
          background: linear-gradient(90deg, var(--navy), transparent);
        }

        .ar-marquee::after {
          right: 0;
          background: linear-gradient(270deg, var(--navy), transparent);
        }

        .ar-marquee-track {
          display: flex;
          width: max-content;
          align-items: center;
          animation: ar-marquee-scroll 38s linear infinite;
          transform-style: preserve-3d;
          will-change: transform;
        }

        .ar-marquee:hover .ar-marquee-track {
          animation-play-state: paused;
        }

        .ar-marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 2.8rem;
          padding: 0 1.8rem;
          white-space: nowrap;
          transform: translateZ(12px);
        }

        .ar-marquee-label {
          font-family: var(--font-space-mono);
          font-size: .72rem;
          letter-spacing: .2em;
          text-transform: uppercase;
          color: rgba(210, 222, 245, .72);
          transition: color .3s ease, text-shadow .3s ease;
        }

        .ar-marquee-item:hover .ar-marquee-label {
          color: #fff;
          text-shadow: 0 0 16px rgba(45,143,255,.55);
        }

        .ar-marquee-gem {
          width: 8px;
          height: 8px;
          flex: 0 0 8px;
          border: 1px solid rgba(100, 190, 255, .9);
          transform: rotate(45deg);
          background: linear-gradient(135deg,
            rgba(80, 180, 255, .9),
            rgba(0, 102, 255, .12));
          box-shadow:
            0 0 8px rgba(0, 163, 255, .45),
            inset 0 0 4px rgba(255,255,255,.5);
        }

        @keyframes ar-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @media (max-width: 600px) {
          .ar-marquee {
            padding: .9rem 0;
          }
          .ar-marquee-item {
            gap: 1.8rem;
            padding: 0 1rem;
          }
          .ar-marquee-label {
            font-size: .62rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ar-marquee-track {
            animation: none;
          }
        }
      `}</style>

      <div className="ar-marquee-track">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <div className="ar-marquee-item" key={i}>
            <span className="ar-marquee-label">{item}</span>
            <span className="ar-marquee-gem" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  )
}

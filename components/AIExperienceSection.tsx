import Image from "next/image";
import Link from "next/link";

export default function AIExperienceSection() {
  return (
    <section className="ai-experience" id="ai-experience">
      <style>{`
        .ai-experience {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(85px, 9vw, 130px) 6%;
          color: #fff;
          background:
            radial-gradient(ellipse at 75% 48%, rgba(0, 91, 255, .16), transparent 43%),
            radial-gradient(ellipse at 90% 85%, rgba(111, 55, 255, .13), transparent 38%),
            #030817;
        }

        .ai-experience::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 650px;
          height: 650px;
          right: 4%;
          top: 5%;
          border-radius: 50%;
          background: rgba(0, 128, 255, .10);
          filter: blur(110px);
          pointer-events: none;
        }

        .ai-experience-inner {
          width: min(1380px, 100%);
          min-height: 570px;
          margin: auto;
          display: grid;
          grid-template-columns: .88fr 1.12fr;
          align-items: center;
          gap: clamp(20px, 4vw, 65px);
        }

        /* TESTI */

        .ai-experience-content {
          position: relative;
          z-index: 5;
          padding: 25px 0;
        }

        .ai-experience-kicker {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 30px;
          color: #45d9ff;
          font: 500 10px var(--font-space-mono), monospace;
          letter-spacing: .19em;
        }

        .ai-experience-kicker::before {
          content: "";
          width: 32px;
          height: 1px;
          background: #45d9ff;
          box-shadow: 0 0 12px #45d9ff;
        }

        .ai-experience h2 {
          max-width: 590px;
          margin: 0 0 27px;
          font: 800 clamp(2.35rem, 4.1vw, 4.2rem)/1.02 var(--font-syne), sans-serif;
          letter-spacing: -.065em;
        }

        .ai-experience h2 span {
          display: block;
          color: transparent;
          background: linear-gradient(100deg, #32d5ff 0%, #398cff 48%, #a276ff 100%);
          background-clip: text;
          -webkit-background-clip: text;
        }

        .ai-experience-copy {
          max-width: 490px;
          color: rgba(221, 233, 255, .72);
          font: 400 clamp(13px, 1.05vw, 15px)/1.9 var(--font-syne), sans-serif;
        }

        .ai-experience-copy p {
          margin: 0 0 15px;
        }

        .ai-experience-action {
          margin-top: 30px;
        }

        .ai-experience-action .ar-services-cta,
        .ai-experience-action .ar-services-cta::before,
        .ai-experience-action .ar-services-cta::after {
          border-radius: 999px !important;
          clip-path: none !important;
        }

        /* SCENA ILLUSTRATA */

        .ai-experience-scene {
          position: relative;
          min-width: 0;
          height: 570px;
          display: flex;
          align-items: center;
          justify-content: center;
          isolation: isolate;
        }

        .ai-experience-aura {
          position: absolute;
          z-index: -2;
          width: 75%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(0, 122, 255, .26),
            rgba(80, 55, 255, .10) 43%,
            transparent 70%
          );
          filter: blur(25px);
        }

        .ai-experience-portrait {
          position: absolute;
          z-index: 2;
          inset: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          pointer-events: none;
        }

        .ai-experience-portrait img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center bottom;
          mix-blend-mode: screen;
          filter:
            drop-shadow(0 0 22px rgba(0, 105, 255, .20))
            drop-shadow(0 0 55px rgba(0, 90, 255, .13));
        }

        /* CURVE ANIMATE */

        .ai-orbits {
          position: absolute;
          inset: 0;
          z-index: 3;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }

        .ai-lines-shape {
          fill: none;
          stroke: #fff;
          stroke-width: 28;
          stroke-linecap: round;
          filter: blur(8px);
        }

        .ai-lines-glow {
          opacity: .7;
          filter:
            brightness(1.7)
            saturate(1.4)
            drop-shadow(0 0 10px #168cff);
        }

        /* BAGLIORE SUL DITO */

        .ai-touch-glow,
        .ai-touch-ring {
          transform-box: fill-box;
          transform-origin: center;
        }

        .ai-touch-glow {
          opacity: .55;
        }

        .ai-touch-ring {
          fill: none;
          stroke: #56eaff;
          stroke-width: 3;
          opacity: 0;
          filter: drop-shadow(0 0 8px #168cff);
        }

        /* PANNELLI OLOGRAFICI */

        .ai-hud {
          position: absolute;
          z-index: 3;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 13px;
          border: 1px solid rgba(65, 198, 255, .48);
          border-radius: 5px;
          background: linear-gradient(
            145deg,
            rgba(12, 72, 130, .25),
            rgba(4, 13, 36, .58)
          );
          box-shadow:
            0 0 22px rgba(0, 145, 255, .12),
            inset 0 0 20px rgba(0, 145, 255, .08);
          backdrop-filter: blur(8px);
          pointer-events: none;
        }

        .ai-hud-label {
          color: #70dcff;
          font: 8px var(--font-space-mono), monospace;
          letter-spacing: .13em;
        }

        .ai-hud-data {
          color: rgba(176, 222, 255, .75);
          font: 8px/1.7 var(--font-space-mono), monospace;
        }

        .ai-hud-hand {
          width: 112px;
          height: 145px;
          top: 12%;
          left: 3%;
          transform: rotate(-7deg);
        }

        .ai-hud-brain {
          width: 125px;
          height: 112px;
          top: 8%;
          right: 1%;
          transform: rotate(5deg);
        }

        .ai-hud-atom {
          width: 118px;
          height: 125px;
          bottom: 13%;
          right: 0;
          transform: rotate(-5deg);
        }

        .ai-hud-circle {
          width: 48px;
          height: 48px;
          margin: 8px auto;
          border: 1px solid #35caff;
          border-radius: 50%;
          box-shadow: 0 0 18px rgba(0, 180, 255, .4);
          position: relative;
        }

        .ai-hud-circle::before,
        .ai-hud-circle::after {
          content: "";
          position: absolute;
          inset: 7px -8px;
          border: 1px solid rgba(76, 182, 255, .7);
          border-radius: 50%;
          transform: rotate(55deg);
        }

        .ai-hud-circle::after {
          transform: rotate(-55deg);
        }

        /* SCRITTA SULLA LINEA */

        .ai-experience-scene-caption {
          width: min(1380px, 100%);
          margin: 50px auto 0;
          display: flex;
          align-items: center;
          gap: 14px;
          color: rgba(117, 203, 255, .65);
          font: 9px var(--font-space-mono), monospace;
          letter-spacing: .16em;
        }

        .ai-experience-scene-caption::before {
          content: "";
          flex: 1;
          height: 1px;
          background: rgba(69, 190, 255, .20);
        }

        /* CHIUSURA */

        .ai-experience-closing {
          width: min(1380px, 100%);
          margin: 20px auto 0;
          font: 600 clamp(18px, 2.4vw, 29px)/1.3 var(--font-syne), sans-serif;
          letter-spacing: -.03em;
        }

        .ai-experience-closing span {
          color: #39ceff;
          text-shadow: 0 0 20px rgba(0, 170, 255, .25);
        }

        @media (max-width: 950px) {
          .ai-experience-inner {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .ai-experience-content {
            max-width: 650px;
          }

          .ai-experience-scene {
            height: min(570px, 75vw);
            min-height: 380px;
          }

          .ai-experience-scene-caption {
            margin-top: 35px;
          }
        }

        @media (max-width: 550px) {
          .ai-experience {
            padding: 75px 6%;
          }

          .ai-experience h2 {
            font-size: clamp(2.1rem, 9vw, 3rem);
          }

          .ai-experience-scene {
            min-height: 340px;
            height: 90vw;
          }

          .ai-hud-hand {
            width: 76px;
            height: 110px;
            left: 0;
          }

          .ai-hud-brain {
            width: 85px;
            height: 90px;
            right: 0;
          }

          .ai-hud-atom {
            width: 80px;
            height: 95px;
            right: 0;
          }

          .ai-experience-scene-caption {
            font-size: 7px;
          }
        }

        @media (prefers-reduced-motion: no-preference) {
          .ai-experience-aura {
            animation: aiAura 7s ease-in-out infinite alternate;
          }

          .ai-lines-glow {
            animation: aiLines 1.8s ease-in-out infinite alternate;
          }

          .ai-touch-glow {
            animation: aiGlow 1.2s ease-in-out infinite alternate;
          }

          .ai-touch-ring {
            animation: aiRing 2.4s ease-out infinite;
          }

          .ai-touch-ring:last-of-type {
            animation-delay: 1.2s;
          }

          @keyframes aiGlow {
            from { opacity: .3; transform: scale(.85); }
            to { opacity: .9; transform: scale(1.1); }
          }

          @keyframes aiRing {
            from { opacity: .9; transform: scale(.45); }
            to { opacity: 0; transform: scale(1.35); }
          }

          @keyframes aiAura {
            from { opacity: .65; transform: scale(.94); }
            to { opacity: 1; transform: scale(1.06); }
          }

 
          @keyframes aiLines {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        }
      `}</style>

      <div className="ai-experience-inner">
        <div className="ai-experience-content">
          <div className="ai-experience-kicker">
            INTERAZIONE · INTELLIGENZA ARTIFICIALE
          </div>

          <h2>
            TOCCA CON MANO
            <span>LA POTENZA DELL&apos;AI.</span>
          </h2>

          <div className="ai-experience-copy">
            <p>
              E se potessi controllare un&apos;esperienza digitale
              senza mouse e tastiera?
            </p>

            <p>
              La webcam rileva i movimenti delle tue mani,
              l&apos;intelligenza artificiale interpreta i gesti
              e un universo di particelle 3D reagisce in tempo reale.
            </p>

            <p>
              Apri il browser, attiva la webcam e diventa tu stesso
              il controller.
            </p>
          </div>

          <div className="ai-experience-action">
            <Link
              className="ar-services-cta"
              href="/zen-particles"
              style={{ borderRadius: 999 }}
            >
              VIVI L&apos;ESPERIENZA <span>↗</span>
            </Link>
          </div>
        </div>

        <div className="ai-experience-scene">
          <div className="ai-experience-aura" />

          <div className="ai-hud ai-hud-hand">
            <span className="ai-hud-label">HAND TRACKING</span>
            <div className="ai-hud-circle" />
            <span className="ai-hud-data">GESTURE: ACTIVE</span>
          </div>

          <div className="ai-hud ai-hud-brain">
            <span className="ai-hud-label">NEURAL NETWORK</span>
            <div className="ai-hud-circle" />
            <span className="ai-hud-data">AI SYSTEM / 01</span>
          </div>

          <div className="ai-hud ai-hud-atom">
            <span className="ai-hud-label">PARTICLE ENGINE</span>
            <div className="ai-hud-circle" />
            <span className="ai-hud-data">3D RENDER: ON</span>
          </div>

          <div className="ai-experience-portrait">
            <Image
              src="/ai-experience/ai.png"
              alt="Ritratto illustrato in stile digitale futuristico"
              fill
              sizes="(max-width: 950px) 100vw, 55vw"
            />
          </div>

          <svg
            className="ai-orbits"
            viewBox="0 0 1344 896"
            preserveAspectRatio="xMidYMax meet"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="ai-touch-glow">
                <stop offset="0%" stopColor="#fff" stopOpacity=".7" />
                <stop offset="35%" stopColor="#56eaff" stopOpacity=".5" />
                <stop offset="100%" stopColor="#168cff" stopOpacity="0" />
              </radialGradient>

              {/* La maschera illumina solo le scie già presenti nella foto */}
              <mask id="ai-lines-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1344" height="896">
                <g className="ai-lines-shape">
                <path d="M1180 230 C1250 235 1285 265 1245 290 C1190 350 1100 405 995 425" />
                <path d="M1148 690 C1120 630 1030 560 930 560 C820 560 750 640 640 710 C560 760 490 780 420 778" />
                <path d="M1150 692 C1070 735 970 735 880 775 C780 825 710 865 620 857 C580 852 550 835 530 815" />
                <path d="M440 385 C345 430 240 540 228 630 C220 700 265 725 340 715" />
                <path d="M430 470 C355 505 272 575 270 635 C272 665 288 680 305 688" />
                </g>
                <ellipse cx="490" cy="610" rx="130" ry="170" fill="#000" />
              </mask>
            </defs>


            <g mask="url(#ai-lines-mask)">
              <image
                className="ai-lines-glow"
                href="/ai-experience/ai.png"
                width="1344"
                height="896"
              />
            </g>

            <circle className="ai-touch-glow" cx="530" cy="440" r="105" fill="url(#ai-touch-glow)" />
            <circle className="ai-touch-ring" cx="530" cy="440" r="80" />
            <circle className="ai-touch-ring" cx="530" cy="440" r="80" />
          </svg>
        </div>
      </div>

      <div className="ai-experience-scene-caption">
        HUMAN GESTURE · AI · 3D PARTICLES
      </div>

      <div className="ai-experience-closing">
        Il futuro dell&apos;interazione non si guarda.{" "}
        <span>Si vive.</span>
      </div>
    </section>
  );
}
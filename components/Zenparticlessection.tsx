// 📁 FILE PATH: src/components/zenparticles/ZenParticlesSection.tsx
"use client";

import { useState, useRef, useEffect, useMemo, memo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShapeType, HandData, GestureType } from "../components/zen-particles/types";
import { ParticleSystem } from "../components/Particlesystem";
import { HandTracker } from "../components/Handtracker";
import { Controls } from "../components/Controls";
import { LeftPanel } from "../components/zen-particles/LeftPanel";




// ─── Costanti ─────────────────────────────────────────────────────────────────

const COLORS = ["#3b82f6","#8b5cf6","#ec4899","#f97316","#10b981","#f59e0b","#06b6d4","#ffffff"];

const GLOBAL_KEYFRAMES = "";
const zp = {
  title: "Controlla l'universo",
  title_italic: "con le tue mani",
  subtitle: "Nessun controller. Nessun dispositivo.",
  subtitle_bold: "Solo la tua mano.",
  body: "Muovi la mano davanti alla videocamera per interagire con le particelle in tempo reale.",
  body_footer: "INTERAZIONE GESTUALE · PARTICLE SYSTEM",
  how_to: "COME UTILIZZARE",
  steps: [
    { icon: "🖐", n: "01", title: "Apri la mano", desc: "Avvicina la mano alla videocamera e muovila per interagire con la sfera." },
    { icon: "✊", n: "02", title: "Chiudi il pugno", desc: "Cambia la forma delle particelle." },
    { icon: "🤌", n: "03", title: "Unisci le dita", desc: "Cambia il colore delle particelle." },
    { icon: "🙌", n: "04", title: "Usa entrambe le mani", desc: "Attiva l'effetto Big Bang." },
  ],
  controls: {
    title: "Pannello di controllo",
    shape: "Forma",
    gestures: "Gesti",
    gesture_open: { label: "Mano aperta", action: "Interazione" },
    gesture_fist: { label: "Pugno", action: "Cambia forma" },
    gesture_pinch: { label: "Pizzico", action: "Cambia colore" },
    gesture_both_hands: { label: "Due mani", action: "Big Bang" },
  },
};


const CHROME_GRADIENT_STYLE: React.CSSProperties = {
  backgroundImage: "linear-gradient(135deg,#fff 0%,#dcdcdc 30%,#fff 50%,#b5b5b5 70%,#fff 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

type ToastKey = "fist" | "pinch" | "bigbang" | "";

const DEFAULT_HAND: HandData = {
  tension: 0, isTracking: false,
  handX: 0.5, handY: 0.5, openness: 1,
  yaw: 0, pitch: 0, roll: 0,
  gesture: "none", gestureDelta: 0,
  secondHandActive: false, bothHandsOpen: false,
};

// ─── AmbientBg — statico, mai re-renderato ────────────────────────────────────

const AmbientBg = memo(function AmbientBg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse 80% 60% at 50% 50%,#02040f 0%,#000308 100%)" }} />
      <div className="absolute" style={{ width:"70%",height:"70%",top:"-10%",left:"-15%",background:"radial-gradient(ellipse at 40% 50%,rgba(59,130,246,.05) 0%,transparent 65%)",filter:"blur(60px)" }} />
      <div className="absolute" style={{ width:"60%",height:"60%",bottom:"-5%",right:"-10%",background:"radial-gradient(ellipse at 60% 50%,rgba(139,92,246,.045) 0%,transparent 65%)",filter:"blur(60px)" }} />
      <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse 90% 90% at 50% 50%,transparent 40%,rgba(0,0,0,.55) 100%)" }} />
      <div className="absolute inset-0" style={{ backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,255,255,.007) 3px,rgba(255,255,255,.007) 4px)" }} />
    </div>
  );
});

// ─── CornerDecor — statico ────────────────────────────────────────────────────

const CornerDecor = memo(function CornerDecor() {
  const b = "1px solid rgba(59,130,246,.8)";
  const base: React.CSSProperties = { position:"absolute", width:22, height:22, opacity:0.18 };
  const corners: React.CSSProperties[] = [
    { ...base, top:22,    left:22,  borderTop:b,    borderLeft:b   },
    { ...base, top:22,    right:22, borderTop:b,    borderRight:b  },
    { ...base, bottom:22, left:22,  borderBottom:b, borderLeft:b   },
    { ...base, bottom:22, right:22, borderBottom:b, borderRight:b  },
  ];
  return <>{corners.map((s,i) => <div key={i} style={s} />)}</>;
});

// ─── BigBangFlash ─────────────────────────────────────────────────────────────

const BigBangFlash = memo(function BigBangFlash({ active }: { active: boolean }) {
  return (
    <div
      className="absolute inset-0 z-30 pointer-events-none"
      style={{
        background: "radial-gradient(ellipse at 50% 50%,rgba(251,191,36,.45) 0%,rgba(239,68,68,.18) 35%,transparent 70%)",
        opacity: active ? 1 : 0,
        transition: active
          ? "opacity 0.15s ease-out"
          : "opacity 1.2s ease-in",
      }}
    />
  );
});

// ─── GestureToast ─────────────────────────────────────────────────────────────

function GestureToast({ toastKey, fistSub, pinchSub, bigbangSub }: {
  toastKey:    ToastKey;
  fistSub:     string;
  pinchSub:    string;
  bigbangSub:  string;
}) {
  type ToastInfo = { icon: string; label: string; color: string; sub: string };
  const TOAST: Record<Exclude<ToastKey,"">, ToastInfo> = {
    fist:    { icon:"✊",  label:"SHAPE →",   color:"#f97316", sub: fistSub    },
    pinch:   { icon:"🤌",  label:"COLOR →",   color:"#ec4899", sub: pinchSub   },
    bigbang: { icon:"🙌",  label:"BIG BANG",  color:"#fbbf24", sub: bigbangSub },
  };
  const info  = toastKey ? TOAST[toastKey as Exclude<ToastKey,"">] : null;
  const isBB  = toastKey === "bigbang";

  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
      <AnimatePresence mode="wait">
        {info && (
          <motion.div key={toastKey}
            initial={{ opacity:0, y:-8, scale:0.9 }}
            animate={{ opacity:1, y:0, scale:isBB?[1,1.04,1.01]:1 }}
            exit={{ opacity:0, y:-6, scale:0.92 }}
            transition={{ duration:isBB?0.35:0.14, ease:"easeOut" }}
            className="relative flex items-center gap-3 px-5 py-2.5 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(4,6,15,.93)",
              border: `1px solid ${info.color}42`,
              backdropFilter: "blur(24px)",
              boxShadow: `0 0 ${isBB?50:22}px ${info.color}${isBB?"44":"1e"}`,
            }}
          >
            {isBB && (
              <motion.div
                className="absolute inset-0"
                style={{ width:"60%", background:`linear-gradient(90deg,transparent,${info.color}22,transparent)` }}
                initial={{ x:"-100%" }} animate={{ x:"210%" }}
                transition={{ duration:0.6, ease:"easeOut" }}
              />
            )}
            <span style={{ fontSize:isBB?26:20 }} className="relative">{info.icon}</span>
            <div className="relative">
              <div style={{ fontSize:isBB?15:11, fontWeight:700, color:info.color, fontFamily:"monospace", letterSpacing:".12em", textShadow:`0 0 10px ${info.color}60` }}>
                {info.label}
              </div>
              <div style={{ fontSize:9, letterSpacing:".08em", color:"rgba(255,255,255,.28)", marginTop:2 }}>
                {info.sub}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── ControlPanel ─────────────────────────────────────────────────────────────

interface ControlPanelProps {
  entered:        boolean;
  shape:          ShapeType;
  color:          string;
  handData:       HandData;
  handEnabled:    boolean;
  onShapeChange:  (s: ShapeType) => void;
  onColorChange:  (c: string) => void;
  onToggleHand:   () => void;
  controlsLabels: React.ComponentProps<typeof Controls>["labels"];
}

function ControlPanel({
  entered, shape, color, handData, handEnabled,
  onShapeChange, onColorChange, onToggleHand, controlsLabels,
}: ControlPanelProps) {
  return (
    <motion.div
      initial={{ opacity:0, x:18 }}
      animate={entered ? { opacity:1, x:0 } : {}}
      transition={{ duration:0.45, delay:0.3, ease:"easeOut" }}
      className="zp-right absolute right-6 top-6 z-20"
      style={{ width:252 }}
    >
      <div style={{
        background:"rgba(4,6,15,.86)", backdropFilter:"blur(32px)",
        border:"1px solid rgba(255,255,255,.08)", borderRadius:20,
        padding:"20px 18px", maxHeight:"calc(100vh - 48px)", overflowY:"auto",
        boxShadow:"inset 0 1px 0 rgba(255,255,255,.055), 0 24px 48px rgba(0,0,0,.45)",
      }}>
        <Controls
          shape={shape} color={color} handData={handData}
          handTrackingEnabled={handEnabled}
          onShapeChange={onShapeChange} onColorChange={onColorChange}
          onToggleHandTracking={onToggleHand}
          labels={controlsLabels}
        />
      </div>
    </motion.div>
  );
}

// ─── IdleHint ─────────────────────────────────────────────────────────────────

const IdleHint = memo(function IdleHint({ tracking }: { tracking: boolean }) {
  return (
    <AnimatePresence>
      {!tracking && (
        <motion.div
          initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          transition={{ duration:0.5 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
        >
          <span
            style={{
              fontSize: 64,
              animation: "idlePulse 3.5s ease-in-out infinite",
            }}
          >
            ✋
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

// ─── HandDataBridge ───────────────────────────────────────────────────────────

interface HandDataBridgeProps {
  shape:          ShapeType;
  color:          string;
  handEnabled:    boolean;
  entered:        boolean;
  onShapeChange:  (s: ShapeType) => void;
  onColorChange:  (c: string) => void;
  onToggleHand:   () => void;
  controlsLabels: React.ComponentProps<typeof Controls>["labels"];
  onHandData:     (d: HandData) => void;
}

function HandDataBridge({
  shape, color, handEnabled, entered,
  onShapeChange, onColorChange, onToggleHand, controlsLabels,
  onHandData,
}: HandDataBridgeProps) {
  const [handData, setHandData]     = useState<HandData>(DEFAULT_HAND);
  const [toastKey, setToastKey]     = useState<ToastKey>("");
  const [bbActive, setBbActive]     = useState(false);

  const prevHandRef     = useRef<HandData>(DEFAULT_HAND);
  const prevGestureRef  = useRef<GestureType>("none");
  const prevBothOpenRef = useRef(false);
  const bigBangCDRef    = useRef(0);
  const toastTimerRef   = useRef<NodeJS.Timeout | null>(null);

  const showToast = useCallback((key: ToastKey, ms = 1200) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastKey(key);
    toastTimerRef.current = setTimeout(() => setToastKey(""), ms);
  }, []);

  const handleHandData = useCallback((data: HandData) => {
    const prev = prevHandRef.current;

    onHandData(data);

    const uiChanged =
      data.isTracking       !== prev.isTracking       ||
      data.secondHandActive !== prev.secondHandActive  ||
      data.gesture          !== prev.gesture           ||
      data.bothHandsOpen    !== prev.bothHandsOpen     ||
      Math.abs(data.openness - prev.openness) > 0.02;

    if (uiChanged) {
      prevHandRef.current = data;
      setHandData(data);
    }

    if (data.bothHandsOpen && !prevBothOpenRef.current && bigBangCDRef.current <= 0) {
      bigBangCDRef.current = 90;
      setBbActive(true);
      showToast("bigbang", 1800);
      setTimeout(() => setBbActive(false), 1400);
    }
    prevBothOpenRef.current = data.bothHandsOpen;
    if (bigBangCDRef.current > 0) bigBangCDRef.current--;

    const g = data.gesture;
    if (g !== prevGestureRef.current) {
      prevGestureRef.current = g;
      if (g === "fist"  && !data.bothHandsOpen) showToast("fist",  900);
      if (g === "pinch" && data.gestureDelta > 0.25) showToast("pinch", 1100);
    }
  }, [onHandData, showToast]);

  return (
    <>
      <BigBangFlash active={bbActive} />

      <GestureToast
        toastKey={toastKey}
        fistSub={controlsLabels?.gesture_fist?.action ?? "Change shape"}
        pinchSub={controlsLabels?.gesture_pinch?.action ?? "Change color"}
        bigbangSub={controlsLabels?.gesture_both?.action ?? "Both hands"}
      />

      <ControlPanel
        entered={entered} shape={shape} color={color}
        handData={handData} handEnabled={handEnabled}
        onShapeChange={onShapeChange} onColorChange={onColorChange}
        onToggleHand={onToggleHand} controlsLabels={controlsLabels}
      />

      <IdleHint tracking={handData.isTracking} />

      <HandTracker onHandData={handleHandData} active={handEnabled} />
    </>
  );
}

// ─── ZenParticlesSection ─────────────────────────────────────────────────────

export function ZenParticlesSection() {
  const router = useRouter();



  const [shape,       setShape]       = useState<ShapeType>("sphere");
  const [color,       setColor]       = useState("#3b82f6");

  useEffect(() => {
    const onColor = (e: Event) => setColor((e as CustomEvent<string>).detail);
    window.addEventListener("zen-color", onColor);
    return () => window.removeEventListener("zen-color", onColor);
  }, []);
  const [handEnabled, setHandEnabled] = useState(false);
  const [entered,     setEntered]     = useState(false);

  const particleHandRef   = useRef<HandData>(DEFAULT_HAND);
  const [particleHand, setParticleHand] = useState<HandData>(DEFAULT_HAND);
  const particleFrameRef  = useRef<number | null>(null);

  const onHandDataForParticle = useCallback((data: HandData) => {
    particleHandRef.current = data;
    if (particleFrameRef.current === null) {
      particleFrameRef.current = requestAnimationFrame(() => {
        setParticleHand(particleHandRef.current);
        particleFrameRef.current = null;
      });
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setEntered(true), 80);
    return () => clearTimeout(id);
  }, []);


  const steps    = zp?.steps ?? [];
  const controls = zp?.controls;

  const controlsLabels: React.ComponentProps<typeof Controls>["labels"] = useMemo(() => ({
    controlPanel:  controls?.title,
    shape:         controls?.shape,
    gestures:      controls?.gestures,
    gesture_open:  controls?.gesture_open,
    gesture_fist:  controls?.gesture_fist,
    gesture_pinch: controls?.gesture_pinch,
    gesture_both:  controls?.gesture_both_hands,
  }), [controls]);

  return (
    <section className="relative w-full select-none overflow-hidden" style={{ height:"100vh" }}>
      <style>{`
        ${GLOBAL_KEYFRAMES}
        @keyframes idlePulse {
          0%, 100% { opacity: 0.38; }
          50%       { opacity: 0.72; }
        }

        /* Desktop: mostra pannello collassabile, nascondi drawer mobile */
        @media (min-width: 768px) {
          .zp-left          { display: block !important; }
          .zp-mobile-drawer { display: none  !important; }
          .zp-right         { width: 252px; }
        }

        /* Tablet */
        @media (min-width: 768px) and (max-width: 1080px) {
          .zp-right { width: 220px !important; }
        }

        /* Mobile: nascondi pannello desktop, mostra drawer */
        @media (max-width: 767px) {
          .zp-left  { display: none !important; }
          .zp-right {
            width:      calc(100% - 32px) !important;
            top:        auto   !important;
            bottom:     80px   !important;
            right:      16px   !important;
            left:       16px   !important;
            max-height: 42vh;
          }
        }
      `}</style>

      <AmbientBg />
      <motion.button
        type="button"
        onClick={() => {
          sessionStorage.setItem("skipHomeLoader", "1")
          router.push("/")
        }}
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="absolute bottom-6 left-6 z-50 flex items-center gap-3 rounded-full px-5 py-3"
        style={{
          background: "rgba(5,12,30,.78)",
          border: "1px solid rgba(59,130,246,.4)",
          color: "#dceaff",
          backdropFilter: "blur(20px)",
          boxShadow: "0 0 25px rgba(59,130,246,.15)",
          fontFamily: "var(--font-michroma), sans-serif",
          fontSize: "9px",
          letterSpacing: ".12em",
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: 17 }}>←</span>
        TORNA ALLA HOME
      </motion.button>


      <ParticleSystem
        shape={shape} color={color} handData={particleHand}
        className="absolute inset-0 w-full h-full z-10"
      />

      <CornerDecor />

      <LeftPanel
        entered={entered}
        title={zp?.title ?? "Control the universe"}
        titleItalic={zp?.title_italic ?? "with your hands"}
        subtitle={zp?.subtitle ?? "No controller. No device."}
        subtitleBold={zp?.subtitle_bold ?? "Just your hand."}
        body={zp?.body ?? ""}
        bodyFooter={zp?.body_footer ?? ""}
        howTo={zp?.how_to ?? "How to use"}
        steps={steps}
      />

      <HandDataBridge
        shape={shape} color={color}
        handEnabled={handEnabled} entered={entered}
        onShapeChange={setShape} onColorChange={setColor}
        onToggleHand={() => setHandEnabled(p => !p)}
        controlsLabels={controlsLabels}
        onHandData={onHandDataForParticle}
      />
    </section>
  );
}
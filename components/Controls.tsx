// 📁 FILE PATH: src/components/Controls.tsx
"use client";

import { motion } from "framer-motion";
import { ShapeType, HandData } from "./zenparticles/types";

interface ControlsProps {
  shape:               ShapeType;
  color:               string;
  handData:            HandData;
  handTrackingEnabled: boolean;
  onShapeChange:       (s: ShapeType) => void;
  onColorChange:       (c: string) => void;
  onToggleHandTracking: () => void;
  labels?: {
    controlPanel?: string;
    shape?:        string;
    gestures?:     string;
    secondHand?:   string;
    openness?:     string;
    on?:           string;
    off?:          string;
    gesture_open?:  { label: string; action: string };
    gesture_fist?:  { label: string; action: string };
    gesture_pinch?: { label: string; action: string };
    gesture_both?:  { label: string; action: string };
  };
}

const SHAPES: { type: ShapeType; label: string; emoji: string }[] = [
  { type: "sphere",    label: "Sphere",  emoji: "◎" },
  { type: "saturn",    label: "Saturn",  emoji: "◉" },
  { type: "flower",    label: "Flower",  emoji: "✿" },
  { type: "fireworks", label: "Burst",   emoji: "✦" },
];

// FIX: COLORS definito qui (era presente in ZenParticlesSection e ParticleSystem ma
// non in Controls, rendendo onColorChange mai utilizzato — il color picker era assente)
const COLORS: { hex: string; label: string }[] = [
  { hex: "#3b82f6", label: "Blue"    },
  { hex: "#8b5cf6", label: "Violet"  },
  { hex: "#ec4899", label: "Pink"    },
  { hex: "#f97316", label: "Orange"  },
  { hex: "#10b981", label: "Green"   },
  { hex: "#f59e0b", label: "Amber"   },
  { hex: "#06b6d4", label: "Cyan"    },
  { hex: "#ffffff", label: "White"   },
];

export function Controls({
  shape,
  color,
  handData,
  handTrackingEnabled,
  onShapeChange,
  onColorChange,
  onToggleHandTracking,
  labels = {},
}: ControlsProps) {
  const openness = Math.round(handData.openness * 100);

  const activeGesture =
    handData.bothHandsOpen ? "both" :
    handData.gesture !== "none" ? handData.gesture :
    null;

  const GESTURES = [
    { key:"open",  icon:"🖐", label: labels.gesture_open?.label  ?? "Open Hand", action: labels.gesture_open?.action  ?? "Zoom in"      },
    { key:"fist",  icon:"✊", label: labels.gesture_fist?.label  ?? "Fist",      action: labels.gesture_fist?.action  ?? "Change shape" },
    { key:"pinch", icon:"🤌", label: labels.gesture_pinch?.label ?? "Pinch",     action: labels.gesture_pinch?.action ?? "Change color" },
    { key:"both",  icon:"🙌", label: labels.gesture_both?.label  ?? "Both Hands",action: labels.gesture_both?.action  ?? "BIG BANG"     },
  ];

  return (
    <div className="w-full flex flex-col gap-6 pointer-events-auto">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[8px] uppercase tracking-[.2em] text-white/25">
            {labels.controlPanel ?? "Control Panel"}
          </div>
          <div className="text-[11px] font-light tracking-[.05em] text-white/50" style={{ fontFamily:"monospace" }}>
            ZEN_PARTICLES
          </div>
        </div>
        <button
          onClick={onToggleHandTracking}
          className="px-3 py-1.5 rounded-md text-[9px] uppercase tracking-widest font-semibold"
          style={{
            color:      handTrackingEnabled ? "white" : "rgba(255,255,255,.35)",
            background: handTrackingEnabled ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.04)",
            border:     "1px solid rgba(255,255,255,.15)",
            boxShadow:  handTrackingEnabled ? "0 0 10px rgba(255,255,255,.25)" : "none",
            transition: "all .2s",
          }}
        >
          ✋ {handTrackingEnabled ? (labels.on ?? "ON") : (labels.off ?? "OFF")}
        </button>
      </div>

      <div className="h-px bg-white/10" />

      {/* SHAPE SELECTOR */}
      <div>
        <div className="text-[8px] uppercase tracking-[.2em] text-white/25 mb-2">
          {labels.shape ?? "Shape"}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {SHAPES.map((s) => {
            const active = shape === s.type;
            return (
              <button key={s.type} onClick={() => onShapeChange(s.type)}
                className="flex flex-col items-center justify-center py-2 rounded-lg"
                style={{
                  background: active ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.04)",
                  border:     `1px solid ${active ? "rgba(255,255,255,.25)" : "rgba(255,255,255,.12)"}`,
                  color:      active ? "white" : "rgba(255,255,255,.35)",
                  transition: "all .2s",
                }}
              >
                <span className="text-[14px]">{s.emoji}</span>
                <span className="text-[9px] tracking-wide">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-white/10" />

      {/* FIX: COLOR PICKER — era completamente assente nel componente originale.
          onColorChange veniva passato ma mai chiamato. */}
      <div>
        <div className="text-[8px] uppercase tracking-[.2em] text-white/25 mb-2">
          Color
        </div>
        <div className="grid grid-cols-4 gap-2">
          {COLORS.map((c) => {
            const active = color === c.hex;
            return (
              <button
                key={c.hex}
                onClick={() => onColorChange(c.hex)}
                title={c.label}
                style={{
                  width: "100%",
                  aspectRatio: "1",
                  borderRadius: 8,
                  background: c.hex,
                  border: active
                    ? "2px solid rgba(255,255,255,.85)"
                    : "2px solid transparent",
                  boxShadow: active
                    ? `0 0 10px ${c.hex}80`
                    : "none",
                  transition: "all .15s",
                  outline: "none",
                  cursor: "pointer",
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="h-px bg-white/10" />

      {/* GESTURE TABLE */}
      <div>
        <div className="text-[8px] uppercase tracking-[.2em] text-white/25 mb-2">
          {labels.gestures ?? "Gestures"}
        </div>
        <table className="w-full text-[11px] text-white/70 border-separate border-spacing-y-2">
          <tbody>
            {GESTURES.map((g) => {
              const on =
                g.key === "open"
                  ? handData.isTracking && handData.gesture === "none" && handData.openness > 0.6
                  : activeGesture === g.key;
              return (
                <tr key={g.key} style={{
                  background: on ? "rgba(255,255,255,.15)" : "rgba(255,255,255,.04)",
                  boxShadow:  on ? "0 0 12px rgba(255,255,255,.25)" : "none",
                  transition: "all .2s",
                }}>
                  <td className="px-3 py-2 w-8 text-center">{g.icon}</td>
                  <td className="px-3 py-2">{g.label}</td>
                  <td className="px-3 py-2 text-white/40">→</td>
                  <td className="px-3 py-2">{g.action}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="h-px bg-white/10" />

      {/* SECOND HAND */}
      {handData.secondHandActive && (
        <div className="flex items-center gap-2">
          {/* FIX: pulse con CSS animation invece di Framer Motion animate array —
              elimina il frame loop JS per una semplice animazione ripetuta */}
          <div
            className="w-2.5 h-2.5 rounded-full bg-white"
            style={{ animation: "secondHandPulse 1.2s ease-in-out infinite" }}
          />
          <style>{`
            @keyframes secondHandPulse {
              0%, 100% { opacity: 1; transform: scale(1);   }
              50%       { opacity: .3; transform: scale(1.4); }
            }
          `}</style>
          <span className="text-[9px] text-white/60 tracking-widest font-mono">
            {labels.secondHand ?? "SECOND HAND DETECTED"}
          </span>
        </div>
      )}

      {/* OPENNESS BAR */}
      {handData.isTracking && (
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-[8px] uppercase tracking-[.15em] text-white/25">
              {labels.openness ?? "Openness"}
            </span>
            <span className="text-[9px] font-mono text-white/60">{openness}%</span>
          </div>
          <div className="h-0.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full" style={{
              width: `${Math.min(openness, 100)}%`,
              background: "linear-gradient(90deg,white,rgba(255,255,255,.5))",
              transition: "width .1s linear",
            }} />
          </div>
        </div>
      )}
    </div>
  );
}
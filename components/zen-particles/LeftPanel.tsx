// 📁 FILE PATH: src/components/zenparticles/LeftPanel.tsx
"use client";

import { memo, useState, useRef } from "react";
import { motion, AnimatePresence, useDragControls, PanInfo } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Step {
  icon:  string;
  n:     string;
  title: string;
  desc:  string;
}

export interface LeftPanelProps {
  entered:      boolean;
  title:        string;
  titleItalic:  string;
  subtitle:     string;
  subtitleBold: string;
  body:         string;
  bodyFooter:   string;
  howTo:        string;
  steps:        Step[];
}

// ─── Shared chrome gradient ───────────────────────────────────────────────────

const CHROME: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(135deg,#fff 0%,#dcdcdc 30%,#fff 50%,#b5b5b5 70%,#fff 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor:  "transparent",
  backgroundClip:       "text",
};

// ─── Inner content (shared between desktop panel and mobile drawer) ───────────

function PanelContent({
  title, titleItalic, subtitle, subtitleBold,
  body, bodyFooter, howTo, steps,
}: Omit<LeftPanelProps, "entered">) {
  return (
    <>
      <h2
        style={{
          fontSize: "clamp(20px, 2.6vw, 34px)",
          fontWeight: 600,
          letterSpacing: "-.04em",
          lineHeight: "1.3em",
          marginBottom: 16,
          paddingBottom: 4,
          ...CHROME,
        }}
      >
        {title}
        <span style={{ display: "block", fontStyle: "italic", paddingBottom: 4, ...CHROME }}>
          {titleItalic}
        </span>
      </h2>

      <p
        style={{
          fontSize: 12.5,
          lineHeight: 1.75,
          color: "rgba(180,210,255,.6)",
          fontFamily: "'Courier New', monospace",
          marginBottom: 20,
          letterSpacing: ".02em",
        }}
      >
        {subtitle}{" "}
        <span style={{ color: "rgba(220,235,255,.85)", fontWeight: 600 }}>{subtitleBold}</span>
        <br /><br />
        {body}
        <br /><br />
        <span
          style={{
            color: "rgba(255,255,255,.35)",
            fontSize: 11,
            letterSpacing: ".06em",
            textTransform: "uppercase",
          }}
        >
          {bodyFooter}
        </span>
      </p>

      <div style={{ height: 1, background: "rgba(255,255,255,.07)", marginBottom: 18 }} />

      <div
        style={{
          fontSize: 9,
          letterSpacing: ".22em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,.2)",
          marginBottom: 12,
          fontFamily: "monospace",
        }}
      >
        {howTo}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {steps.map((s) => (
          <div
            key={s.n}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
              background: "rgba(255,255,255,.03)",
              border: "1px solid rgba(255,255,255,.06)",
              borderRadius: 12,
              padding: "10px 12px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, minWidth: 28 }}>
              <span style={{ fontSize: 16 }}>{s.icon}</span>
              <span style={{ fontSize: 8, fontFamily: "monospace", color: "rgba(255,255,255,.18)", letterSpacing: ".08em" }}>{s.n}</span>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(220,235,255,.85)", marginBottom: 3, letterSpacing: ".02em" }}>
                {s.title}
              </div>
              <div style={{ fontSize: 10.5, lineHeight: 1.55, color: "rgba(180,200,240,.5)", fontFamily: "'Courier New', monospace" }}>
                {s.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── Desktop: collapsible floating panel ─────────────────────────────────────

function DesktopPanel(props: Omit<LeftPanelProps, "entered"> & { entered: boolean }) {
  const [open, setOpen] = useState(false);
  const { entered, ...rest } = props;

  return (
    <motion.div
      className="zp-left absolute left-5 top-5 z-20"
      initial={{ opacity: 0, x: -16 }}
      animate={entered ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 }}
    >
      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Chiudi info" : "Apri info"}
        style={{
          display:         "flex",
          alignItems:      "center",
          gap:             8,
          padding:         "8px 14px",
          borderRadius:    40,
          border:          "1px solid rgba(255,255,255,.13)",
          background:      "rgba(4,6,15,.88)",
          backdropFilter:  "blur(24px)",
          cursor:          "pointer",
          color:           "rgba(220,235,255,.75)",
          fontSize:        12,
          fontFamily:      "monospace",
          letterSpacing:   ".1em",
          boxShadow:       open
            ? "0 0 20px rgba(59,130,246,.18), inset 0 1px 0 rgba(255,255,255,.07)"
            : "inset 0 1px 0 rgba(255,255,255,.06)",
          transition:      "box-shadow .2s",
          whiteSpace:      "nowrap",
          userSelect:      "none",
        }}
      >
        <span style={{ fontSize: 15, lineHeight: 1 }}>{open ? "✕" : "ℹ"}</span>
        <span style={{ ...CHROME, backgroundImage: undefined, WebkitTextFillColor: undefined, color: "rgba(200,220,255,.65)" }}>
          {open ? "CHIUDI" : "COME FUNZIONA"}
        </span>
        {/* Animated dot indicator when closed */}
        {!open && (
          <span
            style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "#3b82f6",
              animation: "infoPulse 2.4s ease-in-out infinite",
              flexShrink: 0,
            }}
          />
        )}
      </button>

      {/* Sliding panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="desktop-panel"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{
              marginTop:       10,
              width:           "clamp(260px, 34vw, 420px)",
              background:      "rgba(4,6,15,.92)",
              backdropFilter:  "blur(32px)",
              border:          "1px solid rgba(255,255,255,.08)",
              borderRadius:    20,
              padding:         "24px 22px 28px",
              maxHeight:       "calc(100vh - 120px)",
              overflowY:       "auto",
              scrollbarWidth:  "thin",
              scrollbarColor:  "rgba(255,255,255,.1) transparent",
              boxShadow:       "inset 0 1px 0 rgba(255,255,255,.05), 0 24px 48px rgba(0,0,0,.55)",
            }}
          >
            <PanelContent {...rest} />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes infoPulse {
          0%, 100% { opacity: .5; transform: scale(1); }
          50%       { opacity: 1;  transform: scale(1.25); }
        }
      `}</style>
    </motion.div>
  );
}

// ─── Mobile: swipe-up drawer ──────────────────────────────────────────────────

function MobileDrawer(props: Omit<LeftPanelProps, "entered">) {
  // Drawer has three states: "peek" (handle visible), "half", "full"
  const [drawerY, setDrawerY] = useState(0); // offset from closed position
  const [isOpen,  setIsOpen]  = useState(false);
  const dragControls          = useDragControls();
  const constraintsRef        = useRef<HTMLDivElement>(null);

  // The drawer sits at bottom. When closed: only the handle shows (~40px).
  // When open: slides up to show content (~60vh).
  const DRAWER_HEIGHT = "70vh";
  const HANDLE_H      = 44;

  function onDragEnd(_: unknown, info: PanInfo) {
    // if dragged up significantly → open; dragged down → close
    if (info.offset.y < -40 || info.velocity.y < -200) {
      setIsOpen(true);
    } else if (info.offset.y > 40 || info.velocity.y > 200) {
      setIsOpen(false);
    }
    setDrawerY(0);
  }

  return (
    <div
      className="zp-mobile-drawer"
      style={{
        position:  "fixed",
        bottom:    0,
        left:      0,
        right:     0,
        zIndex:    50,
        display:   "flex",
        alignItems: "flex-end",
        pointerEvents: "none",
      }}
    >
      <motion.div
        ref={constraintsRef}
        drag="y"
        dragControls={dragControls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.3, bottom: 0.15 }}
        onDragEnd={onDragEnd}
        animate={{ y: isOpen ? 0 : `calc(${DRAWER_HEIGHT} - ${HANDLE_H}px)` }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        style={{
          width:          "100%",
          height:         DRAWER_HEIGHT,
          background:     "rgba(4,6,15,.96)",
          backdropFilter: "blur(32px)",
          borderRadius:   "20px 20px 0 0",
          border:         "1px solid rgba(255,255,255,.09)",
          borderBottom:   "none",
          boxShadow:      "0 -8px 40px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.07)",
          display:        "flex",
          flexDirection:  "column",
          pointerEvents:  "auto",
          touchAction:    "none",
          cursor:         isOpen ? "default" : "grab",
        }}
      >
        {/* Drag handle */}
        <div
          onPointerDown={(e) => dragControls.start(e)}
          style={{
            display:         "flex",
            flexDirection:   "column",
            alignItems:      "center",
            padding:         "10px 0 8px",
            cursor:          "grab",
            flexShrink:      0,
            touchAction:     "none",
          }}
        >
          <div style={{
            width:        40,
            height:       4,
            borderRadius: 3,
            background:   "rgba(255,255,255,.22)",
            marginBottom: 6,
          }} />
          {!isOpen && (
            <div style={{
              fontSize:      10,
              fontFamily:    "monospace",
              letterSpacing: ".14em",
              color:         "rgba(255,255,255,.28)",
              textTransform: "uppercase",
              animation:     "mobileHintPulse 2.5s ease-in-out infinite",
            }}>
              ↑ come funziona
            </div>
          )}
        </div>

        {/* Close button when open */}
        {isOpen && (
          <button
            onClick={() => setIsOpen(false)}
            style={{
              position:   "absolute",
              top:        12,
              right:      16,
              background: "rgba(255,255,255,.08)",
              border:     "1px solid rgba(255,255,255,.1)",
              borderRadius: 20,
              color:      "rgba(255,255,255,.5)",
              fontSize:   12,
              padding:    "3px 10px",
              cursor:     "pointer",
              fontFamily: "monospace",
            }}
          >
            ✕
          </button>
        )}

        {/* Scrollable content */}
        <div style={{
          overflowY:      "auto",
          flex:           1,
          padding:        "4px 20px 32px",
          scrollbarWidth: "none",
        }}>
          <PanelContent {...props} />
        </div>
      </motion.div>

      <style>{`
        @keyframes mobileHintPulse {
          0%, 100% { opacity: .28; }
          50%       { opacity: .65; }
        }
      `}</style>
    </div>
  );
}

// ─── LeftPanel — exported, routes to desktop or mobile ───────────────────────

export const LeftPanel = memo(function LeftPanel(props: LeftPanelProps) {
  const { entered, ...rest } = props;
  return (
    <>
      {/* Desktop collapsible — hidden on mobile via CSS in parent */}
      <DesktopPanel entered={entered} {...rest} />
      {/* Mobile drawer — shown only on mobile via CSS in parent */}
      <MobileDrawer {...rest} />
    </>
  );
});
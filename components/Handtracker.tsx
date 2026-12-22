// 📁 FILE PATH: src/components/HandTracker.tsx
"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { HandData, GestureType } from "./zenparticles/types";

interface HandTrackerProps {
  onHandData: (data: HandData) => void;
  active:     boolean;
}

const WRIST      = 0;
const THUMB_TIP  = 4;
const INDEX_MCP  = 5;
const INDEX_TIP  = 8;
const MIDDLE_MCP = 9;
const MIDDLE_TIP = 12;
const RING_TIP   = 16;
const PINKY_MCP  = 17;
const PINKY_TIP  = 20;
const FINGERTIPS = [4, 8, 12, 16, 20];
const PALM_REF   = [0, 5, 9, 13, 17];

const DETECT_INTERVAL = 66;

function dist3(a: number[], b: number[]) {
  return Math.sqrt((a[0]-b[0])**2 + (a[1]-b[1])**2 + (a[2]-b[2])**2);
}
function dist2(a: number[], b: number[]) {
  return Math.sqrt((a[0]-b[0])**2 + (a[1]-b[1])**2);
}
function ema(prev: number, next: number, alpha: number) {
  return prev * (1 - alpha) + next * alpha;
}

function computeRawTension(pts: number[][]): number {
  const palmSize =
    PALM_REF.reduce((a, i) => a + dist3(pts[WRIST], pts[i]), 0) / PALM_REF.length;
  const tipAvg =
    FINGERTIPS.reduce((a, i) => a + dist3(pts[WRIST], pts[i]), 0) / FINGERTIPS.length;
  return 1 - Math.max(0, Math.min(1, tipAvg / (palmSize * 2.4)));
}

const DEFAULT: HandData = {
  tension: 0, isTracking: false,
  handX: 0.5, handY: 0.5, openness: 1,
  yaw: 0, pitch: 0, roll: 0,
  gesture: "none", gestureDelta: 0,
  bothHandsOpen: false, secondHandActive: false,
};

// ─── Error types ──────────────────────────────────────────────────────────────

type TrackerError =
  | { type: "permission";  msg: string }
  | { type: "no_camera";   msg: string }
  | { type: "model";       msg: string }
  | { type: "unknown";     msg: string };

function classifyError(e: unknown): TrackerError {
  const msg = (e instanceof Error ? e.message : String(e)) ?? "";
  const name = e instanceof Error ? e.name : "";

  if (
    msg.includes("SECURE_CONTEXT_REQUIRED")
  ) {
    return {
      type: "unknown",
      msg: "Fotocamera non disponibile: apri il sito su localhost oppure tramite una connessione HTTPS."
    };
  }

  if (
    name === "NotAllowedError" ||
    msg.toLowerCase().includes("permission") ||
    msg.toLowerCase().includes("denied") ||
    msg.toLowerCase().includes("notallowed")
  ) {
    return { type: "permission", msg: "Permesso fotocamera negato dal browser." };
  }
  if (
    name === "NotFoundError" ||
    name === "DevicesNotFoundError" ||
    msg.toLowerCase().includes("notfound") ||
    msg.toLowerCase().includes("no camera") ||
    msg.toLowerCase().includes("no video")
  ) {
    return { type: "no_camera", msg: "Nessuna fotocamera trovata." };
  }
  if (
    msg.toLowerCase().includes("wasm") ||
    msg.toLowerCase().includes("mediapipe") ||
    msg.toLowerCase().includes("model") ||
    msg.toLowerCase().includes("fetch") ||
    msg.toLowerCase().includes("load") ||
    msg.toLowerCase().includes("failed to fetch")
  ) {
    return { type: "model", msg: "Impossibile caricare il modello AI." };
  }
  return { type: "unknown", msg: msg || "Errore sconosciuto." };
}

// ─── Error UI ─────────────────────────────────────────────────────────────────

function ErrorBanner({
  error,
  onRetry,
}: {
  error: TrackerError;
  onRetry: () => void;
}) {
  const icons: Record<TrackerError["type"], string> = {
    permission: "🚫",
    no_camera:  "📷",
    model:      "🧠",
    unknown:    "⚠",
  };

  const hints: Record<TrackerError["type"], string> = {
    permission: "Clicca sull'icona 🔒 nella barra URL → Fotocamera → Consenti, poi riprova.",
    no_camera:  "Controlla che la webcam sia collegata e non usata da un'altra app.",
    model:      "Controlla la connessione internet — il modello viene scaricato al primo avvio.",
    unknown:    "Riprova. Se il problema persiste apri la console (F12) per dettagli.",
  };

  return (
    <div
      style={{
        position:       "absolute",
        bottom:         20,
        left:           "50%",
        transform:      "translateX(-50%)",
        zIndex:         50,
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        gap:            8,
        padding:        "14px 20px",
        borderRadius:   14,
        background:     "rgba(10,4,4,.92)",
        border:         "1px solid rgba(239,68,68,.35)",
        backdropFilter: "blur(20px)",
        boxShadow:      "0 0 24px rgba(239,68,68,.12)",
        maxWidth:       340,
        textAlign:      "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 18 }}>{icons[error.type]}</span>
        <span style={{ fontSize: 12, color: "rgba(255,160,160,.9)", fontFamily: "monospace", fontWeight: 600 }}>
          {error.msg}
        </span>
      </div>
      <p style={{ fontSize: 10, color: "rgba(255,200,200,.45)", fontFamily: "monospace", lineHeight: 1.55, margin: 0 }}>
        {hints[error.type]}
      </p>
      <button
        onClick={onRetry}
        style={{
          marginTop:    4,
          padding:      "5px 18px",
          borderRadius: 20,
          border:       "1px solid rgba(239,68,68,.4)",
          background:   "rgba(239,68,68,.1)",
          color:        "rgba(255,180,180,.85)",
          fontSize:     10,
          fontFamily:   "monospace",
          letterSpacing: ".12em",
          cursor:       "pointer",
          textTransform: "uppercase",
        }}
      >
        ↺ Riprova
      </button>
    </div>
  );
}

// ─── Loading UI ───────────────────────────────────────────────────────────────

function LoadingBanner({ step }: { step: string }) {
  return (
    <div
      style={{
        position:       "absolute",
        bottom:         20,
        left:           "50%",
        transform:      "translateX(-50%)",
        zIndex:         50,
        display:        "flex",
        alignItems:     "center",
        gap:            10,
        padding:        "10px 20px",
        borderRadius:   14,
        background:     "rgba(4,6,15,.88)",
        border:         "1px solid rgba(255,255,255,.1)",
        backdropFilter: "blur(20px)",
      }}
    >
      <span style={{ fontSize: 14, animation: "lpSpin 1s linear infinite" }}>⟳</span>
      <span style={{ fontSize: 11, color: "rgba(180,210,255,.6)", fontFamily: "monospace" }}>
        {step}
      </span>
      <style>{`@keyframes lpSpin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ─── HandTracker ──────────────────────────────────────────────────────────────

export function HandTracker({ onHandData, active }: HandTrackerProps) {
  const videoRef      = useRef<HTMLVideoElement>(null);
  const [status,      setStatus]   = useState<"idle" | "loading_model" | "loading_camera" | "active" | "error">("idle");
  const [loadStep,    setLoadStep] = useState("");
  const [trackerError, setTrackerError] = useState<TrackerError | null>(null);

  const animFrameRef  = useRef<number>(0);
  const landmarkerRef = useRef<any>(null);
  const streamRef     = useRef<MediaStream | null>(null);
  const mountedRef    = useRef(true);
  const retryKeyRef   = useRef(0); // incrementato ad ogni retry per resettare l'effect

  const sm = useRef({ tension: 0, x: 0.5, y: 0.5, yaw: 0, pitch: 0, roll: 0 });
  const lastGesture   = useRef<GestureType>("none");
  const gestureHold   = useRef(0);
  const pinchActiveRef = useRef(false);
  const lastDetectRef = useRef(0);

  const onHandDataRef = useRef(onHandData);
  useEffect(() => { onHandDataRef.current = onHandData; }, [onHandData]);

  const detectGesture = useCallback(
    (pts: number[][], tension: number, palmSize: number): { gesture: GestureType; delta: number } => {
      const indexExtended  = pts[INDEX_TIP][1]  < pts[INDEX_MCP][1]  - palmSize * 0.15;
      const middleCurled   = pts[MIDDLE_TIP][1] > pts[MIDDLE_MCP][1] - palmSize * 0.05;
      const ringCurled     = pts[RING_TIP][1]   > pts[PINKY_MCP][1]  - palmSize * 0.05;
      const pinkyCurled    = pts[PINKY_TIP][1]  > pts[PINKY_MCP][1]  - palmSize * 0.05;

      // Pinch con isteresi: soglia di chiusura e apertura separate.
      const pinchDist = dist2(pts[THUMB_TIP], pts[INDEX_TIP]);
      const normalizedPinch = pinchDist / Math.max(palmSize, 0.0001);

      if (!pinchActiveRef.current && normalizedPinch < 0.42) {
        pinchActiveRef.current = true;
      } else if (pinchActiveRef.current && normalizedPinch > 0.58) {
        pinchActiveRef.current = false;
      }

      if (pinchActiveRef.current) {
        return {
          gesture: "pinch",
          delta: Math.max(0, Math.min(1, (0.58 - normalizedPinch) / 0.58)),
        };
      }

      if (indexExtended && middleCurled && ringCurled && pinkyCurled && tension > 0.35)
        return { gesture: "point", delta: 1 };

      if (tension > 0.78) return { gesture: "fist", delta: tension };
      if (tension < 0.22) return { gesture: "open", delta: 1 - tension };
      return { gesture: "none", delta: 0 };
    },
    []
  );

  const stopRef = useRef<() => void>(() => {});

  const stop = useCallback(() => {
    cancelAnimationFrame(animFrameRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current  = null;
    landmarkerRef.current = null;
    if (mountedRef.current) setStatus("idle");
    onHandDataRef.current({ ...DEFAULT });
  }, []);

  stopRef.current = stop;

  // ── Tenta con GPU, fallback a CPU ─────────────────────────────────────────
  const createLandmarker = useCallback(async (
    HandLandmarker: any,
    vision: any,
    delegate: "GPU" | "CPU"
  ) => {
    return HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
        delegate,
      },
      runningMode: "VIDEO",
      numHands:    2,
    });
  }, []);

  const start = useCallback(async () => {
    if (!mountedRef.current) return;

    setTrackerError(null);
    setStatus("loading_model");
    setLoadStep("Caricamento modello AI…");

    try {
      // ── 1. Carica MediaPipe ─────────────────────────────────────────────
      const { FilesetResolver, HandLandmarker } = await import("@mediapipe/tasks-vision");
      if (!mountedRef.current) return;

      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );
      if (!mountedRef.current) return;

      // ── 2. Prova GPU, fallback a CPU ────────────────────────────────────
      if (mountedRef.current) setLoadStep("Inizializzazione GPU…");
      try {
        landmarkerRef.current = await createLandmarker(HandLandmarker, vision, "GPU");
      } catch {
        if (!mountedRef.current) return;
        setLoadStep("GPU non disponibile, uso CPU…");
        landmarkerRef.current = await createLandmarker(HandLandmarker, vision, "CPU");
      }
      if (!mountedRef.current) { stopRef.current(); return; }

      // ── 3. Accedi alla camera ───────────────────────────────────────────
      setStatus("loading_camera");
      setLoadStep("Accesso fotocamera…");

      if (
        !window.isSecureContext ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== "function"
      ) {
        throw new Error("SECURE_CONTEXT_REQUIRED");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 256 }, height: { ideal: 256 }, aspectRatio: { ideal: 1 }, facingMode: "user" },
      });
      if (!mountedRef.current) { stream.getTracks().forEach(t => t.stop()); return; }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      if (mountedRef.current) setStatus("active");

      // ── 4. Detection loop ───────────────────────────────────────────────
      const detect = (now: number) => {
        animFrameRef.current = requestAnimationFrame(detect);
        if (!videoRef.current || !landmarkerRef.current) return;
        if (now - lastDetectRef.current < DETECT_INTERVAL) return;
        lastDetectRef.current = now;

        const video = videoRef.current;
        if (video.readyState < 2) return;

        const results = landmarkerRef.current.detectForVideo(video, now);

        if (results.landmarks?.length > 0) {
          const main = results.landmarks[0];
          const pts: number[][] = main.map((p: any) => [p.x, p.y, p.z]);
          const palmSize =
            PALM_REF.reduce((a, i) => a + dist3(pts[WRIST], pts[i]), 0) / PALM_REF.length;

          const tipAvg =
            FINGERTIPS.reduce((a, i) => a + dist3(pts[WRIST], pts[i]), 0) / FINGERTIPS.length;
          const rawTension = 1 - Math.max(0, Math.min(1, tipAvg / (palmSize * 2.4)));

          sm.current.tension = ema(sm.current.tension, rawTension,         0.18);
          sm.current.x       = ema(sm.current.x,       1 - pts[WRIST][0], 0.14);
          sm.current.y       = ema(sm.current.y,        pts[WRIST][1],     0.14);
          sm.current.yaw   = ema(sm.current.yaw,   Math.max(-1, Math.min(1, (pts[INDEX_MCP][0] - pts[PINKY_MCP][0]) * 2.5)), 0.15);
          sm.current.pitch = ema(sm.current.pitch, Math.max(-1, Math.min(1, (pts[WRIST][1] - pts[MIDDLE_MCP][1]) * 3.0)),    0.15);
          sm.current.roll  = ema(sm.current.roll,  Math.max(-1, Math.min(1, (pts[INDEX_MCP][1] - pts[PINKY_MCP][1]) * 3.0)), 0.15);

          const dx     = Math.abs(sm.current.x - (1 - pts[WRIST][0]));
          const isWave = dx > 0.06;
          const waveDelta = Math.min(1, dx * 8);

          let { gesture, delta } = detectGesture(pts, sm.current.tension, palmSize);
          if (isWave) { gesture = "wave"; delta = waveDelta; }

          if (gesture === lastGesture.current) {
            gestureHold.current++;
          } else {
            gestureHold.current = 0;
            lastGesture.current = gesture;
          }
          const requiredHold = gesture === "pinch" ? 2 : 4;
          const stable = gestureHold.current >= requiredHold ? gesture : "none";

          const secondHandActive = results.landmarks.length === 2;
          let bothHandsOpen = false;
          if (secondHandActive) {
            const pts2: number[][] = results.landmarks[1].map((p: any) => [p.x, p.y, p.z]);
            bothHandsOpen = sm.current.tension < 0.25 && computeRawTension(pts2) < 0.25;
          }

          onHandDataRef.current({
            tension:          sm.current.tension,
            isTracking:       true,
            handX:            sm.current.x,
            handY:            sm.current.y,
            openness:         1 - sm.current.tension,
            yaw:              sm.current.yaw,
            pitch:            sm.current.pitch,
            roll:             sm.current.roll,
            gesture:          stable,
            gestureDelta:     delta,
            bothHandsOpen,
            secondHandActive,
          });
        } else {
          sm.current.tension = ema(sm.current.tension, 0, 0.06);
          onHandDataRef.current({
            ...DEFAULT,
            tension: sm.current.tension,
            handX:   sm.current.x,
            handY:   sm.current.y,
          });
        }
      };

      animFrameRef.current = requestAnimationFrame(detect);

    } catch (e: unknown) {
      if (!mountedRef.current) return;
      const classified = classifyError(e);
      console.error("[HandTracker]", classified.type, e);
      setStatus("error");
      setTrackerError(classified);
      onHandDataRef.current({ ...DEFAULT });
    }
  }, [detectGesture, createLandmarker]);

  // ── Cleanup on unmount ────────────────────────────────────────────────────
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopRef.current();
    };
  }, []);

  // ── Start/stop on active + retryKey ──────────────────────────────────────
  useEffect(() => {
    if (active) {
      start();
    } else {
      stopRef.current();
      setTrackerError(null);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, retryKeyRef.current]);

  const handleRetry = useCallback(() => {
    stopRef.current();
    setTrackerError(null);
    setStatus("idle");
    // Incrementa retryKey per far scattare l'effect sopra
    retryKeyRef.current += 1;
    // Forza re-trigger manuale (retryKey è un ref, non uno state)
    start();
  }, [start]);

  if (!active) return null;

  return (
    <>
      <video ref={videoRef} muted playsInline className="hidden" />

      {(status === "loading_model" || status === "loading_camera") && (
        <LoadingBanner step={loadStep} />
      )}

      {status === "error" && trackerError && (
        <ErrorBanner error={trackerError} onRetry={handleRetry} />
      )}
    </>
  );
}
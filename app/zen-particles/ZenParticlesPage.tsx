
"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// --- CONFIG ---
const CONFIG = {
  PARTICLE_COUNT: 180,
  CONNECTION_DISTANCE: 120,
  MOUSE_REPEL_RADIUS: 140,
  MOUSE_ATTRACT_RADIUS: 280,
  ATTRACT_STRENGTH: 0.018,
  REPEL_STRENGTH: 0.055,
  FRICTION: 0.96,
  BASE_SPEED: 0.35,
  GLOW_INTENSITY: 1.8,
} as const;

// --- TYPES ---
interface MouseState {
  x: number;
  y: number;
  active: boolean;
}

// --- HELPERS ---
function randomBetween(a: number, b: number): number {
  return a + Math.random() * (b - a);
}

// Caricamento dinamico degli script MediaPipe
function loadMediaPipeScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`
    );

    if (existing?.dataset.loaded === "true") {
      resolve();
      return;
    }

    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error(`Errore caricamento ${src}`)),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;

    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };

    script.onerror = () => {
      script.remove();
      reject(new Error(`Errore caricamento ${src}`));
    };

    document.head.appendChild(script);
  });
}

class Particle {
  W: number;
  H: number;
  x: number = 0;
  y: number = 0;
  vx: number = 0;
  vy: number = 0;
  radius: number = 0;
  baseRadius: number = 0;
  alpha: number = 0;
  hue: number = 0;
  sat: number = 0;
  lit: number = 0;
  pulseSpeed: number = 0;
  pulseOffset: number = 0;
  life: number = 0;

  constructor(W: number, H: number) {
    this.W = W;
    this.H = H;
    this.reset();
    this.x = randomBetween(0, W);
    this.y = randomBetween(0, H);
  }

  reset(): void {
    this.x = randomBetween(0, this.W);
    this.y = randomBetween(0, this.H);
    this.vx = randomBetween(-CONFIG.BASE_SPEED, CONFIG.BASE_SPEED);
    this.vy = randomBetween(-CONFIG.BASE_SPEED, CONFIG.BASE_SPEED);
    this.radius = randomBetween(1.2, 3.2);
    this.baseRadius = this.radius;
    this.alpha = randomBetween(0.3, 0.85);
    this.hue = randomBetween(170, 240);
    this.sat = randomBetween(55, 90);
    this.lit = randomBetween(60, 85);
    this.pulseSpeed = randomBetween(0.01, 0.025);
    this.pulseOffset = randomBetween(0, Math.PI * 2);
    this.life = 0;
  }

  update(mouse: MouseState, t: number): void {
    this.life += 0.016;
    const pulse = Math.sin(t * this.pulseSpeed * 60 + this.pulseOffset);
    this.radius = this.baseRadius * (1 + 0.25 * pulse);

    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;

    if (mouse.active) {
      if (dist < CONFIG.MOUSE_REPEL_RADIUS) {
        const force = (CONFIG.MOUSE_REPEL_RADIUS - dist) / CONFIG.MOUSE_REPEL_RADIUS;
        this.vx -= (dx / dist) * force * CONFIG.REPEL_STRENGTH * 8;
        this.vy -= (dy / dist) * force * CONFIG.REPEL_STRENGTH * 8;
      } else if (dist < CONFIG.MOUSE_ATTRACT_RADIUS) {
        const force = (dist - CONFIG.MOUSE_REPEL_RADIUS) / (CONFIG.MOUSE_ATTRACT_RADIUS - CONFIG.MOUSE_REPEL_RADIUS);
        this.vx += (dx / dist) * force * CONFIG.ATTRACT_STRENGTH * 6;
        this.vy += (dy / dist) * force * CONFIG.ATTRACT_STRENGTH * 6;
      }
    }

    this.vx *= CONFIG.FRICTION;
    this.vy *= CONFIG.FRICTION;

    const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    if (speed > 4.5) {
      this.vx = (this.vx / speed) * 4.5;
      this.vy = (this.vy / speed) * 4.5;
    }
    if (speed < CONFIG.BASE_SPEED * 0.3) {
      this.vx += randomBetween(-0.08, 0.08);
      this.vy += randomBetween(-0.08, 0.08);
    }

    this.x += this.vx;
    this.y += this.vy;

    if (this.x < -20) this.x = this.W + 20;
    if (this.x > this.W + 20) this.x = -20;
    if (this.y < -20) this.y = this.H + 20;
    if (this.y > this.H + 20) this.y = -20;
  }

  draw(ctx: CanvasRenderingContext2D, _mouse: MouseState, t: number): void {
    const pulse = Math.sin(t * this.pulseSpeed * 60 + this.pulseOffset) * 0.5 + 0.5;

    // Glow
    const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 3.5 * CONFIG.GLOW_INTENSITY);
    grd.addColorStop(0, `hsla(${this.hue},${this.sat}%,${this.lit}%,${this.alpha})`);
    grd.addColorStop(0.4, `hsla(${this.hue},${this.sat}%,${this.lit}%,${this.alpha * 0.35})`);
    grd.addColorStop(1, `hsla(${this.hue},${this.sat}%,${this.lit}%,0)`);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius * 3.5 * CONFIG.GLOW_INTENSITY, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();

    // Core
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue},${this.sat}%,${this.lit + 12}%,${this.alpha * 0.95})`;
    ctx.fill();

    void pulse; // suppress unused warning
  }
}

function drawConnections(ctx: CanvasRenderingContext2D, particles: Particle[], _mouse: MouseState): void {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i];
      const b = particles[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < CONFIG.CONNECTION_DISTANCE) {
        const alpha = (1 - dist / CONFIG.CONNECTION_DISTANCE) * 0.22;
        const midHue = (a.hue + b.hue) / 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `hsla(${midHue},70%,75%,${alpha})`;
        ctx.lineWidth = (1 - dist / CONFIG.CONNECTION_DISTANCE) * 1.1;
        ctx.stroke();
      }
    }
  }
}

function drawMouseAura(ctx: CanvasRenderingContext2D, mouse: MouseState, t: number): void {
  if (!mouse.active) return;
  const pulse = Math.sin(t * 0.04) * 0.5 + 0.5;
  const r = CONFIG.MOUSE_REPEL_RADIUS * (0.85 + pulse * 0.3);

  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = `hsla(195,80%,75%,${0.13 + pulse * 0.07})`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const grd = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, r);
  grd.addColorStop(0, `hsla(210,90%,80%,${0.10 + pulse * 0.06})`);
  grd.addColorStop(0.5, `hsla(200,75%,70%,${0.04})`);
  grd.addColorStop(1, `hsla(200,75%,70%,0)`);
  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, r, 0, Math.PI * 2);
  ctx.fillStyle = grd;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, 3 + pulse * 2, 0, Math.PI * 2);
  ctx.fillStyle = `hsla(200,90%,88%,${0.7 + pulse * 0.3})`;
  ctx.fill();
}

export function ZenParticlesSection({ mini = false }: { mini?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<MouseState>({ x: -9999, y: -9999, active: false });
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const tRef = useRef<number>(0);

  const [trackMode, setTrackMode] = useState<"mouse" | "camera">("mouse");
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const initParticles = useCallback((W: number, H: number) => {
    particlesRef.current = Array.from({ length: CONFIG.PARTICLE_COUNT }, () => new Particle(W, H));
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    tRef.current += 1;
    const t = tRef.current;

    ctx.fillStyle = "rgba(4, 7, 18, 0.18)";
    ctx.fillRect(0, 0, W, H);

    const mouse = mouseRef.current;

    drawConnections(ctx, particlesRef.current, mouse);
    drawMouseAura(ctx, mouse, t);

    for (const p of particlesRef.current) {
      p.update(mouse, t);
      p.draw(ctx, mouse, t);
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles(canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };
    const onMouseLeave = () => {
      mouseRef.current = { ...mouseRef.current, active: false };
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      mouseRef.current = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
        active: true,
      };
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("touchmove", onTouchMove);
    };
  }, [animate, initParticles]);

  // Camera hand tracking via MediaPipe (loaded dynamically)
  useEffect(() => {
    if (trackMode !== "camera") return;

    let active = true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let hands: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let camera: any;

    const load = async () => {
      try {
        await loadMediaPipeScript(
          "https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js"
        );

        if (!active) return;

        await loadMediaPipeScript(
          "https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"
        );

        if (!active) return;

        const Hands = (window as any).Hands;
        const Camera = (window as any).Camera;

        if (!Hands || !Camera) {
          throw new Error("MediaPipe non disponibile");
        }

        hands = new Hands({
          locateFile: (f: string) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${f}`,
        });

        hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.7,
          minTrackingConfidence: 0.7,
        });

        hands.onResults((results: any) => {
          if (!active) return;

          if (
            results.multiHandLandmarks &&
            results.multiHandLandmarks.length > 0
          ) {
            const lm = results.multiHandLandmarks[0][9];
            const canvas = canvasRef.current;

            if (canvas) {
              mouseRef.current = {
                x: (1 - lm.x) * canvas.width,
                y: lm.y * canvas.height,
                active: true,
              };
            }
          } else {
            mouseRef.current = {
              ...mouseRef.current,
              active: false,
            };
          }
        });

        const vid = videoRef.current;

        if (!vid || !active) return;

        camera = new Camera(vid, {
          onFrame: async () => {
            if (active && hands) {
              await hands.send({ image: vid });
            }
          },
          width: 240,
          height: 240,
        });

        await camera.start();

        if (!active) {
          camera.stop?.();
          hands.close?.();
          return;
        }

        setCameraActive(true);
      } catch (error) {
        console.warn(
          "MediaPipe unavailable, falling back to mouse",
          error
        );

        if (active) {
          setTrackMode("mouse");
        }
      }
    };

    load();

    return () => {
      active = false;
      camera?.stop?.();
      hands?.close?.();
      setCameraActive(false);
    };
  }, [trackMode]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: "radial-gradient(ellipse at 30% 40%, #080e28 0%, #04070f 60%, #010309 100%)",
        overflow: "hidden",
        fontFamily: "'Cormorant Garamond', 'Georgia', serif",
      }}
    >
      <video ref={videoRef} style={{ display: "none" }} playsInline muted />

      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
          cursor: "none",
        }}
      />

      {/* Vignette overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(2,5,15,0.7) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Center text */}
      {!mini && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          <div
            style={{
              fontSize: "clamp(2.2rem, 6vw, 5rem)",
              fontWeight: 300,
              letterSpacing: "0.35em",
              color: "rgba(180,210,240,0.82)",
              textTransform: "uppercase",
              lineHeight: 1,
              textShadow: "0 0 60px rgba(120,180,255,0.35), 0 0 120px rgba(100,160,255,0.15)",
              marginBottom: "0.6em",
            }}
          >
            ZEN
          </div>
          <div
            style={{
              fontSize: "clamp(0.65rem, 1.4vw, 1rem)",
              letterSpacing: "0.55em",
              color: "rgba(140,180,220,0.42)",
              textTransform: "uppercase",
              fontFamily: "'Courier New', monospace",
              fontWeight: 400,
            }}
          >
            move · breathe · flow
          </div>
        </div>
      )}

      {/* Bottom controls */}
      {!mini && (
        <>
          <div
            style={{
              position: "absolute",
              bottom: "1.8rem",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "0.75rem",
              alignItems: "center",
            }}
          >
            {(["mouse", "camera"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setTrackMode(mode)}
                style={{
                  padding: "0.38rem 1.05rem",
                  fontSize: "0.62rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  fontFamily: "'Courier New', monospace",
                  border: `1px solid ${trackMode === mode ? "rgba(140,200,255,0.55)" : "rgba(100,140,200,0.2)"}`,
                  background: trackMode === mode ? "rgba(100,160,255,0.08)" : "rgba(10,20,40,0.4)",
                  color: trackMode === mode ? "rgba(180,220,255,0.85)" : "rgba(120,160,200,0.4)",
                  borderRadius: "2px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  backdropFilter: "blur(8px)",
                }}
              >
                {mode === "camera" ? (cameraActive ? "✦ hand" : "hand") : "✦ mouse"}
              </button>
            ))}
          </div>

          {trackMode === "camera" && !cameraActive && (
            <div
              style={{
                position: "absolute",
                bottom: "3.8rem",
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: "0.58rem",
                letterSpacing: "0.25em",
                color: "rgba(140,180,220,0.35)",
                fontFamily: "'Courier New', monospace",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              loading camera…
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function ZenParticlesPage() {
  return (
    <div style={{ width: "100%", height: "100vh", overflow: "hidden" }}>
      <ZenParticlesSection />
    </div>
  );
}

export default ZenParticlesPage;

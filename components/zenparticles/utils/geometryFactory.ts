// 📁 FILE PATH: src/components/zenparticles/utils/geometryFactory.ts
import { ShapeType } from "../types";

/* -------------------------------------------------------
   HELPERS
------------------------------------------------------- */

function randomSpherePoint(radius = 1) {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi   = Math.acos(2 * v - 1);
  return {
    x: radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
}

function randomInsideSphere(radius = 1) {
  const p     = randomSpherePoint(1);
  const scale = Math.cbrt(Math.random()) * radius;
  return { x: p.x * scale, y: p.y * scale, z: p.z * scale };
}

/* -------------------------------------------------------
   SPHERE
------------------------------------------------------- */
function spherePoints(count: number): Float32Array {
  const arr = new Float32Array(count * 3);
  const R   = 1.6;
  for (let i = 0; i < count; i++) {
    const p    = randomSpherePoint(R * (0.9 + Math.random() * 0.1));
    arr[i*3]   = p.x;
    arr[i*3+1] = p.y;
    arr[i*3+2] = p.z;
  }
  return arr;
}

/* -------------------------------------------------------
   FLOWER
------------------------------------------------------- */
function flowerPoints(count: number): Float32Array {
  const arr    = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const petals = 6;
  const R      = 1.8;
  for (let i = 0; i < count; i++) {
    const t          = i * golden;
    const baseRadius = Math.sqrt(i / count) * R;
    const petal      = Math.sin(t * petals) * 0.35;
    const r          = baseRadius + petal;
    arr[i*3]   = r * Math.cos(t);
    arr[i*3+1] = petal * 0.5;
    arr[i*3+2] = r * Math.sin(t);
  }
  return arr;
}

/* -------------------------------------------------------
   SATURN
------------------------------------------------------- */
function saturnPoints(count: number): Float32Array {
  const arr         = new Float32Array(count * 3);
  const ringCount   = Math.floor(count * 0.45);
  const sphereCount = count - ringCount;
  const R_sphere    = 1.2;
  const R_ring      = 2.0;

  for (let i = 0; i < sphereCount; i++) {
    const p    = randomSpherePoint(R_sphere * (0.9 + Math.random() * 0.1));
    arr[i*3]   = p.x;
    arr[i*3+1] = p.y * 0.85;
    arr[i*3+2] = p.z;
  }
  for (let i = 0; i < ringCount; i++) {
    const theta  = (i / ringCount) * Math.PI * 2;
    const jitter = (Math.random() - 0.5) * 0.05;
    const idx    = sphereCount + i;
    arr[idx*3]   = R_ring * Math.cos(theta);
    arr[idx*3+1] = jitter;
    arr[idx*3+2] = R_ring * Math.sin(theta);
  }
  return arr;
}

/* -------------------------------------------------------
   FIREWORKS
------------------------------------------------------- */
function fireworksPoints(count: number): Float32Array {
  const arr      = new Float32Array(count * 3);
  const bursts   = 6;
  const perBurst = Math.floor(count / bursts);
  const R        = 1.8;
  const centers  = Array.from({ length: bursts }, () => ({
    x: (Math.random() - 0.5) * 2.2,
    y: (Math.random() - 0.5) * 2.2,
    z: (Math.random() - 0.5) * 1.8,
  }));

  for (let b = 0; b < bursts; b++) {
    const c = centers[b];
    for (let i = 0; i < perBurst; i++) {
      const idx = b * perBurst + i;
      if (idx >= count) break;
      const p      = randomInsideSphere(R);
      arr[idx*3]   = c.x + p.x;
      arr[idx*3+1] = c.y + p.y;
      arr[idx*3+2] = c.z + p.z;
    }
  }
  return arr;
}

/* -------------------------------------------------------
   TEXT  ─ "AGENTIX AI"
   Rasterises the string onto an offscreen canvas, samples
   lit pixels uniformly, then maps them into 3-D space.
   Falls back to spherePoints if canvas is unavailable (SSR).
------------------------------------------------------- */
let _textCache: Float32Array | null = null;

function textPoints(count: number): Float32Array {
  // Return cached layout (same text every call, no need to re-rasterise)
  if (_textCache && _textCache.length === count * 3) return _textCache;

  // SSR guard — canvas is browser-only
  if (typeof document === "undefined") return spherePoints(count);

  const TEXT   = "AGENTIX AI";
  const CW     = 512;
  const CH     = 96;
  const canvas = document.createElement("canvas");
  canvas.width  = CW;
  canvas.height = CH;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, CW, CH);

  // Auto-size font to fill the canvas width
  let fontSize = 80;
  ctx.font = `900 ${fontSize}px 'Inter', 'Arial Black', sans-serif`;
  while (ctx.measureText(TEXT).width > CW * 0.94 && fontSize > 10) {
    fontSize -= 2;
    ctx.font = `900 ${fontSize}px 'Inter', 'Arial Black', sans-serif`;
  }

  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(TEXT, CW / 2, CH / 2);

  // Sample white pixels
  const imgData = ctx.getImageData(0, 0, CW, CH).data;
  const pixels: [number, number][] = [];
  const step = 2; // sample every 2nd pixel for density control
  for (let y = 0; y < CH; y += step) {
    for (let x = 0; x < CW; x += step) {
      const idx = (y * CW + x) * 4;
      if (imgData[idx] > 128) pixels.push([x, y]);
    }
  }

  const arr = new Float32Array(count * 3);

  // Map to [-2.8, 2.8] on X and [-0.4, 0.4] on Y, flat on Z
  const scaleX = 5.6 / CW;
  const scaleY = 0.8 / CH;

  for (let i = 0; i < count; i++) {
    if (pixels.length === 0) {
      arr[i*3] = arr[i*3+1] = arr[i*3+2] = 0;
      continue;
    }
    // Sample with replacement — allows more particles than pixels
    const [px, py] = pixels[Math.floor(Math.random() * pixels.length)];

    // Add tiny jitter so overlapping particles spread slightly
    const jx = (Math.random() - 0.5) * 0.045;
    const jy = (Math.random() - 0.5) * 0.045;
    const jz = (Math.random() - 0.5) * 0.06;

    arr[i*3]   = (px - CW / 2) * scaleX + jx;
    arr[i*3+1] = -(py - CH / 2) * scaleY + jy; // flip Y (canvas Y goes down)
    arr[i*3+2] = jz;
  }

  _textCache = arr;
  return arr;
}

/* -------------------------------------------------------
   EXPORT
------------------------------------------------------- */
export function generateGeometry(type: ShapeType | "text", count: number): Float32Array {
  switch (type) {
    case "text":      return textPoints(count);
    case "flower":    return flowerPoints(count);
    case "saturn":    return saturnPoints(count);
    case "fireworks": return fireworksPoints(count);
    case "sphere":
    default:          return spherePoints(count);
  }
}

/** Invalidate the text cache (call if you change the text string at runtime). */
export function clearTextCache() { _textCache = null; }

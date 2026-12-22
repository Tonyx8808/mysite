// 📁 FILE PATH: src/components/ParticleSystem.tsx
"use client";

import { useEffect, useRef, useCallback } from "react";
import { ShapeType, HandData } from "./zenparticles/types";
import { vertexShader, fragmentShader } from "./zenparticles/shaders";
import { generateGeometry } from "./zen-particles/utils/geometryFactory";

interface ParticleSystemProps {
  shape:      ShapeType;
  color:      string;
  handData:   HandData;
  className?: string;
  quality?:   "low" | "high";
}

const QUALITY_PRESETS = { low: 1200, high: 2500 } as const;
const TRAIL_LENGTH    = 3;

const COLORS: string[]    = ["#3b82f6","#8b5cf6","#ec4899","#f97316","#10b981","#f59e0b","#06b6d4","#ffffff"];
const SHAPES: ShapeType[] = ["sphere","flower","saturn","fireworks"];

type SceneCtx = {
  THREE:         typeof import("three");
  renderer:      import("three").WebGLRenderer;
  scene:         import("three").Scene;
  camera:        import("three").PerspectiveCamera;
  points:        import("three").Points;
  material:      import("three").ShaderMaterial;
  geometry:      import("three").BufferGeometry;
  resizeHandler: () => void;
};

function hexToRgb(hex: string) {
  return {
    r: parseInt(hex.slice(1,3),16)/255,
    g: parseInt(hex.slice(3,5),16)/255,
    b: parseInt(hex.slice(5,7),16)/255,
  };
}

export function ParticleSystem({ shape, color, handData, className, quality = "high" }: ParticleSystemProps) {
  const BASE  = QUALITY_PRESETS[quality];
  const TOTAL = BASE * TRAIL_LENGTH;

  const canvasRef     = useRef<HTMLCanvasElement>(null);
  const sceneRef      = useRef<SceneCtx | null>(null);
  const frameRef      = useRef(0);
  const prevTensRef   = useRef(0);
  const explosionRef  = useRef(0);
  const waveRef       = useRef(0);
  const scaleRef      = useRef(1.0);
  const tgtScaleRef   = useRef(1.0);
  const rotXRef       = useRef(0);
  const rotYRef       = useRef(0);
  const rotZRef       = useRef(0);
  const mouseRef      = useRef({ x: 0.5, y: 0.5 });
  const hdRef         = useRef<HandData>(handData);
  const tgtBufRef     = useRef<Float32Array | null>(null);

  // FIX: inizializzazione corretta degli indici — non dipende dalla prop al momento del mount
  const colorIdxRef   = useRef(0);
  const shapeIdxRef   = useRef(0);

  const pinchCDRef    = useRef(0);
  const fistCDRef     = useRef(0);
  const bigBangCDRef  = useRef(0);
  const frameCountRef = useRef(0);

  const bbProgressRef = useRef(0);
  const bbDirRef      = useRef(0);
  const shakeRef      = useRef(0);

  // FIX: aggiorna hdRef ad ogni render senza causare re-render del canvas
  useEffect(() => { hdRef.current = handData; }, [handData]);

  const buildGeo = useCallback((THREE: typeof import("three"), s: ShapeType) => {
    const targets = generateGeometry(s, BASE);
    const pos     = new Float32Array(TOTAL*3);
    const tgt     = new Float32Array(TOTAL*3);
    const rnd     = new Float32Array(TOTAL);
    const psc     = new Float32Array(TOTAL);
    const tri     = new Float32Array(TOTAL);
    const bbSeed  = new Float32Array(TOTAL * 3);

    for (let i = 0; i < BASE; i++) {
      for (let t = 0; t < TRAIL_LENGTH; t++) {
        const id = i*TRAIL_LENGTH+t;
        pos[id*3]   = (Math.random()-0.5)*3.2;
        pos[id*3+1] = (Math.random()-0.5)*3.2;
        pos[id*3+2] = (Math.random()-0.5)*3.2;
        tgt[id*3]   = targets[i*3];
        tgt[id*3+1] = targets[i*3+1];
        tgt[id*3+2] = targets[i*3+2];
        rnd[id] = Math.random()*10-5;
        psc[id] = 0.35 + Math.random()*0.75;
        tri[id] = t;
        const bx = (Math.random()-0.5), by = (Math.random()-0.5), bz = (Math.random()-0.5);
        const bl = Math.sqrt(bx*bx+by*by+bz*bz) || 1;
        bbSeed[id*3]   = bx/bl;
        bbSeed[id*3+1] = by/bl;
        bbSeed[id*3+2] = bz/bl;
      }
    }

    tgtBufRef.current = tgt;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position",   new THREE.BufferAttribute(pos,    3));
    geo.setAttribute("targetPos",  new THREE.BufferAttribute(tgt,    3));
    geo.setAttribute("randomness", new THREE.BufferAttribute(rnd,    1));
    geo.setAttribute("pScale",     new THREE.BufferAttribute(psc,    1));
    geo.setAttribute("trailIdx",   new THREE.BufferAttribute(tri,    1));
    geo.setAttribute("bbSeed",     new THREE.BufferAttribute(bbSeed, 3));
    return geo;
  }, [BASE, TOTAL]);

  const morphTo = useCallback((idx: number) => {
    if (!sceneRef.current) return;
    const targets = generateGeometry(SHAPES[idx], BASE);
    let tp = tgtBufRef.current;
    if (!tp || tp.length !== TOTAL*3) {
      tp = new Float32Array(TOTAL*3);
      tgtBufRef.current = tp;
    }
    for (let i = 0; i < BASE; i++) {
      for (let t = 0; t < TRAIL_LENGTH; t++) {
        const id = i*TRAIL_LENGTH+t;
        tp[id*3]   = targets[i*3];
        tp[id*3+1] = targets[i*3+1];
        tp[id*3+2] = targets[i*3+2];
      }
    }
    const attr = sceneRef.current.geometry.getAttribute("targetPos");
    if (attr?.array) {
      (attr.array as Float32Array).set(tp);
      attr.needsUpdate = true;
    }
  }, [BASE, TOTAL]);

  const triggerBigBang = useCallback(() => {
    bbProgressRef.current = 0.001;
    bbDirRef.current      = 1;
    shakeRef.current      = 1.0;
    waveRef.current       = 1.8;
    explosionRef.current  = 2.6;
  }, []);

  // ── INIT: una sola volta ──────────────────────────────────────────────────
  useEffect(() => {
    if (!canvasRef.current) return;
    let dead = false;

    // FIX: mousemove throttlato con rAF — evita handler hot-path inutilmente pesante
    let mousePending = false;
    let pendingX = 0.5, pendingY = 0.5;
    const onMouse = (e: MouseEvent) => {
      const c = canvasRef.current; if (!c) return;
      const r = c.getBoundingClientRect();
      pendingX = (e.clientX-r.left)/r.width;
      pendingY = (e.clientY-r.top)/r.height;
      if (!mousePending) {
        mousePending = true;
        requestAnimationFrame(() => {
          mouseRef.current = { x: pendingX, y: pendingY };
          mousePending = false;
        });
      }
    };
    window.addEventListener("mousemove", onMouse, { passive: true });

    (async () => {
      const THREE  = await import("three");
      const canvas = canvasRef.current;
      if (!canvas || dead) return;
      const w = canvas.clientWidth  || 600;
      const h = canvas.clientHeight || 480;

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
      // FIX: pixelRatio cap a 1 su mobile per dimezzare i fragment shader invocations
      renderer.setPixelRatio(Math.min(devicePixelRatio, window.innerWidth < 768 ? 1 : 1.5));
      renderer.setSize(w, h);
      renderer.setClearColor(0, 0);

      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, w/h, 0.1, 100);
      camera.position.set(0, 0, 5);

      // FIX: sincronizza colorIdxRef con la prop color al momento dell'init
      const initColorIdx = Math.max(0, COLORS.indexOf(color));
      colorIdxRef.current = initColorIdx;
      const initRgb = hexToRgb(COLORS[initColorIdx] ?? color);

      // FIX: sincronizza shapeIdxRef con la prop shape al momento dell'init
      const initShapeIdx = Math.max(0, SHAPES.indexOf(shape));
      shapeIdxRef.current = initShapeIdx;

      const mat = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTime:      { value: 0 },
          uTension:   { value: 0 },
          uExplosion: { value: 0 },
          uScale:     { value: 1 },
          uWave:      { value: 0 },
          uColor:     { value: new THREE.Color(initRgb.r, initRgb.g, initRgb.b) },
          uBigBang:   { value: 0 },
        },
        transparent: true,
        depthWrite:  false,
        blending:    THREE.AdditiveBlending,
      });

      const geo    = buildGeo(THREE, SHAPES[initShapeIdx]);
      const points = new THREE.Points(geo, mat);
      points.frustumCulled = false;
      scene.add(points);

      // FIX: ResizeObserver invece di window resize — più preciso, non si triggera su keyboard
      const onResize = () => {
        const c = canvasRef.current; if (!c) return;
        const w = c.clientWidth || 1, h = c.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w/h;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(onResize);
      ro.observe(canvas);

      sceneRef.current = {
        THREE, renderer, scene, camera, points, material: mat, geometry: geo,
        resizeHandler: () => ro.disconnect(),
      };

      const t0 = performance.now();

      // FIX: Tick gestisce gestures solo ogni 3 frame (~50ms a 60fps) invece di ogni 2
      // → meno branch execution per frame nel path critico
      const tick = () => {
        if (dead || !sceneRef.current) return;
        frameRef.current = requestAnimationFrame(tick);
        frameCountRef.current++;

        const { renderer, scene, camera, points, material: m } = sceneRef.current;
        m.uniforms.uTime.value = (performance.now()-t0)/1000;

        const hd       = hdRef.current;
        const tracking = hd.isTracking;

        // ── Big Bang GPU ──────────────────────────────────────────────────
        if (bbProgressRef.current > 0 || bbDirRef.current !== 0) {
          if (bbDirRef.current === 1) {
            bbProgressRef.current = Math.min(bbProgressRef.current + 0.028, 1);
            if (bbProgressRef.current >= 1) bbDirRef.current = -1;
          } else if (bbDirRef.current === -1) {
            bbProgressRef.current = Math.max(bbProgressRef.current - 0.014, 0);
            if (bbProgressRef.current <= 0) bbDirRef.current = 0;
          }
          m.uniforms.uBigBang.value = bbProgressRef.current;
        }

        // ── Camera shake ──────────────────────────────────────────────────
        shakeRef.current *= 0.88;
        const sk = shakeRef.current;
        // FIX: calcola shake solo se significativo — evita Math.random ogni frame inutilmente
        const shakeX = sk > 0.02 ? (Math.random()-0.5)*sk*0.18 : 0;
        const shakeY = sk > 0.02 ? (Math.random()-0.5)*sk*0.12 : 0;

        // ── Rotazione ─────────────────────────────────────────────────────
        if (tracking) {
          rotYRef.current += (hd.yaw   * Math.PI*0.6 - rotYRef.current) * 0.08;
          rotXRef.current += (hd.pitch * Math.PI*0.4 - rotXRef.current) * 0.08;
          rotZRef.current += (hd.roll  * Math.PI*0.3 - rotZRef.current) * 0.08;
        } else {
          rotYRef.current += ((mouseRef.current.x-0.5)*-2.6 - rotYRef.current) * 0.04;
          rotXRef.current += ((mouseRef.current.y-0.5)* 1.8 - rotXRef.current) * 0.04;
          rotZRef.current += (0 - rotZRef.current) * 0.04;
        }
        points.rotation.set(
          rotXRef.current + shakeX,
          rotYRef.current + shakeY,
          rotZRef.current
        );

        // ── Scala ─────────────────────────────────────────────────────────
        tgtScaleRef.current = tracking ? 0.55 + hd.openness*0.8 : 1.0;
        scaleRef.current   += (tgtScaleRef.current - scaleRef.current) * 0.06;
        m.uniforms.uScale.value = scaleRef.current;

        // ── Decay uniformi ────────────────────────────────────────────────
        waveRef.current      *= 0.94;
        explosionRef.current *= 0.92;
        m.uniforms.uWave.value      = waveRef.current;
        m.uniforms.uExplosion.value = explosionRef.current;

        // ── Camera Z ──────────────────────────────────────────────────────
        const bbPush = Math.min(bbProgressRef.current * 2.2, 2.5);
        camera.position.z = 5 - bbPush - Math.min(explosionRef.current * 0.4, 0.8);
        camera.position.x = shakeX * 0.5;
        camera.position.y = shakeY * 0.5;

        // ── Gesti ogni 3 frame ────────────────────────────────────────────
        if (tracking && frameCountRef.current % 3 === 0) {

          if (hd.gesture === "fist" && fistCDRef.current <= 0 && bbProgressRef.current === 0) {
            fistCDRef.current    = 45;
            explosionRef.current = Math.max(explosionRef.current, 0.6);
            const ni = (shapeIdxRef.current+1) % SHAPES.length;
            shapeIdxRef.current  = ni;
            morphTo(ni);
          }

          if (hd.gesture === "pinch" && pinchCDRef.current <= 0) {
            pinchCDRef.current = 40;
            const ni  = (colorIdxRef.current+1) % COLORS.length;
            window.dispatchEvent(new CustomEvent("zen-color", { detail: COLORS[ni] }));
          }

          // Clap detection
          if (prevTensRef.current < 0.35 && hd.tension > 0.8) {
            explosionRef.current = Math.max(explosionRef.current, 1.0);
            shakeRef.current     = Math.max(shakeRef.current, 0.4);
          }
          prevTensRef.current       = hd.tension;
          m.uniforms.uTension.value = hd.tension;

          if (hd.bothHandsOpen && bigBangCDRef.current <= 0) {
            bigBangCDRef.current = 150;
            triggerBigBang();
          }
        }

        if (fistCDRef.current   > 0) fistCDRef.current--;
        if (pinchCDRef.current  > 0) pinchCDRef.current--;
        if (bigBangCDRef.current > 0) bigBangCDRef.current--;

        renderer.render(scene, camera);
      };
      tick();
    })();

    return () => {
      dead = true;
      window.removeEventListener("mousemove", onMouse);
      cancelAnimationFrame(frameRef.current);
      if (sceneRef.current) {
        const { renderer, scene, material, geometry, resizeHandler } = sceneRef.current;
        resizeHandler(); // disconnette il ResizeObserver
        scene.clear();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        sceneRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Sync shape prop → morphTo ─────────────────────────────────────────────
  useEffect(() => {
    const idx = SHAPES.indexOf(shape);
    const ni  = idx >= 0 ? idx : 0;
    // FIX: evita morphTo se già sulla stessa shape (es. init)
    if (ni !== shapeIdxRef.current) {
      shapeIdxRef.current = ni;
      morphTo(ni);
    }
  }, [shape, morphTo]);

  // ── Sync color prop → uniform ─────────────────────────────────────────────
  useEffect(() => {
    if (!sceneRef.current) return;
    const i = COLORS.indexOf(color);
    const ni = i >= 0 ? i : 0;
    // FIX: evita set se stesso colore
    if (ni !== colorIdxRef.current) {
      colorIdxRef.current = ni;
      const rgb = hexToRgb(COLORS[ni]);
      sceneRef.current.material.uniforms.uColor.value.setRGB(rgb.r, rgb.g, rgb.b);
    }
  }, [color]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width:"100%", height:"100%", display:"block" }}
    />
  );
}
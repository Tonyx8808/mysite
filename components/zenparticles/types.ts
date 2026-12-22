// 📁 FILE PATH: src/components/zenparticles/types.ts

export type ShapeType =
  | "sphere"
  | "heart"
  | "flower"
  | "saturn"
  | "buddha"
  | "fireworks";

export type GestureType =
  | "open"
  | "fist"
  | "pinch"
  | "wave"
  | "point"   // ← aggiunto
  | "none";

export interface HandData {
  tension:    number;       // 0.0 (aperta) → 1.0 (pugno)
  isTracking: boolean;

  handX:    number;         // 0..1, flippato
  handY:    number;         // 0..1
  openness: number;         // inverso di tension

  yaw:   number;            // rotazione sx/dx  (-1..1)
  pitch: number;            // rotazione su/giù (-1..1)
  roll:  number;            // inclinazione laterale (-1..1)

  gesture:      GestureType;
  gestureDelta: number;     // intensità gesto (0..1)

  // Dual-hand
  secondHandActive: boolean | undefined;
  bothHandsOpen:    boolean;
}
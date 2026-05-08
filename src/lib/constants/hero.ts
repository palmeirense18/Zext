export const HERO_TIMING = {
  phase0Duration: 1.8,
  morphStart: 1.8,
  morphDuration: 1.2,
  fadeOutZ: 0.8,
  fadeInRazor: 1.0,
  poseStart: 4.0,
  textStart: 4.4,
  freeStart: 6.0,
} as const;

export const HERO_EASE = {
  morph: 'power2.in',
  poseSettle: 'power3.out',
  textReveal: 'expo.out',
} as const;

// NOTE: Calibrated for the Hero 3D model (currently salon_clippers.glb).
// Despite the "RAZOR_*" naming, applies to whichever model Razor.tsx loads.
export const RAZOR_FINAL_POSE = {
  rotationX: -0.25,
  rotationY: 0.45,
  rotationZ: 0.0,
  positionY: 0,
  scale: 0.0018,
} as const;

/**
 * Base orientation correction for the .glb — model exports often have
 * arbitrary axis conventions. Applied as inner-group rotation before
 * the showcase pose.
 */
export const RAZOR_BASE_ROTATION = {
  x: -Math.PI / 2,
  y: 0,
  z: 0,
} as const;

export const Z_INITIAL = {
  scale: 1,
  rotationY: 0,
} as const;

export const PARALLAX = {
  rotationYRange: 0.4,
  rotationXRange: 0.25,
  lerp: 0.05,
} as const;

export const FLOAT = {
  amplitudeY: 0.08,
  frequencyHz: 0.6,
} as const;

export const MATERIAL_DEFAULTS = {
  steel: {
    color: 0xeeeeee,
    metalness: 1.0,
    roughness: 0.22,
    clearcoat: 0.45,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.5,
  },
  horn: {
    color: 0x141418,
    metalness: 0.0,
    roughness: 0.5,
    clearcoat: 0.25,
    clearcoatRoughness: 0.4,
    envMapIntensity: 0.4,
  },
  pin: {
    color: 0xc8c8c8,
    metalness: 1.0,
    roughness: 0.3,
    envMapIntensity: 1.5,
  },
} as const;

export const TONE_MAPPING_EXPOSURE = 1.2;

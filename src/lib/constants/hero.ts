export const HERO_TIMING = {
  razorFadeStart: 0.2,
  razorFadeIn: 1.2,
  titleStart: 0.5,
  titleDuration: 1.0,
  titleStagger: 0.04,
  taglineStart: 0.9,
  taglineDuration: 0.8,
  taglineStagger: 0.06,
  freeMotionStart: 1.5,
} as const;

export const HERO_EASE = {
  materialFade: 'power2.out',
  textReveal: 'expo.out',
} as const;

// NOTE: Calibrated for the Hero 3D model (currently salon_clippers.glb).
// Despite the "RAZOR_*" naming, applies to whichever model Razor.tsx loads.
export const RAZOR_FINAL_POSE = {
  rotationX: 0,
  rotationY: 0.4,
  rotationZ: 0.0,
  positionY: 0,
  scale: 3.4,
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

export const PARALLAX = {
  rotationYRange: 0.4,
  rotationXRange: 0.25,
  lerp: 0.05,
} as const;

export const FLOAT = {
  amplitudeY: 0.08,
  frequencyHz: 0.6,
} as const;

export const TONE_MAPPING_EXPOSURE = 1.2;

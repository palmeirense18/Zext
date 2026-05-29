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
// This is the pose the Hero reveal lands on AND the starting state of the
// scroll-driven travel timeline (see SCISSORS_HERO_POSE in
// lib/constants/scissors.ts — kept in sync here so the reveal and the
// travel agree on the Hero composition).
//
// Tuned via live slider panel in browser (after Hero invisible fix).
// posX=-2.3 deslocada à esquerda do ZEXT, posY=1.0 um pouco pra cima,
// rotZ quase zero (quase vertical), scale 2.0.
export const RAZOR_FINAL_POSE = {
  rotationX: 0,
  rotationY: 0.1,
  rotationZ: -0.032,
  positionX: -2.3,
  positionY: 1.0,
  scale: 2.0,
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

// Lowered from 1.2 → 0.9 in fix 2: combined with the new directional rig
// (DramaticLighting.tsx) and reduced envMapIntensity (Razor.tsx tuneMaterial),
// this brings the scissors out of "saturated white" in non-Hero phases while
// keeping the Hero pose visibly lit by direct light.
export const TONE_MAPPING_EXPOSURE = 0.9;

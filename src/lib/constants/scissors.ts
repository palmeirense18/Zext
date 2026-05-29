// Scroll-driven scissors travel.
//
// Each downstream section (Sobre / Servicos / Trabalhos / Contato) owns
// a DOM "anchor" element with [data-scissors-anchor="<id>"]. The timeline
// reads each anchor's bounding-rect center on every scroll tick and
// unprojects it to world coordinates, so the scissors lands EXACTLY where
// the section's layout places it — no more guessing world-space numbers.
// The pose constants below are fallbacks used only if an anchor element
// isn't found (e.g. before Suspense resolves) and also supply the
// rotation/scale for each phase.
//
// Rotation rule: rotation.z stays shallow during travel (~±13°) but the
// final CTA pose is HORIZONTAL (-90°) by design — the scissors lies on
// its side next to "Corta." as a visual "cut" toward the word.

export interface ScissorsPose {
  x: number;
  y: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
}

// Hero phase — no DOM anchor; the Hero pose is static. Tuned via live
// slider, KEPT IN SYNC with RAZOR_FINAL_POSE in lib/constants/hero.ts
// (any mismatch causes a visible jump when the user starts scrolling out
// of Hero).
export const SCISSORS_HERO_POSE: ScissorsPose = {
  x: -2.3,
  y: 1.0,
  rotX: 0,
  rotY: 0.1,
  rotZ: -0.032,
  scale: 2.0,
};

/** Fallback for Sobre phase if [data-scissors-anchor="sobre"] is missing. */
export const SCISSORS_SOBRE_POSE: ScissorsPose = {
  x: 2.3,
  y: 0.0,
  rotX: 0.05,
  rotY: 0.5,
  rotZ: Math.PI / 14, // ~+13°
  scale: 2.2,
};

/** Fallback for Serviços phase. */
export const SCISSORS_SERVICOS_POSE: ScissorsPose = {
  x: 2.3,
  y: -1.0,
  rotX: -0.05,
  rotY: -0.45,
  rotZ: -Math.PI / 12, // ~-15°
  scale: 2.2,
};

/**
 * Fallback for Trabalhos phase. Scale matches the other intermediate
 * phases (2.0) so the scissors stays proportional behind the bento grid
 * instead of dominating the section header.
 */
export const SCISSORS_TRABALHOS_POSE: ScissorsPose = {
  x: -2.3,
  y: -0.4,
  rotX: 0.05,
  rotY: 0.45,
  rotZ: Math.PI / 14,
  scale: 2.0,
};

/**
 * CTA landing — lies nearly horizontal, blades pointing right toward
 * "Corta.", finger-rings to the left, at scale 1.9. Once the scissors
 * reaches this pose it stops lerping (per Fix 5 spec) but keeps tracking
 * the live CTA anchor through the rest of the scroll.
 */
export const SCISSORS_CTA_POSE: ScissorsPose = {
  x: 0,
  y: 0,
  rotX: 0,
  rotY: 0,
  // Tuned via live slider panel: not exactly -π/2 because of camera/base
  // rotation interplay — this value lands the scissors visually flat
  // alongside "Corta." in the Contato composition.
  rotZ: -0.912,
  scale: 1.9,
};

/**
 * Timeline phase boundaries. Compressed earlier so the scissors is
 * FULLY LANDED on the CTA pose by progress 0.75 — that's roughly when
 * the user first sees the word "Corta." in the viewport. The remaining
 * 25% of scroll (Contato body + footer) keeps the scissors completely
 * still via the hard snapshot at toCta.end in useScissorsScrollTimeline.
 */
export const SCISSORS_PHASES = {
  toSobre: { start: 0.05, end: 0.25, ease: 'power2.inOut' },
  toServicos: { start: 0.3, end: 0.48, ease: 'power2.inOut' },
  toTrabalhos: { start: 0.5, end: 0.65, ease: 'power2.inOut' },
  toCta: { start: 0.66, end: 0.75, ease: 'power3.inOut' },
} as const;

/**
 * Mobile reduces horizontal amplitude of the FALLBACK poses (the anchor
 * system handles mobile via DOM layout automatically; this only applies
 * if the anchor element is missing).
 */
export const SCISSORS_MOBILE_X_MULTIPLIER = 0.5;

/** DOM attribute that each section uses to mark its scissors anchor. */
export const SCISSORS_ANCHOR_ATTR = 'data-scissors-anchor';

export type ScissorsAnchorId = 'sobre' | 'servicos' | 'trabalhos' | 'cta';
export const SCISSORS_ANCHOR_IDS: readonly ScissorsAnchorId[] = [
  'sobre',
  'servicos',
  'trabalhos',
  'cta',
] as const;

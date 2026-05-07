export const SOBRE_TIMING = {
  triggerStart: 'top 75%',
  triggerEnd: 'top 30%',
  eyebrowDuration: 0.6,
  manifestoLineDuration: 1.0,
  manifestoStagger: 0.1,
  bodyDuration: 0.8,
  bodyWordStagger: 0.04,
  bodyDelay: 0.5,
  underlineDuration: 0.5,
} as const;

export const SOBRE_EASE = {
  reveal: 'expo.out',
  underline: 'expo.out',
} as const;

export const SOBRE_RAZOR = {
  scale: 0.005,
  positionY: 0,
  baseRotation: { x: -Math.PI / 2, y: 0, z: Math.PI / 2 },
  finalRotY: 0.55,
  finalRotX: -0.18,
  floatAmplitude: 0.04,
  floatFreq: 0.25,
  wobbleAmplitudeRad: 0.035,
  wobbleFreq: 0.125,
} as const;

export const MANIFESTO_STATEMENTS = [
  { num: '01', text: 'Cortar é decisão estética, não obrigação.' },
  { num: '02', text: 'Cada cliente carrega a própria assinatura.' },
  { num: '03', text: 'Atmosfera importa tanto quanto técnica.' },
] as const;

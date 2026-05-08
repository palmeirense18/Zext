export const SOBRE_TIMING = {
  triggerStart: 'top 75%',
  triggerEnd: 'top 30%',
  eyebrowDuration: 0.6,
  titleLineDuration: 1.0,
  titleLineStagger: 0.1,
  bodyDuration: 0.8,
  bodyWordStagger: 0.04,
  bodyDelay: 0.5,
  statDuration: 0.6,
  statStagger: 0.1,
  statDelay: 0.9,
  blockDelayAfterStats: 0.4,
  blockTitleStagger: 0.02,
  blockBodyDelay: 0.5,
  underlineDuration: 0.5,
  underlineDelay: 0.7,
} as const;

export const SOBRE_EASE = {
  reveal: 'expo.out',
  underline: 'expo.out',
} as const;

export const SOBRE_RAZOR = {
  scale: 0.0075,
  mobileScale: 0.0045,
  positionY: 0,
  cameraPos: [0, 0, 14] as readonly [number, number, number],
  mobileCameraPos: [0, 0.3, 16] as readonly [number, number, number],
  baseRotation: { x: -Math.PI / 2, y: 0, z: Math.PI / 2 },
  finalRotY: 0.55,
  finalRotX: -0.18,
  floatAmplitude: 0.04,
  floatFreq: 0.25,
  wobbleAmplitudeRad: 0.035,
  wobbleFreq: 0.125,
} as const;

export const SOBRE_INTRO_TEXT = {
  eyebrow: { label: '[ SOBRE ]', counter: '01 / 04' },
  title: 'Onde a régua encontra o ritual.',
  body: 'A Zext nasceu em Americana pra elevar o corte masculino ao ritual que ele sempre foi. Cada cadeira é uma sessão. Cada cliente, uma assinatura.',
} as const;

export interface StatItem {
  number: string;
  label1: string;
  label2: string;
}

export const SOBRE_STATS: readonly StatItem[] = [
  { number: '05+', label1: 'Anos', label2: 'de barbearia' },
  { number: '200+', label1: 'Clientes', label2: 'por mês' },
  { number: '100%', label1: 'Agendamento', label2: 'online' },
] as const;

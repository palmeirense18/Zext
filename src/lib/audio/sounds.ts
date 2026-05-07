import { synthClick, synthSwoosh } from './synth';

export const sounds = {
  navHover: () => synthClick({ frequency: 2400, duration: 0.04, volume: 0.04 }),
  navClick: () => synthClick({ frequency: 1800, duration: 0.06, volume: 0.08 }),
  morphSwoosh: () => synthSwoosh({ duration: 0.5, volume: 0.06 }),
  toggle: () => synthClick({ frequency: 1500, duration: 0.05, volume: 0.05 }),
} as const;

export type SoundName = keyof typeof sounds;

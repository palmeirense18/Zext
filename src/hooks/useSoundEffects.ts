'use client';

import { useCallback } from 'react';
import { type SoundName, sounds } from '@/lib/audio/sounds';
import { useReducedMotion } from './useReducedMotion';
import { isSoundEnabled } from './useSound';

export const useSoundEffects = () => {
  const reducedMotion = useReducedMotion();

  const play = useCallback(
    (name: SoundName) => {
      if (reducedMotion) return;
      if (!isSoundEnabled()) return;
      sounds[name]();
    },
    [reducedMotion]
  );

  return { play } as const;
};

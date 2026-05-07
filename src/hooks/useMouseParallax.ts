'use client';

import { type RefObject, useEffect, useRef } from 'react';

export type ParallaxRef = RefObject<{ x: number; y: number }>;

export const useMouseParallax = (enabled: boolean): ParallaxRef => {
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) {
      target.current.x = 0;
      target.current.y = 0;
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    const handler = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      target.current.x = x;
      target.current.y = y;
    };
    window.addEventListener('pointermove', handler, { passive: true });
    return () => window.removeEventListener('pointermove', handler);
  }, [enabled]);

  return target;
};

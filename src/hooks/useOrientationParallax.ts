'use client';

import { useEffect, useRef } from 'react';
import type { ParallaxRef } from './useMouseParallax';

const TILT_RANGE = 25;
const SMOOTHING = 0.15;
const NEUTRAL_BETA = 30;

type DOEWithPermission = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

export const useOrientationParallax = (enabled: boolean): ParallaxRef => {
  const target = useRef({ x: 0, y: 0 });
  const raw = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) {
      target.current.x = 0;
      target.current.y = 0;
      return;
    }
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: coarse)').matches) return;

    const handler = (event: DeviceOrientationEvent) => {
      const gamma = event.gamma ?? 0;
      const beta = event.beta ?? 0;
      raw.current.x = Math.max(-1, Math.min(1, gamma / TILT_RANGE));
      raw.current.y = Math.max(-1, Math.min(1, (beta - NEUTRAL_BETA) / TILT_RANGE));
    };

    const start = () => {
      window.addEventListener('deviceorientation', handler, { passive: true });
    };

    const DOE = window.DeviceOrientationEvent as DOEWithPermission | undefined;
    let cleanupGesture: (() => void) | null = null;

    if (DOE && typeof DOE.requestPermission === 'function') {
      const requestOnGesture = () => {
        DOE.requestPermission?.()
          .then((res) => {
            if (res === 'granted') start();
          })
          .catch(() => {
            // permission denied or unavailable — graceful fallback
          });
        cleanupGesture?.();
      };
      window.addEventListener('touchend', requestOnGesture, { once: true });
      window.addEventListener('click', requestOnGesture, { once: true });
      cleanupGesture = () => {
        window.removeEventListener('touchend', requestOnGesture);
        window.removeEventListener('click', requestOnGesture);
      };
    } else {
      start();
    }

    let raf = 0;
    const tick = () => {
      target.current.x += (raw.current.x - target.current.x) * SMOOTHING;
      target.current.y += (raw.current.y - target.current.y) * SMOOTHING;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('deviceorientation', handler);
      cancelAnimationFrame(raf);
      cleanupGesture?.();
    };
  }, [enabled]);

  return target;
};

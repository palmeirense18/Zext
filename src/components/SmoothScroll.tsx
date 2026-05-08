'use client';

import Lenis from 'lenis';
import { type ReactNode, useEffect } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ensureGsapPlugins, gsap, ScrollTrigger } from '@/lib/gsap';

const easing = (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t));

export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapPlugins();

    const lenis = new Lenis({
      duration: 0.6,
      easing,
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 2.0,
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const tickerCallback = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', onScroll);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return <>{children}</>;
};

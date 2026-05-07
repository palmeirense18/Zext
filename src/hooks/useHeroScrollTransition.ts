'use client';

import { useGSAP } from '@gsap/react';
import type { RefObject } from 'react';
import { ensureGsapPlugins, gsap } from '@/lib/gsap';

interface UseHeroScrollTransitionOptions {
  containerRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
  reducedMotion: boolean;
}

export const useHeroScrollTransition = ({
  containerRef,
  contentRef,
  reducedMotion,
}: UseHeroScrollTransitionOptions): void => {
  useGSAP(
    () => {
      if (reducedMotion) return;
      ensureGsapPlugins();

      const container = containerRef.current;
      const content = contentRef.current;
      if (!container || !content) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=60%',
          pin: true,
          scrub: 0.3,
          anticipatePin: 1,
        },
      });

      tl.to(content, { opacity: 0, scale: 0.95, ease: 'power2.in' }, 0);
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );
};

'use client';

import { useGSAP } from '@gsap/react';
import type { RefObject } from 'react';
import { CONTATO_EASE, CONTATO_TIMING } from '@/lib/constants/contato';
import { ensureGsapPlugins, gsap } from '@/lib/gsap';
import { useReducedMotion } from './useReducedMotion';

interface UseContatoRevealOptions {
  containerRef: RefObject<HTMLElement | null>;
  eyebrowRef: RefObject<HTMLDivElement | null>;
  titleLinesRef: RefObject<(HTMLElement | null)[]>;
  infoBlocksRef: RefObject<(HTMLDivElement | null)[]>;
  ctaPrimaryRef: RefObject<HTMLAnchorElement | null>;
  ctaSecondaryRef: RefObject<HTMLAnchorElement | null>;
}

export const useContatoReveal = (opts: UseContatoRevealOptions): void => {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      ensureGsapPlugins();

      const container = opts.containerRef.current;
      const eyebrow = opts.eyebrowRef.current;
      const lines = (opts.titleLinesRef.current ?? []).filter(
        (el): el is HTMLElement => el !== null
      );
      const infos = (opts.infoBlocksRef.current ?? []).filter(
        (el): el is HTMLDivElement => el !== null
      );
      const cta1 = opts.ctaPrimaryRef.current;
      const cta2 = opts.ctaSecondaryRef.current;

      if (!container || !eyebrow || lines.length === 0 || infos.length === 0 || !cta1 || !cta2) {
        return;
      }

      if (reducedMotion) {
        gsap.set([eyebrow, ...infos, cta1, cta2], { opacity: 1, y: 0, scale: 1 });
        gsap.set(lines, { opacity: 1, yPercent: 0, rotateX: 0 });
        return;
      }

      gsap.set(eyebrow, { opacity: 0, y: 12 });
      gsap.set(lines, {
        yPercent: 110,
        rotateX: 75,
        opacity: 0,
        transformOrigin: '50% 0%',
      });
      gsap.set(infos, { opacity: 0, y: 16 });
      gsap.set([cta1, cta2], { opacity: 0, y: 16, scale: 0.96 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: CONTATO_TIMING.triggerStart,
          end: CONTATO_TIMING.triggerEnd,
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(
        eyebrow,
        {
          opacity: 1,
          y: 0,
          duration: CONTATO_TIMING.eyebrowDuration,
          ease: CONTATO_EASE.reveal,
        },
        0
      );

      tl.to(
        lines,
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: CONTATO_TIMING.titleLineDuration,
          stagger: CONTATO_TIMING.titleStagger,
          ease: CONTATO_EASE.reveal,
        },
        0.2
      );

      tl.to(
        infos,
        {
          opacity: 1,
          y: 0,
          duration: CONTATO_TIMING.infoBlockDuration,
          stagger: CONTATO_TIMING.infoBlockStagger,
          ease: CONTATO_EASE.reveal,
        },
        CONTATO_TIMING.infoDelay
      );

      tl.to(
        [cta1, cta2],
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: CONTATO_TIMING.ctaDuration,
          stagger: CONTATO_TIMING.ctaStagger,
          ease: CONTATO_EASE.reveal,
        },
        CONTATO_TIMING.ctaDelay
      );

      return () => {
        tl.kill();
      };
    },
    { scope: opts.containerRef, dependencies: [reducedMotion] }
  );
};

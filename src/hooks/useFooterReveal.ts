'use client';

import { useGSAP } from '@gsap/react';
import { type RefObject, useRef } from 'react';
import { FOOTER_EASE, FOOTER_TIMING } from '@/lib/constants/footer';
import { ensureGsapPlugins, gsap, SplitText } from '@/lib/gsap';
import { useReducedMotion } from './useReducedMotion';

interface UseFooterRevealOptions {
  containerRef: RefObject<HTMLElement | null>;
  wordmarkRef: RefObject<HTMLHeadingElement | null>;
  borderRef: RefObject<HTMLDivElement | null>;
  rowItemsRef: RefObject<(HTMLElement | null)[]>;
}

export const useFooterReveal = (opts: UseFooterRevealOptions): void => {
  const reducedMotion = useReducedMotion();
  const splitsRef = useRef<SplitText[]>([]);

  useGSAP(
    () => {
      ensureGsapPlugins();

      const container = opts.containerRef.current;
      const wordmark = opts.wordmarkRef.current;
      const border = opts.borderRef.current;
      const rowItems = (opts.rowItemsRef.current ?? []).filter(
        (el): el is HTMLElement => el !== null
      );

      if (!container || !wordmark || !border || rowItems.length === 0) return;

      for (const s of splitsRef.current) s.revert();
      splitsRef.current = [];

      if (reducedMotion) {
        gsap.set(wordmark, { opacity: 1 });
        gsap.set(border, { scaleX: 1 });
        gsap.set(rowItems, { opacity: 1, y: 0 });
        return;
      }

      const wordmarkSplit = new SplitText(wordmark, {
        type: 'chars',
        charsClass: 'split-char',
      });
      splitsRef.current.push(wordmarkSplit);

      gsap.set(wordmarkSplit.chars, { yPercent: 80, opacity: 0 });
      gsap.set(border, { scaleX: 0 });
      gsap.set(rowItems, { opacity: 0, y: 8 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: FOOTER_TIMING.triggerStart,
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(
        wordmarkSplit.chars,
        {
          yPercent: 0,
          opacity: 1,
          duration: FOOTER_TIMING.wordmarkDuration,
          stagger: FOOTER_TIMING.wordmarkCharStagger,
          ease: FOOTER_EASE.reveal,
        },
        0
      );

      tl.to(
        border,
        { scaleX: 1, duration: FOOTER_TIMING.borderDuration, ease: FOOTER_EASE.reveal },
        FOOTER_TIMING.borderDelay
      );

      tl.to(
        rowItems,
        {
          opacity: 1,
          y: 0,
          duration: FOOTER_TIMING.rowItemDuration,
          stagger: FOOTER_TIMING.rowItemStagger,
          ease: FOOTER_EASE.reveal,
        },
        FOOTER_TIMING.rowDelay
      );

      return () => {
        tl.kill();
        for (const s of splitsRef.current) s.revert();
        splitsRef.current = [];
      };
    },
    { scope: opts.containerRef, dependencies: [reducedMotion] }
  );
};

'use client';

import { useGSAP } from '@gsap/react';
import { type RefObject, useRef } from 'react';
import { TRABALHOS_EASE, TRABALHOS_TIMING } from '@/lib/constants/trabalhos';
import { ensureGsapPlugins, gsap, SplitText } from '@/lib/gsap';
import { useReducedMotion } from './useReducedMotion';

interface UseTrabalhosRevealOptions {
  containerRef: RefObject<HTMLElement | null>;
  eyebrowRef: RefObject<HTMLDivElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  bodyRef: RefObject<HTMLParagraphElement | null>;
  cardsRef: RefObject<(HTMLAnchorElement | null)[]>;
}

export const useTrabalhosReveal = (opts: UseTrabalhosRevealOptions): void => {
  const reducedMotion = useReducedMotion();
  const splitsRef = useRef<SplitText[]>([]);

  useGSAP(
    () => {
      ensureGsapPlugins();

      const container = opts.containerRef.current;
      const eyebrow = opts.eyebrowRef.current;
      const title = opts.titleRef.current;
      const body = opts.bodyRef.current;
      const cards = (opts.cardsRef.current ?? []).filter(
        (el): el is HTMLAnchorElement => el !== null
      );

      if (!container || !eyebrow || !title || !body || cards.length === 0) return;

      for (const s of splitsRef.current) s.revert();
      splitsRef.current = [];

      if (reducedMotion) {
        gsap.set([eyebrow, body], { opacity: 1, y: 0 });
        gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      const titleSplit = new SplitText(title, { type: 'lines', linesClass: 'split-line' });
      const bodySplit = new SplitText(body, { type: 'words', wordsClass: 'split-word' });
      splitsRef.current.push(titleSplit, bodySplit);

      gsap.set([eyebrow, body], { opacity: 0, y: 12 });
      gsap.set(titleSplit.lines, {
        yPercent: 110,
        rotateX: 75,
        opacity: 0,
        transformOrigin: '50% 0%',
      });
      gsap.set(bodySplit.words, { yPercent: 80, opacity: 0 });
      gsap.set(cards, { opacity: 0, y: 24, scale: 0.96 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: TRABALHOS_TIMING.triggerStart,
          end: TRABALHOS_TIMING.triggerEnd,
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(
        eyebrow,
        {
          opacity: 1,
          y: 0,
          duration: TRABALHOS_TIMING.eyebrowDuration,
          ease: TRABALHOS_EASE.reveal,
        },
        0
      );
      tl.to(
        titleSplit.lines,
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: TRABALHOS_TIMING.titleLineDuration,
          stagger: TRABALHOS_TIMING.titleStagger,
          ease: TRABALHOS_EASE.reveal,
        },
        0.2
      );
      tl.to(
        body,
        { opacity: 1, y: 0, duration: 0.4, ease: TRABALHOS_EASE.reveal },
        TRABALHOS_TIMING.bodyDelay
      );
      tl.to(
        bodySplit.words,
        {
          yPercent: 0,
          opacity: 1,
          duration: TRABALHOS_TIMING.bodyDuration,
          stagger: TRABALHOS_TIMING.bodyWordStagger,
          ease: TRABALHOS_EASE.reveal,
        },
        TRABALHOS_TIMING.bodyDelay
      );

      const cardStart = TRABALHOS_TIMING.bodyDelay + 0.4;
      tl.to(
        cards,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: TRABALHOS_TIMING.cardDuration,
          stagger: TRABALHOS_TIMING.cardStagger,
          ease: TRABALHOS_EASE.reveal,
        },
        cardStart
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

'use client';

import { useGSAP } from '@gsap/react';
import { type RefObject, useRef } from 'react';
import { SERVICOS_EASE, SERVICOS_TIMING } from '@/lib/constants/servicos';
import { ensureGsapPlugins, gsap, SplitText } from '@/lib/gsap';
import { useReducedMotion } from './useReducedMotion';

interface UseServicosRevealOptions {
  containerRef: RefObject<HTMLElement | null>;
  eyebrowRef: RefObject<HTMLDivElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  bodyRef: RefObject<HTMLParagraphElement | null>;
  cardRef: RefObject<HTMLDivElement | null>;
  itemsRef: RefObject<(HTMLLIElement | null)[]>;
  linkTrackRef: RefObject<HTMLSpanElement | null>;
}

export const useServicosReveal = (opts: UseServicosRevealOptions): void => {
  const reducedMotion = useReducedMotion();
  const splitsRef = useRef<SplitText[]>([]);

  useGSAP(
    () => {
      ensureGsapPlugins();

      const container = opts.containerRef.current;
      const eyebrow = opts.eyebrowRef.current;
      const title = opts.titleRef.current;
      const body = opts.bodyRef.current;
      const card = opts.cardRef.current;
      const items = (opts.itemsRef.current ?? []).filter((el): el is HTMLLIElement => el !== null);
      const linkTrack = opts.linkTrackRef.current;

      if (!container || !eyebrow || !title || !body || !card || items.length === 0 || !linkTrack) {
        return;
      }

      for (const s of splitsRef.current) s.revert();
      splitsRef.current = [];

      if (reducedMotion) {
        gsap.set([eyebrow, body, card, ...items], { opacity: 1, y: 0 });
        gsap.set(linkTrack, { scaleX: 1 });
        return;
      }

      const titleSplit = new SplitText(title, { type: 'lines', linesClass: 'split-line' });
      const bodySplit = new SplitText(body, { type: 'words', wordsClass: 'split-word' });
      splitsRef.current.push(titleSplit, bodySplit);

      gsap.set([eyebrow, body, card], { opacity: 0, y: 12 });
      gsap.set(titleSplit.lines, {
        yPercent: 110,
        rotateX: 75,
        opacity: 0,
        transformOrigin: '50% 0%',
      });
      gsap.set(bodySplit.words, { yPercent: 80, opacity: 0 });
      gsap.set(items, { opacity: 0, y: 16 });
      gsap.set(linkTrack, { scaleX: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: SERVICOS_TIMING.triggerStart,
          end: SERVICOS_TIMING.triggerEnd,
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(
        eyebrow,
        {
          opacity: 1,
          y: 0,
          duration: SERVICOS_TIMING.eyebrowDuration,
          ease: SERVICOS_EASE.reveal,
        },
        0
      );

      tl.to(
        titleSplit.lines,
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: SERVICOS_TIMING.titleLineDuration,
          stagger: SERVICOS_TIMING.titleStagger,
          ease: SERVICOS_EASE.reveal,
        },
        0.2
      );

      tl.to(
        body,
        { opacity: 1, y: 0, duration: 0.4, ease: SERVICOS_EASE.reveal },
        SERVICOS_TIMING.bodyDelay
      );
      tl.to(
        bodySplit.words,
        {
          yPercent: 0,
          opacity: 1,
          duration: SERVICOS_TIMING.bodyDuration,
          stagger: SERVICOS_TIMING.bodyWordStagger,
          ease: SERVICOS_EASE.reveal,
        },
        SERVICOS_TIMING.bodyDelay
      );

      const cardStart = SERVICOS_TIMING.bodyDelay + 0.4;
      tl.to(
        card,
        {
          opacity: 1,
          y: 0,
          duration: SERVICOS_TIMING.cardDuration,
          ease: SERVICOS_EASE.reveal,
        },
        cardStart
      );

      tl.to(
        items,
        {
          opacity: 1,
          y: 0,
          duration: SERVICOS_TIMING.itemDuration,
          stagger: SERVICOS_TIMING.itemStagger,
          ease: SERVICOS_EASE.reveal,
        },
        cardStart + 0.2
      );

      tl.to(
        linkTrack,
        {
          scaleX: 1,
          duration: SERVICOS_TIMING.underlineDuration,
          ease: SERVICOS_EASE.underline,
        },
        cardStart + 0.2 + items.length * SERVICOS_TIMING.itemStagger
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

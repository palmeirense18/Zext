'use client';

import { useGSAP } from '@gsap/react';
import { type RefObject, useRef } from 'react';
import { SOBRE_EASE, SOBRE_TIMING } from '@/lib/constants/sobre';
import { ensureGsapPlugins, gsap, SplitText } from '@/lib/gsap';
import { useReducedMotion } from './useReducedMotion';

interface UseSobreRevealOptions {
  containerRef: RefObject<HTMLElement | null>;
  eyebrowRef: RefObject<HTMLDivElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  bodyRef: RefObject<HTMLParagraphElement | null>;
  statsRef: RefObject<(HTMLDivElement | null)[]>;
  blockEyebrowRef: RefObject<HTMLDivElement | null>;
  blockTitleRef: RefObject<HTMLHeadingElement | null>;
  blockBodyRef: RefObject<HTMLParagraphElement | null>;
  linkTrackRef: RefObject<HTMLSpanElement | null>;
}

export const useSobreReveal = (opts: UseSobreRevealOptions): void => {
  const reducedMotion = useReducedMotion();
  const splitsRef = useRef<SplitText[]>([]);

  useGSAP(
    () => {
      ensureGsapPlugins();

      const container = opts.containerRef.current;
      const eyebrow = opts.eyebrowRef.current;
      const title = opts.titleRef.current;
      const body = opts.bodyRef.current;
      const stats = (opts.statsRef.current ?? []).filter((el): el is HTMLDivElement => el !== null);
      const blockEyebrow = opts.blockEyebrowRef.current;
      const blockTitle = opts.blockTitleRef.current;
      const blockBody = opts.blockBodyRef.current;
      const linkTrack = opts.linkTrackRef.current;

      if (
        !container ||
        !eyebrow ||
        !title ||
        !body ||
        stats.length === 0 ||
        !blockEyebrow ||
        !blockTitle ||
        !blockBody ||
        !linkTrack
      ) {
        return;
      }

      for (const s of splitsRef.current) s.revert();
      splitsRef.current = [];

      if (reducedMotion) {
        gsap.set([eyebrow, title, body, ...stats, blockEyebrow, blockTitle, blockBody], {
          opacity: 1,
          y: 0,
          rotateX: 0,
        });
        gsap.set(linkTrack, { scaleX: 1 });
        return;
      }

      const titleSplit = new SplitText(title, { type: 'lines', linesClass: 'split-line' });
      const bodySplit = new SplitText(body, { type: 'words', wordsClass: 'split-word' });
      const blockTitleSplit = new SplitText(blockTitle, {
        type: 'chars',
        charsClass: 'split-char',
      });
      const blockBodySplit = new SplitText(blockBody, {
        type: 'words',
        wordsClass: 'split-word',
      });
      splitsRef.current.push(titleSplit, bodySplit, blockTitleSplit, blockBodySplit);

      gsap.set([eyebrow, blockEyebrow], { opacity: 0, y: 12 });
      gsap.set(titleSplit.lines, {
        yPercent: 110,
        rotateX: 75,
        opacity: 0,
        transformOrigin: '50% 0%',
      });
      gsap.set(bodySplit.words, { yPercent: 80, opacity: 0 });
      gsap.set(stats, { opacity: 0, y: 16 });
      gsap.set(blockTitleSplit.chars, { yPercent: 110, opacity: 0 });
      gsap.set(blockBodySplit.words, { yPercent: 80, opacity: 0 });
      gsap.set(linkTrack, { scaleX: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: SOBRE_TIMING.triggerStart,
          end: SOBRE_TIMING.triggerEnd,
          toggleActions: 'play none none reverse',
        },
      });

      // Ato 1
      tl.to(
        eyebrow,
        {
          opacity: 1,
          y: 0,
          duration: SOBRE_TIMING.eyebrowDuration,
          ease: SOBRE_EASE.reveal,
        },
        0
      );

      tl.to(
        titleSplit.lines,
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: SOBRE_TIMING.titleLineDuration,
          stagger: SOBRE_TIMING.titleLineStagger,
          ease: SOBRE_EASE.reveal,
        },
        0.2
      );

      tl.to(
        bodySplit.words,
        {
          yPercent: 0,
          opacity: 1,
          duration: SOBRE_TIMING.bodyDuration,
          stagger: SOBRE_TIMING.bodyWordStagger,
          ease: SOBRE_EASE.reveal,
        },
        SOBRE_TIMING.bodyDelay
      );

      tl.to(
        stats,
        {
          opacity: 1,
          y: 0,
          duration: SOBRE_TIMING.statDuration,
          stagger: SOBRE_TIMING.statStagger,
          ease: SOBRE_EASE.reveal,
        },
        SOBRE_TIMING.statDelay
      );

      // Ato 2
      const blockStart =
        SOBRE_TIMING.statDelay +
        stats.length * SOBRE_TIMING.statStagger +
        SOBRE_TIMING.blockDelayAfterStats;

      tl.to(
        blockEyebrow,
        {
          opacity: 1,
          y: 0,
          duration: SOBRE_TIMING.eyebrowDuration,
          ease: SOBRE_EASE.reveal,
        },
        blockStart
      );

      tl.to(
        blockTitleSplit.chars,
        {
          yPercent: 0,
          opacity: 1,
          duration: SOBRE_TIMING.bodyDuration,
          stagger: SOBRE_TIMING.blockTitleStagger,
          ease: SOBRE_EASE.reveal,
        },
        blockStart + 0.1
      );

      tl.to(
        blockBodySplit.words,
        {
          yPercent: 0,
          opacity: 1,
          duration: SOBRE_TIMING.bodyDuration,
          stagger: SOBRE_TIMING.bodyWordStagger,
          ease: SOBRE_EASE.reveal,
        },
        blockStart + 0.1 + SOBRE_TIMING.blockBodyDelay
      );

      tl.to(
        linkTrack,
        {
          scaleX: 1,
          duration: SOBRE_TIMING.underlineDuration,
          ease: SOBRE_EASE.underline,
        },
        blockStart + SOBRE_TIMING.underlineDelay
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

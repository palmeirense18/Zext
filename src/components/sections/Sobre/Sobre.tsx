'use client';

import { useEffect, useRef } from 'react';
import { useSobreReveal } from '@/hooks/useSobreReveal';
import { SobreBlock } from './SobreBlock';
import { SobreIntro } from './SobreIntro';
import { SobreStats } from './SobreStats';

export const Sobre = () => {
  useEffect(() => {
    performance.mark('sobre-mount');
  }, []);

  const containerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const blockEyebrowRef = useRef<HTMLDivElement>(null);
  const blockTitleRef = useRef<HTMLHeadingElement>(null);
  const blockBodyRef = useRef<HTMLParagraphElement>(null);
  const linkTrackRef = useRef<HTMLSpanElement>(null);

  useSobreReveal({
    containerRef,
    eyebrowRef,
    titleRef,
    bodyRef,
    statsRef,
    blockEyebrowRef,
    blockTitleRef,
    blockBodyRef,
    linkTrackRef,
  });

  return (
    <section
      ref={containerRef}
      id="sobre"
      data-section-theme="light"
      aria-label="Sobre a Zext"
      className="relative w-full text-[var(--color-sobre-fg)]"
      style={{
        paddingTop: 'clamp(6rem, 12vw, 12rem)',
        paddingBottom: 'clamp(6rem, 12vw, 12rem)',
      }}
    >
      {/* Section background lives at z-index -2 so the page-global scissors
          (z=-1) renders BETWEEN this colored layer and the section content,
          enabling the scroll-driven travel to be visible across sections. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--color-sobre-bg)', zIndex: -2 }}
      />
      <SobreIntro eyebrowRef={eyebrowRef} titleRef={titleRef} bodyRef={bodyRef} />
      <SobreStats statsRef={statsRef} />
      <div style={{ height: 'clamp(6rem, 12vw, 12rem)' }} aria-hidden />
      <SobreBlock
        eyebrowRef={blockEyebrowRef}
        titleRef={blockTitleRef}
        bodyRef={blockBodyRef}
        linkTrackRef={linkTrackRef}
      />
    </section>
  );
};

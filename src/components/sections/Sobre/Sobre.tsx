'use client';

import { useRef } from 'react';
import { useSobreReveal } from '@/hooks/useSobreReveal';
import { SobreBlock } from './SobreBlock';
import { SobreManifesto } from './SobreManifesto';

export const Sobre = () => {
  const containerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const manifestoLinesRef = useRef<(HTMLElement | null)[]>([]);
  const blockEyebrowRef = useRef<HTMLDivElement>(null);
  const blockTitleRef = useRef<HTMLHeadingElement>(null);
  const blockBodyRef = useRef<HTMLParagraphElement>(null);
  const linkTrackRef = useRef<HTMLSpanElement>(null);

  useSobreReveal({
    containerRef,
    eyebrowRef,
    manifestoLinesRef,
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
      className="relative w-full bg-[var(--color-sobre-bg)] text-[var(--color-sobre-fg)]"
      style={{
        paddingTop: 'clamp(6rem, 12vw, 12rem)',
        paddingBottom: 'clamp(6rem, 12vw, 12rem)',
      }}
    >
      <SobreManifesto eyebrowRef={eyebrowRef} linesRef={manifestoLinesRef} />
      <div style={{ height: 'clamp(6rem, 14vw, 14rem)' }} aria-hidden />
      <SobreBlock
        eyebrowRef={blockEyebrowRef}
        titleRef={blockTitleRef}
        bodyRef={blockBodyRef}
        linkTrackRef={linkTrackRef}
      />
    </section>
  );
};

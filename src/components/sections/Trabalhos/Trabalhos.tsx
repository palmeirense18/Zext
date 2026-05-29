'use client';

import { useEffect, useRef } from 'react';
import { useTrabalhosReveal } from '@/hooks/useTrabalhosReveal';
import { TrabalhosBento } from './TrabalhosBento';
import { TrabalhosHeader } from './TrabalhosHeader';
import { TrabalhosStickyCounter } from './TrabalhosStickyCounter';

export const Trabalhos = () => {
  useEffect(() => {
    performance.mark('trabalhos-mount');
  }, []);

  const containerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useTrabalhosReveal({
    containerRef,
    eyebrowRef,
    titleRef,
    bodyRef,
    cardsRef,
  });

  return (
    <section
      ref={containerRef}
      id="trabalhos"
      data-section-theme="dark"
      aria-label="Trabalhos da Zext"
      className="tech-grid relative w-full"
      style={{
        color: 'var(--color-trabalhos-fg)',
        paddingTop: 'clamp(6rem, 12vw, 12rem)',
        paddingBottom: 'clamp(6rem, 12vw, 12rem)',
      }}
    >
      {/* Section background at z=-2 so the page-global scissors (z=-1)
          paints between this layer and the bento grid. Matches the
          pattern used by Sobre/Servicos/Contato so the page is never
          dependent on body::before painting in this region. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--color-trabalhos-bg)', zIndex: -2 }}
      />
      {/* Scissors anchor — centered horizontally + vertically so the
          scissors reads as a BACKDROP behind the bento grid. Scale 2.8
          (in SCISSORS_TRABALHOS_POSE) makes it large enough to register
          as decoration through the gaps between cards. */}
      <span
        aria-hidden
        data-scissors-anchor="trabalhos"
        className="pointer-events-none absolute"
        style={{ left: '50%', top: '50%', width: 0, height: 0 }}
      />
      <TrabalhosStickyCounter sectionRef={containerRef} />
      <div className="relative" style={{ zIndex: 1 }}>
        <TrabalhosHeader eyebrowRef={eyebrowRef} titleRef={titleRef} bodyRef={bodyRef} />
        <div style={{ height: 'clamp(3rem, 6vw, 6rem)' }} aria-hidden />
        <TrabalhosBento cardsRef={cardsRef} />
      </div>
    </section>
  );
};

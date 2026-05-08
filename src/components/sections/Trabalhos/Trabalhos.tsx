'use client';

import { useRef } from 'react';
import { useTrabalhosReveal } from '@/hooks/useTrabalhosReveal';
import { TrabalhosBarberPole } from './TrabalhosBarberPole';
import { TrabalhosBento } from './TrabalhosBento';
import { TrabalhosHeader } from './TrabalhosHeader';
import { TrabalhosStickyCounter } from './TrabalhosStickyCounter';

export const Trabalhos = () => {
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
        background: 'var(--color-trabalhos-bg)',
        color: 'var(--color-trabalhos-fg)',
        paddingTop: 'clamp(6rem, 12vw, 12rem)',
        paddingBottom: 'clamp(6rem, 12vw, 12rem)',
      }}
    >
      <TrabalhosBarberPole />
      <TrabalhosStickyCounter sectionRef={containerRef} />
      <div className="relative" style={{ zIndex: 1 }}>
        <TrabalhosHeader eyebrowRef={eyebrowRef} titleRef={titleRef} bodyRef={bodyRef} />
        <div style={{ height: 'clamp(3rem, 6vw, 6rem)' }} aria-hidden />
        <TrabalhosBento cardsRef={cardsRef} />
      </div>
    </section>
  );
};

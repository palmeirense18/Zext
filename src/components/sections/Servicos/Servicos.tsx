'use client';

import { useEffect, useRef } from 'react';
import { useServicosReveal } from '@/hooks/useServicosReveal';
import { ServicosCard } from './ServicosCard';
import { ServicosHeader } from './ServicosHeader';

export const Servicos = () => {
  useEffect(() => {
    performance.mark('servicos-mount');
  }, []);

  const containerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const linkTrackRef = useRef<HTMLSpanElement>(null);

  useServicosReveal({
    containerRef,
    eyebrowRef,
    titleRef,
    bodyRef,
    cardRef,
    itemsRef,
    linkTrackRef,
  });

  return (
    <section
      ref={containerRef}
      id="servicos"
      data-section-theme="dark"
      aria-label="Serviços da Zext"
      className="tech-grid-warm relative w-full"
      style={{
        background: 'var(--color-servicos-bg)',
        color: 'var(--color-servicos-fg)',
        paddingTop: 'clamp(6rem, 12vw, 12rem)',
        paddingBottom: 'clamp(6rem, 12vw, 12rem)',
      }}
    >
      <ServicosHeader eyebrowRef={eyebrowRef} titleRef={titleRef} bodyRef={bodyRef} />
      <div style={{ height: 'clamp(3rem, 6vw, 6rem)' }} aria-hidden />
      <ServicosCard cardRef={cardRef} itemsRef={itemsRef} linkTrackRef={linkTrackRef} />
    </section>
  );
};

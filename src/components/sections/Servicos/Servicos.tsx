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
        color: 'var(--color-servicos-fg)',
        paddingTop: 'clamp(6rem, 12vw, 12rem)',
        paddingBottom: 'clamp(6rem, 12vw, 12rem)',
      }}
    >
      {/* Section background at z=-2 so the global scissors (z=-1) is
          visible between this layer and section content. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--color-servicos-bg)', zIndex: -2 }}
      />
      {/* Scissors anchor — right side of the section, vertically centered;
          the services table occupies the left half so the right is empty
          space the scissors can sit in. */}
      <span
        aria-hidden
        data-scissors-anchor="servicos"
        className="pointer-events-none absolute"
        style={{ left: '75%', top: '50%', width: 0, height: 0 }}
      />
      <ServicosHeader eyebrowRef={eyebrowRef} titleRef={titleRef} bodyRef={bodyRef} />
      <div style={{ height: 'clamp(3rem, 6vw, 6rem)' }} aria-hidden />
      <ServicosCard cardRef={cardRef} itemsRef={itemsRef} linkTrackRef={linkTrackRef} />
    </section>
  );
};

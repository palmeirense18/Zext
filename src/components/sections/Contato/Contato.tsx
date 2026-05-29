'use client';

import { useRef } from 'react';
import { useContatoReveal } from '@/hooks/useContatoReveal';
import { ContatoCTAs } from './ContatoCTAs';
import { ContatoInfo } from './ContatoInfo';
import { ContatoMegaTitle } from './ContatoMegaTitle';

export const Contato = () => {
  const containerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleLinesRef = useRef<(HTMLElement | null)[]>([]);
  const infoBlocksRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaPrimaryRef = useRef<HTMLAnchorElement>(null);
  const ctaSecondaryRef = useRef<HTMLAnchorElement>(null);

  useContatoReveal({
    containerRef,
    eyebrowRef,
    titleLinesRef,
    infoBlocksRef,
    ctaPrimaryRef,
    ctaSecondaryRef,
  });

  return (
    <section
      ref={containerRef}
      id="contato"
      data-section-theme="dark"
      aria-label="Contato com a Zext"
      className="tech-grid-warm tech-mesh-contato relative w-full"
      style={{
        color: 'var(--color-contato-fg)',
        paddingTop: 'clamp(6rem, 12vw, 12rem)',
        paddingBottom: 'clamp(6rem, 12vw, 12rem)',
      }}
    >
      {/* Section background at z=-2 — the scroll-driven scissors (z=-1)
          paints between this layer and the CTA buttons so it lands
          visually behind the "Agendar online" button at scroll 100%. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--color-contato-bg)', zIndex: -2 }}
      />
      <div
        className="mx-auto w-full"
        style={{
          maxWidth: '1280px',
          paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
          paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
        }}
      >
        <div
          ref={eyebrowRef}
          className="mb-12 flex items-center gap-3 font-sans font-normal md:mb-16"
          style={{
            fontSize: '11px',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--color-contato-muted)',
          }}
        >
          <span>[ CONTATO ]</span>
          <span aria-hidden>●</span>
          <span className="font-mono">04 / 04</span>
        </div>

        <ContatoMegaTitle linesRef={titleLinesRef} />
      </div>

      <div style={{ height: 'clamp(4rem, 8vw, 8rem)' }} aria-hidden />

      <div
        className="mx-auto grid w-full grid-cols-1 lg:grid-cols-12"
        style={{
          maxWidth: '1280px',
          paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
          paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
          gap: 'clamp(2.5rem, 5vw, 5rem)',
        }}
      >
        <div className="lg:col-span-5">
          <ContatoInfo blocksRef={infoBlocksRef} />
        </div>
        <div className="lg:col-span-7">
          <ContatoCTAs primaryRef={ctaPrimaryRef} secondaryRef={ctaSecondaryRef} />
        </div>
      </div>
    </section>
  );
};

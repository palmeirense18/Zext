'use client';

import type { RefObject } from 'react';
import { SobreLink } from './SobreLink';

interface SobreBlockProps {
  eyebrowRef: RefObject<HTMLDivElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  bodyRef: RefObject<HTMLParagraphElement | null>;
  linkTrackRef: RefObject<HTMLSpanElement | null>;
}

export const SobreBlock = ({ eyebrowRef, titleRef, bodyRef, linkTrackRef }: SobreBlockProps) => (
  // The previous right-column 3D razor (SobreRazor / razor.glb) was removed
  // — the page-global ScissorsScene now covers Sobre visually via the
  // scroll-driven travel timeline. The [data-scissors-anchor="sobre"]
  // marker below lands the global scissors right where the old SobreRazor
  // canvas lived (right column, vertically centered).
  <div
    className="relative mx-auto grid w-full grid-cols-1 lg:grid-cols-12"
    style={{
      maxWidth: '1280px',
      paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
      paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
      gap: 'clamp(2rem, 5vw, 5rem)',
    }}
  >
    <div className="flex flex-col lg:col-span-5">
      <div
        ref={eyebrowRef}
        className="mb-6 font-sans font-normal text-[var(--color-sobre-muted)]"
        style={{ fontSize: '11px', letterSpacing: '0.28em', textTransform: 'uppercase' }}
      >
        [ QUEM CUIDA ]
      </div>
      <h3
        ref={titleRef}
        className="mb-6 font-display font-light"
        style={{
          fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
          lineHeight: 1.1,
          letterSpacing: '-0.015em',
          color: 'var(--color-sobre-fg)',
          maxWidth: '18ch',
          wordBreak: 'keep-all',
          hyphens: 'none',
          overflowWrap: 'normal',
        }}
      >
        Euler Cortes,
        <br />
        barbeiro fundador.
      </h3>
      <p
        ref={bodyRef}
        className="mb-10 font-sans font-normal text-[var(--color-sobre-fg)]"
        style={{
          fontSize: 'clamp(0.95rem, 1.1vw, 1.0625rem)',
          lineHeight: 1.55,
          letterSpacing: '-0.005em',
          maxWidth: '38ch',
        }}
      >
        Há cinco anos refinando o corte masculino em Americana com obsessão por proporção, ritmo de
        tesoura e produtos que não fazem mal pro fio. Atendimento individual, hora marcada, ambiente
        que respeita seu tempo.
      </p>
      <SobreLink href="#trabalhos" trackRef={linkTrackRef}>
        Conhecer a barbearia
      </SobreLink>
    </div>
    {/* Scissors anchor — right column, vertically centered on the block
        (matches the old SobreRazor footprint at lg:col-span-7). */}
    <span
      aria-hidden
      data-scissors-anchor="sobre"
      className="pointer-events-none absolute"
      style={{ left: '70%', top: '50%', width: 0, height: 0 }}
    />
  </div>
);

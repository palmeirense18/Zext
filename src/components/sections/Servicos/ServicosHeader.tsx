'use client';

import type { RefObject } from 'react';

interface ServicosHeaderProps {
  eyebrowRef: RefObject<HTMLDivElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  bodyRef: RefObject<HTMLParagraphElement | null>;
}

export const ServicosHeader = ({ eyebrowRef, titleRef, bodyRef }: ServicosHeaderProps) => (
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
        color: 'var(--color-servicos-muted)',
      }}
    >
      <span>[ SERVIÇOS ]</span>
      <span aria-hidden>●</span>
      <span className="font-mono">02 / 04</span>
    </div>

    <h2
      ref={titleRef}
      className="mb-10 font-display font-light"
      style={{
        fontSize: 'clamp(3rem, 7vw, 6rem)',
        lineHeight: 1.05,
        letterSpacing: '-0.02em',
        color: 'var(--color-servicos-fg)',
      }}
    >
      O que oferecemos.
    </h2>

    <p
      ref={bodyRef}
      className="font-sans font-normal"
      style={{
        fontSize: 'clamp(0.95rem, 1.1vw, 1.0625rem)',
        lineHeight: 1.55,
        letterSpacing: '-0.005em',
        maxWidth: '42ch',
        color: 'var(--color-servicos-fg)',
      }}
    >
      Seis rituais — do corte ao tratamento. Atendimento individual, hora marcada, duração honesta.
    </p>
  </div>
);

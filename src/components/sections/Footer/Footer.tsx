'use client';

import { useRef } from 'react';
import { useFooterReveal } from '@/hooks/useFooterReveal';
import { FooterRow } from './FooterRow';
import { FooterWordmark } from './FooterWordmark';

export const Footer = () => {
  const containerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const rowItemsRef = useRef<(HTMLElement | null)[]>([]);

  useFooterReveal({ containerRef, wordmarkRef, borderRef, rowItemsRef });

  return (
    <footer
      ref={containerRef}
      data-section-theme="dark"
      className="relative w-full"
      style={{ color: 'var(--color-contato-fg)' }}
    >
      {/* Section background at z=-2 so the page-global scissors (z=-1)
          remains visible across the footer area too. Matches the pattern
          used by Sobre/Servicos/Trabalhos/Contato. Without this, the
          opaque footer would cover the scissors at the bottom of the
          scroll (where it's parked on the Contato anchor). */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--color-contato-bg)', zIndex: -2 }}
      />
      <FooterWordmark wordmarkRef={wordmarkRef} />
      <FooterRow borderRef={borderRef} rowItemsRef={rowItemsRef} />
    </footer>
  );
};

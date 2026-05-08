'use client';

import { useRef } from 'react';
import { useFooterReveal } from '@/hooks/useFooterReveal';
import { FooterBarberPole } from './FooterBarberPole';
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
      style={{
        background: 'var(--color-contato-bg)',
        color: 'var(--color-contato-fg)',
      }}
    >
      <FooterBarberPole />
      <FooterWordmark wordmarkRef={wordmarkRef} />
      <FooterRow borderRef={borderRef} rowItemsRef={rowItemsRef} />
    </footer>
  );
};

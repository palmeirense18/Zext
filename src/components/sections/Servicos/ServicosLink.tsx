'use client';

import type { ReactNode, RefObject } from 'react';

interface ServicosLinkProps {
  href: string;
  trackRef: RefObject<HTMLSpanElement | null>;
  children: ReactNode;
}

export const ServicosLink = ({ href, trackRef, children }: ServicosLinkProps) => (
  <a
    href={href}
    className="group inline-flex items-center gap-3 self-start font-sans font-medium uppercase"
    style={{
      fontSize: '13px',
      letterSpacing: '0.2em',
      color: 'var(--color-servicos-fg)',
    }}
  >
    <span className="relative inline-block pb-1">
      {children}
      <span
        aria-hidden
        className="absolute right-0 bottom-0 left-0 h-px"
        style={{ backgroundColor: 'var(--color-servicos-line)' }}
      />
      <span
        ref={trackRef}
        aria-hidden
        className="absolute bottom-0 left-0 h-px origin-left"
        style={{
          backgroundColor: 'var(--color-servicos-accent)',
          width: '100%',
          transform: 'scaleX(0)',
        }}
      />
    </span>
    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  </a>
);

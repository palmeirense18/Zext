'use client';

import type { ReactNode, RefObject } from 'react';

interface SobreLinkProps {
  href: string;
  trackRef: RefObject<HTMLSpanElement | null>;
  children: ReactNode;
}

export const SobreLink = ({ href, trackRef, children }: SobreLinkProps) => (
  <a
    href={href}
    className="group inline-flex items-center gap-3 self-start font-sans font-medium uppercase text-[var(--color-sobre-fg)]"
    style={{ fontSize: '13px', letterSpacing: '0.2em' }}
  >
    <span className="relative inline-block pb-1">
      {children}
      <span
        aria-hidden
        className="absolute right-0 bottom-0 left-0 h-px bg-[var(--color-sobre-line)]"
      />
      <span
        ref={trackRef}
        aria-hidden
        className="absolute bottom-0 left-0 h-px origin-left bg-[var(--color-sobre-accent)]"
        style={{ width: '100%', transform: 'scaleX(0)' }}
      />
    </span>
    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  </a>
);

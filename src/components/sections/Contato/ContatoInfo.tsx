'use client';

import type { RefObject } from 'react';
import { CONTATO_INFO } from '@/lib/constants/contato';

interface ContatoInfoProps {
  blocksRef: RefObject<(HTMLDivElement | null)[]>;
}

const BODY_STYLE = {
  fontSize: 'clamp(1.125rem, 1.5vw, 1.375rem)',
  lineHeight: 1.4,
  letterSpacing: '-0.005em',
} as const;

const HEADING_STYLE = {
  fontSize: '11px',
  letterSpacing: '0.24em',
  textTransform: 'uppercase',
  color: 'var(--color-contato-muted)',
} as const;

export const ContatoInfo = ({ blocksRef }: ContatoInfoProps) => (
  <div className="flex flex-col" style={{ gap: 'clamp(2rem, 3vw, 2.75rem)' }}>
    {CONTATO_INFO.map((block, idx) => (
      <div
        key={block.heading}
        ref={(el) => {
          blocksRef.current[idx] = el;
        }}
      >
        <div className="mb-4 font-sans font-medium" style={HEADING_STYLE}>
          {block.heading}
        </div>
        {block.href ? (
          <a
            href={block.href}
            target={block.href.startsWith('http') ? '_blank' : undefined}
            rel={block.href.startsWith('http') ? 'noreferrer' : undefined}
            className="block font-display font-normal text-[var(--color-contato-fg)] transition-colors duration-300 hover:text-[var(--color-contato-accent)]"
            style={BODY_STYLE}
          >
            {block.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </a>
        ) : (
          <div
            className="font-display font-normal text-[var(--color-contato-fg)]"
            style={BODY_STYLE}
          >
            {block.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
);

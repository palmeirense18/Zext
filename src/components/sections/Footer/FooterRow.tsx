'use client';

import Image from 'next/image';
import type { RefObject } from 'react';
import { FOOTER_COPYRIGHT, FOOTER_LINKS, FOOTER_TAGLINE } from '@/lib/constants/footer';

interface FooterRowProps {
  borderRef: RefObject<HTMLDivElement | null>;
  rowItemsRef: RefObject<(HTMLElement | null)[]>;
}

const SOCIAL_LINK_CLASS =
  'font-sans font-normal underline transition-colors duration-300 text-[var(--color-contato-fg)] hover:text-[var(--color-contato-accent)] decoration-[var(--color-contato-line)] hover:decoration-[var(--color-contato-accent)]';

const SOCIAL_LINK_STYLE = {
  fontSize: '13px',
  textUnderlineOffset: '4px',
} as const;

export const FooterRow = ({ borderRef, rowItemsRef }: FooterRowProps) => (
  <div
    className="mx-auto w-full"
    style={{
      maxWidth: '1280px',
      paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
      paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
    }}
  >
    <div
      ref={borderRef}
      aria-hidden
      className="origin-left"
      style={{ height: '1px', backgroundColor: 'var(--color-contato-line)' }}
    />

    <div
      className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
      style={{
        paddingTop: 'clamp(2rem, 3vw, 2.5rem)',
        paddingBottom: 'clamp(2rem, 3vw, 2.5rem)',
      }}
    >
      <div
        ref={(el) => {
          rowItemsRef.current[0] = el;
        }}
        className="flex items-center gap-4"
      >
        <Image
          src="/Logo.svg"
          alt="Zext"
          width={32}
          height={32}
          style={{ height: '2rem', width: 'auto' }}
        />
        <span
          className="font-sans font-normal"
          style={{
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-contato-muted)',
          }}
        >
          {FOOTER_TAGLINE}
        </span>
      </div>

      <div
        ref={(el) => {
          rowItemsRef.current[1] = el;
        }}
        className="flex items-center gap-6"
      >
        {/* REPLACE: trocar href por URL real do Instagram quando o cliente fornecer */}
        <a
          href={FOOTER_LINKS.instagram}
          target="_blank"
          rel="noreferrer"
          className={SOCIAL_LINK_CLASS}
          style={SOCIAL_LINK_STYLE}
        >
          Instagram
        </a>
        <a
          href={FOOTER_LINKS.whatsapp}
          target="_blank"
          rel="noreferrer"
          className={SOCIAL_LINK_CLASS}
          style={SOCIAL_LINK_STYLE}
        >
          WhatsApp
        </a>
      </div>

      <span
        ref={(el) => {
          rowItemsRef.current[2] = el;
        }}
        className="font-sans font-normal"
        style={{
          fontSize: '11px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--color-contato-muted)',
        }}
      >
        {FOOTER_COPYRIGHT}
      </span>
    </div>
  </div>
);

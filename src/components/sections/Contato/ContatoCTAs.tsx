'use client';

import { Calendar, MessageCircle } from 'lucide-react';
import type { RefObject } from 'react';
import { CONTATO_CTAS } from '@/lib/constants/contato';

interface ContatoCTAsProps {
  primaryRef: RefObject<HTMLAnchorElement | null>;
  secondaryRef: RefObject<HTMLAnchorElement | null>;
}

const PILL_STYLE = {
  padding: 'clamp(1.125rem, 1.5vw, 1.375rem) clamp(2rem, 3vw, 3rem)',
  borderRadius: '9999px',
  fontSize: '14px',
  fontFamily: 'var(--font-sans)',
  fontWeight: 500,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
} as const;

export const ContatoCTAs = ({ primaryRef, secondaryRef }: ContatoCTAsProps) => (
  <div className="flex flex-col gap-4 lg:items-stretch lg:gap-5">
    <a
      ref={primaryRef}
      href={CONTATO_CTAS.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center justify-center gap-3 border border-[var(--color-contato-accent)] bg-[var(--color-contato-accent)] text-[var(--color-contato-bg)] transition-colors duration-400 ease-out hover:border-[var(--color-contato-fg)] hover:bg-[var(--color-contato-fg)] hover:text-[var(--color-contato-accent)]"
      style={PILL_STYLE}
    >
      <MessageCircle size={18} aria-hidden />
      <span>Falar no WhatsApp</span>
      <span aria-hidden className="transition-transform duration-400 group-hover:translate-x-1">
        →
      </span>
    </a>

    <a
      ref={secondaryRef}
      href={CONTATO_CTAS.agendamento}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center justify-center gap-3 border border-[var(--color-contato-accent)] bg-transparent text-[var(--color-contato-accent)] transition-colors duration-400 ease-out hover:bg-[var(--color-contato-accent)] hover:text-[var(--color-contato-bg)]"
      style={PILL_STYLE}
    >
      <Calendar size={18} aria-hidden />
      <span>Agendar online</span>
      <span aria-hidden className="transition-transform duration-400 group-hover:translate-x-1">
        →
      </span>
    </a>
  </div>
);

'use client';

import type { RefObject } from 'react';
import { SERVICOS_DATA } from '@/lib/constants/servicos';
import { ServicosItem } from './ServicosItem';
import { ServicosLink } from './ServicosLink';

interface ServicosCardProps {
  cardRef: RefObject<HTMLDivElement | null>;
  itemsRef: RefObject<(HTMLLIElement | null)[]>;
  linkTrackRef: RefObject<HTMLSpanElement | null>;
}

export const ServicosCard = ({ cardRef, itemsRef, linkTrackRef }: ServicosCardProps) => (
  <div
    className="mx-auto w-full"
    style={{
      maxWidth: '1280px',
      paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
      paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
    }}
  >
    <div
      ref={cardRef}
      className="relative w-full"
      style={{
        border: '1px solid var(--color-servicos-line)',
        borderRadius: '16px',
        backgroundColor: 'transparent',
      }}
    >
      <div
        className="flex items-center justify-between"
        style={{
          padding: 'clamp(1.5rem, 2.5vw, 2.25rem) clamp(1.5rem, 3vw, 3rem)',
          fontSize: '11px',
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          color: 'var(--color-servicos-muted)',
        }}
      >
        <span className="font-sans font-medium">06 Serviços</span>
        <span className="hidden font-sans font-normal md:inline">Atendimento individual</span>
      </div>

      <div style={{ borderTop: '1px solid var(--color-servicos-line)' }} aria-hidden />

      <ol className="list-none">
        {SERVICOS_DATA.map((servico, idx) => (
          <ServicosItem
            key={servico.num}
            data={servico}
            isFirst={idx === 0}
            ref={(el) => {
              itemsRef.current[idx] = el;
            }}
          />
        ))}
      </ol>

      <div style={{ borderTop: '1px solid var(--color-servicos-line)' }} aria-hidden />

      <div
        className="flex flex-wrap items-center justify-between gap-4"
        style={{
          padding: 'clamp(1.5rem, 2.5vw, 2.25rem) clamp(1.5rem, 3vw, 3rem)',
        }}
      >
        <span
          className="font-sans font-normal"
          style={{
            fontSize: '13px',
            letterSpacing: '-0.005em',
            color: 'var(--color-servicos-muted)',
          }}
        >
          Todos os serviços com produtos exclusivos.
        </span>
        <ServicosLink href="#contato" trackRef={linkTrackRef}>
          Agendar horário
        </ServicosLink>
      </div>
    </div>
  </div>
);

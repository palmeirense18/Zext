'use client';

import type { Ref } from 'react';
import type { ServicoData } from '@/lib/constants/servicos';

interface ServicosItemProps {
  data: ServicoData;
  isFirst: boolean;
  ref?: Ref<HTMLLIElement>;
}

export const ServicosItem = ({ data, isFirst, ref }: ServicosItemProps) => (
  <li
    ref={ref}
    className="group relative cursor-default"
    style={{
      borderTop: isFirst ? 'none' : '1.5px dotted var(--color-servicos-line)',
    }}
  >
    {/* Vertical indicator line at left edge — animates 0 → 60% height on hover */}
    <span
      aria-hidden
      className="-translate-y-1/2 absolute top-1/2 left-0 h-[0%] w-[2px] origin-center transition-[height] duration-500 ease-out group-hover:h-[60%] motion-reduce:transition-none motion-reduce:group-hover:h-[0%]"
      style={{ backgroundColor: 'var(--color-servicos-accent)' }}
    />

    <div
      className="grid items-start transition-colors duration-300 ease-out group-hover:bg-[var(--color-servicos-hover)]"
      style={{
        padding: 'clamp(1.25rem, 2vw, 1.75rem) clamp(1.5rem, 3vw, 3rem)',
        gridTemplateColumns: '1fr auto',
        gap: 'clamp(1rem, 2vw, 2rem)',
      }}
    >
      <div className="flex min-w-0 items-baseline gap-4 md:gap-6">
        <span
          className="inline-flex shrink-0 items-center justify-center font-mono font-medium transition-all duration-400 ease-out group-hover:-translate-y-0.5 group-hover:border-[var(--color-servicos-accent)] group-hover:text-[var(--color-servicos-accent)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-[2px]"
          style={{
            width: '36px',
            height: '22px',
            borderRadius: '9999px',
            border: '1px solid var(--color-servicos-line)',
            fontSize: '12px',
            letterSpacing: '0.05em',
            color: 'var(--color-servicos-muted)',
            transform: 'translateY(2px)',
          }}
        >
          {data.num}
        </span>

        <div className="flex min-w-0 flex-col">
          <h3
            className="font-display font-light transition-colors duration-300 ease-out delay-[50ms]"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.015em',
              color: 'var(--color-servicos-fg)',
            }}
          >
            {data.nome}
            <span
              aria-hidden
              className="ml-3 inline-block -translate-x-2 align-middle opacity-0 transition-all duration-400 ease-out delay-[50ms] group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:opacity-0"
              style={{
                fontSize: '0.5em',
                color: 'var(--color-servicos-accent)',
              }}
            >
              →
            </span>
          </h3>
          <p
            className="mt-2 line-clamp-1 font-sans font-normal opacity-60 transition-opacity duration-300 ease-out delay-[100ms] group-hover:line-clamp-none group-hover:opacity-100"
            style={{
              fontSize: '14px',
              lineHeight: 1.5,
              color: 'var(--color-servicos-muted)',
              maxWidth: '52ch',
            }}
          >
            {data.descricao}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1 transition-opacity duration-300 ease-out delay-[150ms]">
        <span
          className="font-mono font-medium"
          style={{
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-servicos-muted)',
          }}
        >
          {data.duracao}
        </span>
        <span
          className="font-display font-normal"
          style={{
            fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
            color: 'var(--color-servicos-accent)',
          }}
        >
          {data.preco}
        </span>
      </div>
    </div>
  </li>
);

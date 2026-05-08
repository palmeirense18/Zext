'use client';

import Image from 'next/image';
import type { CSSProperties, Ref } from 'react';
import { GLYPHS, type TrabalhoData } from '@/lib/constants/trabalhos';

interface TrabalhosCardProps {
  data: TrabalhoData;
  index: number;
  ref?: Ref<HTMLAnchorElement>;
}

export const TrabalhosCard = ({ data, index, ref }: TrabalhosCardProps) => {
  const glyph = GLYPHS[data.tag];

  return (
    <a
      ref={ref}
      href={`#trabalho-${data.id}`}
      aria-label={data.imageAlt}
      className="trabalhos-card group relative block cursor-pointer overflow-hidden rounded-[10px] bg-[rgba(244,233,225,0.04)]"
      style={
        {
          '--col': data.span.col,
          '--row': data.span.row,
          '--aspect': data.aspectRatio.replace('/', ' / '),
        } as CSSProperties
      }
    >
      <Image
        src={data.imageSrc}
        alt={data.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
        priority={index < 2}
        className="object-cover scale-[1.02] grayscale-[0.7] contrast-[1.1] sepia-[0.15] brightness-[0.92] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.05] group-hover:grayscale-0 group-hover:contrast-100 group-hover:sepia-0 group-hover:brightness-100"
        style={{
          objectPosition: data.objectPosition ?? 'center',
          willChange: 'filter, transform',
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--color-trabalhos-overlay)' }}
      />

      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-between"
        style={{ padding: 'clamp(1rem, 2vw, 1.5rem)' }}
      >
        <div className="flex min-w-0 flex-col gap-1">
          <span
            className="font-sans font-medium transition-transform duration-500 ease-out group-hover:-translate-y-1"
            style={{
              fontSize: '13px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-trabalhos-fg)',
            }}
          >
            {data.title}
          </span>
          <span
            className="font-sans font-normal opacity-70 transition-opacity duration-500 ease-out group-hover:opacity-100"
            style={{
              fontSize: '11px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--color-trabalhos-muted)',
            }}
          >
            {glyph} {data.tag}
          </span>
        </div>

        <span
          aria-hidden
          className="transition-transform duration-500 ease-out group-hover:rotate-12"
          style={{
            fontSize: '18px',
            color: 'var(--color-trabalhos-muted)',
            lineHeight: 1,
          }}
        >
          ✦
        </span>
      </div>
    </a>
  );
};

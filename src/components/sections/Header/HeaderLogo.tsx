'use client';

import type { Ref } from 'react';

interface HeaderLogoProps {
  ref?: Ref<HTMLAnchorElement>;
}

export const HeaderLogo = ({ ref }: HeaderLogoProps) => (
  <a
    ref={ref}
    href="#top"
    aria-label="Zext — Início"
    className="inline-flex items-center opacity-0"
  >
    {/* biome-ignore lint/performance/noImgElement: SVG asset, no optimization required */}
    <img
      src="/Logo.svg"
      alt="Zext"
      className="block h-8 w-auto select-none md:h-10"
      draggable={false}
    />
  </a>
);

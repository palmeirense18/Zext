'use client';

import { useRef } from 'react';
import { SoundToggle } from '@/components/ui/SoundToggle';
import { useHeaderEntry } from '@/hooks/useHeaderEntry';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrolledPast } from '@/hooks/useScrolledPast';
import { cn } from '@/lib/cn';
import { HeaderLogo } from './HeaderLogo';
import { HeaderNav } from './HeaderNav';

export const Header = () => {
  const containerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const reducedMotion = useReducedMotion();
  const scrolled = useScrolledPast(80);

  useHeaderEntry({ containerRef, logoRef, navItemsRef, reducedMotion });

  return (
    <header
      ref={containerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-[background-color,backdrop-filter,border-color] duration-300 md:px-8 md:py-5',
        scrolled
          ? 'border-b border-line/30 bg-bg/40 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <HeaderLogo ref={logoRef} />
      <div className="flex items-center gap-2">
        <SoundToggle />
        <HeaderNav itemsRef={navItemsRef} />
      </div>
    </header>
  );
};

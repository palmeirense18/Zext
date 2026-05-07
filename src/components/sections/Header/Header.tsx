'use client';

import { useRef } from 'react';
import { SoundToggle } from '@/components/ui/SoundToggle';
import { useActiveSectionTheme } from '@/hooks/useActiveSectionTheme';
import { useHeaderEntry } from '@/hooks/useHeaderEntry';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrolledPast } from '@/hooks/useScrolledPast';
import { HeaderLogo } from './HeaderLogo';
import { HeaderNav } from './HeaderNav';

export const Header = () => {
  const containerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const reducedMotion = useReducedMotion();
  const scrolled = useScrolledPast(80);
  const theme = useActiveSectionTheme('dark');
  const isLight = theme === 'light';

  useHeaderEntry({ containerRef, logoRef, navItemsRef, reducedMotion });

  return (
    <header
      ref={containerRef}
      data-theme={theme}
      data-scrolled={scrolled || undefined}
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-[background-color,backdrop-filter,border-color,color] duration-300 md:px-8 md:py-5"
      style={{
        color: isLight ? 'var(--color-sobre-fg)' : 'var(--color-fg)',
        borderBottom: '1px solid',
        borderBottomColor: scrolled
          ? isLight
            ? 'var(--color-sobre-line)'
            : 'rgba(26, 26, 26, 0.3)'
          : 'transparent',
        backgroundColor: scrolled
          ? isLight
            ? 'rgba(236, 231, 221, 0.6)'
            : 'rgba(10, 10, 10, 0.4)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <HeaderLogo ref={logoRef} />
      <div className="flex items-center gap-2">
        <SoundToggle />
        <HeaderNav itemsRef={navItemsRef} />
      </div>
    </header>
  );
};

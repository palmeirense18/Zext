'use client';

import { Menu } from 'lucide-react';
import type { RefObject } from 'react';
import { useSoundEffects } from '@/hooks/useSoundEffects';

const NAV_ITEMS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
] as const;

interface HeaderNavProps {
  itemsRef: RefObject<(HTMLAnchorElement | null)[]>;
}

export const HeaderNav = ({ itemsRef }: HeaderNavProps) => {
  const { play } = useSoundEffects();

  return (
    <nav aria-label="Navegação principal">
      <ul className="hidden items-center gap-10 md:flex">
        {NAV_ITEMS.map((item, index) => (
          <li key={item.href}>
            <a
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              href={item.href}
              onMouseEnter={() => play('navHover')}
              onClick={() => play('navClick')}
              className="font-sans text-xs font-normal uppercase tracking-widest text-current/70 opacity-0 transition-colors duration-200 hover:text-current"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-label="Abrir menu"
        className="md:hidden inline-flex h-10 w-10 items-center justify-center text-current/80 transition-colors hover:text-current"
      >
        <Menu className="h-5 w-5" strokeWidth={1.5} />
      </button>
    </nav>
  );
};

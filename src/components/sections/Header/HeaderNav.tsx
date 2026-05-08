'use client';

import { type RefObject, useCallback, useState } from 'react';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { CONTATO_CTAS } from '@/lib/constants/contato';
import { HeaderMobileMenu } from './HeaderMobileMenu';

const NAV_ITEMS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
] as const;

const MOBILE_NAV_ITEMS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Trabalhos', href: '#trabalhos' },
  { label: 'Contato', href: '#contato' },
] as const;

interface HeaderNavProps {
  itemsRef: RefObject<(HTMLAnchorElement | null)[]>;
}

export const HeaderNav = ({ itemsRef }: HeaderNavProps) => {
  const { play } = useSoundEffects();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <nav aria-label="Navegação principal">
      <ul className="hidden items-center gap-6 md:flex">
        {NAV_ITEMS.map((item, index) => (
          <li key={item.href}>
            <a
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              href={item.href}
              onMouseEnter={() => play('navHover')}
              onClick={() => play('navClick')}
              className="font-sans text-[11px] font-normal uppercase tracking-[0.2em] text-current/60 transition-colors duration-200 hover:text-current"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-nav"
        onClick={() => setMenuOpen((v) => !v)}
        className="relative inline-flex h-11 w-11 items-center justify-center text-current/80 transition-colors hover:text-current md:hidden"
      >
        <span
          className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
            menuOpen ? 'rotate-45' : '-translate-y-1.5'
          }`}
        />
        <span
          className={`absolute h-px w-6 bg-current transition-opacity duration-300 ${
            menuOpen ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <span
          className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
            menuOpen ? '-rotate-45' : 'translate-y-1.5'
          }`}
        />
      </button>
      <div id="mobile-nav">
        <HeaderMobileMenu
          open={menuOpen}
          onClose={closeMenu}
          links={MOBILE_NAV_ITEMS}
          ctaHref={CONTATO_CTAS.agendamento}
          ctaLabel="Agendar"
        />
      </div>
    </nav>
  );
};

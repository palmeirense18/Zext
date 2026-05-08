'use client';

import { type MouseEvent, useCallback, useEffect } from 'react';

interface HeaderMobileMenuLink {
  label: string;
  href: string;
}

interface HeaderMobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: readonly HeaderMobileMenuLink[];
  ctaHref: string;
  ctaLabel: string;
}

export const HeaderMobileMenu = ({
  open,
  onClose,
  links,
  ctaHref,
  ctaLabel,
}: HeaderMobileMenuProps) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleNavClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const href = e.currentTarget.getAttribute('href') ?? '';
      onClose();
      // Wait two frames so menu close cleanup releases body overflow
      // before triggering scroll.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const id = href.replace(/^#/, '');
          const target = id ? document.getElementById(id) : null;
          const targetY = target ? target.getBoundingClientRect().top + window.scrollY : 0;

          // Custom RAF smooth scroll bypassing Lenis interception of
          // native `behavior: 'smooth'`. Each frame writes an instant
          // scroll position so Lenis cannot swallow the request.
          const startY = window.scrollY;
          const distance = targetY - startY;
          const duration = 900;
          const startTime = performance.now();
          const easeOutQuart = (t: number) => 1 - (1 - t) ** 4;

          const step = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = easeOutQuart(progress);
            window.scrollTo({ top: startY + distance * eased, behavior: 'instant' });
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      });
    },
    [onClose]
  );

  return (
    <div
      className={`fixed inset-0 z-[100] transition-opacity duration-300 md:hidden ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar menu"
        tabIndex={open ? 0 : -1}
        className="absolute inset-0 bg-bg/95 backdrop-blur-sm"
      />
      <nav
        aria-label="Navegação mobile"
        className="relative flex h-full flex-col items-center justify-center gap-8 px-8"
      >
        <ul className="flex flex-col items-center gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleNavClick}
                tabIndex={open ? 0 : -1}
                className="font-display text-3xl font-light tracking-wide text-fg transition-opacity hover:opacity-70"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          tabIndex={open ? 0 : -1}
          className="mt-8 inline-flex h-12 items-center border border-fg px-8 font-sans text-sm uppercase tracking-[0.2em] text-fg transition-colors hover:bg-fg hover:text-bg"
        >
          {ctaLabel}
        </a>
      </nav>
    </div>
  );
};

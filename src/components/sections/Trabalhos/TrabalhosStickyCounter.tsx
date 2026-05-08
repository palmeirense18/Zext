'use client';

import { type RefObject, useEffect, useState } from 'react';

interface TrabalhosStickyCounterProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export const TrabalhosStickyCounter = ({ sectionRef }: TrabalhosStickyCounterProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(entry.isIntersecting && entry.intersectionRatio > 0.15);
      },
      { threshold: [0, 0.15, 0.5, 1] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionRef]);

  return (
    <div
      aria-hidden
      className="fixed z-40 hidden items-center gap-2 transition-opacity duration-500 md:flex"
      style={{
        top: '6rem',
        right: '2.5rem',
        fontSize: '11px',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'var(--color-trabalhos-accent)',
        opacity: visible ? 1 : 0,
        pointerEvents: 'none',
      }}
    >
      <span className="font-mono">08 / 08</span>
      <span aria-hidden>·</span>
      <span>Seleção 2026</span>
    </div>
  );
};

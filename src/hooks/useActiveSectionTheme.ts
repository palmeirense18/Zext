'use client';

import { useEffect, useState } from 'react';

export type SectionTheme = 'light' | 'dark';

const isTheme = (value: string | undefined): value is SectionTheme =>
  value === 'light' || value === 'dark';

export const useActiveSectionTheme = (defaultTheme: SectionTheme = 'dark'): SectionTheme => {
  const [theme, setTheme] = useState<SectionTheme>(defaultTheme);

  useEffect(() => {
    const evaluate = () => {
      const sections = document.querySelectorAll<HTMLElement>('[data-section-theme]');
      for (const sec of Array.from(sections)) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 1 && rect.bottom > 1) {
          const candidate = sec.dataset.sectionTheme;
          if (isTheme(candidate)) setTheme(candidate);
          return;
        }
      }
      // Above the first section: keep first section's theme as anticipated landing
      const first = sections[0];
      if (first) {
        const candidate = first.dataset.sectionTheme;
        if (isTheme(candidate)) setTheme(candidate);
      }
    };

    evaluate();
    window.addEventListener('scroll', evaluate, { passive: true });
    window.addEventListener('resize', evaluate);
    return () => {
      window.removeEventListener('scroll', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, []);

  return theme;
};

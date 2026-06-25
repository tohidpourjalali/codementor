'use client';

import { useEffect } from 'react';
import { useContextStore } from '@/lib/context-store';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { ui, setTheme } = useContextStore();

  useEffect(() => {
    // Get the effective theme (resolve 'system' to actual value)
    const getEffectiveTheme = (): 'light' | 'dark' => {
      if (ui.theme === 'system') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      return ui.theme;
    };

    const effectiveTheme = getEffectiveTheme();
    document.documentElement.setAttribute('data-theme', effectiveTheme);

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (ui.theme === 'system') {
        const newTheme = mediaQuery.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [ui.theme]);

  return <>{children}</>;
}
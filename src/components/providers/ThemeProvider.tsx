'use client';

import { useEffect } from 'react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';

export function ThemeProvider() {
  const {
    themeMode,
    accentColor,
    layoutDensity,
    fontScale,
    highContrast,
    reducedMotion,
  } = useSettingsStore();

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = themeMode === 'dark' || (themeMode === 'system' && media.matches);
      root.classList.toggle('dark', isDark);
      root.classList.toggle('light', !isDark);
    };

    applyTheme();
    media.addEventListener('change', applyTheme);

    root.setAttribute('data-accent', accentColor);
    root.setAttribute('data-density', layoutDensity);
    root.setAttribute('data-font-scale', fontScale);
    root.classList.toggle('high-contrast', highContrast);
    root.classList.toggle('reduced-motion', reducedMotion);

    return () => media.removeEventListener('change', applyTheme);
  }, [themeMode, accentColor, layoutDensity, fontScale, highContrast, reducedMotion]);

  return null;
}

import { useEffect } from 'react';
import { useAppSelector } from '../redux/hooks';
import { selectThemeMode } from '../redux/slices/themeSlice';
import { darkTheme, lightTheme } from '../config/colors';
import { getActiveRadiusPreset, getActiveShadowPreset } from '../config/theme';
import { hexToRgbTriplet } from '../utils/color';

const COLOR_KEYS = [
  ['background', 'background'],
  ['surface', 'surface'],
  ['card', 'card'],
  ['border', 'border'],
  ['text-primary', 'textPrimary'],
  ['text-secondary', 'textSecondary'],
  ['muted', 'muted'],
];

/** Applies the active theme's colors and the uiConfig radius/shadow presets as CSS variables. */
export const useApplyTheme = () => {
  const mode = useAppSelector(selectThemeMode);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', mode === 'dark');
    root.setAttribute('data-theme', mode);

    const palette = mode === 'dark' ? darkTheme : lightTheme;
    COLOR_KEYS.forEach(([cssKey, paletteKey]) => {
      root.style.setProperty(`--color-${cssKey}`, hexToRgbTriplet(palette[paletteKey]));
    });
  }, [mode]);

  useEffect(() => {
    const root = document.documentElement;
    const radii = getActiveRadiusPreset();
    const shadows = getActiveShadowPreset();

    Object.entries(radii).forEach(([key, value]) => {
      root.style.setProperty(`--radius-${key}`, value);
    });
    root.style.setProperty('--shadow-sm', shadows.sm);
    root.style.setProperty('--shadow-md', shadows.md);
    root.style.setProperty('--shadow-lg', shadows.lg);
    root.style.setProperty('--shadow-glow', shadows.glow);
  }, []);
};

export default useApplyTheme;

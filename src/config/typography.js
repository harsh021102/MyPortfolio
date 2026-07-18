/**
 * Centralized typography scale. Edit here to change fonts/sizes app-wide.
 */

export const fontFamily = {
  sans: ['"Inter"', '"Inter Fallback"', 'system-ui', 'sans-serif'],
  mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
};

export const fontSize = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
  '6xl': '3.75rem',
  '7xl': '4.5rem',
};

export const fontWeight = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
};

export const lineHeight = {
  tight: '1.15',
  snug: '1.3',
  normal: '1.5',
  relaxed: '1.65',
};

export const letterSpacing = {
  tight: '-0.02em',
  normal: '0',
  wide: '0.02em',
};

export const typography = { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing };

export default typography;

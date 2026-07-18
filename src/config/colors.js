/**
 * Single source of truth for the color system.
 * Update values here to change colors app-wide (Tailwind reads these via tailwind.config.js).
 */

export const brandColors = {
  primary: '#2563EB',
  secondary: '#7C3AED',
  accent: '#06B6D4',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
};

export const darkTheme = {
  background: '#0F172A',
  surface: '#111827',
  card: '#1E293B',
  border: '#334155',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  muted: '#94A3B8',
};

export const lightTheme = {
  background: '#FFFFFF',
  surface: '#F8FAFC',
  card: '#FFFFFF',
  border: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  muted: '#64748B',
};

export const gradients = {
  primary: `linear-gradient(135deg, ${brandColors.primary}, ${brandColors.secondary})`,
  accent: `linear-gradient(135deg, ${brandColors.accent}, ${brandColors.primary})`,
  radiantDark: `radial-gradient(circle at top, ${brandColors.secondary}22, transparent 60%)`,
};

export const colors = {
  ...brandColors,
  dark: darkTheme,
  light: lightTheme,
  gradients,
};

export default colors;

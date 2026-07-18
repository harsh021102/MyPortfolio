/**
 * Aggregated theme object — the single import components use when they need
 * design-token values in JS (e.g. inline styles, Framer Motion values).
 * Tailwind utility classes remain the primary styling mechanism; this is for
 * the cases that need raw values.
 */

import colors from './colors';
import typography from './typography';
import spacing from './spacing';
import { animationPresets, getActiveAnimationPreset } from './animations';
import breakpoints from './breakpoints';
import { shadowPresets } from './shadows';
import { borderRadiusPresets } from './borderRadius';
import uiConfig from './uiConfig';

export const theme = {
  colors,
  typography,
  spacing,
  breakpoints,
  animations: animationPresets,
  shadows: shadowPresets,
  radii: borderRadiusPresets,
  ui: uiConfig,
};

export { getActiveAnimationPreset };
export const getActiveShadowPreset = () => shadowPresets[uiConfig.shadowIntensity];
export const getActiveRadiusPreset = () => borderRadiusPresets[uiConfig.borderRadius];

export default theme;

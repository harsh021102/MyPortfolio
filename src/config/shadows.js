/**
 * Shadow intensity presets. `uiConfig.shadowIntensity` picks which preset is active.
 */

export const shadowPresets = {
  low: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 2px 6px -1px rgb(0 0 0 / 0.08)',
    lg: '0 4px 10px -2px rgb(0 0 0 / 0.1)',
    glow: '0 0 12px 0 rgb(37 99 235 / 0.15)',
  },
  medium: {
    sm: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
    md: '0 4px 12px -2px rgb(0 0 0 / 0.15)',
    lg: '0 10px 25px -5px rgb(0 0 0 / 0.2)',
    glow: '0 0 24px 0 rgb(37 99 235 / 0.25)',
  },
  high: {
    sm: '0 2px 6px 0 rgb(0 0 0 / 0.15)',
    md: '0 8px 20px -4px rgb(0 0 0 / 0.25)',
    lg: '0 20px 40px -8px rgb(0 0 0 / 0.35)',
    glow: '0 0 40px 0 rgb(37 99 235 / 0.35)',
  },
};

export default shadowPresets;

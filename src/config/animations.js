/**
 * Framer Motion animation presets, keyed by `uiConfig.animationStyle`.
 * Components pull variants from here instead of hardcoding transitions.
 */

import { uiConfig } from './uiConfig';

const easing = [0.22, 1, 0.36, 1];

export const animationPresets = {
  minimal: {
    duration: 0.2,
    ease: 'easeOut',
    stagger: 0.04,
    y: 8,
  },
  smooth: {
    duration: 0.4,
    ease: easing,
    stagger: 0.08,
    y: 24,
  },
  premium: {
    duration: 0.6,
    ease: easing,
    stagger: 0.12,
    y: 40,
  },
};

export const getFadeInUp = (preset) => ({
  hidden: { opacity: 0, y: preset.y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: preset.duration, ease: preset.ease },
  },
});

export const getStaggerContainer = (preset) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: preset.stagger },
  },
});

export const getActiveAnimationPreset = () => animationPresets[uiConfig.animationStyle];

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.3, ease: easing },
};

export default animationPresets;

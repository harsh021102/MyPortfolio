/**
 * Master UI switchboard. Flip any value here and the corresponding styling
 * updates throughout the app — no component edits required.
 */

export const uiConfig = {
  defaultTheme: 'dark', // 'dark' | 'light'

  cardStyle: 'glass', // 'glass' | 'solid' | 'bordered' | 'elevated'
  buttonStyle: 'filled', // 'filled' | 'outline' | 'ghost'
  animationStyle: 'smooth', // 'minimal' | 'smooth' | 'premium'
  navbar: 'floating', // 'transparent' | 'solid' | 'floating'
  projectCard: 'vertical', // 'vertical' | 'horizontal' | 'masonry'
  heroVariant: 'split', // 'split' | 'centered' | 'terminal'
  borderRadius: 'modern', // 'sharp' | 'rounded' | 'modern'
  shadowIntensity: 'medium', // 'low' | 'medium' | 'high'
};

/** Tailwind class fragments derived from cardStyle, kept in one place. */
export const cardStyleClasses = {
  glass: 'bg-card/60 backdrop-blur-xl border border-border/60',
  solid: 'bg-card border border-transparent',
  bordered: 'bg-transparent border-2 border-border',
  elevated: 'bg-card border border-border/40 shadow-lg',
};

export const buttonStyleClasses = {
  filled: {
    primary: 'bg-primary text-white hover:bg-primary/90 border border-transparent',
    secondary: 'bg-secondary text-white hover:bg-secondary/90 border border-transparent',
  },
  outline: {
    primary: 'bg-transparent text-primary border border-primary hover:bg-primary/10',
    secondary: 'bg-transparent text-secondary border border-secondary hover:bg-secondary/10',
  },
  ghost: {
    primary: 'bg-transparent text-primary border border-transparent hover:bg-primary/10',
    secondary: 'bg-transparent text-secondary border border-transparent hover:bg-secondary/10',
  },
};

export const navbarStyleClasses = {
  transparent: 'bg-transparent border-transparent',
  solid: 'bg-background/95 border-b border-border',
  floating: 'bg-surface/70 backdrop-blur-xl border border-border/60 rounded-2xl shadow-lg',
};

export default uiConfig;

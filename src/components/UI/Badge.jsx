import { cn } from '../../utils/cn';

const toneClasses = {
  default: 'bg-border/40 text-text-secondary',
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary',
  accent: 'bg-accent/10 text-accent',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
};

/** Small pill used for tech-stack tags, category labels, etc. */
const Badge = ({ children, tone = 'default', className }) => (
  <span
    className={cn(
      'inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium',
      toneClasses[tone] ?? toneClasses.default,
      className
    )}
  >
    {children}
  </span>
);

export default Badge;

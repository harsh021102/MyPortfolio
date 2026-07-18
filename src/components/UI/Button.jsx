import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { uiConfig, buttonStyleClasses } from '../../config/uiConfig';

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2',
};

/**
 * Shared button used across CTAs. Renders as a native <button>, an <a>, or a
 * React Router <Link> depending on the props passed.
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'left',
    to,
    href,
    className,
    ...props
  },
  ref
) {
  const styleGroup = buttonStyleClasses[uiConfig.buttonStyle] ?? buttonStyleClasses.filled;
  const variantClasses =
    variant === 'secondary' ? styleGroup.secondary : styleGroup.primary;

  const classes = cn(
    'inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-200',
    'focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    sizeClasses[size],
    variantClasses,
    className
  );

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={18} aria-hidden="true" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={18} aria-hidden="true" />}
    </>
  );

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.97 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link ref={ref} to={to} className={classes} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a ref={ref} href={href} className={classes} {...props}>
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button ref={ref} className={classes} {...motionProps} {...props}>
      {content}
    </motion.button>
  );
});

export default Button;

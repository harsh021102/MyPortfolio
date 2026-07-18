import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { uiConfig, cardStyleClasses } from '../../config/uiConfig';

/** Base surface used by ProjectCard, SkillCard, BlogCard, StatCard, etc. */
const Card = forwardRef(function Card(
  { as: Tag = 'div', children, className, hover = true, ...props },
  ref
) {
  return (
    <Tag
      ref={ref}
      className={cn(
        'rounded-xl p-6',
        cardStyleClasses[uiConfig.cardStyle] ?? cardStyleClasses.glass,
        hover && 'transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
});

export default Card;

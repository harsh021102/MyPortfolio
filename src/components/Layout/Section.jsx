import { motion } from 'framer-motion';
import Container from './Container';
import { cn } from '../../utils/cn';
import { getActiveAnimationPreset, getFadeInUp } from '../../config/animations';

/**
 * Standard section wrapper: consistent vertical rhythm, an id for anchor
 * links/scroll-spy, an optional heading, and a scroll-triggered reveal.
 */
const Section = ({ id, title, eyebrow, description, children, className, containerClassName }) => {
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);

  return (
    <section id={id} className={cn('py-16 sm:py-20 lg:py-28 scroll-mt-24', className)} aria-labelledby={title ? `${id}-heading` : undefined}>
      <Container className={containerClassName}>
        {(title || description) && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="mb-12 max-w-2xl"
          >
            {eyebrow && (
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 id={`${id}-heading`} className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                {title}
              </h2>
            )}
            {description && <p className="mt-4 text-text-secondary">{description}</p>}
          </motion.div>
        )}
        {children}
      </Container>
    </section>
  );
};

export default Section;

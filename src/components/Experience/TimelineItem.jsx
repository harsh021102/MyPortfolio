import { motion } from 'framer-motion';
import Badge from '../UI/Badge';
import { getActiveAnimationPreset, getFadeInUp } from '../../config/animations';

const TimelineItem = ({ item, isLast }) => {
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);

  return (
    <motion.li
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      className="relative flex gap-6 pb-12 last:pb-0"
    >
      <div className="flex flex-col items-center">
        <span className="z-10 flex h-4 w-4 flex-shrink-0 rounded-full border-2 border-primary bg-background" aria-hidden="true" />
        {!isLast && <span className="w-px flex-1 bg-border/60" aria-hidden="true" />}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-text-primary">{item.role}</h3>
          <span className="text-sm text-muted">— {item.company}</span>
        </div>
        <p className="mt-1 text-sm font-medium text-primary">{item.period}</p>

        <ul className="mt-4 space-y-2">
          {item.responsibilities.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-text-secondary">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-muted" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
};

export default TimelineItem;

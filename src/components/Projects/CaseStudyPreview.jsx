import { motion } from 'framer-motion';
import { getActiveAnimationPreset, getFadeInUp } from '../../config/animations';

/** A titled content block used repeatedly across a project case study page. */
const CaseStudyPreview = ({ title, children }) => {
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      className="border-b border-border/50 py-10 first:pt-0 last:border-none"
    >
      <h2 className="mb-5 text-2xl font-bold text-text-primary">{title}</h2>
      <div className="space-y-4 text-text-secondary">{children}</div>
    </motion.div>
  );
};

export default CaseStudyPreview;

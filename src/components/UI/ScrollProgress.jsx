import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin gradient bar fixed to the top of the viewport showing scroll progress. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-primary via-secondary to-accent"
      aria-hidden="true"
    />
  );
};

export default ScrollProgress;

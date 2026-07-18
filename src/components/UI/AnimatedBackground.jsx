import { motion } from 'framer-motion';

/** Subtle floating gradient blobs used behind the hero/other sections. */
const AnimatedBackground = () => (
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <motion.div
      animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
    />
    <motion.div
      animate={{ y: [0, 24, 0], x: [0, -20, 0] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-secondary/20 blur-3xl"
    />
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
    />
  </div>
);

export default AnimatedBackground;

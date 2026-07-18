import { motion } from 'framer-motion';

const codeLines = [
  { text: 'const developer = {', color: 'text-text-secondary' },
  { text: "  name: 'Harsh Pratap Singh',", color: 'text-accent' },
  { text: "  role: 'Software Engineer',", color: 'text-accent' },
  { text: "  stack: ['React', 'Node.js', 'SQL', 'Power Platform'],", color: 'text-accent' },
  { text: '  focus: () => buildScalableProducts(),', color: 'text-accent' },
  { text: '};', color: 'text-text-secondary' },
  { text: '', color: '' },
  { text: 'export default developer;', color: 'text-secondary' },
];

/** Framer Motion animated code window used as the hero's visual anchor. */
const Terminal = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="w-full max-w-lg overflow-hidden rounded-2xl border border-border/60 bg-card/80 shadow-card-lg backdrop-blur-xl"
    role="img"
    aria-label="Animated code editor showing a JavaScript object describing Harsh Pratap Singh as a developer"
  >
    <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
      <span className="h-3 w-3 rounded-full bg-danger/80" />
      <span className="h-3 w-3 rounded-full bg-warning/80" />
      <span className="h-3 w-3 rounded-full bg-success/80" />
      <span className="ml-2 text-xs text-muted">developer.js</span>
    </div>
    <div className="p-5 font-mono text-sm leading-relaxed">
      {codeLines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.4 + i * 0.12 }}
          className={line.color || 'text-transparent'}
        >
          {line.text || ' '}
        </motion.div>
      ))}
      <span className="mt-1 inline-block h-4 w-2 animate-blink bg-primary align-middle" aria-hidden="true" />
    </div>
  </motion.div>
);

export default Terminal;

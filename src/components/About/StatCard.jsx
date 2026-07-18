import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Card from '../UI/Card';

/** Animates a numeric stat counting up when it scrolls into view. */
const StatCard = ({ value, label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState('0');

  const numericMatch = value.match(/[\d.]+/);
  const numericTarget = numericMatch ? parseFloat(numericMatch[0]) : null;
  const suffix = numericMatch ? value.slice(numericMatch.index + numericMatch[0].length) : '';
  const prefix = numericMatch ? value.slice(0, numericMatch.index) : '';

  useEffect(() => {
    if (!isInView || numericTarget === null) {
      if (numericTarget === null) setDisplay(value);
      return undefined;
    }

    let frame;
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(progress * numericTarget).toString());
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, numericTarget, value]);

  return (
    <Card ref={ref} as={motion.div} className="text-center">
      <p className="text-3xl font-extrabold text-primary sm:text-4xl">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-text-secondary">{label}</p>
    </Card>
  );
};

export default StatCard;

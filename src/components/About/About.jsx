import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Section from '../Layout/Section';
import StatCard from './StatCard';
import { personalInfo } from '../../data/socials';
import { getActiveAnimationPreset, getFadeInUp, getStaggerContainer } from '../../config/animations';

const highlights = [
  'Around 2 years of Software Engineering experience',
  'Currently working as Software Engineer at Mindsprint',
  'Experience building enterprise internal products',
  'Frontend-focused with Full-Stack capabilities',
  'Strong experience working with business stakeholders',
  'Experience integrating REST APIs and workflow automation',
];

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '10+', label: 'Enterprise Features Delivered' },
  { value: 'Multiple', label: 'Production Applications' },
  { value: 'React + Power Platform + SQL', label: 'Core Toolkit' },
];

const About = () => {
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);
  const stagger = getStaggerContainer(preset);

  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Professional Summary"
      description="A quick look at how I work and what I focus on."
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="space-y-4"
        >
          {highlights.map((point) => (
            <motion.li key={point} variants={fadeInUp} className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span className="text-text-secondary">{point}</span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeInUp}>
              <StatCard value={stat.value} label={stat.label} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUp}
        className="mt-10 flex items-start gap-3 rounded-xl border border-border/60 bg-card/40 p-5"
      >
        <Sparkles size={20} className="mt-0.5 flex-shrink-0 text-accent" aria-hidden="true" />
        <p className="text-text-secondary">{personalInfo.funFact}</p>
      </motion.div>
    </Section>
  );
};

export default About;

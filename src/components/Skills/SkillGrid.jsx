import { motion } from 'framer-motion';
import SkillCard from './SkillCard';
import Section from '../Layout/Section';
import { skillCategories } from '../../data/skills';
import { getActiveAnimationPreset, getFadeInUp, getStaggerContainer } from '../../config/animations';

const SkillGrid = () => {
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);
  const stagger = getStaggerContainer(preset);

  return (
    <Section
      id="skills"
      eyebrow="Tech Stack"
      title="Skills & Tools"
      description="Technologies I use to design, build, and ship enterprise applications."
    >
      <div className="space-y-12">
        {skillCategories.map((category) => (
          <div key={category.id}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
              {category.label}
            </h3>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
            >
              {category.skills.map((skill) => (
                <motion.div key={skill.id} variants={fadeInUp}>
                  <SkillCard skill={skill} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default SkillGrid;

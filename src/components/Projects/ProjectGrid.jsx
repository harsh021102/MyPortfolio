import { motion } from 'framer-motion';
import Section from '../Layout/Section';
import ProjectCard from './ProjectCard';
import ProjectFilters from './ProjectFilters';
import { projects } from '../../data/projects';
import { useAppSelector } from '../../redux/hooks';
import { selectActiveFilter } from '../../redux/slices/projectSlice';
import { getActiveAnimationPreset, getFadeInUp, getStaggerContainer } from '../../config/animations';

const ProjectGrid = () => {
  const activeFilter = useAppSelector(selectActiveFilter);
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);
  const stagger = getStaggerContainer(preset);

  const visibleProjects = projects.filter(
    (project) => activeFilter === 'all' || project.category === activeFilter
  );

  return (
    <Section
      id="projects"
      eyebrow="Featured Work"
      title="Featured Projects"
      description="Enterprise applications I've designed and built, from Power Platform automations to full React front-ends."
    >
      <ProjectFilters />
      <motion.div
        key={activeFilter}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger}
        className="grid gap-6 md:grid-cols-2"
      >
        {visibleProjects.map((project) => (
          <motion.div key={project.id} variants={fadeInUp}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
      {visibleProjects.length === 0 && (
        <p className="text-center text-text-secondary">No projects match this filter yet.</p>
      )}
    </Section>
  );
};

export default ProjectGrid;

import { motion } from 'framer-motion';
import { ExternalLink, FileText, TrendingUp } from 'lucide-react';
import Card from '../UI/Card';
import Button from '../UI/Button';
import TechStack from '../UI/TechStack';
import { GithubIcon } from '../UI/BrandIcons';
import { uiConfig } from '../../config/uiConfig';
import { cn } from '../../utils/cn';

/** Featured project card. Layout adapts to `uiConfig.projectCard` (vertical/horizontal/masonry). */
const ProjectCard = ({ project }) => {
  const isHorizontal = uiConfig.projectCard === 'horizontal';

  return (
    <Card
      as={motion.article}
      hover={false}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className={cn('group flex overflow-hidden p-0', isHorizontal ? 'flex-col md:flex-row' : 'flex-col')}
    >
      <div className={cn('overflow-hidden', isHorizontal ? 'md:w-2/5' : 'w-full')}>
        <img
          src={project.image}
          alt={`${project.title} preview screenshot`}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-text-primary">{project.title}</h3>
        <p className="mt-2 text-sm text-text-secondary">{project.shortDescription}</p>

        <TechStack tech={project.tech} className="mt-4" />

        <p className="mt-4 flex items-start gap-2 text-sm text-success">
          <TrendingUp size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
          <span>{project.outcome}</span>
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.links.github && (
            <Button href={project.links.github} variant="secondary" size="sm" icon={GithubIcon}>
              GitHub
            </Button>
          )}
          {project.links.demo && (
            <Button href={project.links.demo} variant="secondary" size="sm" icon={ExternalLink}>
              Live Demo
            </Button>
          )}
          <Button to={`/projects/${project.slug}`} size="sm" icon={FileText}>
            Case Study
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;

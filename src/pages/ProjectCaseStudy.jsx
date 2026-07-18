import { Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/Layout/Container';
import Button from '../components/UI/Button';
import TechStack from '../components/UI/TechStack';
import CaseStudyPreview from '../components/Projects/CaseStudyPreview';
import ImageGallery from '../components/UI/ImageGallery';
import { GithubIcon } from '../components/UI/BrandIcons';
import { getProjectBySlug } from '../data/projects';
import { pageTransition } from '../config/animations';

const ProjectCaseStudy = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to="/404" replace />;

  const { overview, solution, systemDesign, gallery, results } = project.caseStudy;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.shortDescription,
    creator: { '@type': 'Person', name: 'Harsh Pratap Singh' },
  };

  return (
    <motion.article {...pageTransition}>
      <SEO title={project.title} description={project.shortDescription} path={`/projects/${project.slug}`} image={project.image} jsonLd={jsonLd} />

      <header className="relative overflow-hidden pb-12 pt-28">
        <Container>
          <Button to="/#projects" variant="ghost" size="sm" icon={ArrowLeft} className="mb-6">
            Back to Projects
          </Button>
          <h1 className="text-3xl font-extrabold text-text-primary sm:text-4xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-text-secondary">{project.shortDescription}</p>
          <TechStack tech={project.tech} className="mt-6" />

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.github && (
              <Button href={project.links.github} variant="secondary" icon={GithubIcon}>
                GitHub Repository
              </Button>
            )}
            {project.links.demo && (
              <Button href={project.links.demo} icon={ExternalLink}>
                Live Demo
              </Button>
            )}
          </div>

          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="mt-10 aspect-video w-full rounded-2xl border border-border/60 object-cover"
          />
        </Container>
      </header>

      <Container className="max-w-3xl pb-24">
        <CaseStudyPreview title="Overview">
          <div>
            <h3 className="mb-1 font-semibold text-text-primary">Goals</h3>
            <ul className="list-inside list-disc space-y-1">
              {overview.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
          <p>
            <span className="font-semibold text-text-primary">Business problem: </span>
            {overview.businessProblem}
          </p>
          <p>
            <span className="font-semibold text-text-primary">Users: </span>
            {overview.users}
          </p>
          <div>
            <h3 className="mb-1 font-semibold text-text-primary">Challenges</h3>
            <ul className="list-inside list-disc space-y-1">
              {overview.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </div>
          <p>
            <span className="font-semibold text-text-primary">Technical constraints: </span>
            {overview.technicalConstraints}
          </p>
          <p>
            <span className="font-semibold text-text-primary">Business requirements: </span>
            {overview.businessRequirements}
          </p>
          <p>
            <span className="font-semibold text-text-primary">Tradeoffs: </span>
            {overview.tradeoffs}
          </p>
        </CaseStudyPreview>

        <CaseStudyPreview title="Solution">
          <p>
            <span className="font-semibold text-text-primary">Architecture: </span>
            {solution.architecture}
          </p>
          <p>
            <span className="font-semibold text-text-primary">Technology decisions: </span>
            {solution.technologyDecisions}
          </p>
          <p>
            <span className="font-semibold text-text-primary">Workflow: </span>
            {solution.workflow}
          </p>
        </CaseStudyPreview>

        <CaseStudyPreview title="System Design">
          <img
            src={systemDesign.architectureDiagram}
            alt={`${project.title} architecture diagram`}
            loading="lazy"
            className="w-full rounded-xl border border-border/60"
          />
          <p>
            <span className="font-semibold text-text-primary">Database overview: </span>
            {systemDesign.databaseOverview}
          </p>
          <p>
            <span className="font-semibold text-text-primary">API flow: </span>
            {systemDesign.apiFlow}
          </p>
          <p>
            <span className="font-semibold text-text-primary">State management: </span>
            {systemDesign.stateManagement}
          </p>
        </CaseStudyPreview>

        <CaseStudyPreview title="UI Gallery">
          <ImageGallery images={gallery} alt={`${project.title} screenshot`} />
        </CaseStudyPreview>

        <CaseStudyPreview title="Results">
          <div>
            <h3 className="mb-1 font-semibold text-text-primary">Business outcomes</h3>
            <ul className="list-inside list-disc space-y-1">
              {results.businessOutcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>
          <p>
            <span className="font-semibold text-text-primary">Performance improvements: </span>
            {results.performanceImprovements}
          </p>
          <p>
            <span className="font-semibold text-text-primary">Lessons learned: </span>
            {results.lessonsLearned}
          </p>
        </CaseStudyPreview>
      </Container>
    </motion.article>
  );
};

export default ProjectCaseStudy;

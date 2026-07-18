import SEO from '../components/SEO';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import SkillGrid from '../components/Skills/SkillGrid';
import ProjectGrid from '../components/Projects/ProjectGrid';
import GitHubStats from '../components/Projects/GitHubStats';
import ExperienceTimeline from '../components/Experience/ExperienceTimeline';
import BlogSection from '../components/Blog/BlogSection';
import ContactCTA from '../components/Contact/ContactCTA';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { personalInfo } from '../data/socials';
import { siteConfig } from '../constants/site';

const sectionIds = ['home', 'about', 'skills', 'projects', 'github', 'experience', 'writing', 'contact'];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personalInfo.name,
  jobTitle: personalInfo.currentRole,
  url: siteConfig.url,
  description: personalInfo.tagline,
  sameAs: ['https://github.com/harshpratapsingh', 'https://linkedin.com/in/harshpratapsingh'],
};

const Home = () => {
  useScrollSpy(sectionIds);

  return (
    <>
      <SEO path="/" jsonLd={jsonLd} />
      <Hero />
      <About />
      <SkillGrid />
      <ProjectGrid />
      <GitHubStats />
      <ExperienceTimeline />
      <BlogSection />
      <ContactCTA />
    </>
  );
};

export default Home;

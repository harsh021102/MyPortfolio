import { motion } from 'framer-motion';
import { Download, Mail, FolderGit2 } from 'lucide-react';
import Container from '../Layout/Container';
import Button from '../UI/Button';
import AnimatedText from '../UI/AnimatedText';
import AnimatedBackground from '../UI/AnimatedBackground';
import SocialLinks from '../UI/SocialLinks';
import Terminal from './Terminal';
import { personalInfo } from '../../data/socials';
import { getActiveAnimationPreset, getFadeInUp, getStaggerContainer } from '../../config/animations';

const Hero = () => {
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);
  const stagger = getStaggerContainer(preset);

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 sm:pt-16"
      aria-label="Introduction"
    >
      <AnimatedBackground />
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.p variants={fadeInUp} className="mb-4 font-mono text-sm text-primary">
            Hi, I&apos;m
          </motion.p>
          <motion.h1
            variants={fadeInUp}
            className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
          >
            {personalInfo.name}
          </motion.h1>
          <motion.div
            variants={fadeInUp}
            className="mt-4 h-9 font-mono text-xl font-semibold text-secondary sm:text-2xl"
          >
            <AnimatedText words={personalInfo.roles} />
          </motion.div>
          <motion.p variants={fadeInUp} className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary">
            {personalInfo.tagline}
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects" icon={FolderGit2}>
              View Projects
            </Button>
            <Button href={personalInfo.resumeUrl} variant="secondary" icon={Download}>
              Download Resume
            </Button>
            <Button href="#contact" variant="secondary" icon={Mail}>
              Contact Me
            </Button>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <Terminal />
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;

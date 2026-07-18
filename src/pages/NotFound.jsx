import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/Layout/Container';
import Button from '../components/UI/Button';
import { pageTransition } from '../config/animations';

const NotFound = () => (
  <motion.div {...pageTransition}>
    <SEO title="Page Not Found" path="/404" noindex />
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-sm text-primary">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-text-primary sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-text-secondary">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Button to="/" icon={Home} className="mt-8">
        Back to Home
      </Button>
    </Container>
  </motion.div>
);

export default NotFound;

import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Container from '../components/Layout/Container';
import BlogCard from '../components/Blog/BlogCard';
import { blogPosts } from '../data/blog';
import { pageTransition, getActiveAnimationPreset, getFadeInUp, getStaggerContainer } from '../config/animations';

const Blog = () => {
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);
  const stagger = getStaggerContainer(preset);

  return (
    <motion.div {...pageTransition}>
      <SEO title="Writing" description="Technical notes on React, enterprise applications, and the Microsoft Power Platform." path="/blog" />

      <Container className="pb-24 pt-32">
        <h1 className="text-3xl font-extrabold text-text-primary sm:text-4xl">Writing &amp; Learning</h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Notes on React, enterprise application development, and the Microsoft Power Platform.
        </p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={fadeInUp}>
              <BlogCard post={post} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default Blog;

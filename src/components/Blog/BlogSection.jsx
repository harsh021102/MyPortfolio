import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Section from '../Layout/Section';
import BlogCard from './BlogCard';
import Button from '../UI/Button';
import { blogPosts } from '../../data/blog';
import { getActiveAnimationPreset, getFadeInUp, getStaggerContainer } from '../../config/animations';

/** Home-page preview of the most recent writing (full archive lives at /blog). */
const BlogSection = () => {
  const preset = getActiveAnimationPreset();
  const fadeInUp = getFadeInUp(preset);
  const stagger = getStaggerContainer(preset);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <Section
      id="writing"
      eyebrow="Writing & Learning"
      title="Recent Notes"
      description="Things I've been documenting as I learn and build."
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {recentPosts.map((post) => (
          <motion.div key={post.id} variants={fadeInUp}>
            <BlogCard post={post} />
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-10 text-center">
        <Button to="/blog" variant="secondary" icon={ArrowRight} iconPosition="right">
          View All Posts
        </Button>
      </div>
    </Section>
  );
};

export default BlogSection;

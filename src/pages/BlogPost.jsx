import { Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/Layout/Container';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import { getBlogPostBySlug } from '../data/blog';
import { formatDate } from '../utils/date';
import { pageTransition } from '../config/animations';

const BlogPost = () => {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) return <Navigate to="/404" replace />;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    description: post.summary,
    author: { '@type': 'Person', name: 'Harsh Pratap Singh' },
  };

  return (
    <motion.article {...pageTransition}>
      <SEO title={post.title} description={post.summary} path={`/blog/${post.slug}`} jsonLd={jsonLd} />

      <Container className="max-w-3xl pb-24 pt-32">
        <Button to="/blog" variant="ghost" size="sm" icon={ArrowLeft} className="mb-6">
          Back to Writing
        </Button>

        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} tone="accent">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold text-text-primary sm:text-4xl">{post.title}</h1>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Calendar size={16} aria-hidden="true" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={16} aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <div className="prose mt-10 max-w-none space-y-5">
          {post.content?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </Container>
    </motion.article>
  );
};

export default BlogPost;

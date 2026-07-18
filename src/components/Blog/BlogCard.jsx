import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../UI/Card';
import Badge from '../UI/Badge';
import { formatDate } from '../../utils/date';

const BlogCard = ({ post }) => {
  const CardInner = (
    <Card as={motion.article} whileHover={{ y: -4 }} className="flex h-full flex-col">
      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Badge key={tag} tone="accent">
            {tag}
          </Badge>
        ))}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-text-primary">{post.title}</h3>
      <p className="mt-2 flex-1 text-sm text-text-secondary">{post.summary}</p>
      <div className="mt-4 flex items-center gap-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          <Calendar size={14} aria-hidden="true" />
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </span>
        <span className="flex items-center gap-1">
          <Clock size={14} aria-hidden="true" />
          {post.readTime}
        </span>
      </div>
    </Card>
  );

  if (post.externalUrl) {
    return (
      <a href={post.externalUrl} target="_blank" rel="noreferrer" className="block h-full focus-visible:outline-2 focus-visible:outline-accent">
        {CardInner}
      </a>
    );
  }

  return (
    <Link to={`/blog/${post.slug}`} className="block h-full focus-visible:outline-2 focus-visible:outline-accent">
      {CardInner}
    </Link>
  );
};

export default BlogCard;

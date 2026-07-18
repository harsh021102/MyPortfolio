import { Code2 } from 'lucide-react';
import { iconRegistry } from './iconRegistry';

/** Resolves an icon by name string (as stored in data files) via the tree-shakeable icon registry. */
const TechIcon = ({ name, size = 24, className }) => {
  const IconComponent = iconRegistry[name] ?? Code2;
  return <IconComponent size={size} className={className} aria-hidden="true" />;
};

export default TechIcon;

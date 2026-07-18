import Badge from './Badge';

/** Renders a list of technology name strings as badges (used on project cards). */
const TechStack = ({ tech = [], className }) => (
  <ul className={`flex flex-wrap gap-2 ${className ?? ''}`}>
    {tech.map((item) => (
      <li key={item}>
        <Badge tone="primary">{item}</Badge>
      </li>
    ))}
  </ul>
);

export default TechStack;

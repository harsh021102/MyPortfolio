import { Link as LinkIcon } from 'lucide-react';
import { socials } from '../../data/socials';
import { cn } from '../../utils/cn';
import { iconRegistry } from './iconRegistry';

/** Renders GitHub/LinkedIn/Email icon links from `data/socials.js`. */
const SocialLinks = ({ className, iconSize = 20 }) => (
  <ul className={cn('flex items-center gap-2', className)}>
    {socials.map((social) => {
      const Icon = iconRegistry[social.icon] ?? LinkIcon;
      return (
        <li key={social.id}>
          <a
            href={social.url}
            target={social.url.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={social.label}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-border/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Icon size={iconSize} aria-hidden="true" />
          </a>
        </li>
      );
    })}
  </ul>
);

export default SocialLinks;

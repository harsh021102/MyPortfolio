/**
 * Explicit icon registry for icons referenced by name from data files
 * (skills.js, socials.js). Using named imports here — instead of
 * `import * as Icons from 'lucide-react'` — lets the bundler tree-shake
 * the ~6000 unused icons out of the production build.
 *
 * Adding a new icon to a data file? Import it here and add it to the map.
 */
import {
  FileCode,
  FileCode2,
  Database,
  Atom,
  Triangle,
  Wind,
  PanelsTopLeft,
  Code2,
  Palette,
  Hexagon,
  Server,
  Share2,
  Leaf,
  AppWindow,
  Workflow,
  Layers,
  Table,
  GitBranch,
  Code,
  Send,
  Kanban,
  Cloud,
  Mail,
  Link as LinkIcon,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, FigmaIcon } from './BrandIcons';

export const iconRegistry = {
  FileCode,
  FileCode2,
  Database,
  Atom,
  Triangle,
  Wind,
  PanelsTopLeft,
  Code2,
  Palette,
  Hexagon,
  Server,
  Share2,
  Leaf,
  AppWindow,
  Workflow,
  Layers,
  Table,
  GitBranch,
  Code,
  Send,
  Kanban,
  Cloud,
  Mail,
  Link: LinkIcon,
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Figma: FigmaIcon,
};

export default iconRegistry;

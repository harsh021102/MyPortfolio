/**
 * Tech stack grouped by category. Rendered as a responsive icon grid by SkillGrid.
 * `icon` maps to a lucide-react icon name (see components/UI/TechIcon.jsx).
 */

export const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    skills: [
      { id: 'javascript', name: 'JavaScript', icon: 'FileCode' },
      { id: 'typescript', name: 'TypeScript', icon: 'FileCode2' },
      { id: 'sql', name: 'SQL', icon: 'Database' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { id: 'react', name: 'React', icon: 'Atom' },
      { id: 'nextjs', name: 'Next.js', icon: 'Triangle' },
      { id: 'tailwind', name: 'Tailwind CSS', icon: 'Wind' },
      { id: 'mui', name: 'Material UI', icon: 'PanelsTopLeft' },
      { id: 'html5', name: 'HTML5', icon: 'Code2' },
      { id: 'css3', name: 'CSS3', icon: 'Palette' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { id: 'nodejs', name: 'Node.js', icon: 'Hexagon' },
      { id: 'express', name: 'Express.js', icon: 'Server' },
      { id: 'rest', name: 'REST APIs', icon: 'Share2' },
      { id: 'mysql', name: 'MySQL', icon: 'Database' },
      { id: 'mongodb', name: 'MongoDB', icon: 'Leaf' },
    ],
  },
  {
    id: 'microsoft',
    label: 'Microsoft Stack',
    skills: [
      { id: 'powerapps', name: 'Power Apps', icon: 'AppWindow' },
      { id: 'powerautomate', name: 'Power Automate', icon: 'Workflow' },
      { id: 'sharepoint', name: 'SharePoint', icon: 'Layers' },
      { id: 'dataverse', name: 'Dataverse', icon: 'Table' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: [
      { id: 'git', name: 'Git', icon: 'GitBranch' },
      { id: 'github', name: 'GitHub', icon: 'Github' },
      { id: 'vscode', name: 'VS Code', icon: 'Code' },
      { id: 'postman', name: 'Postman', icon: 'Send' },
      { id: 'figma', name: 'Figma', icon: 'Figma' },
      { id: 'jira', name: 'Jira', icon: 'Kanban' },
    ],
  },
  {
    id: 'deployment',
    label: 'Deployment',
    skills: [
      { id: 'vercel', name: 'Vercel', icon: 'Triangle' },
      { id: 'netlify', name: 'Netlify', icon: 'Cloud' },
    ],
  },
];

export default skillCategories;

/**
 * Site navigation content. Add/remove links here — Navbar and Footer both render from this.
 */

export const navLinks = [
  { id: 'home', label: 'Home', path: '/', hash: null },
  { id: 'about', label: 'About', path: '/', hash: '#about' },
  { id: 'skills', label: 'Skills', path: '/', hash: '#skills' },
  { id: 'projects', label: 'Projects', path: '/', hash: '#projects' },
  { id: 'experience', label: 'Experience', path: '/', hash: '#experience' },
  { id: 'blog', label: 'Writing', path: '/blog', hash: null },
  { id: 'contact', label: 'Contact', path: '/', hash: '#contact' },
];

export const footerLinks = [
  { id: 'privacy', label: 'Built with React & Tailwind', path: null },
];

export default navLinks;

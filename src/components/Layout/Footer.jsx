import { Link } from 'react-router-dom';
import Container from './Container';
import SocialLinks from '../UI/SocialLinks';
import { navLinks, footerLinks } from '../../data/navigation';
import { personalInfo } from '../../data/socials';

const Footer = () => (
  <footer className="border-t border-border/60 py-10">
    <Container className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
      <div>
        <p className="text-sm font-semibold text-text-primary">{personalInfo.name}</p>
        <p className="mt-1 text-sm text-text-secondary">{personalInfo.currentRole}</p>
      </div>

      <nav aria-label="Footer">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-text-secondary">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.hash ? `/${link.hash}` : link.path}
                className="transition-colors hover:text-text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <SocialLinks />
    </Container>
    <Container className="mt-8 border-t border-border/40 pt-6 text-center text-xs text-muted">
      <p>
        © {new Date().getFullYear()} {personalInfo.name}. {footerLinks[0]?.label}
      </p>
    </Container>
  </footer>
);

export default Footer;

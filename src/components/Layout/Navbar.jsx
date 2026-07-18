import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Container from './Container';
import ThemeToggle from '../UI/ThemeToggle';
import Button from '../UI/Button';
import { cn } from '../../utils/cn';
import { navLinks } from '../../data/navigation';
import { personalInfo } from '../../data/socials';
import { uiConfig, navbarStyleClasses } from '../../config/uiConfig';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  closeMobileMenu,
  selectActiveSection,
  selectIsMobileMenuOpen,
  toggleMobileMenu,
} from '../../redux/slices/navigationSlice';

const Navbar = () => {
  const dispatch = useAppDispatch();
  const isMobileMenuOpen = useAppSelector(selectIsMobileMenuOpen);
  const activeSection = useAppSelector(selectActiveSection);
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    dispatch(closeMobileMenu());
  }, [location.pathname, dispatch]);

  const handleNavClick = (e, link) => {
    if (!link.hash) return;
    if (location.pathname !== '/') {
      navigate(`/${link.hash}`);
      return;
    }
    e.preventDefault();
    document.getElementById(link.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  };

  const isActive = (link) => {
    if (link.hash) return location.pathname === '/' && activeSection === link.hash.slice(1);
    return location.pathname === link.path;
  };

  const variantClass =
    uiConfig.navbar === 'floating'
      ? scrolled
        ? navbarStyleClasses.floating
        : 'bg-transparent border-transparent'
      : navbarStyleClasses[uiConfig.navbar] ?? navbarStyleClasses.solid;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        uiConfig.navbar === 'floating' ? 'px-3 pt-3 sm:px-4' : ''
      )}
    >
      <Container
        as="nav"
        aria-label="Primary"
        className={cn(
          'flex h-16 items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-6',
          variantClass
        )}
      >
        <Link
          to="/"
          className="text-lg font-bold tracking-tight text-text-primary focus-visible:outline-2 focus-visible:outline-accent"
        >
          Harsh<span className="text-primary">.</span>dev
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.hash ? `/${link.hash}` : link.path}
                onClick={(e) => handleNavClick(e, link)}
                aria-current={isActive(link) ? 'page' : undefined}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent',
                  isActive(link)
                    ? 'text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button href={personalInfo.resumeUrl} size="sm">
              Resume
            </Button>
          </div>
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary hover:bg-border/40 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-accent lg:hidden"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <Container className="mt-2 rounded-2xl border border-border/60 bg-surface/95 p-4 backdrop-blur-xl">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      to={link.hash ? `/${link.hash}` : link.path}
                      onClick={(e) => handleNavClick(e, link)}
                      className={cn(
                        'block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive(link)
                          ? 'bg-primary/10 text-primary'
                          : 'text-text-secondary hover:bg-border/30 hover:text-text-primary'
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to the hash target on navigation, or to the top for a plain route change. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      const timeout = setTimeout(scrollToTarget, 50);
      return () => clearTimeout(timeout);
    }
    window.scrollTo({ top: 0 });
    return undefined;
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;

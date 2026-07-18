import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppDispatch } from '../redux/hooks';
import { setActiveSection } from '../redux/slices/navigationSlice';
import { navigationConfig } from '../config/navigation';

/** Tracks which section id is currently in view and syncs it to Redux for nav highlighting. */
export const useScrollSpy = (sectionIds = []) => {
  const dispatch = useAppDispatch();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/' || !sectionIds.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            dispatch(setActiveSection(entry.target.id));
          }
        });
      },
      { rootMargin: `-${navigationConfig.scrollSpyOffset}px 0px -60% 0px` }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [dispatch, location.pathname, sectionIds]);
};

export default useScrollSpy;

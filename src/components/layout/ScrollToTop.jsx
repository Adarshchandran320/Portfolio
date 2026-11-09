import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop handler:
 * - On route changes without a hash: instantly scrolls to the top of the document (0, 0).
 * - On route changes or navigations with a hash: smoothly scrolls to the target anchor
 *   and transfers keyboard focus to the target element (setting tabindex="-1" if needed)
 *   so screen readers and keyboard users do not lose their place.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.replace('#', ''));
      const scrollToElement = () => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          if (!element.hasAttribute('tabindex')) {
            element.setAttribute('tabindex', '-1');
          }
          element.focus({ preventScroll: true });
        }
      };

      // Frame delay allows React route transitions to complete mounting
      const frameId = requestAnimationFrame(scrollToElement);
      return () => cancelAnimationFrame(frameId);
    }

    // No hash: scroll to top
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    const handleHashChange = () => {
      const currentHash = window.location.hash;
      if (currentHash) {
        const id = decodeURIComponent(currentHash.replace('#', ''));
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          if (!element.hasAttribute('tabindex')) {
            element.setAttribute('tabindex', '-1');
          }
          element.focus({ preventScroll: true });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return null;
}

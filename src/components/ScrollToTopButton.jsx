import { useEffect, useRef, useState } from 'react';

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [launching, setLaunching] = useState(false);
  const frameRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 120);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const scrollToTop = () => {
    cancelAnimationFrame(frameRef.current);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const startY = window.scrollY;
    const startTime = performance.now();
    const duration = 600;
    setLaunching(true);

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = progress < 0.5
        ? 4 * progress ** 3
        : 1 - (-2 * progress + 2) ** 3 / 2;

      window.scrollTo({ top: startY * (1 - eased), behavior: 'instant' });

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setLaunching(false);
        frameRef.current = null;
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  };

  if (!visible && !launching) return null;

  return (
    <button
      type="button"
      className={`scroll-top-button${launching ? ' is-launching' : ''}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      disabled={launching}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
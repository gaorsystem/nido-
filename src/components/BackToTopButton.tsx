import { RefObject, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  heroRef: RefObject<HTMLElement | null>;
}

export function BackToTopButton({ heroRef }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const updateFromRect = () => {
      const rect = heroEl.getBoundingClientRect();
      setVisible(rect.bottom <= 64);
    };

    updateFromRect();

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 64);
        },
        {
          rootMargin: '-64px 0px 0px 0px',
          threshold: 0,
        }
      );

      observer.observe(heroEl);
      return () => observer.disconnect();
    }

    window.addEventListener('scroll', updateFromRect, { passive: true });
    return () => window.removeEventListener('scroll', updateFromRect);
  }, [heroRef]);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Volver arriba"
      title="Volver arriba"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-20 w-11 h-11 rounded-full bg-[#1B3B2B] text-white hover:bg-[#161614] shadow-md flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer print:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B] ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
    </button>
  );
}

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/** Reveal the footer composition with a restrained stagger, without text wipes. */
export function useFooterReveal() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let tween: gsap.core.Tween | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || tween) return;
      const pieces = [...footer.querySelectorAll<HTMLElement>('[data-footer-reveal]')];
      tween = gsap.fromTo(pieces,
        { y: 18, opacity: 1 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power2.out', clearProps: 'transform,opacity' },
      );
      observer.disconnect();
    }, { threshold: 0.04 });

    observer.observe(footer);
    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, []);

  return footerRef;
}

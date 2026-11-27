import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/** Add a small entrance motion while keeping content visible before animation runs. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const targets = element.querySelectorAll<HTMLElement>('[data-reveal-item]');
      gsap.fromTo(targets.length ? targets : element, { y: 14 }, { y: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out', overwrite: 'auto' });
      observer.disconnect();
    }, { threshold: 0.12 });

    observer.observe(element);
    return () => { observer.disconnect(); gsap.killTweensOf(element); };
  }, []);

  return ref;
}

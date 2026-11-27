import { useEffect } from 'react';
import { gsap } from 'gsap';

/** Add subtle non-wipe entrance motion while keeping static content accessible. */
export function useScrollMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = document.querySelectorAll<HTMLElement>('[data-scroll-motion], [data-scroll-item]');
    if (reduceMotion || !items.length) return;

    const contexts = new Set<gsap.Context>();
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        const element = target as HTMLElement;
        const context = gsap.context(() => {
          if (element.classList.contains('services')) {
            const list = element.querySelector<HTMLElement>('.service-list');
            if (list) gsap.fromTo(list, { y: 22, opacity: 0.75 }, { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' });
          } else if (element.classList.contains('studio-statement')) {
            const statement = element.querySelector<HTMLElement>('.studio-statement__inner > p');
            if (statement) gsap.fromTo(statement, { y: 22, opacity: 0.75 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' });
          } else if (element.classList.contains('contact')) {
            const panel = element.querySelector<HTMLElement>('.contact__inner');
            if (panel) gsap.fromTo(panel, { y: 16, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' });
          } else if (element.classList.contains('service-row')) {
            gsap.fromTo(element, { x: 16, opacity: 0.8 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' });
          } else if (element.classList.contains('process-card')) {
            gsap.fromTo(element, { y: 20, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' });
          } else {
            gsap.fromTo(element, { y: 18, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' });
          }
        }, element);
        contexts.add(context);
        currentObserver.unobserve(target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });

    items.forEach(item => observer.observe(item));
    return () => {
      observer.disconnect();
      contexts.forEach(context => context.revert());
    };
  }, []);
}

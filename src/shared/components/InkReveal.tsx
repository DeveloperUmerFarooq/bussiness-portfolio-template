import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/** Full-screen, bottom-left ink mask that evaporates away on first paint. */
export function InkReveal() {
  const maskRef = useRef<SVGCircleElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mask = maskRef.current;
    const overlay = overlayRef.current;
    if (!mask || !overlay) return;

    const dismiss = () => overlay.remove();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dismiss();
      return;
    }

    const tween = gsap.fromTo(mask, { attr: { r: 0 } }, {
      attr: { r: 165 }, duration: 2.1, ease: 'power2.inOut', onComplete: dismiss,
    });
    return () => { tween.kill(); };
  }, []);

  return (
    <div className="ink-reveal" ref={overlayRef} aria-hidden="true">
      <svg className="ink-reveal__mask" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="ink-evaporation" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="3" seed="12" />
            <feDisplacementMap in="SourceGraphic" scale="10" />
          </filter>
          <mask id="ink-cutout" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
            <rect width="100" height="100" fill="white" />
            <circle ref={maskRef} cx="0" cy="100" r="0" fill="black" filter="url(#ink-evaporation)" />
          </mask>
        </defs>
        <rect width="100" height="100" fill="#171914" mask="url(#ink-cutout)" />
      </svg>
      <span className="ink-reveal__grain" />
    </div>
  );
}

import { gsap } from 'gsap';

/** Add a theme-colored cover that expands, then slides away to reveal its text. */
export function createTextWipe(target: HTMLElement) {
  const previousPosition = target.style.position;
  const previousIsolation = target.style.isolation;
  const previousDisplay = target.style.display;
  target.classList.add('text-wipe');
  if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
  if (getComputedStyle(target).display === 'inline') target.style.display = 'inline-block';
  target.style.isolation = 'isolate';
  const bar = document.createElement('span');
  bar.className = 'text-wipe__bar';
  bar.setAttribute('aria-hidden', 'true');
  target.append(bar);

  return {
    bar,
    cleanup() {
      bar.remove();
      target.classList.remove('text-wipe');
      target.style.position = previousPosition;
      target.style.isolation = previousIsolation;
      target.style.display = previousDisplay;
    },
  };
}

export function addTextWipe(timeline: ReturnType<typeof gsap.timeline>, target: HTMLElement, start: number, duration = 0.62) {
  const { bar, cleanup } = createTextWipe(target);
  timeline
    .set(target, { y: 13 }, start)
    .set(target, { opacity: 1 }, start + 0.01)
    .to(target, { y: 0, duration: 0.38, ease: 'power2.out' }, start + 0.04)
    .fromTo(bar, { xPercent: 0 }, { xPercent: 110, duration, ease: 'power3.inOut' }, start + 0.04);
  return cleanup;
}

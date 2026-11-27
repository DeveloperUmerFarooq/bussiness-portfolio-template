import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const titleLines = [...hero.querySelectorAll<HTMLElement>('[data-title-line]')];
    const eyebrow = hero.querySelector<HTMLElement>('.hero__eyebrow');
    const bottom = [...hero.querySelectorAll<HTMLElement>('.hero__bottom > *')];
    const bottomline = [...hero.querySelectorAll<HTMLElement>('.hero__bottomline > *')];
    if (!eyebrow || !titleLines.length) return;

    const textGroups = titleLines.flatMap(line => {
      const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) {
        if (walker.currentNode.textContent) nodes.push(walker.currentNode as Text);
      }
      return nodes.map(node => {
        const parent = node.parentNode;
        if (!parent) return [];
        const value = node.textContent ?? '';
        const chars = [...value].map(character => {
          const span = document.createElement('span');
          span.className = 'hero__char';
          span.setAttribute('aria-hidden', 'true');
          span.textContent = character === ' ' ? '\u00a0' : character;
          return span;
        });
        const fragment = document.createDocumentFragment();
        chars.forEach(char => fragment.append(char));
        parent.replaceChild(fragment, node);
        return [{ parent, value, chars }];
      }).flat();
    });
    const characters = textGroups.flatMap(group => group.chars);

    gsap.set(characters, { autoAlpha: 0, scaleY: 0, y: 12, transformOrigin: '50% 100%' });
    gsap.set([eyebrow, ...bottom, ...bottomline], { autoAlpha: 0, y: 12 });

    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    timeline.to(characters, {
      autoAlpha: 1,
      scaleY: 1,
      y: 0,
      duration: 0.72,
      ease: 'power3.out',
    }, 0);
    timeline.to([eyebrow, ...bottom, ...bottomline], {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power2.out',
    }, 0.78);

    return () => {
      timeline.kill();
      textGroups.forEach(({ parent, value, chars }) => {
        if (!chars[0].parentNode) return;
        parent.insertBefore(document.createTextNode(value), chars[0]);
        chars.forEach(char => char.remove());
      });
      gsap.set([eyebrow, ...bottom, ...bottomline], { clearProps: 'opacity,visibility,transform' });
    };
  }, []);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="page-width hero__inner">
        <p className="eyebrow hero__eyebrow"><span className="status-dot" /> Independent digital studio <span className="hero__location">Brooklyn · Everywhere</span></p>
        <h1 className="hero__title" aria-label="We make the next feel inevitable.">
          <span className="hero__line"><span data-title-line><span data-title-word>We make</span> the</span></span>
          <span className="hero__line"><span data-title-line><em data-title-word>next</em> feel</span></span>
          <span className="hero__line"><span data-title-line>inevitable<span className="hero__period">.</span></span></span>
        </h1>
        <div className="hero__bottom">
          <p className="hero__copy">We turn ambitious ideas into <strong>beautifully useful software.</strong><br />Strategy, design, engineering—one close-knit team.</p>
          <a className="hero__link" href="#work"><span>Explore selected work</span><i aria-hidden="true">↘</i></a>
          <span className="hero__index">01—04<br />STUDIO / 2025</span>
        </div>
        <div className="hero__bottomline"><span>DESIGN THAT THINKS. SOFTWARE THAT FEELS.</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
    </section>
  );
}

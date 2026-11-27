import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import type { Project } from '../data/projects';

function ProjectArtwork({ theme }: { theme: Project['theme'] }) {
  if (theme === 'atlas') return (
    <div className="artwork artwork--atlas" aria-hidden="true">
      <div className="artwork__atlas-card"><span>atlas /</span><strong>Money,<br />moving forward.</strong><div className="artwork__sparkline"><svg viewBox="0 0 260 70" preserveAspectRatio="none"><path d="M0 57 C30 60 42 31 70 42 S110 50 132 25 S168 33 190 15 S229 21 260 3" /></svg></div><div className="artwork__pills"><i /><i /><i /></div></div>
      <span className="artwork__badge">A clearer kind of banking ↗</span>
    </div>
  );
  if (theme === 'bloom') return (
    <div className="artwork artwork--bloom" aria-hidden="true">
      <div className="artwork__bloom-card"><span>bloom / wellbeing</span><strong>A little more <em>you.</em></strong><div className="artwork__progress"><i /></div><small>YOUR WEEK · LOOKING GOOD</small><i className="artwork__seal">FEEL<br />GOOD</i></div>
      <span className="artwork__bloom-orb" />
    </div>
  );
  if (theme === 'goodform') return (
    <div className="artwork artwork--goodform" aria-hidden="true">
      <div className="artwork__form-card"><span>GOODFORM / MEMBER STUDIO</span><strong>Feel good about<br />showing up.</strong><div className="artwork__form-fields"><i /><i /><b>JOIN ↗</b></div><small>YOUR FIRST WEEK IS ON US. NO STRINGS.</small></div>
      <span className="artwork__asterisk">✳</span>
    </div>
  );
  return (
    <div className="artwork artwork--fieldnote" aria-hidden="true">
      <div className="artwork__data-card"><div><span>FIELDNOTE / LIVE INSIGHTS</span><span>LAST 30 DAYS ↘</span></div><svg viewBox="0 0 500 170" preserveAspectRatio="none"><path className="artwork__area" d="M0 140 C44 120 54 142 92 104 S143 122 180 75 S232 92 270 53 S321 73 356 37 S419 51 500 8 V170 H0Z" /><path className="artwork__line" d="M0 140 C44 120 54 142 92 104 S143 122 180 75 S232 92 270 53 S321 73 356 37 S419 51 500 8" /></svg><div><strong>ENGAGEMENT　+38.6%</strong><span>↑ TRENDING UP</span></div></div>
      <span className="artwork__fieldnote-orb" />
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return;

    const tiltX = gsap.quickTo(visual, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    const tiltY = gsap.quickTo(visual, 'rotationY', { duration: 0.45, ease: 'power3.out' });
    const move = (event: PointerEvent) => {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      visual.style.setProperty('--cursor-x', `${x * 100}%`);
      visual.style.setProperty('--cursor-y', `${y * 100}%`);
      visual.style.setProperty('--pointer-x', `${x * 100}%`);
      visual.style.setProperty('--pointer-y', `${y * 100}%`);
      tiltX((0.5 - y) * 2.6);
      tiltY((x - 0.5) * 2.6);
    };
    const reset = () => {
      tiltX(0);
      tiltY(0);
      visual.style.setProperty('--cursor-x', '50%');
      visual.style.setProperty('--cursor-y', '50%');
    };
    visual.addEventListener('pointermove', move);
    visual.addEventListener('pointerleave', reset);
    return () => {
      visual.removeEventListener('pointermove', move);
      visual.removeEventListener('pointerleave', reset);
      gsap.killTweensOf(visual);
    };
  }, []);

  return (
    <article className={`project-story project-story--${project.theme}`} data-scroll-motion="story">
      <div className="project-story__inner page-width">
        <div className="project-story__visual-column">
          <div className="project-story__visual" ref={visualRef} role="img" aria-label={`${project.name} concept artwork. Move your pointer to interact.`}>
            <ProjectArtwork theme={project.theme} />
            <span className="project-story__cursor-orb" aria-hidden="true" />
            <span className="project-story__visual-caption">INTERACTIVE CONCEPT&nbsp; ↗</span>
          </div>
          <div className="project-story__visual-foot"><span>{project.discipline}</span><span>0{index + 1} / 0{8}</span></div>
        </div>
        <div className="project-story__copy">
          <p className="eyebrow">{project.type} <span>·</span> {project.year}</p>
          <h3>{project.name}<span>{project.descriptor}</span></h3>
          <p className="project-story__metric">“{project.metric}”</p>
          <div className="project-story__narrative">
            <div><span className="eyebrow">The brief</span><p>{project.brief}</p></div>
            <div><span className="eyebrow">What we explored</span><p>{project.approach}</p></div>
          </div>
          <p className="project-story__explored"><span className="eyebrow">In this concept</span>{project.explored}</p>
          <a className="project-story__link" href="#contact">Have a challenge like this? <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}

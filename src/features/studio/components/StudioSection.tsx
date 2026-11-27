import { SectionHeading } from '@/shared/components/SectionHeading';
import { process } from '../data/process';

export function StudioSection() {
  return (
    <>
      <section className="studio-statement" id="studio" data-scroll-motion>
        <div className="page-width studio-statement__inner">
          <span className="studio-statement__index eyebrow">A point of view / 01</span>
          <p>Good software should feel like it was <em>always meant to exist.</em></p>
          <span className="studio-statement__note">Thoughtful by design. Useful by nature.</span>
        </div>
      </section>
      <section className="process-section" data-scroll-motion>
        <div className="page-width process-section__inner">
          <SectionHeading index="03" label="Good work, good people" title={<>Built together.<br /><em>Built to last.</em></>} />
          <div className="process-grid" data-scroll-item>
            {process.map(step => <article className="process-card" data-scroll-item key={step.number}><span className="eyebrow">{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}
          </div>
        </div>
      </section>
    </>
  );
}

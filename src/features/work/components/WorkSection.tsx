import { SectionHeading } from '@/shared/components/SectionHeading';
import { projects } from '../data/projects';
import { usePinnedStories } from '../hooks/usePinnedStories';
import { ProjectCard } from './ProjectCard';

export function WorkSection() {
  usePinnedStories();

  return (
    <section className="work-stories" id="work">
      <header className="page-width work-stories__intro" data-scroll-motion>
        <SectionHeading index="01" label="Concept studies" title={<>Good ideas,<br /><em>made tangible.</em></>} description="A closer look at the challenge, the point of view, and the experience behind each fictional concept." />
      </header>
      <div className="work-stories__journey">
        <div className="work-stories__pin">
          <div className="work-stories__rail page-width">
            <p className="work-stories__note">SCROLL TO FOLLOW EACH STORY <span aria-hidden="true">↓</span></p>
            <span className="work-stories__counter" aria-label="Current project" aria-live="polite">01 / {String(projects.length).padStart(2, '0')}</span>
          </div>
          <div className="work-stories__progress page-width" role="progressbar" aria-label="Project story progress" aria-valuemin={0} aria-valuemax={100}>
            <span className="work-stories__progress-fill" />
          </div>
          <div className="work-stories__viewport">
            <div className="work-stories__track">
              {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

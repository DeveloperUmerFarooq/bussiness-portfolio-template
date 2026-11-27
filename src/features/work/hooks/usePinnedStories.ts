import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Scrub a horizontal rail of project cards through a zoom-in / story / zoom-out sequence. */
export function usePinnedStories() {
  useEffect(() => {
    const journey = document.querySelector<HTMLElement>('.work-stories__journey');
    const pin = journey?.querySelector<HTMLElement>('.work-stories__pin');
    const viewport = journey?.querySelector<HTMLElement>('.work-stories__viewport');
    const track = journey?.querySelector<HTMLElement>('.work-stories__track');
    const progress = journey?.querySelector<HTMLElement>('.work-stories__progress-fill');
    const progressBar = journey?.querySelector<HTMLElement>('.work-stories__progress');
    const counter = journey?.querySelector<HTMLElement>('.work-stories__counter');
    if (!journey || !pin || !viewport || !track) return;

    const cards = gsap.utils.toArray<HTMLElement>('.project-story', track);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        if (cards.length < 2) return;

        let activeIndex = -1;
        let travel = 0;
        const detailsFor = (card: HTMLElement) => gsap.utils.toArray<HTMLElement>(
          '.project-story__visual-foot, .project-story__copy > .eyebrow, .project-story__copy h3, .project-story__metric, .project-story__narrative > div, .project-story__explored, .project-story__link',
          card,
        );
        const details = cards.map(detailsFor);
        const artwork = cards.map(card => card.querySelector<HTMLElement>('.project-story__visual .artwork'));

        const timeline = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
        gsap.set(track, { x: 0 });
        gsap.set(cards, { autoAlpha: 0, scale: 0.78, y: 26, transformOrigin: '50% 50%' });
        gsap.set(cards[0], { autoAlpha: 1, scale: 0.9, y: 10 });
        gsap.set(details.flat(), { autoAlpha: 0, y: 24 });

        const zoomIn = (index: number, position: number | string) => {
          const card = cards[index];
          const isOpeningCard = index === 0;
          timeline.to(card, {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: isOpeningCard ? 1.1 : 0.72,
            ease: isOpeningCard ? 'power1.inOut' : 'power3.out',
          }, position);
          if (artwork[index]) timeline.fromTo(artwork[index], { scale: 1.09 }, { scale: 1, duration: 0.9, ease: 'power2.out' }, `${position}+=0.1`);
          timeline.to(details[index], {
            autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.12, ease: 'power2.out',
          }, `${position}+=0.24`);
          timeline.to({}, { duration: 0.3 });
        };

        zoomIn(0, 0);
        cards.forEach((card, index) => {
          if (index === cards.length - 1) return;
          const next = cards[index + 1];
          const exitAt = timeline.duration();
          timeline.to(card, { autoAlpha: 0.35, scale: 0.8, y: -18, duration: 0.72, ease: 'power2.in' }, exitAt);
          timeline.to(track, { x: () => -(next.offsetLeft - track.offsetLeft), duration: 0.9, ease: 'power2.inOut' }, exitAt);
          zoomIn(index + 1, exitAt + 0.22);
        });
        // The final story holds at full scale. The next section is layered over the stage.
        timeline.to({}, { duration: 1.05 });

        const getTravel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const syncMetrics = (self: ScrollTrigger) => {
          const offset = Math.max(0, -Number(gsap.getProperty(track, 'x')));
          const center = offset + viewport.clientWidth * 0.5;
          let nearest = 0;
          let closest = Number.POSITIVE_INFINITY;
          cards.forEach((card, index) => {
            const cardCenter = card.offsetLeft + card.offsetWidth * 0.5 - track.offsetLeft;
            const distance = Math.abs(cardCenter - center);
            if (distance < closest) { closest = distance; nearest = index; }
          });
          if (nearest !== activeIndex) {
            activeIndex = nearest;
            if (counter) counter.textContent = `${String(nearest + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
          }
          if (progress) gsap.set(progress, { scaleX: self.progress });
          progressBar?.setAttribute('aria-valuenow', String(Math.round(self.progress * 100)));
        };

        ScrollTrigger.create({
          animation: timeline,
          trigger: journey,
          pin,
          pinSpacing: true,
          start: 'top top+=88',
          end: () => {
            travel = getTravel();
            return `+=${Math.round(travel + window.innerHeight * 0.42)}`;
          },
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: syncMetrics,
          onRefresh: syncMetrics,
        });

        return () => {
          timeline.kill();
          gsap.set(track, { clearProps: 'transform' });
          gsap.set(cards, { clearProps: 'all' });
          gsap.set(details.flat(), { clearProps: 'all' });
          gsap.set(artwork.filter((item): item is HTMLElement => Boolean(item)), { clearProps: 'all' });
          if (progress) gsap.set(progress, { clearProps: 'transform' });
          progressBar?.removeAttribute('aria-valuenow');
          if (counter) counter.textContent = `01 / ${String(cards.length).padStart(2, '0')}`;
        };
      });
      return () => media.revert();
    }, journey);

    return () => context.revert();
  }, []);
}

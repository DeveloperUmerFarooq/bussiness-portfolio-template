import { SectionHeading } from '@/shared/components/SectionHeading';
import { services } from '../data/services';

export function ServicesSection() {
  return (
    <section className="services" id="services" data-scroll-motion>
      <div className="page-width">
        <SectionHeading index="02" label="How we help" title={<>From first spark<br />to <em>full flight.</em></>} description="Bring us the big challenge, the half-formed idea, or the thing you know could be better. We’ll meet you there." inverse />
        <div className="service-list">
          {services.map(service => (
            <a className="service-row" href="#contact" key={service.number} data-scroll-item>
              <span className="service-row__number">{service.number}</span>
              <span className="service-row__name">{service.name}</span>
              <span className="service-row__description">{service.description}</span>
              <span className="service-row__arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

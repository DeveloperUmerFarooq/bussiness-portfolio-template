import { ContactSection } from '@/features/contact/components/ContactSection';
import { CapabilitiesRibbon } from '@/features/home/components/CapabilitiesRibbon';
import { Hero } from '@/features/home/components/Hero';
import { ServicesSection } from '@/features/services/components/ServicesSection';
import { StudioSection } from '@/features/studio/components/StudioSection';
import { WorkSection } from '@/features/work/components/WorkSection';
import { SiteFooter } from '@/shared/components/SiteFooter';
import { ScrollProgress } from '@/shared/components/ScrollProgress';
import { useScrollMotion } from '@/shared/hooks/useScrollMotion';
import { SiteHeader } from '@/shared/components/SiteHeader';

export default function App() {
  useScrollMotion();
  return (
    <>
      <ScrollProgress />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main className="site-main" id="main-content" tabIndex={-1}>
        <Hero />
        <CapabilitiesRibbon />
        <WorkSection />
        <ServicesSection />
        <StudioSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

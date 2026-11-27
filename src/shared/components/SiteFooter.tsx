import { Brand } from './Brand';
import { useFooterReveal } from '@/shared/hooks/useFooterReveal';

const footerLinks = [
  { href: '#work', label: 'Selected work' },
  { href: '#services', label: 'What we do' },
  { href: '#studio', label: 'Our approach' },
  { href: 'mailto:hello@northstar.studio', label: 'Email us ↗' },
];

export function SiteFooter() {
  const footerRef = useFooterReveal();

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="page-width site-footer__inner">
        <div className="site-footer__invitation" data-footer-reveal>
          <p className="eyebrow">Good things start somewhere</p>
          <div className="site-footer__invitation-row">
            <h2>Have a good<br /><em>one in mind?</em></h2>
            <a className="site-footer__contact" href="mailto:hello@northstar.studio?subject=Let%E2%80%99s%20make%20something%20good" aria-label="Email Northstar to discuss a project">
              <span>Tell us what<br />you’re thinking</span><i aria-hidden="true">↗</i>
            </a>
          </div>
        </div>

        <div className="site-footer__middle" data-footer-reveal>
          <div className="site-footer__identity"><Brand footer /><p>Independent digital studio<br />Brooklyn · Everywhere</p></div>
          <nav aria-label="Footer navigation"><span className="eyebrow">Explore</span>{footerLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
          <div className="site-footer__availability"><span className="eyebrow">Availability</span><p><i aria-hidden="true" /> Open for select partnerships</p><a href="mailto:hello@northstar.studio">hello@northstar.studio</a></div>
        </div>

        <div className="site-footer__wordmark" data-footer-reveal aria-hidden="true">northstar<span>®</span><i>✳</i></div>
        <div className="site-footer__bottom" data-footer-reveal><span>© {new Date().getFullYear()} NORTHSTAR STUDIO. MADE WITH INTENTION.</span><a href="#top">BACK TO TOP ↑</a><span>DESIGN THAT THINKS. SOFTWARE THAT FEELS.</span></div>
      </div>
    </footer>
  );
}

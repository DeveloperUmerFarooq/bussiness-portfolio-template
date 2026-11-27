import { Button } from '@mui/material';

export function ContactSection() {
  return (
    <section className="contact" id="contact" data-scroll-motion>
      <div className="page-width contact__inner">
        <div><p className="eyebrow">Have a good one in mind?</p><h2>Let’s make<br /><em>somewhere</em><br />better.</h2></div>
        <div className="contact__copy"><p>We’re a small, senior team with room for a few good partnerships. Tell us what you’re thinking.</p><Button className="contact__button" variant="contained" href="mailto:hello@northstar.studio?subject=Let%E2%80%99s%20make%20something%20good">Tell us what’s on your mind <span aria-hidden="true">↗</span></Button></div>
      </div>
    </section>
  );
}

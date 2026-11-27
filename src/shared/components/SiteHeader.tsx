import { useEffect, useRef, useState } from 'react';
import { Button, IconButton } from '@mui/material';
import { Brand } from './Brand';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'What we do' },
  { href: '#studio', label: 'About' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 700) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="page-width site-header__inner">
        <Brand />
        <nav id="primary-navigation" className={`site-nav${open ? ' site-nav--open' : ''}`} aria-label="Main navigation">
          {links.map(({ href, label }) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <Button className="nav-cta" variant="outlined" href="#contact" onClick={closeMenu}>Let’s talk <span aria-hidden="true">↗</span></Button>
        </nav>
        <IconButton ref={toggleRef} className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="primary-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </IconButton>
      </div>
    </header>
  );
}

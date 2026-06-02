'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const links = [
  { href: '/',           label: 'Home' },
  { href: '/about',      label: 'About' },
  { href: '/rooms',      label: 'Rooms' },
  { href: '/facilities', label: 'Facilities' },
  { href: '/contact',    label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link href="/" className="navbar-logo">
            Luxe<span>Stay</span>
          </Link>

          <ul className="navbar-links">
            {links.map(l => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>

          <Link href="/rooms" className="navbar-cta">
            Book Now
          </Link>

          <button
            className={`navbar-toggle ${open ? 'open' : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`navbar-mobile ${open ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/rooms" onClick={() => setOpen(false)}
          style={{ color: 'var(--gold)', fontWeight: 600 }}>
          Book Now →
        </Link>
      </div>
    </>
  );
}
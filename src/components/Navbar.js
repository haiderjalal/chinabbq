'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${solid ? 'nav--solid' : ''}`}>
      <Link href="/" className="nav__brand" aria-label="China BBQ home">
        <img src="/logo/china-bbq-logo.png" alt="" width="40" height="40" />
        <span>
          China BBQ
          <small>东方红烧烤</small>
        </span>
      </Link>
      <nav className="nav__links" aria-label="Main">
        <a href="#story">Story</a>
        <a href="#menu">Menu</a>
        <a href="#drinks">Drinks</a>
        <a href="#visit">Visit</a>
      </nav>
      <Link href="/ar-menu" className="btn btn--ghost nav__ar">
        View AR menu
      </Link>
    </header>
  );
}

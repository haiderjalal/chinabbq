'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Drinks', href: '#drinks' },
  { label: 'Reserve', href: '#reserve' },
  { label: 'Visit', href: '#visit' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Highlights the nav link for the section in the middle of the screen.
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-smoke-950/95 shadow-lg backdrop-blur' : 'bg-gradient-to-b from-black/60 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="China BBQ home">
          <img src="/logo/china-bbq-logo.png" alt="" width="44" height="44" className="h-11 w-11" />
          <span className="font-display text-2xl leading-none tracking-wider text-white">
            CHINA BBQ
            <small className="block font-body text-[10px] font-medium tracking-[0.3em] text-ember-400">东方红烧烤</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium uppercase tracking-widest transition-colors ${
                active === l.href ? 'text-ember-400' : 'text-white hover:text-ember-300'
              }`}
            >
              {l.label}
            </a>
          ))}
          <Link href="/ar-menu" className="btn-primary px-4 py-2 text-xs">
            View AR menu
          </Link>
        </nav>

        <button
          className="rounded-sm p-2 text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-smoke-800 bg-smoke-950/95 px-4 pb-6 pt-2 backdrop-blur lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium uppercase tracking-widest text-white hover:text-ember-300"
            >
              {l.label}
            </a>
          ))}
          <Link href="/ar-menu" className="btn-primary mt-3 w-full">
            View AR menu
          </Link>
        </nav>
      )}
    </header>
  );
}

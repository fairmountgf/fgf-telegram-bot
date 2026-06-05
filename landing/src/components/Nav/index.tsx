'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Live Loads', href: '#live-map' },
  { label: 'Why FGF', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Drivers', href: '#stats' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-bg-primary/95 backdrop-blur-sm'
          : 'bg-transparent'
      )}
      style={scrolled ? { borderBottom: '1px solid rgba(255,255,255,0.06)' } : {}}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: '#f97316' }}
            >
              <span className="text-black font-black text-xs tracking-tighter">FGF</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-black text-white text-sm uppercase tracking-wider leading-tight">
                FGF Hot Shot
              </div>
              <div className="text-[9px] text-text-muted uppercase tracking-[0.2em] leading-tight">
                Dispatch Network
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}
                className="text-sm font-medium text-text-muted hover:text-white transition-colors duration-200 uppercase tracking-wider text-xs">
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a href="#apply" className="btn-primary text-sm py-2.5 px-5">
              Apply Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2 text-text-muted hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="w-5 space-y-1.5">
              <span className={cn('block h-0.5 bg-current transition-all duration-200', menuOpen && 'rotate-45 translate-y-2')} />
              <span className={cn('block h-0.5 bg-current transition-all duration-200', menuOpen && 'opacity-0')} />
              <span className={cn('block h-0.5 bg-current transition-all duration-200', menuOpen && '-rotate-45 -translate-y-2')} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem' }}>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href}
                  className="text-sm text-text-muted hover:text-white transition-colors py-1 uppercase tracking-wider"
                  onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
              <a href="#apply" className="btn-primary mt-2 justify-center py-3" onClick={() => setMenuOpen(false)}>
                Apply Now
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

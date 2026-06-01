import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '@/context/AppContext';
import { Menu } from 'lucide-react';
import { MobileMenu } from './MobileMenu';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'Videos', href: '#videos' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Why Me', href: '#why' },
];

export function Navigation() {
  const { setIsMobileMenuOpen, setCursorState } = useApp();
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top -100',
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });

    gsap.fromTo(navRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.3 });

    return () => st.kill();
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-header transition-all duration-400"
        style={{
          opacity: 0,
          backgroundColor: scrolled ? 'rgba(0,0,0,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
        }}
      >
        <div className="max-w-container-wide mx-auto flex items-center justify-between px-5 py-4">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif text-white tracking-[0.2em] uppercase"
            style={{ fontSize: 'clamp(14px, 1.2vw, 18px)' }}
            onMouseEnter={() => setCursorState('interactive')}
            onMouseLeave={() => setCursorState('default')}
          >
            Lakshay Narula
          </button>

          {/* Center nav links - desktop only */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="font-sans font-light text-white uppercase tracking-[0.1em] text-sm hover:opacity-70 transition-opacity duration-500"
                onMouseEnter={() => setCursorState('interactive')}
                onMouseLeave={() => setCursorState('default')}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollTo('#contact')}
              className="hidden lg:inline-flex btn btn-primary"
              onMouseEnter={() => setCursorState('interactive')}
              onMouseLeave={() => setCursorState('default')}
            >
              Enquire for Events
            </button>
            <button
              className="lg:hidden text-white"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu />
    </>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '@/context/AppContext';

gsap.registerPlugin(ScrollTrigger);

const experienceLinks = [
  'Grand Sangeets',
  'Destination Weddings',
  'Royal Baraats',
  'Luxury Gala Nights',
  'Corporate Events',
  'Brand Launches',
];

const companyLinks = [
  { label: 'About', href: '#why' },
  { label: 'Videos', href: '#videos' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { setCursorState } = useApp();

  useEffect(() => {
    if (!footerRef.current) return;
    gsap.fromTo(
      footerRef.current.querySelectorAll('.footer-animate'),
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: footerRef.current, start: 'top 85%' },
      }
    );
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} id="contact" className="bg-footer-bg">
      {/* CTA Banner */}
      <div className="section-lg border-t border-white/10">
        <div className="max-w-container mx-auto px-5 text-center">
          <h2 className="footer-animate text-h1 lg:text-display-3 font-serif text-white mb-6">
            Ready to <span className="text-gold">Elevate</span> Your Event?
          </h2>
          <p className="footer-animate text-body text-white/60 mb-8 max-w-xl mx-auto">
            From intimate gatherings to grand stage productions, every event deserves a host who brings energy, elegance, and unforgettable entertainment.
          </p>
          <div className="footer-animate flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/918108105116"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onMouseEnter={() => setCursorState('interactive')}
              onMouseLeave={() => setCursorState('default')}
            >
              Enquire for Events
            </a>
            <a
              href="mailto:aweventure.entertainment@gmail.com"
              className="btn btn-default"
              onMouseEnter={() => setCursorState('interactive')}
              onMouseLeave={() => setCursorState('default')}
            >
              Email Me
            </a>
          </div>
          <div className="footer-animate flex items-center justify-center gap-6 mt-8">
            <a href="https://instagram.com/thelaksaynarula" target="_blank" rel="noopener noreferrer"
              className="text-white/50 hover:text-gold transition-colors text-small uppercase tracking-widest"
              onMouseEnter={() => setCursorState('interactive')}
              onMouseLeave={() => setCursorState('default')}>
              Instagram
            </a>
            <a href="https://youtube.com/@thelaksaynarula" target="_blank" rel="noopener noreferrer"
              className="text-white/50 hover:text-gold transition-colors text-small uppercase tracking-widest"
              onMouseEnter={() => setCursorState('interactive')}
              onMouseLeave={() => setCursorState('default')}>
              YouTube
            </a>
            <a href="https://facebook.com/thelaksaynarula" target="_blank" rel="noopener noreferrer"
              className="text-white/50 hover:text-gold transition-colors text-small uppercase tracking-widest"
              onMouseEnter={() => setCursorState('interactive')}
              onMouseLeave={() => setCursorState('default')}>
              Facebook
            </a>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="section-md border-t border-white/10">
        <div className="max-w-container mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Logo Column */}
            <div className="footer-animate">
              <div className="font-serif text-white tracking-[0.2em] uppercase mb-6"
                style={{ fontSize: 'clamp(20px, 2vw, 28px)' }}>
                Lakshay Narula
              </div>
              <p className="text-body text-white/50 leading-relaxed">
                International TV Presenter, Celebrity Emcee, Illusionist & Content Creator — bringing world-class entertainment to events across the globe.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['TV Presenter', 'Emcee', 'Illusionist', 'VJ Hunt Winner'].map((tag) => (
                  <span key={tag} className="text-subtitle font-sans font-light text-white/40 uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Experiences Column */}
            <div className="footer-animate">
              <h4 className="text-small font-sans font-light uppercase tracking-[0.1em] text-white/50 mb-6">
                Experiences
              </h4>
              <ul className="space-y-3">
                {experienceLinks.map((link) => (
                  <li key={link}>
                    <span className="text-body text-white/70 hover:text-white transition-opacity duration-400 cursor-default">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div className="footer-animate">
              <h4 className="text-small font-sans font-light uppercase tracking-[0.1em] text-white/50 mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-body text-white/70 hover:text-white transition-opacity duration-400"
                      onMouseEnter={() => setCursorState('interactive')}
                      onMouseLeave={() => setCursorState('default')}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-small text-white/40">
              &copy; {new Date().getFullYear()} Lakshay Narula. All rights reserved.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-small text-white/70 hover:text-white transition-colors uppercase tracking-widest"
              onMouseEnter={() => setCursorState('interactive')}
              onMouseLeave={() => setCursorState('default')}
            >
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

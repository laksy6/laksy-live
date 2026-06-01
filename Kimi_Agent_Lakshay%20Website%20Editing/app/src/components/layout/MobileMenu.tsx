import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { X } from 'lucide-react';
import gsap from 'gsap';

const navLinks = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'Videos', href: '#videos' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Why Me', href: '#why' },
];

export function MobileMenu() {
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useApp();
  const overlayRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.4 });
      if (itemsRef.current) {
        gsap.fromTo(
          itemsRef.current.children,
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.15 }
        );
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const handleClose = () => {
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => setIsMobileMenuOpen(false),
    });
  };

  const handleLinkClick = (href: string) => {
    handleClose();
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  if (!isMobileMenuOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-modal flex flex-col"
      style={{ backgroundColor: '#0a0a0a', opacity: 0 }}
    >
      <div className="flex justify-between items-center p-5">
        <span className="font-serif text-white tracking-[0.2em] uppercase text-lg">
          Lakshay Narula
        </span>
        <button onClick={handleClose} className="text-white" aria-label="Close menu">
          <X size={28} />
        </button>
      </div>
      <div ref={itemsRef} className="flex-1 flex flex-col items-center justify-center gap-8">
        {navLinks.map((link) => (
          <button
            key={link.href}
            onClick={() => handleLinkClick(link.href)}
            className="font-serif text-white text-display-3 hover:text-gold transition-colors duration-300"
          >
            {link.label}
          </button>
        ))}
        <button
          onClick={() => handleLinkClick('#contact')}
          className="btn btn-primary mt-8"
        >
          Enquire for Events
        </button>
      </div>
    </div>
  );
}

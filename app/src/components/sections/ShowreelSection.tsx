import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '@/context/AppContext';
import { Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ShowreelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const { setCursorState } = useApp();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
      gsap.fromTo(subRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
      gsap.fromTo(btnRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)', delay: 0.4,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="showreel" className="relative min-h-[70vh] overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        poster="/images/dance-floor-celebration.jpg"
      >
        <source src="/videos/hero-showreel.mov" type="video/quicktime" />
        <source src="/videos/hero-showreel.mov" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-[1]" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }} />

      {/* Content */}
      <div className="relative z-[2] text-center px-5">
        <span className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-gold mb-6 block">
          Watch the Full Experience
        </span>

        <h2
          ref={headingRef}
          className="text-display-2 font-serif text-white opacity-0"
        >
          Showreel 2025
        </h2>

        <p
          ref={subRef}
          className="text-body font-sans font-light text-white/70 mt-4 opacity-0"
        >
          A glimpse into the energy, magic, and moments that define every Lakshay Narula event
        </p>

        <a
          ref={btnRef}
          href="#videos"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#videos')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-10 w-24 h-24 lg:w-28 lg:h-28 rounded-full border-2 border-white/50 flex items-center justify-center mx-auto transition-all duration-400 hover:border-gold hover:bg-gold/10 hover:scale-105 opacity-0"
          onMouseEnter={() => setCursorState('interactive')}
          onMouseLeave={() => setCursorState('default')}
          aria-label="View videos"
        >
          <Play size={32} className="text-white ml-1" fill="white" />
        </a>
      </div>
    </section>
  );
}

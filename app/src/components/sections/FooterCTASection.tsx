import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '@/context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function FooterCTASection() {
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
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
      gsap.fromTo(btnRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay: 0.4,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-xl relative overflow-hidden" style={{ backgroundColor: '#0a0a0a' }}>
      {/* Decorative metallic lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'repeating-linear-gradient(-135deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px)',
        }}
      />

      <div className="max-w-3xl mx-auto px-5 text-center relative z-[1]">
        <h2
          ref={headingRef}
          className="text-display-3 font-serif text-white leading-tight opacity-0"
        >
          Let&apos;s Create Something <span className="text-gold">Unforgettable</span>
        </h2>

        <p
          ref={subRef}
          className="text-body font-sans font-light text-white/60 mt-6 max-w-xl mx-auto opacity-0"
        >
          Whether it&apos;s a wedding, corporate event, brand launch, or a private celebration — 
          bring the energy, the magic, and the memories that last a lifetime.
        </p>

        <a
          ref={btnRef}
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="btn btn-primary mt-10 inline-block opacity-0"
          onMouseEnter={() => setCursorState('interactive')}
          onMouseLeave={() => setCursorState('default')}
        >
          Enquire for Events
        </a>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function IntroStatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
      gsap.fromTo(subRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );
      gsap.fromTo(linkRef.current,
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
          backgroundImage: 'repeating-linear-gradient(135deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px)',
        }}
      />

      <div className="max-w-container mx-auto px-5 relative z-[1]">
        <h2
          ref={headingRef}
          className="text-display-2 font-serif text-white leading-[1.15] max-w-4xl opacity-0"
        >
          More Than a Host — <em className="italic text-gold">An Experience</em>
        </h2>

        <p
          ref={subRef}
          className="text-body font-sans font-light text-white/70 mt-8 max-w-xl leading-relaxed opacity-0"
        >
          From commanding the stage as a TV presenter to creating wonder as an illusionist, 
          from high-energy celebrity emceeing to crafting viral content — Lakshay Narula brings 
          a rare blend of charisma, talent, and professionalism that transforms every event into 
          an unforgettable spectacle.
        </p>

        <a
          ref={linkRef}
          href="#experiences"
          onClick={(e) => { e.preventDefault(); document.querySelector('#experiences')?.scrollIntoView({ behavior: 'smooth' }); }}
          className="text-link mt-6 inline-block opacity-0"
        >
          Explore Experiences
        </a>
      </div>
    </section>
  );
}

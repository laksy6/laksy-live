import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Marquee from 'react-fast-marquee';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: '500+', label: 'Luxury Celebrations' },
  { number: '26', label: 'Countries' },
  { number: '10+', label: 'Years Experience' },
];

const brandLogos = [
  'THE OBEROI', 'RITZ CARLTON', 'FOUR SEASONS', 'WEDDING SUTRA',
  'DESTINATION WEDDINGS', 'JW MARRIOTT', 'TAJ HOTELS',
];

export function ExperienceStatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(labelRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );

      statRefs.current.forEach((stat, i) => {
        if (!stat) return;
        gsap.fromTo(stat,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: i * 0.2,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-lg" style={{ backgroundColor: '#0a0a0a' }}>
      {/* Logo Marquee */}
      <div className="border-y border-white/10 py-6 mb-16 lg:mb-24">
        <Marquee speed={40} pauseOnHover gradient={false}>
          {brandLogos.map((logo, i) => (
            <div
              key={i}
              className="mx-8 lg:mx-12 font-serif text-white/30 uppercase tracking-[0.2em] whitespace-nowrap"
              style={{ fontSize: 'clamp(16px, 1.5vw, 22px)' }}
            >
              {logo}
            </div>
          ))}
        </Marquee>
      </div>

      {/* Stats */}
      <div className="max-w-container mx-auto px-5">
        <p
          ref={labelRef}
          className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-white/50 text-center mb-12 opacity-0"
        >
          LAKSHAY NARULA IN NUMBERS
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              ref={(el) => { statRefs.current[i] = el; }}
              className="text-center opacity-0"
            >
              <div className="text-display-2 font-serif text-white leading-none">
                {stat.number}
              </div>
              <div className="text-body font-sans font-light text-white/70 mt-4">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <p className="text-lead font-sans font-light text-white/60 text-center mt-16 max-w-2xl mx-auto">
          From intimate gatherings of 50 to grand celebrations of 5000+, every event receives the same meticulous attention and world-class hosting.
        </p>
      </div>
    </section>
  );
}

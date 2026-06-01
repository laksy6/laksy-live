import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useApp } from '@/context/AppContext';
import { ChevronDown } from 'lucide-react';

export function HeroSection() {
  const { isReady, setCursorState } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isReady) return;

    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(labelRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .fromTo(line1Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.5')
      .fromTo(line2Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.7')
      .fromTo(taglineRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
      .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3');

    return () => { tl.kill(); };
  }, [isReady]);

  const identities = [
    'International TV Presenter',
    'Celebrity Emcee & Host',
    'Illusionist',
    'Content Creator',
    "Winner of India's Biggest VJ Hunt",
  ];

  return (
    <section ref={sectionRef} className="relative w-full min-h-[100dvh] overflow-hidden flex items-center">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        poster="/images/couple-sunset-embrace.jpg"
      >
        <source src="/videos/hero-showreel.mov" type="video/quicktime" />
        <source src="/videos/hero-showreel.mov" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-[1]" style={{ backgroundColor: 'rgba(0,0,0,0.55)' }} />

      {/* Content */}
      <div className="relative z-[2] w-full max-w-container-wide mx-auto px-5 py-20">
        <div className="max-w-4xl">
          {/* Label */}
          <div ref={labelRef} className="opacity-0 mb-4 lg:mb-6">
            <span className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-gold">
              Welcome to the World of
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-white leading-[1.05]">
            <div ref={line1Ref} className="opacity-0 text-display-1">
              Lakshay
            </div>
            <div ref={line2Ref} className="opacity-0 text-display-1 mt-1 lg:mt-2">
              <span className="text-gold">Narula</span>
            </div>
          </h1>

          {/* Identity Tags */}
          <div
            ref={taglineRef}
            className="opacity-0 mt-8 lg:mt-10 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            {identities.map((identity, i) => (
              <span key={identity} className="flex items-center gap-4">
                <span className="text-body font-sans font-light text-white/90 tracking-wide">
                  {identity}
                </span>
                {i < identities.length - 1 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/60 hidden sm:inline-block" />
                )}
              </span>
            ))}
          </div>

          {/* CTA */}
          <a
            ref={ctaRef}
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="opacity-0 btn btn-primary mt-10 inline-block"
            onMouseEnter={() => setCursorState('interactive')}
            onMouseLeave={() => setCursorState('default')}
          >
            Enquire for Events
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] animate-bounce-slow">
        <ChevronDown size={24} className="text-white/50" />
      </div>
    </section>
  );
}

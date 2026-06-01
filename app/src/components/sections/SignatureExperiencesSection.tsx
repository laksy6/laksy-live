import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Music, Globe, Crown } from 'lucide-react';
import { useApp } from '@/context/AppContext';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Music,
    title: 'Grand Sangeets',
    description: 'High-energy choreography hosting, seamless transitions between performances, crowd engagement that keeps the dance floor alive all night.',
    image: '/images/sangeet-stage-performance.jpg',
  },
  {
    icon: Globe,
    title: 'Destination Weddings',
    description: 'From Thailand to Turkey, Bali to the Maldives — crafting seamless cross-cultural celebrations that honor every tradition.',
    image: '/images/destination-wedding-beach.jpg',
  },
  {
    icon: Crown,
    title: 'Royal Baraats',
    description: 'The most awaited and high-energy part of any wedding — commanding the crowd, building anticipation, and creating an unforgettable entry.',
    image: '/images/baraat-night-procession.jpg',
  },
];

export function SignatureExperiencesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { setCursorState } = useApp();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: i * 0.15,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experiences" className="section-xl" style={{ backgroundColor: '#0a0a0a' }}>
      <div className="max-w-container mx-auto px-5">
        <div ref={headerRef} className="mb-16 opacity-0">
          <p className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-white/50 mb-4">
            SIGNATURE EXPERIENCES
          </p>
          <h2 className="text-h1 font-serif text-white">What I Do Best</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {services.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="group relative overflow-hidden border-t lg:border-t-0 lg:border-l first:border-l-0 border-white/10 opacity-0"
              onMouseEnter={() => setCursorState('interactive')}
              onMouseLeave={() => setCursorState('default')}
            >
              {/* Background image on hover */}
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600">
                <img src={service.image} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/70" />
              </div>

              <div className="relative z-[1] p-8 lg:p-10 min-h-[400px] flex flex-col justify-between">
                <div>
                  <service.icon size={48} className="text-gold mb-6" strokeWidth={1} />
                  <h3 className="text-h2 font-serif text-white mb-4">{service.title}</h3>
                  <p className="text-body font-sans font-light text-white/70 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <span className="text-link mt-6 inline-block group-hover:text-gold transition-colors duration-300">
                  Find Out More
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

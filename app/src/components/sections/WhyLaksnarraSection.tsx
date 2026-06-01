import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Languages, Users, Workflow, Sparkles, Mic, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    icon: Mic,
    title: 'TV Presenter & Emcee',
    description: 'Winner of India\'s Biggest VJ Hunt. From live television to luxury stage events — commanding audiences with confidence, wit, and world-class hosting.',
  },
  {
    icon: Sparkles,
    title: 'Illusionist & Entertainer',
    description: 'Adding moments of pure wonder and awe. Magic that captivates every age group and leaves guests talking about your event for years.',
  },
  {
    icon: Languages,
    title: 'Multilingual Mastery',
    description: 'Fluent hosting in English and Hindi — connecting with every guest, from the youngest cousin to the eldest relative, in the language they\'re most comfortable with.',
  },
  {
    icon: Users,
    title: 'Crowd Psychology Expert',
    description: 'Reading the room is an art. Knowing when to energize, when to slow down, when to get emotional, and when to bring the house down — every moment calibrated to perfection.',
  },
  {
    icon: Globe,
    title: 'International Experience',
    description: 'From India to destinations worldwide — crafting seamless cross-cultural celebrations that honor every tradition while creating unforgettable memories.',
  },
  {
    icon: Workflow,
    title: 'Seamless Event Flow',
    description: 'From the first guest arrival to the last goodbye, every transition is smooth, every announcement is timely, and every surprise is perfectly orchestrated.',
  },
];

export function WhyLaksnarraSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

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
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: i * 0.1,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why" className="section-xl" style={{ backgroundColor: '#0a0a0a' }}>
      <div className="max-w-container mx-auto px-5">
        <div ref={headerRef} className="mb-16 opacity-0">
          <p className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-gold mb-4">
            WHY LAKSHAY
          </p>
          <h2 className="text-h1 font-serif text-white">The Difference</h2>
          <p className="text-body font-sans font-light text-white/60 mt-4 max-w-xl">
            Not just a host — a complete entertainment experience. Here is what sets Lakshay apart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {cards.map((card, i) => (
            <div
              key={card.title}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`p-8 lg:p-10 opacity-0 group hover:bg-white/[0.02] transition-colors duration-500 ${i < cards.length - 1 ? 'border-b border-white/10' : ''} ${i % 3 !== 2 ? 'lg:border-r lg:border-b-0 border-white/10' : ''} ${i % 2 !== 1 ? 'md:border-r lg:border-r-0 border-white/10' : ''}`}
            >
              <card.icon size={44} className="text-gold mb-6" strokeWidth={1} />
              <h3 className="text-h3 font-serif text-white mb-4 group-hover:text-gold transition-colors duration-300">{card.title}</h3>
              <p className="text-body font-sans font-light text-white/60 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

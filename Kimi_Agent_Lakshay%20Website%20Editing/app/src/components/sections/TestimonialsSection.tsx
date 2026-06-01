import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Lakshay didn't just host our wedding — he became the heartbeat of every celebration. Our baraat was the most talked-about moment of the entire year.",
    name: "Priya & Arjun Sharma",
    role: "Bride & Groom, Jaipur",
  },
  {
    quote: "Working with Lakshay means zero stress. He understands crowd psychology, reads the room perfectly, and keeps the energy exactly where it needs to be.",
    name: "Meera Thapar",
    role: "Wedding Planner, Delhi",
  },
  {
    quote: "He managed to engage our 3-year-old niece, our 80-year-old grandmother, and 200 guests in between. Everyone felt included and entertained.",
    name: "Ananya & Vikram Mehta",
    role: "Bride & Groom, Mumbai",
  },
  {
    quote: "Our destination wedding in Thailand had guests from 8 countries. Lakshay made everyone feel at home and created moments we'll treasure forever.",
    name: "Sofia & Rahul Kapoor",
    role: "Bride & Groom, Bangkok",
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const testiRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column
      gsap.fromTo(leftRef.current?.querySelectorAll('.left-animate') || [],
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );

      // Photo reveal
      const photoContainer = leftRef.current?.querySelector('.photo-reveal');
      if (photoContainer) {
        const img = photoContainer.querySelector('img');
        const overlay = photoContainer.querySelector('.reveal-overlay');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: photoContainer, start: 'top 85%' },
        });
        tl.fromTo(overlay, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.75, ease: 'power2.inOut' })
          .to(overlay, { scaleX: 0, transformOrigin: 'right', duration: 0.75, ease: 'power2.inOut' })
          .fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.5 }, 0);
      }

      // Testimonials stagger
      testiRefs.current.forEach((t, i) => {
        if (!t) return;
        gsap.fromTo(t,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: i * 0.15,
            scrollTrigger: { trigger: rightRef.current, start: 'top 80%' } }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="testimonials" className="section-xl" style={{ backgroundColor: '#0a0a0a' }}>
      <div className="max-w-container mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column */}
          <div ref={leftRef} className="lg:col-span-5">
            <span className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-white/50 mb-6 block">
              Testimonials
            </span>
            <h2 className="left-animate text-h1 font-serif text-white leading-tight opacity-0">
              Words From Those Who Matter
            </h2>
            <p className="left-animate text-body font-sans font-light text-white/70 mt-6 leading-relaxed opacity-0">
              Every celebration is a collaboration. Here&apos;s what couples, families, and planners say about working together to create their perfect day.
            </p>

            {/* Photo */}
            <div className="photo-reveal relative overflow-hidden mt-10 hidden lg:block">
              <div className="reveal-overlay absolute inset-0 bg-gold z-[2]" />
              <img
                src="/images/couple-portrait-editorial.jpg"
                alt="Editorial couple portrait"
                className="w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column */}
          <div ref={rightRef} className="lg:col-span-7">
            {/* Decorative photo */}
            <div className="relative overflow-hidden mb-10 hidden lg:block max-w-[200px] ml-auto">
              <img
                src="/images/wedding-detail-ring.jpg"
                alt="Wedding ring detail"
                className="w-full aspect-[3/2] object-cover"
                loading="lazy"
              />
            </div>

            {/* Testimonials */}
            <div className="space-y-0">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  ref={(el) => { testiRefs.current[i] = el; }}
                  className="py-8 border-b border-white/10 first:border-t opacity-0"
                >
                  <div className="flex items-start gap-2 mb-4">
                    <span className="text-gold text-h3 font-serif leading-none">&ldquo;</span>
                  </div>
                  <p className="text-h3 font-serif italic text-white leading-relaxed mb-6">
                    {t.quote}
                  </p>
                  <div>
                    <p className="text-body font-sans text-white">{t.name}</p>
                    <p className="text-small font-sans font-light text-white/50">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

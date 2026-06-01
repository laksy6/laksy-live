import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const photos = [
  { src: '/images/couple-sangeet-dancing.jpg', alt: 'Sangeet dancing', size: 'small', position: 'left' },
  { src: '/images/couple-sunset-embrace.jpg', alt: 'Sunset embrace', size: 'large', position: 'center' },
  { src: '/images/baraat-procession.jpg', alt: 'Baraat procession', size: 'medium', position: 'center-left' },
  { src: '/images/couple-mandap-ceremony.jpg', alt: 'Mandap ceremony', size: 'small', position: 'right' },
];

export function PhotoGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline entrance
      gsap.fromTo(headlineRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );

      // Image reveals with gold sweep
      imageRefs.current.forEach((imgContainer) => {
        if (!imgContainer) return;
        const img = imgContainer.querySelector('img');
        const overlay = imgContainer.querySelector('.reveal-overlay');

        const tl = gsap.timeline({
          scrollTrigger: { trigger: imgContainer, start: 'top 85%' },
        });

        tl.fromTo(overlay, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.75, ease: 'power2.inOut' })
          .to(overlay, { scaleX: 0, transformOrigin: 'right', duration: 0.75, ease: 'power2.inOut' })
          .fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.5, ease: 'power2.out' }, 0);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-xl relative overflow-hidden" style={{ backgroundColor: '#0a0a0a' }}>
      <div className="max-w-container-wide mx-auto px-5 relative">
        {/* Floating label */}
        <div className="absolute top-0 right-5 lg:right-10 z-[2]">
          <span className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-white/50">
            CELEBRATIONS
          </span>
        </div>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="text-display-3 font-serif text-white text-center mb-16 lg:mb-24 opacity-0 relative z-[1]"
        >
          Creating Magical Memories
        </h2>

        {/* Photo Grid - Editorial Layout */}
        <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-start">
          {/* Photo 1 - small left */}
          <div
            ref={(el) => { imageRefs.current[0] = el; }}
            className="relative overflow-hidden col-span-1 mt-8 lg:mt-16"
          >
            <div className="reveal-overlay absolute inset-0 bg-gold z-[2]" style={{ transformOrigin: 'left' }} />
            <img
              src={photos[0].src}
              alt={photos[0].alt}
              className="w-full aspect-[3/4] object-cover"
              loading="lazy"
            />
          </div>

          {/* Photo 2 - large center */}
          <div
            ref={(el) => { imageRefs.current[1] = el; }}
            className="relative overflow-hidden col-span-1 lg:col-span-2"
          >
            <div className="reveal-overlay absolute inset-0 bg-gold z-[2]" style={{ transformOrigin: 'left' }} />
            <img
              src={photos[1].src}
              alt={photos[1].alt}
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>

          {/* Photo 3 - medium */}
          <div
            ref={(el) => { imageRefs.current[2] = el; }}
            className="relative overflow-hidden col-span-1 mt-0 lg:mt-24"
          >
            <div className="reveal-overlay absolute inset-0 bg-gold z-[2]" style={{ transformOrigin: 'left' }} />
            <img
              src={photos[2].src}
              alt={photos[2].alt}
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>

          {/* Photo 4 - small right - hidden on mobile, shown on lg */}
          <div
            ref={(el) => { imageRefs.current[3] = el; }}
            className="relative overflow-hidden col-span-2 lg:col-span-1 mt-8 lg:mt-0 lg:-mt-12"
          >
            <div className="reveal-overlay absolute inset-0 bg-gold z-[2]" style={{ transformOrigin: 'left' }} />
            <img
              src={photos[3].src}
              alt={photos[3].alt}
              className="w-full aspect-[3/4] object-cover max-h-[400px]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

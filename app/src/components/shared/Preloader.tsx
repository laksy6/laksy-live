import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useApp } from '@/context/AppContext';

export function Preloader() {
  const { isLoading, setIsReady } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (containerRef.current) {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete: () => {
            setIsReady(true);
          },
        });
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [setIsReady]);

  if (!isLoading) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-preloader flex items-center justify-center"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <div className="text-center">
        <div className="font-serif text-white tracking-[0.3em] uppercase"
          style={{ fontSize: 'clamp(18px, 2vw, 24px)' }}>
          Lakshay Narula
        </div>
        <div className="mt-4 w-16 h-px bg-gold mx-auto" />
        <div className="mt-4 font-sans font-light text-white/50 tracking-[0.15em] uppercase"
          style={{ fontSize: 'clamp(10px, 0.8vw, 12px)' }}>
          Loading Experience
        </div>
      </div>
    </div>
  );
}

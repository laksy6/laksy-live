import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '@/context/AppContext';
import { Play, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface VideoItem {
  id: string;
  title: string;
  src: string;
  poster: string;
  category: string;
}

const videos: VideoItem[] = [
  {
    id: 'showreel',
    title: 'Showreel 2025',
    src: '/videos/hero-showreel.mov',
    poster: '/images/sangeet-stage-performance.jpg',
    category: 'Showreel',
  },
  {
    id: 'udaipur',
    title: 'Udaipur Performance',
    src: '/videos/lakshay-udaipur.mp4',
    poster: '/images/luxury-reception-ballroom.jpg',
    category: 'Live Event',
  },
];

export function VideosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { setCursorState } = useApp();
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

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
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: i * 0.2,
            scrollTrigger: { trigger: card, start: 'top 90%' } }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Modal animation
  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = 'hidden';
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.4 });
      // Unmute and play
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.muted = false;
          videoRef.current.play().catch(() => {});
        }
      }, 400);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activeVideo]);

  const closeModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => setActiveVideo(null),
    });
  };

  return (
    <>
      <section ref={sectionRef} id="videos" className="section-xl" style={{ backgroundColor: '#0a0a0a' }}>
        {/* Decorative subtle lines */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
          style={{
            backgroundImage: 'repeating-linear-gradient(135deg, transparent, transparent 60px, rgba(255,255,255,0.3) 60px, rgba(255,255,255,0.3) 61px)',
          }}
        />

        <div className="max-w-container-wide mx-auto px-5 relative z-[1]">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-16 lg:mb-20 opacity-0">
            <p className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-gold mb-4">
              Watch Me in Action
            </p>
            <h2 className="text-h1 font-serif text-white">Videos</h2>
            <p className="text-body font-sans font-light text-white/60 mt-4 max-w-lg mx-auto">
              Experience the energy, charisma, and magic that Lakshay brings to every stage.
            </p>
          </div>

          {/* Video Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {videos.map((video, i) => (
              <div
                key={video.id}
                ref={(el) => { cardRefs.current[i] = el; }}
                className="group relative opacity-0"
                onMouseEnter={() => setCursorState('interactive')}
                onMouseLeave={() => setCursorState('default')}
              >
                {/* Thumbnail */}
                <div
                  className="relative overflow-hidden aspect-video cursor-pointer bg-black"
                  onClick={() => setActiveVideo(video)}
                >
                  <img
                    src={video.poster}
                    alt={video.title}
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-80"
                    loading="lazy"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-500" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full border-2 border-white/70 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/10">
                      <Play size={32} className="text-white ml-1 group-hover:text-gold transition-colors duration-500" fill="currentColor" />
                    </div>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="text-subtitle font-sans font-light uppercase tracking-[0.15em] text-white/70 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {video.category}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <div className="mt-5 flex items-center justify-between">
                  <h3 className="text-h3 font-serif text-white group-hover:text-gold transition-colors duration-300">
                    {video.title}
                  </h3>
                  <span className="text-small font-sans font-light text-white/40 uppercase tracking-widest">
                    {video.id === 'showreel' ? 'Full Showreel' : 'Live Event'}
                  </span>
                </div>
                <div className="w-12 h-px bg-gold/40 mt-4 group-hover:w-24 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-modal flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.95)', opacity: 0 }}
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-6xl mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              <video
                ref={videoRef}
                src={activeVideo.src}
                controls
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
            {/* Title bar */}
            <div className="flex items-center justify-between mt-4">
              <div>
                <h3 className="text-h3 font-serif text-white">{activeVideo.title}</h3>
                <p className="text-small font-sans font-light text-white/50 uppercase tracking-widest mt-1">
                  {activeVideo.category}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="text-white/70 hover:text-white transition-colors flex items-center gap-2"
                aria-label="Close video"
              >
                <span className="text-small uppercase tracking-widest">Close</span>
                <X size={24} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

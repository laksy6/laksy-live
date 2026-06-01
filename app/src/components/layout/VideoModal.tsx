import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { X } from 'lucide-react';
import gsap from 'gsap';

export function VideoModal() {
  const { isVideoModalOpen, setIsVideoModalOpen } = useApp();
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isVideoModalOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.4 });
      gsap.fromTo(
        contentRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          delay: 0.1,
          onComplete: () => {
            // Programmatically play with audio after modal opens
            if (videoRef.current) {
              videoRef.current.muted = false;
              videoRef.current.volume = 1.0;
              videoRef.current.play().catch(() => {
                // If autoplay with sound is blocked, at least show controls
              });
            }
          },
        }
      );
    } else {
      // Pause and reset video when modal closes
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isVideoModalOpen]);

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    gsap.to(contentRef.current, { scale: 0.9, opacity: 0, duration: 0.3 });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.4,
      onComplete: () => setIsVideoModalOpen(false),
    });
  };

  if (!isVideoModalOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-modal flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.95)', opacity: 0 }}
      onClick={handleClose}
    >
      <div
        ref={contentRef}
        className="relative w-full max-w-6xl mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video bg-black">
          <video
            ref={videoRef}
            src="/videos/hero-showreel.mov"
            controls
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
        <button
          onClick={handleClose}
          className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors flex items-center gap-2"
          aria-label="Close video"
        >
          <span className="text-small uppercase tracking-widest">Close</span>
          <X size={24} />
        </button>
      </div>
    </div>
  );
}

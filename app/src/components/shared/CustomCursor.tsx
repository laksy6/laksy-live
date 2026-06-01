import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { useIsTouch } from '@/hooks/useMediaQuery';

export function CustomCursor() {
  const { cursorState } = useApp();
  const isTouch = useIsTouch();
  const dotRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isTouch) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 2.5}px, ${e.clientY - 2.5}px, 0)`;
      }
    };

    let rafId: number;
    const animateCircle = () => {
      if (circleRef.current) {
        const { x, y } = mousePos.current;
        circleRef.current.style.transform = `translate3d(${x - 25}px, ${y - 25}px, 0)`;
      }
      rafId = requestAnimationFrame(animateCircle);
    };

    window.addEventListener('mousemove', onMouseMove);
    rafId = requestAnimationFrame(animateCircle);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [isTouch]);

  if (isTouch) return null;

  const getDotScale = () => {
    if (cursorState === 'interactive') return 'scale(0.5)';
    if (cursorState === 'text') return 'scale(0.5)';
    return 'scale(1)';
  };

  const getCircleScale = () => {
    if (cursorState === 'interactive') return 'scale(2)';
    if (cursorState === 'text') return 'scale(0.5)';
    return 'scale(1)';
  };

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: 5,
          height: 5,
          borderRadius: '50%',
          backgroundColor: '#fff',
          transition: 'transform 0.3s ease-out',
          transform: getDotScale(),
          willChange: 'transform',
        }}
      />
      <div
        ref={circleRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          width: 50,
          height: 50,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.5)',
          backgroundColor: 'transparent',
          transition: 'transform 0.15s ease-out, border-color 0.3s',
          transform: getCircleScale(),
          willChange: 'transform',
        }}
      />
    </>
  );
}

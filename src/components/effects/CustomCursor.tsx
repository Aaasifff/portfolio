'use client';

import { useEffect, useRef } from 'react';

/**
 * Glowing ring + dot cursor that trails the pointer with easing.
 * Disabled on touch devices (see globals: max-md:cursor-auto).
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(max-width: 900px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`;
        dotRef.current.style.top = `${my}px`;
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      raf = requestAnimationFrame(loop);
    };

    const onEnter = () => ringRef.current?.classList.add('hover');
    const onLeave = () => ringRef.current?.classList.remove('hover');
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(loop);

    const interactive = document.querySelectorAll('a, button, [data-tilt], input, textarea');
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(raf);
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full bg-accent pointer-events-none -translate-x-1/2 -translate-y-1/2 max-md:hidden"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9999] h-9 w-9 rounded-full border border-white/30 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color,background] duration-200 [&.hover]:w-14 [&.hover]:h-14 [&.hover]:border-accent [&.hover]:bg-accent/10 max-md:hidden"
      />
    </>
  );
}

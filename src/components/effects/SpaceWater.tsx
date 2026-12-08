'use client';

import { useEffect, useRef } from 'react';

/**
 * Ambient effects, all decorative:
 *  - a drifting star field that glows near the pointer
 *  - water-drop rings wherever the page is clicked or tapped
 *  - a soft light that follows the pointer across .card elements
 * With "reduce motion" on, the stars are drawn once and nothing moves.
 */
export default function SpaceWater() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -999, y: -999 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let stars: { x: number; y: number; vx: number; vy: number; r: number; phase: number }[] = [];

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        if (!still) {
          s.x = (s.x + s.vx + width) % width;
          s.y = (s.y + s.vy + height) % height;
        }
        const near = Math.max(0, 1 - Math.hypot(s.x - pointer.x, s.y - pointer.y) / 160);
        const twinkle = still ? 0 : Math.sin(time / 900 + s.phase) * 0.15;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r + near * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(214, 232, 255, ${0.35 + twinkle + near * 0.55})`;
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: width < 700 ? 45 : 100 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.4 + 0.4,
        phase: Math.random() * Math.PI * 2,
      }));
      draw(0);
    };

    // Phones fire resize when the address bar slides; only rebuild on a width change.
    const onResize = () => {
      if (window.innerWidth !== width) resize();
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      const card = (e.target as Element).closest?.('.card') as HTMLElement | null;
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--x', `${e.clientX - box.left}px`);
        card.style.setProperty('--y', `${e.clientY - box.top}px`);
      }
    };

    const onDown = (e: PointerEvent) => {
      const drop = document.createElement('span');
      drop.className = 'drop';
      drop.setAttribute('aria-hidden', 'true');
      drop.style.left = `${e.clientX}px`;
      drop.style.top = `${e.clientY}px`;
      document.body.appendChild(drop);
      setTimeout(() => drop.remove(), 1100);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    if (!still) {
      window.addEventListener('pointerdown', onDown, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

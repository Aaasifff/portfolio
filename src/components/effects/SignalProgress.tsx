'use client';

import { useEffect, useState } from 'react';

/** Thin gradient bar pinned to the top of the viewport, tracking scroll depth. */
export default function SignalProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      setPct(scrolled * 100);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-[2px] z-[1000] bg-gradient-to-r from-accent to-accent-2 transition-[width] duration-100"
      style={{ width: `${pct}%` }}
    />
  );
}

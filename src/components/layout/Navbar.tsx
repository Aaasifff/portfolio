'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import RippleButton from '@/components/effects/RippleButton';

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // Scroll-spy: highlights whichever section is currently crossing the
  // vertical center of the viewport. Purely presentational — doesn't touch
  // the links' hrefs or how scrolling/navigation itself works.
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu automatically if the viewport is resized past the
  // md breakpoint (e.g. rotating a tablet to landscape) so it can't get
  // stuck open behind the now-visible desktop nav.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl">
      <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3 bg-zinc-950/70 backdrop-blur-xl border border-blue-500/20 rounded-full shadow-lg shadow-blue-500/5">
        <div className="font-mono text-sm flex items-center gap-2 shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_theme(colors.accent)] animate-pulse" />
          ASIF.AI
        </div>

        <div className="hidden md:flex items-center gap-1 font-mono text-[13px] text-ink-dim">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full transition-colors duration-200 hover:text-cyan-400 ${
                  isActive ? 'text-cyan-400' : ''
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-cyan-500/10 border border-cyan-400/30"
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <RippleButton
            as="a"
            href="#contact"
            className="font-mono text-xs px-4 py-2 rounded-full border border-blue-500/40 bg-white/5 backdrop-blur-sm text-gray-200 transition-all duration-200 hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-500/10 hover:scale-[1.03]"
          >
            Let&apos;s talk
          </RippleButton>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-blue-500/40 bg-white/5 text-gray-200 hover:border-cyan-400 hover:text-cyan-400 transition-colors"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.2, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="md:hidden mt-2 flex flex-col gap-1 p-3 bg-zinc-950/90 backdrop-blur-xl border border-blue-500/20 rounded-2xl shadow-lg shadow-blue-500/5"
          >
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl font-mono text-sm transition-colors ${
                    isActive ? 'text-cyan-400 bg-cyan-500/10' : 'text-ink-dim hover:text-cyan-400 hover:bg-white/5'
                  }`}
                >
                  {l.label}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

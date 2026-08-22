'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { normalizeUrl } from '@/lib/utils';
import type { Project } from '@/lib/types';

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const reduceMotion = useReducedMotion();
  const liveUrl = normalizeUrl(project?.live_url);
  const githubUrl = normalizeUrl(project?.github_url);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Escape-to-close, initial focus, and returning focus to whatever
  // triggered the modal (typically the project card) on close.
  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Basic focus trap: keep Tab cycling within the dialog.
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[2000] flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 0.2 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            className="glass max-w-[560px] w-full max-h-[82vh] overflow-y-auto p-6 sm:p-8 relative"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="absolute top-4.5 right-4.5 w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-ink-dim hover:text-accent hover:border-accent transition"
              aria-label="Close"
            >
              <X size={16} />
            </button>
            <span className="font-mono text-[10.5px] text-accent-2 tracking-[0.15em] uppercase block mb-3">
              {project.tag}
            </span>
            <h3 id="project-modal-title" className="text-2xl font-display mb-3">
              {project.title}
            </h3>
            <p className="text-ink-dim text-[13.5px] leading-relaxed">{project.summary}</p>
            <ul className="mt-3.5 ml-4.5 text-ink-dim text-[13.5px] leading-[1.9] list-disc space-y-1">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="flex gap-3 mt-6">
              {liveUrl && (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs px-4 py-2 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition">
                  Live demo
                </a>
              )}
              {githubUrl && (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs px-4 py-2 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition">
                  GitHub
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

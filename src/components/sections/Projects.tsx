'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import TiltCard from '@/components/effects/TiltCard';
import GlassCard from '@/components/ui/GlassCard';
import ProjectModal from './ProjectModal';
import type { Project } from '@/lib/types';

const STATUS_MAP: Record<Project['status'], { label: string; dot: string }> = {
  shipped: { label: 'Live', dot: 'bg-cyan-400' },
  in_progress: { label: 'In progress', dot: 'bg-violet-400' },
  archived: { label: 'Archived', dot: 'bg-ink-faint' },
};

export default function Projects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative z-[1] py-24 px-6 max-w-[1080px] mx-auto">
      <div className="eyebrow font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-accent">
        Projects
      </div>
      <h2 className="font-display text-[28px] mb-2">Things I&apos;ve shipped</h2>
      <p className="text-ink-dim text-sm mb-9 max-w-[520px]">
        A few things I&apos;ve built end to end — tap any card for the full build story.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => {
          const status = STATUS_MAP[p.status];
          return (
            <Reveal key={p.id} delay={i * 0.05}>
              <TiltCard>
                <GlassCard
                  className="group relative overflow-hidden p-7 cursor-pointer border-white/10 hover:border-blue-500/40 hover:shadow-[0_0_32px_rgba(59,130,246,0.18)] transition-[border-color,box-shadow] duration-300"
                  onClick={() => setActive(p)}
                >
                  {/* ambient corner glow, only visible on hover */}
                  <div className="pointer-events-none absolute -top-20 -right-16 w-48 h-48 rounded-full bg-blue-500/0 group-hover:bg-blue-500/15 blur-3xl transition-colors duration-500" />
                  {/* faint top sheen for glass depth */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                  <div className="relative flex items-center flex-wrap justify-between gap-x-3 gap-y-2 mb-4">
                    <span className="inline-flex items-center rounded-full border border-accent-2/30 bg-accent-2/10 px-2.5 py-1 font-mono text-[10.5px] text-accent-2 tracking-[0.1em] uppercase">
                      {p.tag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-ink-faint shrink-0">
                      <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>
                  </div>

                  <h3 className="relative flex items-center gap-2 text-xl font-display font-medium mb-2.5 text-ink group-hover:text-white transition-colors">
                    {p.title}
                    {p.featured && (
                      <Sparkles size={14} className="text-accent-2 shrink-0" aria-label="Featured project" />
                    )}
                  </h3>
                  <p className="relative text-ink-dim text-[13.5px] leading-relaxed mb-5">{p.summary}</p>

                  <div className="relative flex flex-wrap gap-2 mb-6">
                    {p.tech_stack.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-ink-dim px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 group-hover:border-cyan-400/30 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="relative flex items-center justify-between pt-4 border-t border-white/[0.06]">
                    <span className="font-mono text-xs text-accent inline-flex items-center gap-1.5">
                      Read the build story
                      <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </GlassCard>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}

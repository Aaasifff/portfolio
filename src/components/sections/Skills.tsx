import type { ComponentType } from 'react';
import { Database, Sparkles, Mic, Layers, FileText, Cpu } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import GlassCard from '@/components/ui/GlassCard';
import type { Skill } from '@/lib/types';

// Maps a skill category name to a representative icon. Falls back to a
// generic chip icon for any category the admin adds that isn't recognized —
// purely presentational, doesn't touch what categories/skills exist.
function getCategoryIcon(category: string): ComponentType<{ size?: number; className?: string }> {
  const c = category.toLowerCase();
  if (c.includes('ai') || c.includes('llm') || c.includes('generative')) return Sparkles;
  if (c.includes('speech') || c.includes('nlp')) return Mic;
  if (c.includes('document')) return FileText;
  if (c.includes('framework') || c.includes('tool')) return Layers;
  if (c.includes('data') || c.includes('core')) return Database;
  return Cpu;
}

export default function Skills({ skills }: { skills: Skill[] }) {
  const grouped = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="relative z-[1] py-24 px-6 max-w-[1080px] mx-auto">
      <div className="eyebrow font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-accent">
        Skills
      </div>
      <h2 className="font-display text-[28px] mb-9">What I build with</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {Object.entries(grouped).map(([category, items], i) => {
          const Icon = getCategoryIcon(category);
          return (
            <Reveal key={category} delay={i * 0.04}>
              <GlassCard className="group glass-hover relative overflow-hidden p-5">
                <div className="pointer-events-none absolute -top-14 -right-14 w-36 h-36 rounded-full bg-blue-500/0 group-hover:bg-blue-500/15 blur-3xl transition-colors duration-500" />

                <div className="relative flex items-center gap-2.5 mb-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shrink-0">
                    <Icon size={15} />
                  </span>
                  <h3 className="font-mono text-[13px] tracking-wide text-ink uppercase">{category}</h3>
                </div>

                <div className="relative flex flex-wrap gap-2">
                  {items
                    .sort((a, b) => a.sort_order - b.sort_order)
                    .map((s) => (
                      <span
                        key={s.id}
                        className="text-xs px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-ink-dim hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:-translate-y-0.5 transition-all duration-200"
                      >
                        {s.name}
                      </span>
                    ))}
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

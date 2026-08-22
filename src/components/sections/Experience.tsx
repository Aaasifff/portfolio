import { Briefcase, GraduationCap } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import GlassCard from '@/components/ui/GlassCard';
import { formatDate } from '@/lib/utils';
import type { Experience as ExperienceType, Education } from '@/lib/types';

export default function Experience({
  experience,
  education,
}: {
  experience: ExperienceType[];
  education: Education[];
}) {
  return (
    <section id="experience" className="relative z-[1] py-24 px-6 max-w-[1080px] mx-auto">
      <div className="eyebrow font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-accent">
        Experience &amp; Education
      </div>
      <h2 className="font-display text-[28px] mb-10">Where I&apos;ve been</h2>

      <div className="relative pl-9 flex flex-col gap-6">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/50 via-white/10 to-transparent" />

        {experience.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.05}>
            <div className="relative">
              <span className="absolute -left-9 top-6 w-3.5 h-3.5 rounded-full bg-bg border-2 border-accent shadow-[0_0_0_4px_rgba(59,130,246,0.15)]" />
              <GlassCard className="group relative overflow-hidden p-6">
                <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-blue-500/0 group-hover:bg-blue-500/15 blur-3xl transition-colors duration-500" />
                <div className="relative flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                    <Briefcase size={13} />
                  </span>
                  <span className="font-mono text-[10.5px] text-accent tracking-wide uppercase px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
                    {formatDate(e.start_date)} — {e.is_current ? 'Present' : formatDate(e.end_date)}
                  </span>
                </div>
                <h3 className="relative text-[17px] font-display font-medium mb-1 text-ink group-hover:text-white transition-colors">
                  {e.role}
                </h3>
                <div className="relative text-[13px] text-ink-dim mb-3">{e.organization}</div>
                <p className="relative text-[13.5px] text-ink-dim leading-relaxed max-w-[600px]">{e.description}</p>
              </GlassCard>
            </div>
          </Reveal>
        ))}

        {education.map((ed, i) => (
          <Reveal key={ed.id} delay={(experience.length + i) * 0.05}>
            <div className="relative">
              <span className="absolute -left-9 top-6 w-3.5 h-3.5 rounded-full bg-bg border-2 border-accent-2 shadow-[0_0_0_4px_rgba(139,92,246,0.15)]" />
              <GlassCard className="group relative overflow-hidden p-6">
                <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-violet-500/0 group-hover:bg-violet-500/15 blur-3xl transition-colors duration-500" />
                <div className="relative flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-accent-2/10 border border-accent-2/20 text-accent-2 shrink-0">
                    <GraduationCap size={13} />
                  </span>
                  <span className="font-mono text-[10.5px] text-accent-2 tracking-wide uppercase px-2.5 py-1 rounded-full bg-accent-2/10 border border-accent-2/20">
                    {formatDate(ed.start_date)} — {formatDate(ed.end_date)}
                  </span>
                </div>
                <h3 className="relative text-[17px] font-display font-medium mb-1 text-ink group-hover:text-white transition-colors">
                  {ed.degree}
                </h3>
                <div className="relative text-[13px] text-ink-dim mb-3">{ed.institution}</div>
                <p className="relative text-[13.5px] text-ink-dim leading-relaxed max-w-[600px]">{ed.description}</p>
              </GlassCard>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

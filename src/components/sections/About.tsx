import Reveal from '@/components/effects/Reveal';
import GlassCard from '@/components/ui/GlassCard';
import type { Profile } from '@/lib/types';

export default function About({ profile }: { profile: Profile | null }) {
  const facts = [
    { k: 'Education', v: profile?.education_summary },
    { k: 'Based in', v: profile?.location },
    { k: 'Focus', v: profile?.focus_area },
    { k: 'Open to', v: profile?.open_to },
  ];

  return (
    <section id="about" className="relative z-[1] py-24 px-6 max-w-[1080px] mx-auto">
      <div className="eyebrow font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-accent">
        About
      </div>
      <div className="grid md:grid-cols-[1.1fr_.9fr] gap-12">
        <div className="text-ink-dim leading-[1.8] text-[15px] space-y-4">
          <p>{profile?.about_p1}</p>
          <p>{profile?.about_p2}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {facts.map((f, i) => (
            <Reveal key={f.k} delay={i * 0.05}>
              <GlassCard className="p-5">
                <div className="font-mono text-[10.5px] tracking-[0.15em] text-accent uppercase mb-2">{f.k}</div>
                <div className="text-sm whitespace-pre-line leading-snug">{f.v}</div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

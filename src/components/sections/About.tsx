import Section from '@/components/layout/Section';
import type { Profile } from '@/lib/types';

export default function About({ profile }: { profile: Profile | null }) {
  const facts = [
    { k: 'Focus', v: profile?.focus_area },
    { k: 'Open to', v: profile?.open_to },
  ].filter((f) => f.v);

  return (
    <Section id="about" title="About">
      <div className="max-w-[65ch] space-y-4 leading-relaxed text-ink-dim">
        {profile?.about_p1 && <p>{profile.about_p1}</p>}
        {profile?.about_p2 && <p>{profile.about_p2}</p>}
      </div>
      <dl className="mt-6 space-y-2 text-sm">
        {facts.map((f) => (
          <div key={f.k} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-6">
            <dt className="text-ink-faint">{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

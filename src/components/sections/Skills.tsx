import Section from '@/components/layout/Section';
import type { Skill } from '@/lib/types';

export default function Skills({ skills }: { skills: Skill[] }) {
  if (!skills.length) return null;
  const grouped = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-4">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="grid gap-2 sm:grid-cols-[180px_1fr] sm:gap-6">
            <dt className="text-sm text-ink-faint sm:pt-1">{category}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {items
                .sort((a, b) => a.sort_order - b.sort_order)
                .map((s) => (
                  <span key={s.id} className="chip">
                    {s.name}
                  </span>
                ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

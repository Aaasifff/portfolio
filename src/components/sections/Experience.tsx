import Section from '@/components/layout/Section';
import { formatDate } from '@/lib/utils';
import type { Experience as ExperienceType, Education } from '@/lib/types';

function Entry({ title, place, dates, description }: { title: string; place: string; dates: string; description: string }) {
  return (
    <li className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-6">
      <p className="text-sm text-ink-faint">{dates}</p>
      <div>
        <h4 className="font-medium">{title}</h4>
        <p className="text-sm text-ink-dim">{place}</p>
        {description && <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-ink-dim">{description}</p>}
      </div>
    </li>
  );
}

export default function Experience({ experience, education }: { experience: ExperienceType[]; education: Education[] }) {
  // Newest first, whatever order the rows were added in.
  const jobs = [...experience].sort((a, b) => b.start_date.localeCompare(a.start_date));

  return (
    <Section id="experience" title="Experience & education">
      <h3 className="eyebrow">Experience</h3>
      <ul className="space-y-6">
        {jobs.map((e) => (
          <Entry
            key={e.id}
            title={e.role}
            place={e.organization}
            dates={`${formatDate(e.start_date)} – ${e.is_current ? 'Present' : formatDate(e.end_date)}`}
            description={e.description}
          />
        ))}
      </ul>
      <h3 className="eyebrow mt-10">Education</h3>
      <ul className="space-y-6">
        {education.map((ed) => (
          <Entry
            key={ed.id}
            title={ed.degree}
            place={ed.institution}
            dates={`${formatDate(ed.start_date)} – ${formatDate(ed.end_date)}`}
            description={ed.description}
          />
        ))}
      </ul>
    </Section>
  );
}

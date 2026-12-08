import Section from '@/components/layout/Section';
import { formatDate, normalizeUrl } from '@/lib/utils';
import type { Certification } from '@/lib/types';

export default function Certifications({ certifications }: { certifications: Certification[] }) {
  if (!certifications.length) return null;

  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {certifications.map((c) => {
          const url = normalizeUrl(c.credential_url);
          return (
            <li key={c.id} className="card p-5">
              <h3 className="font-medium">{c.title}</h3>
              <p className="text-sm text-ink-dim">{c.issuer}</p>
              {c.issue_date && <p className="mt-1 text-xs text-ink-faint">{formatDate(c.issue_date)}</p>}
              {url && (
                <a href={url} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block text-sm">
                  View credential<span className="sr-only"> for {c.title}</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import Section from '@/components/layout/Section';
import ProjectLinks from './ProjectLinks';
import StatusBadge from './StatusBadge';
import type { Project } from '@/lib/types';

export default function Projects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;

  return (
    <Section id="projects" title="Projects">
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => (
          <li key={p.id} className="card card-link relative flex flex-col overflow-hidden">
            {p.image_url && (
              <div className="relative aspect-video border-b border-white/10">
                <Image
                  src={p.image_url}
                  alt={`Screenshot of ${p.title}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg">
                  {/* The stretched link makes the whole card clickable and keyboard reachable. */}
                  <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">
                    {p.title}
                  </Link>
                </h3>
                <StatusBadge status={p.status} />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-dim">{p.problem || p.summary}</p>
              <ul aria-label="Tech used" className="mt-4 flex flex-wrap gap-1.5">
                {p.tech_stack.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center gap-4 pt-4 text-sm">
                <span aria-hidden="true" className="text-ink-faint">
                  Details →
                </span>
                <ProjectLinks project={p} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

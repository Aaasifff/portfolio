import { normalizeUrl } from '@/lib/utils';
import type { Project } from '@/lib/types';

export default function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: 'GitHub', href: normalizeUrl(project.github_url) },
    { label: 'Live demo', href: normalizeUrl(project.live_url) },
  ].filter((l) => l.href);

  return links.map((l) => (
    <a
      key={l.label}
      href={l.href}
      target="_blank"
      rel="noopener noreferrer"
      className="link relative z-10 inline-block py-1"
    >
      {l.label}
      <span className="sr-only"> for {project.title}</span>
    </a>
  ));
}

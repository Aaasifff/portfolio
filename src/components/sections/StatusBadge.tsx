import type { Project } from '@/lib/types';

/** Only unfinished or retired work is labelled; "Live demo" speaks for itself. */
export default function StatusBadge({ status }: { status: Project['status'] }) {
  if (status === 'shipped') return null;
  const inProgress = status === 'in_progress';
  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${
        inProgress ? 'border-amber-400/40 text-amber-300' : 'border-white/20 text-ink-faint'
      }`}
    >
      {inProgress ? 'In progress' : 'Archived'}
    </span>
  );
}

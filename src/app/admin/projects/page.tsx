import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import DeleteButton from '@/components/admin/DeleteButton';
import { deleteProject } from './actions';

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase.from('projects').select('*').order('sort_order');

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl mb-1">Projects</h1>
          <p className="text-ink-dim text-sm">Shown on the homepage, ordered by sort order.</p>
        </div>
        <Link href="/admin/projects/new" className="text-[13px] px-4 py-2 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition">
          + Add project
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {(projects || []).map((p) => (
          <div key={p.id} className="glass p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium">{p.title}</div>
              <div className="text-ink-faint text-xs font-mono mt-0.5">{p.status} · order {p.sort_order}</div>
            </div>
            <div className="flex items-center gap-4">
              <Link href={`/admin/projects/${p.id}`} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-dim hover:text-accent hover:border-accent/40 transition">
                Edit
              </Link>
              <DeleteButton action={deleteProject.bind(null, p.id)} confirmText={`Delete "${p.title}"?`} />
            </div>
          </div>
        ))}
        {!projects?.length && <p className="text-ink-faint text-sm">No projects yet — add your first one.</p>}
      </div>
    </div>
  );
}

import { createClient } from '@/lib/supabase/server';
import { addExperience, updateExperience, deleteExperience } from './actions';
import ExperienceRow from './ExperienceRow';
import ActionForm from '@/components/admin/ActionForm';

export default async function AdminExperiencePage() {
  const supabase = await createClient();
  const { data: items } = await supabase.from('experience').select('*').order('sort_order');

  return (
    <div>
      <h1 className="font-display text-2xl mb-1">Experience</h1>
      <p className="text-ink-dim text-sm mb-8">Shown on the timeline, above education.</p>

      <ActionForm action={addExperience} className="glass p-4 flex flex-col gap-3 mb-8">
        <div className="grid grid-cols-2 gap-3">
          <input name="role" required placeholder="Role" />
          <input name="organization" required placeholder="Organization" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input name="start_date" type="date" required />
          <input name="end_date" type="date" />
        </div>
        <label className="flex items-center gap-2 text-[12.5px] text-ink-dim">
          <input type="checkbox" name="is_current" className="w-auto" /> Current role
        </label>
        <textarea name="description" rows={3} placeholder="What you did" />
        <input name="sort_order" type="number" defaultValue={0} className="!w-20" />
        <button type="submit" className="self-start text-[13px] px-4 py-2.5 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition">
          + Add experience
        </button>
      </ActionForm>

      <div className="flex flex-col gap-3">
        {(items || []).map((i) => (
          <ExperienceRow key={i.id} item={i} onUpdate={updateExperience} onDelete={deleteExperience} />
        ))}
        {!items?.length && <p className="text-ink-faint text-sm">No experience entries yet.</p>}
      </div>
    </div>
  );
}

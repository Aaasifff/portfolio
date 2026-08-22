import { createClient } from '@/lib/supabase/server';
import { addEducation, updateEducation, deleteEducation } from './actions';
import EducationRow from './EducationRow';
import ActionForm from '@/components/admin/ActionForm';

export default async function AdminEducationPage() {
  const supabase = await createClient();
  const { data: items } = await supabase.from('education').select('*').order('sort_order');

  return (
    <div>
      <h1 className="font-display text-2xl mb-1">Education</h1>
      <p className="text-ink-dim text-sm mb-8">Shown on the timeline, below experience.</p>

      <ActionForm action={addEducation} className="glass p-4 flex flex-col gap-3 mb-8">
        <div className="grid grid-cols-2 gap-3">
          <input name="degree" required placeholder="Degree" />
          <input name="institution" required placeholder="Institution" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input name="start_date" type="date" />
          <input name="end_date" type="date" />
        </div>
        <textarea name="description" rows={3} placeholder="Description" />
        <input name="sort_order" type="number" defaultValue={0} className="!w-20" />
        <button type="submit" className="self-start text-[13px] px-4 py-2.5 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition">
          + Add education
        </button>
      </ActionForm>

      <div className="flex flex-col gap-3">
        {(items || []).map((i) => (
          <EducationRow key={i.id} item={i} onUpdate={updateEducation} onDelete={deleteEducation} />
        ))}
        {!items?.length && <p className="text-ink-faint text-sm">No education entries yet.</p>}
      </div>
    </div>
  );
}

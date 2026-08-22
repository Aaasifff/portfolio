import { createClient } from '@/lib/supabase/server';
import { addSkill, updateSkill, deleteSkill } from './actions';
import SkillRow from './SkillRow';
import ActionForm from '@/components/admin/ActionForm';

export default async function AdminSkillsPage() {
  const supabase = await createClient();
  const { data: skills } = await supabase.from('skills').select('*').order('category').order('sort_order');

  return (
    <div>
      <h1 className="font-display text-2xl mb-1">Skills</h1>
      <p className="text-ink-dim text-sm mb-8">Grouped by category on the homepage.</p>

      <ActionForm action={addSkill} className="glass p-4 flex items-end gap-3 flex-wrap mb-8">
        <div>
          <label className="font-mono text-[10px] text-ink-faint uppercase block mb-1">Category</label>
          <input name="category" required className="!w-40" placeholder="Generative AI & LLMs" />
        </div>
        <div>
          <label className="font-mono text-[10px] text-ink-faint uppercase block mb-1">Skill name</label>
          <input name="name" required className="!w-40" placeholder="RAG" />
        </div>
        <div>
          <label className="font-mono text-[10px] text-ink-faint uppercase block mb-1">Order</label>
          <input name="sort_order" type="number" defaultValue={0} className="!w-16" />
        </div>
        <button type="submit" className="text-[13px] px-4 py-2.5 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition">
          + Add skill
        </button>
      </ActionForm>

      <div className="flex flex-col gap-2">
        {(skills || []).map((s) => (
          <SkillRow key={s.id} skill={s} onUpdate={updateSkill} onDelete={deleteSkill} />
        ))}
        {!skills?.length && <p className="text-ink-faint text-sm">No skills yet.</p>}
      </div>
    </div>
  );
}

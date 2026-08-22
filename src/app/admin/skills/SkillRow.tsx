'use client';

import { useState } from 'react';
import DeleteButton from '@/components/admin/DeleteButton';
import type { Skill } from '@/lib/types';

export default function SkillRow({
  skill,
  onUpdate,
  onDelete,
}: {
  skill: Skill;
  onUpdate: (id: string, formData: FormData) => Promise<{ error?: string } | void>;
  onDelete: (id: string) => Promise<{ error?: string } | void>;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <form
        action={async (fd) => {
          const result = await onUpdate(skill.id, fd);
          if (result?.error) alert(result.error);
          else setEditing(false);
        }}
        className="glass p-3 flex items-center gap-2 flex-wrap"
      >
        <input name="category" defaultValue={skill.category} className="!w-36" />
        <input name="name" defaultValue={skill.name} className="!w-40" />
        <input name="sort_order" type="number" defaultValue={skill.sort_order} className="!w-16" />
        <button type="submit" className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-accent hover:border-accent/40 transition">Save</button>
        <button type="button" onClick={() => setEditing(false)} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-faint hover:text-ink transition">Cancel</button>
      </form>
    );
  }

  return (
    <div className="glass p-3 flex items-center justify-between gap-4">
      <div className="text-[13.5px]">
        <span className="text-ink-faint font-mono text-[11px] mr-2">{skill.category}</span>
        {skill.name}
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setEditing(true)} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-dim hover:text-accent hover:border-accent/40 transition">Edit</button>
        <DeleteButton action={onDelete.bind(null, skill.id)} confirmText={`Delete "${skill.name}"?`} />
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import DeleteButton from '@/components/admin/DeleteButton';
import type { Education } from '@/lib/types';

export default function EducationRow({
  item,
  onUpdate,
  onDelete,
}: {
  item: Education;
  onUpdate: (id: string, formData: FormData) => Promise<{ error?: string } | void>;
  onDelete: (id: string) => Promise<{ error?: string } | void>;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <form
        action={async (fd) => {
          const result = await onUpdate(item.id, fd);
          if (result?.error) alert(result.error);
          else setEditing(false);
        }}
        className="glass p-4 flex flex-col gap-3"
      >
        <div className="grid grid-cols-2 gap-3">
          <input name="degree" defaultValue={item.degree} placeholder="Degree" />
          <input name="institution" defaultValue={item.institution} placeholder="Institution" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input name="start_date" type="date" defaultValue={item.start_date || ''} />
          <input name="end_date" type="date" defaultValue={item.end_date || ''} />
        </div>
        <textarea name="description" defaultValue={item.description} rows={3} />
        <input name="sort_order" type="number" defaultValue={item.sort_order} className="!w-20" />
        <div className="flex gap-3">
          <button type="submit" className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-accent hover:border-accent/40 transition">Save</button>
          <button type="button" onClick={() => setEditing(false)} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-faint hover:text-ink transition">Cancel</button>
        </div>
      </form>
    );
  }

  return (
    <div className="glass p-4 flex items-center justify-between gap-4">
      <div>
        <div className="text-[13.5px] font-medium">{item.degree}</div>
        <div className="text-ink-faint text-xs font-mono mt-0.5">{item.institution} · {item.start_date} — {item.end_date}</div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setEditing(true)} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-dim hover:text-accent hover:border-accent/40 transition">Edit</button>
        <DeleteButton action={onDelete.bind(null, item.id)} confirmText={`Delete "${item.degree}"?`} />
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import DeleteButton from '@/components/admin/DeleteButton';
import ImageUploader from '@/components/admin/ImageUploader';
import type { Certification } from '@/lib/types';

export default function CertificationRow({
  item,
  onUpdate,
  onDelete,
}: {
  item: Certification;
  onUpdate: (id: string, formData: FormData) => Promise<{ error?: string } | void>;
  onDelete: (id: string) => Promise<{ error?: string } | void>;
}) {
  const [editing, setEditing] = useState(false);
  const [imageUrl, setImageUrl] = useState(item.image_url || '');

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
        <input type="hidden" name="image_url" value={imageUrl} />
        <div className="grid grid-cols-2 gap-3">
          <input name="title" defaultValue={item.title} placeholder="Title" />
          <input name="issuer" defaultValue={item.issuer} placeholder="Issuer" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input name="issue_date" type="date" defaultValue={item.issue_date || ''} />
          <input name="credential_url" defaultValue={item.credential_url || ''} placeholder="Credential URL" />
        </div>
        <ImageUploader label="Badge / certificate image" folder="certifications" currentUrl={imageUrl} onUploaded={setImageUrl} />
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
        <div className="text-[13.5px] font-medium">{item.title}</div>
        <div className="text-ink-faint text-xs font-mono mt-0.5">{item.issuer} · {item.issue_date}</div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setEditing(true)} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-dim hover:text-accent hover:border-accent/40 transition">Edit</button>
        <DeleteButton action={onDelete.bind(null, item.id)} confirmText={`Delete "${item.title}"?`} />
      </div>
    </div>
  );
}

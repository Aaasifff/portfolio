'use client';

import { useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

/**
 * Uploads a file straight to the Supabase "media" storage bucket and
 * calls onUploaded with the resulting public URL. No server round-trip
 * needed — the browser client carries the admin's auth session, and the
 * bucket's storage policies (see supabase/schema.sql) only allow writes
 * from authenticated users.
 */
export default function ImageUploader({
  label,
  folder,
  currentUrl,
  onUploaded,
  accept = 'image/*',
}: {
  label: string;
  folder: string;
  currentUrl?: string | null;
  onUploaded: (url: string) => void;
  accept?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentUrl || '');
  const inputRef = useRef<HTMLInputElement>(null);

  // `accept` on the <input> is a UI hint only — it doesn't stop a
  // mismatched or oversized file from being selected via drag-and-drop or
  // a different picker. The real backstop is the Supabase bucket's own
  // file_size_limit/allowed_mime_types (see supabase/schema.sql); this is
  // just a fast, friendly check before spending an upload round-trip.
  const MAX_BYTES = 5 * 1024 * 1024; // 5MB, matches the bucket limit

  const handleFile = async (file: File) => {
    if (file.size > MAX_BYTES) {
      alert('That file is too large — please choose one under 5MB.');
      return;
    }
    if (accept.includes('image') && !accept.includes('pdf') && !file.type.startsWith('image/')) {
      alert('Please choose an image file.');
      return;
    }
    if (accept.includes('pdf') && !accept.includes('image') && file.type !== 'application/pdf') {
      alert('Please choose a PDF file.');
      return;
    }

    setUploading(true);
    const supabase = createClient();
    const path = `${folder}/${Date.now()}-${file.name.replace(/\s+/g, '-')}`;

    const { error } = await supabase.storage.from('media').upload(path, file, { upsert: true });
    if (error) {
      alert(`Upload failed: ${error.message}`);
      setUploading(false);
      return;
    }
    const { data } = supabase.storage.from('media').getPublicUrl(path);
    setPreview(data.publicUrl);
    onUploaded(data.publicUrl);
    setUploading(false);
  };

  return (
    <div>
      <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">{label}</label>
      <div className="flex items-center gap-3">
        {preview && accept.includes('image') && !accept.includes('pdf') && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="" className="w-14 h-14 rounded-lg object-cover border border-white/10" />
        )}
        {preview && accept.includes('pdf') && (
          <a href={preview} target="_blank" rel="noopener noreferrer" className="text-[11px] text-accent underline">
            View current file
          </a>
        )}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="text-[12.5px] px-4 py-2 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition disabled:opacity-50"
        >
          {uploading ? 'Uploading…' : preview ? 'Replace image' : 'Upload image'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>
    </div>
  );
}

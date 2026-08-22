'use client';

import { useState } from 'react';
import { saveBlogPost } from './actions';
import ImageUploader from '@/components/admin/ImageUploader';
import type { BlogPost } from '@/lib/types';

export default function BlogForm({ post }: { post?: BlogPost }) {
  const [coverUrl, setCoverUrl] = useState(post?.cover_image_url || '');
  const [error, setError] = useState('');

  return (
    <form
      action={async (fd) => {
        setError('');
        const result = await saveBlogPost(fd);
        if (result?.error) setError(result.error);
      }}
      className="flex flex-col gap-5 max-w-xl"
    >
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="cover_image_url" value={coverUrl} />

      {error && (
        <div className="text-[13px] text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Title</label>
        <input name="title" defaultValue={post?.title} required />
      </div>
      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Slug (leave blank to auto-generate)
        </label>
        <input name="slug" defaultValue={post?.slug} />
      </div>
      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Excerpt</label>
        <textarea name="excerpt" defaultValue={post?.excerpt} rows={2} />
      </div>
      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Content</label>
        <textarea name="content" defaultValue={post?.content} rows={12} />
      </div>
      <ImageUploader label="Cover image" folder="blog" currentUrl={coverUrl} onUploaded={setCoverUrl} />
      <label className="flex items-center gap-2 text-[13px] text-ink-dim">
        <input type="checkbox" name="published" defaultChecked={post?.published} className="w-auto" />
        Published
      </label>
      <button
        type="submit"
        className="self-start rounded-xl px-6 py-3 text-[13.5px] font-medium bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_100%] bg-left hover:bg-right text-white shadow-[0_8px_30px_-8px_rgba(59,130,246,0.5)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300"
      >
        Save post
      </button>
    </form>
  );
}

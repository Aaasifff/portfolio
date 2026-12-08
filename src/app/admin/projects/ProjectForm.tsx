'use client';

import { useState } from 'react';
import { saveProject } from './actions';
import ImageUploader from '@/components/admin/ImageUploader';
import type { Project } from '@/lib/types';

export default function ProjectForm({ project }: { project?: Project }) {
  const [imageUrl, setImageUrl] = useState(project?.image_url || '');
  const [error, setError] = useState('');

  return (
    <form
      action={async (fd) => {
        setError('');
        const result = await saveProject(fd);
        if (result?.error) setError(result.error);
      }}
      className="flex flex-col gap-5 max-w-xl"
    >
      {project && <input type="hidden" name="id" value={project.id} />}
      <input type="hidden" name="image_url" value={imageUrl} />

      {error && (
        <div className="text-[13px] text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Title</label>
        <input name="title" defaultValue={project?.title} required />
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Slug (leave blank to auto-generate from title)
        </label>
        <input name="slug" defaultValue={project?.slug} placeholder="my-project" />
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Tag <span className="normal-case text-ink-faint">(e.g. &quot;Flagship · Offline AI&quot;)</span>
        </label>
        <input name="tag" defaultValue={project?.tag} />
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Short summary <span className="normal-case text-ink-faint">(shows on the card)</span>
        </label>
        <textarea name="summary" defaultValue={project?.summary} rows={2} />
      </div>

      <label className="block">
        <span className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Problem <span className="normal-case">(one line, shows on the card)</span>
        </span>
        <textarea name="problem" defaultValue={project?.problem || ''} rows={2} />
      </label>

      <label className="block">
        <span className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Architecture <span className="normal-case">(one diagram step per line: Name | detail)</span>
        </span>
        <textarea name="architecture" defaultValue={project?.architecture?.join('\n')} rows={4} />
      </label>

      <label className="block">
        <span className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Hard bug solved <span className="normal-case">(leave blank to hide)</span>
        </span>
        <textarea name="hard_bug" defaultValue={project?.hard_bug || ''} rows={3} />
      </label>

      <label className="block">
        <span className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Limits <span className="normal-case">(one per line, leave blank to hide)</span>
        </span>
        <textarea name="limits" defaultValue={project?.limits?.join('\n')} rows={3} />
      </label>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Highlights <span className="normal-case text-ink-faint">(one per line, shown on the project page)</span>
        </label>
        <textarea name="highlights" defaultValue={project?.highlights?.join('\n')} rows={5} />
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Tech stack <span className="normal-case text-ink-faint">(comma separated)</span>
        </label>
        <input name="tech_stack" defaultValue={project?.tech_stack?.join(', ')} placeholder="Python, RAG, Ollama" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Live URL</label>
          <input name="live_url" defaultValue={project?.live_url || ''} placeholder="https://" />
        </div>
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">GitHub URL</label>
          <input name="github_url" defaultValue={project?.github_url || ''} placeholder="https://github.com/…" />
        </div>
      </div>

      <ImageUploader label="Project image" folder="projects" currentUrl={imageUrl} onUploaded={setImageUrl} />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Status</label>
          <select name="status" defaultValue={project?.status || 'shipped'}>
            <option value="shipped">Shipped</option>
            <option value="in_progress">In progress</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Sort order</label>
          <input type="number" name="sort_order" defaultValue={project?.sort_order ?? 0} />
        </div>
      </div>

      <label className="flex items-center gap-2 text-[13px] text-ink-dim">
        <input type="checkbox" name="featured" defaultChecked={project?.featured} className="w-auto" />
        Featured project
      </label>

      <button
        type="submit"
        className="self-start rounded-xl px-6 py-3 text-[13.5px] font-medium bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_100%] bg-left hover:bg-right text-white shadow-[0_8px_30px_-8px_rgba(59,130,246,0.5)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300"
      >
        Save project
      </button>
    </form>
  );
}

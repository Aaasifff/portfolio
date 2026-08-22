'use client';

import { useState } from 'react';
import { saveProfile } from './actions';
import ImageUploader from '@/components/admin/ImageUploader';
import type { Profile } from '@/lib/types';

export default function SettingsForm({ profile }: { profile: Profile | null }) {
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || '');
  const [resumeUrl, setResumeUrl] = useState(profile?.resume_url || '');
  const [saved, setSaved] = useState(false);

  return (
    <form
      action={async (fd) => {
        const result = await saveProfile(fd);
        if (result?.error) {
          alert(result.error);
          return;
        }
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }}
      className="flex flex-col gap-5 max-w-xl"
    >
      {profile?.id && <input type="hidden" name="id" value={profile.id} />}
      <input type="hidden" name="avatar_url" value={avatarUrl} />
      <input type="hidden" name="resume_url" value={resumeUrl} />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Name</label>
          <input name="name" defaultValue={profile?.name} required />
        </div>
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Title</label>
          <input name="title" defaultValue={profile?.title} required />
        </div>
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
          Typing roles <span className="normal-case text-ink-faint">(one per line, cycles in the hero)</span>
        </label>
        <textarea name="roles" defaultValue={profile?.roles?.join('\n')} rows={4} />
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Hero intro</label>
        <textarea name="hero_intro" defaultValue={profile?.hero_intro} rows={3} />
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">About — paragraph 1</label>
        <textarea name="about_p1" defaultValue={profile?.about_p1} rows={3} />
      </div>
      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">About — paragraph 2</label>
        <textarea name="about_p2" defaultValue={profile?.about_p2} rows={3} />
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Education summary</label>
        <textarea name="education_summary" defaultValue={profile?.education_summary} rows={3} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Location</label>
          <input name="location" defaultValue={profile?.location} />
        </div>
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Focus area</label>
          <input name="focus_area" defaultValue={profile?.focus_area} />
        </div>
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Open to</label>
        <input name="open_to" defaultValue={profile?.open_to} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Email</label>
          <input name="email" type="email" defaultValue={profile?.email} />
        </div>
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Phone</label>
          <input name="phone" defaultValue={profile?.phone || ''} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">LinkedIn URL</label>
          <input name="linkedin_url" defaultValue={profile?.linkedin_url || ''} placeholder="https://linkedin.com/in/…" />
        </div>
        <div>
          <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">GitHub URL</label>
          <input name="github_url" defaultValue={profile?.github_url || ''} placeholder="https://github.com/…" />
        </div>
      </div>

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Twitter / X URL</label>
        <input name="twitter_url" defaultValue={profile?.twitter_url || ''} />
      </div>

      <ImageUploader label="Profile photo" folder="profile" currentUrl={avatarUrl} onUploaded={setAvatarUrl} />
      <ImageUploader label="Résumé (PDF)" folder="resume" currentUrl={resumeUrl} onUploaded={setResumeUrl} accept="application/pdf" />

      <div>
        <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">Accent color</label>
        <input name="accent_color" type="color" defaultValue={profile?.accent_color || '#ff8a3d'} className="!w-16 !p-1 h-10" />
      </div>

      <button
        type="submit"
        className="self-start rounded-xl px-6 py-3 text-[13.5px] font-medium bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_100%] bg-left hover:bg-right text-white shadow-[0_8px_30px_-8px_rgba(59,130,246,0.5)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300"
      >
        {saved ? 'Saved ✓' : 'Save changes'}
      </button>
    </form>
  );
}

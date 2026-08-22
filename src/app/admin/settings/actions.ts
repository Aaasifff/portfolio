'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin, friendlyError } from '@/lib/supabase/require-admin';

export async function saveProfile(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get('id') || '');

  const payload = {
    name: String(formData.get('name') || ''),
    title: String(formData.get('title') || ''),
    roles: String(formData.get('roles') || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
    hero_intro: String(formData.get('hero_intro') || ''),
    about_p1: String(formData.get('about_p1') || ''),
    about_p2: String(formData.get('about_p2') || ''),
    education_summary: String(formData.get('education_summary') || ''),
    location: String(formData.get('location') || ''),
    focus_area: String(formData.get('focus_area') || ''),
    open_to: String(formData.get('open_to') || ''),
    email: String(formData.get('email') || ''),
    phone: String(formData.get('phone') || '') || null,
    linkedin_url: String(formData.get('linkedin_url') || '') || null,
    github_url: String(formData.get('github_url') || '') || null,
    twitter_url: String(formData.get('twitter_url') || '') || null,
    avatar_url: String(formData.get('avatar_url') || '') || null,
    resume_url: String(formData.get('resume_url') || '') || null,
    accent_color: String(formData.get('accent_color') || '#ff8a3d'),
    updated_at: new Date().toISOString(),
  };

  const { error } = id
    ? await supabase.from('profile').update(payload).eq('id', id)
    : await supabase.from('profile').insert(payload);

  if (error) return { error: friendlyError(error) };

  revalidatePath('/');
  revalidatePath('/admin/settings');
}

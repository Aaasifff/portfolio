'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin, friendlyError } from '@/lib/supabase/require-admin';
import { slugify } from '@/lib/utils';

const lines = (value: FormDataEntryValue | null) =>
  String(value || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

export async function saveProject(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get('id') || '');
  const title = String(formData.get('title') || '');

  const payload = {
    title,
    slug: slugify(String(formData.get('slug') || title)),
    tag: String(formData.get('tag') || ''),
    summary: String(formData.get('summary') || ''),
    body: String(formData.get('body') || ''),
    problem: String(formData.get('problem') || '').trim(),
    architecture: lines(formData.get('architecture')),
    hard_bug: String(formData.get('hard_bug') || '').trim(),
    limits: lines(formData.get('limits')),
    highlights: String(formData.get('highlights') || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
    tech_stack: String(formData.get('tech_stack') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    live_url: String(formData.get('live_url') || '') || null,
    github_url: String(formData.get('github_url') || '') || null,
    image_url: String(formData.get('image_url') || '') || null,
    status: String(formData.get('status') || 'shipped'),
    featured: formData.get('featured') === 'on',
    sort_order: Number(formData.get('sort_order') || 0),
    updated_at: new Date().toISOString(),
  };

  const { error } = id
    ? await supabase.from('projects').update(payload).eq('id', id)
    : await supabase.from('projects').insert(payload);

  if (error) {
    return { error: friendlyError(error) };
  }

  revalidatePath('/');
  revalidatePath('/projects/[slug]', 'page');
  revalidatePath('/admin/projects');
  redirect('/admin/projects');
}

export async function deleteProject(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/projects/[slug]', 'page');
  revalidatePath('/admin/projects');
}

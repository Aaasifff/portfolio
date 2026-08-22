'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin, friendlyError } from '@/lib/supabase/require-admin';
import { slugify } from '@/lib/utils';

export async function saveBlogPost(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get('id') || '');
  const title = String(formData.get('title') || '');
  const published = formData.get('published') === 'on';

  const payload = {
    title,
    slug: slugify(String(formData.get('slug') || title)),
    excerpt: String(formData.get('excerpt') || ''),
    content: String(formData.get('content') || ''),
    cover_image_url: String(formData.get('cover_image_url') || '') || null,
    published,
    published_at: published ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  };

  const { error } = id
    ? await supabase.from('blog_posts').update(payload).eq('id', id)
    : await supabase.from('blog_posts').insert(payload);

  if (error) {
    return { error: friendlyError(error) };
  }

  revalidatePath('/');
  revalidatePath('/admin/blog');
  redirect('/admin/blog');
}

export async function deleteBlogPost(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('blog_posts').delete().eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/blog');
}

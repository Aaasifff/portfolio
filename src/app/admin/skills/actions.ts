'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin, friendlyError } from '@/lib/supabase/require-admin';

export async function addSkill(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('skills').insert({
    category: String(formData.get('category') || ''),
    name: String(formData.get('name') || ''),
    sort_order: Number(formData.get('sort_order') || 0),
  });
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/skills');
}

export async function updateSkill(id: string, formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from('skills')
    .update({
      category: String(formData.get('category') || ''),
      name: String(formData.get('name') || ''),
      sort_order: Number(formData.get('sort_order') || 0),
    })
    .eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/skills');
}

export async function deleteSkill(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('skills').delete().eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/skills');
}

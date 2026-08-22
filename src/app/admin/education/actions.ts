'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin, friendlyError } from '@/lib/supabase/require-admin';

function payloadFrom(formData: FormData) {
  return {
    degree: String(formData.get('degree') || ''),
    institution: String(formData.get('institution') || ''),
    start_date: String(formData.get('start_date') || '') || null,
    end_date: String(formData.get('end_date') || '') || null,
    description: String(formData.get('description') || ''),
    sort_order: Number(formData.get('sort_order') || 0),
  };
}

export async function addEducation(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('education').insert(payloadFrom(formData));
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/education');
}

export async function updateEducation(id: string, formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('education').update(payloadFrom(formData)).eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/education');
}

export async function deleteEducation(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('education').delete().eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/education');
}

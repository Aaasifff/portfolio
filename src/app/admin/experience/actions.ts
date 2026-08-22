'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin, friendlyError } from '@/lib/supabase/require-admin';

function payloadFrom(formData: FormData) {
  return {
    role: String(formData.get('role') || ''),
    organization: String(formData.get('organization') || ''),
    start_date: String(formData.get('start_date') || ''),
    end_date: String(formData.get('end_date') || '') || null,
    is_current: formData.get('is_current') === 'on',
    description: String(formData.get('description') || ''),
    sort_order: Number(formData.get('sort_order') || 0),
  };
}

export async function addExperience(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('experience').insert(payloadFrom(formData));
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/experience');
}

export async function updateExperience(id: string, formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('experience').update(payloadFrom(formData)).eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/experience');
}

export async function deleteExperience(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('experience').delete().eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/experience');
}

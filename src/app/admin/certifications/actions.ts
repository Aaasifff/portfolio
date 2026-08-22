'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin, friendlyError } from '@/lib/supabase/require-admin';

function payloadFrom(formData: FormData) {
  return {
    title: String(formData.get('title') || ''),
    issuer: String(formData.get('issuer') || ''),
    issue_date: String(formData.get('issue_date') || '') || null,
    credential_url: String(formData.get('credential_url') || '') || null,
    image_url: String(formData.get('image_url') || '') || null,
    sort_order: Number(formData.get('sort_order') || 0),
  };
}

export async function addCertification(formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('certifications').insert(payloadFrom(formData));
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/certifications');
}

export async function updateCertification(id: string, formData: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('certifications').update(payloadFrom(formData)).eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/certifications');
}

export async function deleteCertification(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from('certifications').delete().eq('id', id);
  if (error) return { error: friendlyError(error) };
  revalidatePath('/');
  revalidatePath('/admin/certifications');
}

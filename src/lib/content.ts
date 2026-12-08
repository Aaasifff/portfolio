import { cache } from 'react';
import { createPublicClient } from '@/lib/supabase/public';
import { normalizeUrl } from '@/lib/utils';
import type { Profile, Project } from '@/lib/types';

export const DEFAULT_NAME = 'Asif Haneefa';
export const DEFAULT_TITLE = 'Junior AI & Python Developer';
export const DEFAULT_LOCATION = 'Dubai, UAE';
export const HOMETOWN = 'Kerala, India';

/**
 * Throws on a failed query. During revalidation Next then keeps serving the
 * last good page instead of caching an empty one.
 */
export function unwrap<T>({ data, error }: { data: T; error: { message: string } | null }): T {
  if (error) throw new Error(`Could not load site content: ${error.message}`);
  return data;
}

export const getProfile = cache(async (): Promise<Profile | null> => {
  return unwrap(await createPublicClient().from('profile').select('*').maybeSingle());
});

export const getProjects = cache(async (): Promise<Project[]> => {
  return unwrap(await createPublicClient().from('projects').select('*').order('sort_order')) || [];
});

/**
 * Uploaded résumé from the admin, otherwise the PDF shipped with the site.
 * By default it opens in the browser's PDF viewer; pass download to save it.
 */
export function resumeLink(profile: Profile | null, { download = false } = {}): string {
  const uploaded = normalizeUrl(profile?.resume_url);
  if (!uploaded || !URL.canParse(uploaded)) return '/resume.pdf';

  const url = new URL(uploaded);
  // Supabase storage downloads (rather than previews) with ?download=
  if (download && url.hostname.endsWith('.supabase.co')) url.searchParams.set('download', 'Asif_Haneefa_CV.pdf');
  return url.toString();
}

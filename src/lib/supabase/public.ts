import { createClient } from '@supabase/supabase-js';

/**
 * Cookie-free client for public pages. Reading cookies would force every visit
 * to render on the server; without them pages are cached and revalidated.
 */
export function createPublicClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

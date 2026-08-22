import { createClient } from '@/lib/supabase/server';

/**
 * Every admin server action should call this first, instead of
 * `createClient()` directly.
 *
 * Middleware already blocks unauthenticated *page loads* of /admin/**, and
 * RLS (see supabase/schema.sql) already blocks writes from anyone not in
 * the `admins` table — but a Server Action is its own endpoint, and it's
 * cheap insurance to not rely on exactly one of those two layers holding
 * perfectly. This makes the check explicit, in code, right where the
 * mutation happens.
 */
export async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Unauthorized: you must be signed in to do this.');
  }

  return supabase;
}

/**
 * Turns a raw Postgres/Supabase error into a message safe to show in the
 * admin UI — never echoes the driver's raw text, which can include table
 * or constraint names verbatim.
 */
export function friendlyError(error: { message: string; code?: string }): string {
  if (error.code === '23505' || error.message.toLowerCase().includes('duplicate')) {
    return 'That slug is already in use — try a different one.';
  }
  if (error.code === '42501') {
    return "You don't have permission to make this change.";
  }
  if (error.code === '23502') {
    return 'Please fill in all required fields.';
  }
  return 'Something went wrong saving this. Please try again.';
}

import { createClient } from '@/lib/supabase/server';
import SettingsForm from './SettingsForm';

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: profile } = await supabase.from('profile').select('*').single();

  return (
    <div>
      <h1 className="font-display text-2xl mb-1">Profile &amp; settings</h1>
      <p className="text-ink-dim text-sm mb-8">
        Powers the hero, about, contact section, and site-wide accent color.
      </p>
      <SettingsForm profile={profile} />
    </div>
  );
}

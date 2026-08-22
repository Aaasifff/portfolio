import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { signOut } from './actions';

const nav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/skills', label: 'Skills' },
  { href: '/admin/experience', label: 'Experience' },
  { href: '/admin/education', label: 'Education' },
  { href: '/admin/certifications', label: 'Certifications' },
  { href: '/admin/blog', label: 'Blog' },
  { href: '/admin/settings', label: 'Profile & Settings' },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Login page renders without the shell (middleware already gates everything else).
  if (!user) return <>{children}</>;

  return (
    <div className="min-h-screen bg-bg flex">
      <aside className="w-64 shrink-0 border-r border-white/10 p-6 hidden md:flex md:flex-col justify-between">
        <div>
          <div className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-8">Admin</div>
          <nav className="flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-[13.5px] text-ink-dim hover:text-ink hover:bg-white/5 rounded-lg px-3 py-2 transition"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <Link href="/" className="text-[12px] text-ink-faint hover:text-accent block mb-3">
            ← View live site
          </Link>
          <form action={signOut}>
            <button className="px-2.5 py-1.5 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-faint hover:text-red-400 hover:border-red-400/40 transition">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-10 max-w-4xl">{children}</main>
    </div>
  );
}

import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [{ count: projects }, { count: skills }, { count: posts }, { count: certs }] = await Promise.all([
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('skills').select('*', { count: 'exact', head: true }),
    supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
    supabase.from('certifications').select('*', { count: 'exact', head: true }),
  ]);

  const cards = [
    { label: 'Projects', count: projects ?? 0, href: '/admin/projects' },
    { label: 'Skills', count: skills ?? 0, href: '/admin/skills' },
    { label: 'Blog posts', count: posts ?? 0, href: '/admin/blog' },
    { label: 'Certifications', count: certs ?? 0, href: '/admin/certifications' },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl mb-1">Welcome back</h1>
      <p className="text-ink-dim text-sm mb-8">Manage everything on your portfolio from here — no code required.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="glass p-6 hover:border-accent/40 transition-colors">
            <div className="text-3xl font-display mb-1">{c.count}</div>
            <div className="text-ink-dim text-sm">{c.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

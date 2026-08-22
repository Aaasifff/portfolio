import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import DeleteButton from '@/components/admin/DeleteButton';
import { deleteBlogPost } from './actions';

export default async function AdminBlogPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl mb-1">Blog</h1>
          <p className="text-ink-dim text-sm">Draft posts stay hidden until you check &quot;Published&quot;.</p>
        </div>
        <Link href="/admin/blog/new" className="text-[13px] px-4 py-2 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition">
          + New post
        </Link>
      </div>
      <div className="flex flex-col gap-3">
        {(posts || []).map((p) => (
          <div key={p.id} className="glass p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium">{p.title}</div>
              <div className="text-ink-faint text-xs font-mono mt-0.5">{p.published ? 'Published' : 'Draft'}</div>
            </div>
            <div className="flex items-center gap-4">
              <Link href={`/admin/blog/${p.id}`} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-dim hover:text-accent hover:border-accent/40 transition">
                Edit
              </Link>
              <DeleteButton action={deleteBlogPost.bind(null, p.id)} confirmText={`Delete "${p.title}"?`} />
            </div>
          </div>
        ))}
        {!posts?.length && <p className="text-ink-faint text-sm">No posts yet.</p>}
      </div>
    </div>
  );
}

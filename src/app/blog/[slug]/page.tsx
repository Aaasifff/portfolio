import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { createPublicClient } from '@/lib/supabase/public';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const revalidate = 60;

async function getPost(slug: string) {
  const supabase = createPublicClient();
  const { data } = await supabase.from('blog_posts').select('*').eq('slug', slug).eq('published', true).single();
  return data;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: post.cover_image_url ? [post.cover_image_url] : [] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main id="main">
      <article className="py-10 sm:py-16 px-5 max-w-[720px] mx-auto">
        <Link href="/#blog" className="font-mono text-xs text-accent hover:underline">
          ← Back
        </Link>
        <h1 className="font-display text-4xl mt-6 mb-4">{post.title}</h1>
        <div className="font-mono text-xs text-ink-faint uppercase tracking-wide mb-10">
          {post.published_at && new Date(post.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
        <div className="prose prose-invert prose-p:text-ink-dim prose-p:leading-[1.8] max-w-none whitespace-pre-wrap text-[15px] text-ink-dim leading-[1.8]">
          {post.content}
        </div>
      </article>
      </main>
      <Footer />
    </>
  );
}

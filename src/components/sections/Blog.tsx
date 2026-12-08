import Link from 'next/link';
import Section from '@/components/layout/Section';
import type { BlogPost } from '@/lib/types';

export default function Blog({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;

  return (
    <Section id="blog" title="Writing">
      <ul className="grid md:grid-cols-2 gap-5">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.slug}`} className="card card-link block h-full p-5">
              <h3 className="font-display text-lg">{post.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-dim">{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

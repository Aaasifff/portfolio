import Link from 'next/link';
import Reveal from '@/components/effects/Reveal';
import GlassCard from '@/components/ui/GlassCard';
import type { BlogPost } from '@/lib/types';

export default function Blog({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;

  return (
    <section id="blog" className="relative z-[1] py-24 px-6 max-w-[1080px] mx-auto">
      <div className="eyebrow font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-accent">
        Writing
      </div>
      <h2 className="font-display text-[28px] mb-9">Notes &amp; write-ups</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {posts.map((post, i) => (
          <Reveal key={post.id} delay={i * 0.05}>
            <Link href={`/blog/${post.slug}`}>
              <GlassCard className="glass-hover p-6 h-full">
                <h3 className="text-lg font-display mb-2">{post.title}</h3>
                <p className="text-ink-dim text-[13.5px] leading-relaxed">{post.excerpt}</p>
              </GlassCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

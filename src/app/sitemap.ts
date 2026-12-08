import type { MetadataRoute } from 'next';
import { createPublicClient } from '@/lib/supabase/public';
import { getProjects } from '@/lib/content';
import { getSiteUrl } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [projects, { data: posts }] = await Promise.all([
    getProjects(),
    createPublicClient().from('blog_posts').select('slug, updated_at').eq('published', true),
  ]);

  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, lastModified: p.updated_at })),
    ...(posts || []).map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.updated_at })),
  ];
}

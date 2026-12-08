/**
 * Public site URL for metadata, sitemap and social tags. A localhost value left
 * in the hosting settings is ignored in production, so links never point there.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');
  const isLocal = !configured || /\/\/(localhost|127\.0\.0\.1)/.test(configured);
  if (configured && !isLocal) return configured;

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return configured || 'http://localhost:3000';
}

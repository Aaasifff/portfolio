import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono, Inter } from 'next/font/google';
import { createClient } from '@/lib/supabase/server';
// TypeScript may complain about side-effect CSS imports in some setups.
// @ts-ignore
import './globals.css';
import CustomCursor from '@/components/effects/CustomCursor';
import ParticleField from '@/components/effects/ParticleField';
import SignalProgress from '@/components/effects/SignalProgress';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.com';

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient();
  const { data: profile } = await supabase.from('profile').select('*').single();

  const name = profile?.name || 'Asif';
  const title = profile?.title || 'AI & Generative AI Engineer';
  const description =
    profile?.hero_intro ||
    'Portfolio of an AI & Generative AI Engineer building offline-capable LLM, RAG, and speech tooling.';

  return {
    metadataBase: new URL(siteUrl),
    title: `${name} — ${title}`,
    description,
    keywords: ['AI Engineer', 'Generative AI', 'RAG', 'LLM', 'Python Developer', 'Machine Learning', name],
    authors: [{ name }],
    openGraph: {
      title: `${name} — ${title}`,
      description,
      url: siteUrl,
      siteName: `${name} Portfolio`,
      images: profile?.avatar_url ? [{ url: profile.avatar_url }] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${name} — ${title}`,
      description,
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning on <html>/<body> only: some browser
    // extensions (password managers, ad blockers, etc.) inject their own
    // attributes into these two tags before React hydrates — e.g. the
    // `data-qb-installed` attribute some extensions add. That produces a
    // harmless "server/client attribute mismatch" warning that has nothing
    // to do with this app's own code. This flag only silences the
    // attribute-mismatch warning on this exact node; it does NOT disable
    // hydration mismatch warnings anywhere else in the tree, so a real bug
    // in page content will still surface normally.
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body cursor-none max-md:cursor-auto overflow-x-hidden" suppressHydrationWarning>
        <CustomCursor />
        <ParticleField />
        <SignalProgress />
        {children}
      </body>
    </html>
  );
}
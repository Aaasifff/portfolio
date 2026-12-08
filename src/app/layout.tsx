import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, JetBrains_Mono, Inter } from 'next/font/google';
import { DEFAULT_NAME, DEFAULT_TITLE, getProfile } from '@/lib/content';
import { getSiteUrl } from '@/lib/site';
import SpaceWater from '@/components/effects/SpaceWater';
import './globals.css';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const viewport: Viewport = { themeColor: '#09090b' };

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const name = profile?.name?.trim() || DEFAULT_NAME;
  const title = `${name} — ${profile?.title || DEFAULT_TITLE}`;
  const description = profile?.hero_intro || `${title} in Dubai, UAE.`;

  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: title, template: `%s — ${name}` },
    description,
    authors: [{ name }],
    openGraph: { title, description, url: '/', siteName: name, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions add attributes to these two tags.
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body overflow-x-hidden" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SpaceWater />
        {children}
      </body>
    </html>
  );
}

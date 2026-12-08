import Image from 'next/image';
import { Download, MapPin } from 'lucide-react';
import { DEFAULT_LOCATION, DEFAULT_NAME, DEFAULT_TITLE, resumeLink } from '@/lib/content';
import { normalizeUrl } from '@/lib/utils';
import type { Profile } from '@/lib/types';

export default function Hero({ profile }: { profile: Profile | null }) {
  const name = profile?.name?.trim() || DEFAULT_NAME;
  const links = [
    { label: 'GitHub', href: normalizeUrl(profile?.github_url) },
    { label: 'LinkedIn', href: normalizeUrl(profile?.linkedin_url) },
    { label: 'Email', href: profile?.email ? `mailto:${profile.email}` : undefined },
  ].filter((l) => l.href);

  return (
    <section aria-labelledby="hero-title" className="container-page pt-8 pb-4 sm:pt-16 sm:pb-8">
      <div className="flex items-center gap-4 sm:gap-6">
        <Image
          src={profile?.avatar_url || '/profile.jpg'}
          alt={`Photo of ${name}`}
          width={96}
          height={96}
          priority
          className="h-16 w-16 sm:h-24 sm:w-24 shrink-0 rounded-full object-cover object-top border border-white/10"
        />
        <div>
          <h1 id="hero-title" className="font-display text-3xl sm:text-5xl leading-tight">
            {name}
          </h1>
          <p className="text-accent-soft text-base sm:text-xl">{profile?.title || DEFAULT_TITLE}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-dim">
            <MapPin size={14} aria-hidden="true" />
            {profile?.location || DEFAULT_LOCATION}
          </p>
        </div>
      </div>

      {profile?.hero_intro && <p className="mt-5 max-w-[60ch] text-ink-dim leading-relaxed">{profile.hero_intro}</p>}

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={resumeLink(profile)} download="Asif_Haneefa_CV.pdf" className="btn-primary">
          <Download size={16} aria-hidden="true" />
          Download résumé
        </a>
        <ul className="flex gap-4 text-sm">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="link inline-block py-2"
                {...(l.label === 'Email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

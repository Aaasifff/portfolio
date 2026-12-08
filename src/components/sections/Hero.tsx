import Image from 'next/image';
import { Download, FileText, MapPin } from 'lucide-react';
import { DEFAULT_LOCATION, DEFAULT_NAME, DEFAULT_TITLE, HOMETOWN, resumeLink } from '@/lib/content';
import { normalizeUrl } from '@/lib/utils';
import type { Profile } from '@/lib/types';

export default function Hero({ profile }: { profile: Profile | null }) {
  const name = profile?.name?.trim() || DEFAULT_NAME;
  const links = [
    { label: 'GitHub', href: normalizeUrl(profile?.github_url) },
    { label: 'LinkedIn', href: normalizeUrl(profile?.linkedin_url) },
    { label: 'Email', href: profile?.email ? `mailto:${profile.email}` : undefined },
  ].filter((l) => l.href);

  const photo = profile?.avatar_url || '/profile.jpg';

  return (
    <section aria-labelledby="hero-title" className="container-page pt-8 pb-4 sm:pt-16 sm:pb-8">
      <div className="grid items-center gap-x-10 md:grid-cols-[1.35fr_1fr]">
        <div>
          <div className="flex items-center gap-4 md:block">
            <div className="relative h-20 w-20 shrink-0 md:hidden">
              <span aria-hidden="true" className="blob absolute -inset-1.5 bg-gradient-to-br from-blue-500/60 to-violet-600/60" />
              <Image src={photo} alt={`Photo of ${name}`} fill priority sizes="80px" className="rounded-full object-cover" />
            </div>
            <div>
              <h1 id="hero-title" className="font-display text-3xl leading-tight sm:text-5xl md:text-6xl">
                <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                  {name}
                </span>
              </h1>
              <p className="text-base text-accent-soft sm:text-xl md:mt-1">{profile?.title || DEFAULT_TITLE}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm text-ink-dim">
                <MapPin size={14} aria-hidden="true" />
                <span>{profile?.location || DEFAULT_LOCATION}</span>
                <span className="text-ink-faint">· from {HOMETOWN}</span>
              </p>
            </div>
          </div>
      {profile?.hero_intro && <p className="mt-5 max-w-[60ch] text-ink-dim leading-relaxed">{profile.hero_intro}</p>}

      <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
        <div className="flex items-center gap-2">
          <a href={resumeLink(profile)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <FileText size={16} aria-hidden="true" />
            View CV
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
          <a
            href={resumeLink(profile, { download: true })}
            download="Asif_Haneefa_CV.pdf"
            aria-label="Download CV (PDF)"
            title="Download CV"
            className="btn-icon"
          >
            <Download size={16} aria-hidden="true" />
          </a>
        </div>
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
        </div>

        <div className="relative mx-auto hidden h-80 w-80 md:block">
          <span aria-hidden="true" className="blob absolute inset-0 bg-gradient-to-br from-blue-600/50 via-indigo-600/40 to-violet-600/50" />
          <span aria-hidden="true" className="blob absolute inset-6 bg-cyan-400/20 [animation-delay:-4s] [animation-direction:reverse]" />
          <Image
            src={photo}
            alt={`Photo of ${name}`}
            fill
            priority
            sizes="224px"
            className="!inset-12 !h-56 !w-56 rounded-full border-2 border-cyan-300/60 object-cover shadow-[0_0_50px_rgba(59,130,246,0.45)]"
          />
        </div>
      </div>
    </section>
  );
}

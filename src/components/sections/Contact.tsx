import Section from '@/components/layout/Section';
import { DEFAULT_LOCATION, HOMETOWN, resumeLink } from '@/lib/content';
import { normalizeUrl } from '@/lib/utils';
import type { Profile } from '@/lib/types';

export default function Contact({ profile }: { profile: Profile | null }) {
  const email = profile?.email?.trim();
  const linkedin = normalizeUrl(profile?.linkedin_url);
  const github = normalizeUrl(profile?.github_url);
  const external = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <Section id="contact" title="Contact">
      <p className="text-ink-dim">Based in {profile?.location || DEFAULT_LOCATION}, originally from {HOMETOWN}. Email is the quickest way to reach me.</p>
      <ul className="mt-4 flex flex-col gap-1">
        {email && (
          <li>
            <a href={`mailto:${email}`} className="link inline-block break-all py-1">
              {email}
            </a>
          </li>
        )}
        {linkedin && (
          <li>
            <a href={linkedin} {...external} className="link inline-block py-1">
              LinkedIn
            </a>
          </li>
        )}
        {github && (
          <li>
            <a href={github} {...external} className="link inline-block py-1">
              GitHub
            </a>
          </li>
        )}
        <li className="flex gap-4">
          <a href={resumeLink(profile)} target="_blank" rel="noopener noreferrer" className="link inline-block py-1">
            View CV<span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
          <a
            href={resumeLink(profile, { download: true })}
            download="Asif_Haneefa_CV.pdf"
            className="link inline-block py-1"
          >
            Download CV
          </a>
        </li>
      </ul>
    </Section>
  );
}

import Section from '@/components/layout/Section';
import { DEFAULT_LOCATION, resumeLink } from '@/lib/content';
import { normalizeUrl } from '@/lib/utils';
import type { Profile } from '@/lib/types';

export default function Contact({ profile }: { profile: Profile | null }) {
  const email = profile?.email?.trim();
  const linkedin = normalizeUrl(profile?.linkedin_url);
  const github = normalizeUrl(profile?.github_url);
  const external = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <Section id="contact" title="Contact">
      <p className="text-ink-dim">Based in {profile?.location || DEFAULT_LOCATION}. Email is the quickest way to reach me.</p>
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
        <li>
          <a href={resumeLink(profile)} download="Asif_Haneefa_CV.pdf" className="link inline-block py-1">
            Résumé (PDF)
          </a>
        </li>
      </ul>
    </Section>
  );
}

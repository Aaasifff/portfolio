import Image from 'next/image';
import { Award, ExternalLink } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import GlassCard from '@/components/ui/GlassCard';
import { formatDate, normalizeUrl } from '@/lib/utils';
import type { Certification } from '@/lib/types';

export default function Certifications({ certifications }: { certifications: Certification[] }) {
  if (!certifications.length) return null;

  return (
    <section id="certifications" className="relative z-[1] py-24 px-6 max-w-[1080px] mx-auto">
      <div className="eyebrow font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-accent">
        Certifications
      </div>
      <h2 className="font-display text-[28px] mb-9">Credentials</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {certifications.map((c, i) => {
          const credentialUrl = normalizeUrl(c.credential_url);
          return (
          <Reveal key={c.id} delay={i * 0.04}>
            <GlassCard className="group glass-hover relative overflow-hidden p-6">
              <div className="pointer-events-none absolute -top-14 -right-14 w-36 h-36 rounded-full bg-blue-500/0 group-hover:bg-blue-500/15 blur-3xl transition-colors duration-500" />

              <div className="relative flex items-center gap-3 mb-4">
                {c.image_url ? (
                  <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-white/10 shrink-0 bg-white/[0.04]">
                    <Image src={c.image_url} alt={`${c.issuer} badge`} fill className="object-cover" sizes="44px" />
                  </div>
                ) : (
                  <span className="flex items-center justify-center w-11 h-11 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                    <Award size={18} />
                  </span>
                )}
                <span className="font-mono text-[10.5px] text-ink-faint tracking-wide uppercase px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10">
                  {formatDate(c.issue_date)}
                </span>
              </div>

              <h3 className="relative text-[15.5px] font-display font-medium mb-1 text-ink group-hover:text-white transition-colors">
                {c.title}
              </h3>
              <div className="relative text-[12.5px] text-ink-dim mb-5">{c.issuer}</div>

              {credentialUrl && (
                <a
                  href={credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-1.5 font-mono text-[11px] text-accent pt-4 border-t border-white/[0.06] w-full"
                >
                  View credential
                  <ExternalLink size={11} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </GlassCard>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}

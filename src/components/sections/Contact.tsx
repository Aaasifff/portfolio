import { Mail, MapPin, Github, Linkedin, FileText, ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import { normalizeUrl } from '@/lib/utils';
import type { Profile } from '@/lib/types';

export default function Contact({ profile }: { profile: Profile | null }) {
  const email = profile?.email?.trim() || undefined;
  const linkedin = normalizeUrl(profile?.linkedin_url);
  const github = normalizeUrl(profile?.github_url);
  const resume = normalizeUrl(profile?.resume_url);

  const rows = [
    {
      k: 'Email',
      v: email,
      href: email ? `mailto:${email}` : undefined,
      icon: Mail,
      external: false,
    },
    { k: 'Location', v: profile?.location || undefined, icon: MapPin, external: false },
    { k: 'LinkedIn', v: linkedin, href: linkedin, icon: Linkedin, external: true },
    { k: 'GitHub', v: github, href: github, icon: Github, external: true },
  ].filter((r) => r.v);

  return (
    <section id="contact" className="relative z-[1] py-24 px-6 max-w-[1080px] mx-auto">
      <div className="eyebrow font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-accent">
        Contact
      </div>
      <h2 className="font-display text-[28px] mb-9">Let&apos;s build something</h2>
      <div className="grid md:grid-cols-2 gap-10">
        <Reveal>
          <GlassCard className="glass-hover p-6">
            {rows.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.k} className="group py-4 border-b border-white/[0.06] last:border-none">
                  <div className="font-mono text-[10.5px] tracking-[0.15em] text-accent uppercase mb-2 flex items-center gap-1.5">
                    <Icon size={11} />
                    {r.k}
                  </div>
                  {r.href ? (
                    <a
                      href={r.href}
                      {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-sm inline-flex items-center gap-1 hover:text-cyan-400 transition-colors"
                    >
                      {r.v}
                      {r.external && (
                        <ArrowUpRight
                          size={13}
                          className="opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200"
                        />
                      )}
                    </a>
                  ) : (
                    <div className="text-sm">{r.v}</div>
                  )}
                </div>
              );
            })}
          </GlassCard>
        </Reveal>
        <Reveal delay={0.08}>
          <GlassCard className="glass-hover p-6 flex flex-col">
            <p className="text-ink-dim text-sm leading-relaxed mb-5">
              Reach out directly by email — I read every message.
            </p>
            <div className="flex flex-wrap gap-3 mt-auto">
              {email && <Button href={`mailto:${email}`}>Send an email →</Button>}
              {resume && (
                <Button href={resume} variant="ghost">
                  <FileText size={14} />
                  Résumé
                </Button>
              )}
              {!email && !resume && (
                <p className="text-ink-faint text-xs font-mono">Contact details coming soon.</p>
              )}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

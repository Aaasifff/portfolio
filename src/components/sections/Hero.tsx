'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTypingEffect } from '@/hooks/useTypingEffect';
import Button from '@/components/ui/Button';
import { normalizeUrl } from '@/lib/utils';
import type { Profile } from '@/lib/types';

const HeroOrb = dynamic(() => import('@/components/three/HeroOrb'), { ssr: false });

const DEFAULT_ROLES = [
  'Generative AI Engineer',
  'Machine Learning Engineer',
  'LLM Engineer',
  'AI Automation Engineer',
  'Python Developer',
];

export default function Hero({ profile }: { profile: Profile | null }) {
  // Memoized so the array reference stays stable across re-renders — the typing
  // hook re-renders Hero on every keystroke tick, and an unstable array
  // reference here was previously restarting the typing effect after one
  // character (its useEffect depends on this array by identity).
  const roles = useMemo(
    () => (profile?.roles?.length ? profile.roles : DEFAULT_ROLES),
    [profile?.roles]
  );
  const typed = useTypingEffect(roles);
  const reduceMotion = useReducedMotion();

  // Profile image source priority: 1) local /public/profile.png,
  // 2) dynamic Supabase avatar_url, 3) initials placeholder (no image).
  const [imgStage, setImgStage] = useState<'local' | 'remote' | 'placeholder'>('local');
  const imgSrc = imgStage === 'local' ? '/profile.png' : profile?.avatar_url || '';
  const displayName = profile?.name || 'Asif Haneefa';
  const resumeUrl = normalizeUrl(profile?.resume_url);
  const linkedinUrl = normalizeUrl(profile?.linkedin_url);
  const githubUrl = normalizeUrl(profile?.github_url);

  const handleImgError = () => {
    if (imgStage === 'local' && profile?.avatar_url) {
      setImgStage('remote');
    } else {
      setImgStage('placeholder');
    }
  };

  return (
    <section id="hero" className="relative z-[1] min-h-[100svh] flex flex-col justify-center pt-28 px-6 max-w-[1080px] mx-auto">
      <div className="grid md:grid-cols-[1.3fr_.9fr] gap-14 items-center">
        <div>
          <div className="eyebrow font-mono text-xs tracking-[0.25em] text-accent uppercase mb-4 flex items-center gap-2.5 before:content-[''] before:w-6 before:h-px before:bg-accent">
            {profile?.title || 'AI / Generative AI Engineer'}
          </div>
          <h1 className="font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-[1.02] mb-1.5">
            Hey, I&apos;m{' '}
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              {displayName}
            </span>
          </h1>
          <div className="font-mono text-[clamp(1rem,2vw,1.25rem)] text-ink-dim my-3.5 min-h-[1.6em]">
            {typed}
            <span className="inline-block w-0.5 h-[1em] bg-accent ml-0.5 align-[-2px] animate-pulse" />
          </div>
          <p className="text-[15.5px] text-ink-dim max-w-[520px] leading-relaxed mb-8">
            {profile?.hero_intro ||
              "2025 graduate in AI & Data Science building offline-capable AI tools — real-time speech interfaces, local-LLM copilots, and retrieval-augmented systems that don't need the cloud to work."}
          </p>
          <div className="flex gap-3.5 flex-wrap mb-8">
            <Button href="#projects">View projects →</Button>
            {resumeUrl ? (
              <Button href={resumeUrl} variant="ghost">
                Download résumé
              </Button>
            ) : (
              <Button href="#contact" variant="ghost">
                Download résumé
              </Button>
            )}
          </div>
          <div className="flex gap-4 font-mono text-xs text-ink-dim">
            {linkedinUrl && (
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="border-b border-transparent hover:text-accent hover:border-accent pb-0.5 transition">
                LinkedIn
              </a>
            )}
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="border-b border-transparent hover:text-accent hover:border-accent pb-0.5 transition">
                GitHub
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`} className="border-b border-transparent hover:text-accent hover:border-accent pb-0.5 transition">
                Email
              </a>
            )}
          </div>
        </div>

        <div className="relative h-[280px] sm:h-[320px] md:h-[360px] flex items-center justify-center mx-auto md:mx-0">
          <div className="absolute inset-0 opacity-40 md:opacity-60 scale-90">
            <HeroOrb />
          </div>

          <motion.div
            className="relative z-10 w-32 h-32 md:w-36 md:h-36 lg:w-44 lg:h-44"
            animate={reduceMotion ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-600"
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />
            <div
              className="absolute inset-[3px] rounded-full overflow-hidden bg-bg flex items-center justify-center"
              style={{ boxShadow: '0 0 40px rgba(59,130,246,0.35)' }}
            >
              {imgStage === 'placeholder' ? (
                <span className="font-display text-3xl md:text-4xl text-ink" aria-hidden="true">
                  {displayName.charAt(0)}
                </span>
              ) : (
                <Image
                  key={imgSrc}
                  src={imgSrc}
                  alt={`${displayName} — profile photo`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 128px, (max-width: 1024px) 144px, 176px"
                  priority
                  onError={handleImgError}
                />
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.2em] text-ink-faint flex-col items-center gap-2">
        <span className="w-px h-6 bg-gradient-to-b from-accent to-transparent" />
        SCROLL
      </div>
    </section>
  );
}

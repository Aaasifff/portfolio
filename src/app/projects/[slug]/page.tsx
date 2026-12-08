import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ArchitectureDiagram from '@/components/sections/ArchitectureDiagram';
import ProjectLinks from '@/components/sections/ProjectLinks';
import StatusBadge from '@/components/sections/StatusBadge';
import { getProjects } from '@/lib/content';

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

async function findProject(params: Props['params']) {
  const { slug } = await params;
  return (await getProjects()).find((p) => p.slug === slug);
}

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  if (!project) return {};
  const description = project.problem || project.summary;
  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    openGraph: { title: project.title, description, url, type: 'article', images: [project.image_url || '/opengraph-image'] },
    twitter: { card: 'summary_large_image', title: project.title, description },
  };
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="eyebrow">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);
  if (!project) notFound();

  // A section only appears once there is real content for it.
  return (
    <>
      <Navbar />
      <main id="main" className="container-page py-8 sm:py-12">
        <article className="max-w-[720px]">
          <Link href="/#projects" className="link inline-block py-2 text-sm">
            ← All projects
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl sm:text-4xl">{project.title}</h1>
            <StatusBadge status={project.status} />
          </div>
          <p className="mt-3 leading-relaxed text-ink-dim">{project.summary}</p>
          <div className="mt-3 flex gap-4 text-sm empty:hidden">
            <ProjectLinks project={project} />
          </div>

          {project.image_url && (
            <div className="relative mt-6 aspect-video overflow-hidden rounded-xl border border-white/10">
              <Image
                src={project.image_url}
                alt={`Screenshot of ${project.title}`}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 720px"
              />
            </div>
          )}

          {project.problem && (
            <Block title="Problem">
              <p className="leading-relaxed">{project.problem}</p>
            </Block>
          )}
          {!!project.architecture?.length && (
            <Block title="Architecture">
              <ArchitectureDiagram steps={project.architecture} />
            </Block>
          )}
          {project.hard_bug && (
            <Block title="Hard bug solved">
              <p className="leading-relaxed">{project.hard_bug}</p>
            </Block>
          )}
          {!!project.limits?.length && (
            <Block title="Limits">
              <ul className="list-disc space-y-1 pl-5 leading-relaxed">
                {project.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Block>
          )}
          {!!project.highlights.length && (
            <Block title="How it works">
              <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-ink-dim">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </Block>
          )}
          <Block title="Tech used">
            <ul className="flex flex-wrap gap-1.5">
              {project.tech_stack.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </Block>
        </article>
      </main>
      <Footer />
    </>
  );
}

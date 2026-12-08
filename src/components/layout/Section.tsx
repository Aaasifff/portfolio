import type { ReactNode } from 'react';

export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-page scroll-mt-20 py-10 sm:py-14">
      <h2 id={`${id}-title`} className="font-display text-2xl mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

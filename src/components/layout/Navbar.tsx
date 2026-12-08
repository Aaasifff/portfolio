import Link from 'next/link';

const links = [
  { href: '/#projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience', wideOnly: true },
  { href: '/#skills', label: 'Skills', wideOnly: true },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <header className="sticky top-3 z-40 px-3 pt-3">
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-[1000px] items-center justify-between gap-4 rounded-full border border-white/10 bg-zinc-950/60 px-5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl"
      >
        <Link href="/" className="flex items-center gap-2 py-2 font-mono text-sm">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_#3b82f6]" />
          ASIF.AI
        </Link>
        <ul className="flex items-center gap-1 sm:gap-3 text-sm text-ink-dim">
          {links.map((l) => (
            <li key={l.href} className={l.wideOnly ? 'hidden sm:block' : undefined}>
              <Link href={l.href} className="block rounded-full px-3 py-2 transition-colors duration-300 hover:bg-cyan-500/10 hover:text-cyan-300">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

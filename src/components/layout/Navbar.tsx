import Link from 'next/link';

const links = [
  { href: '/#projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience', wideOnly: true },
  { href: '/#skills', label: 'Skills', wideOnly: true },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <header className="border-b border-white/10">
      <nav aria-label="Main" className="container-page flex items-center justify-between gap-4 py-2">
        <Link href="/" className="font-mono text-sm py-2">
          ASIF.AI
        </Link>
        <ul className="flex items-center gap-1 sm:gap-3 text-sm text-ink-dim">
          {links.map((l) => (
            <li key={l.href} className={l.wideOnly ? 'hidden sm:block' : undefined}>
              <Link href={l.href} className="block px-2 py-2 hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default function Footer() {
  return (
    <footer className="py-16 px-6 text-center relative z-[1]">
      <div className="font-mono text-[11px] text-ink-faint tracking-widest">
        DESIGNED &amp; BUILT BY ASIF · {new Date().getFullYear()}
      </div>
    </footer>
  );
}

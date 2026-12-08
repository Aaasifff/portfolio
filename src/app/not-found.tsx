import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="container-page py-24">
        <h1 className="font-display text-3xl">Page not found</h1>
        <p className="mt-3 text-ink-dim">This page does not exist or has moved.</p>
        <Link href="/" className="btn-primary mt-6">
          Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}

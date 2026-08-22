import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Certifications from '@/components/sections/Certifications';
import Blog from '@/components/sections/Blog';
import Contact from '@/components/sections/Contact';

// Revalidate the homepage every 60s so admin edits show up without a full rebuild.
export const revalidate = 60;

export default async function Home() {
  const supabase = await createClient();

  const [{ data: profile }, { data: projects }, { data: skills }, { data: experience }, { data: education }, { data: certifications }, { data: posts }] =
    await Promise.all([
      supabase.from('profile').select('*').single(),
      supabase.from('projects').select('*').order('sort_order'),
      supabase.from('skills').select('*').order('sort_order'),
      supabase.from('experience').select('*').order('sort_order'),
      supabase.from('education').select('*').order('sort_order'),
      supabase.from('certifications').select('*').order('sort_order'),
      supabase.from('blog_posts').select('*').eq('published', true).order('published_at', { ascending: false }),
    ]);

  return (
    <>
      <Navbar />
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills skills={skills || []} />
      <Projects projects={projects || []} />
      <Experience experience={experience || []} education={education || []} />
      <Certifications certifications={certifications || []} />
      <Blog posts={posts || []} />
      <Contact profile={profile} />
      <Footer />
    </>
  );
}

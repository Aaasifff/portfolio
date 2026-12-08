import { createPublicClient } from '@/lib/supabase/public';
import { getProfile, getProjects, unwrap } from '@/lib/content';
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

// Revalidate every 60s so admin edits show up without a rebuild.
export const revalidate = 60;

export default async function Home() {
  const supabase = createPublicClient();

  const [profile, projects, skills, experience, education, certifications, posts] =
    await Promise.all([
      getProfile(),
      getProjects(),
      supabase.from('skills').select('*').order('sort_order').then(unwrap),
      supabase.from('experience').select('*').order('sort_order').then(unwrap),
      supabase.from('education').select('*').order('sort_order').then(unwrap),
      supabase.from('certifications').select('*').order('sort_order').then(unwrap),
      supabase.from('blog_posts').select('*').eq('published', true).order('published_at', { ascending: false }).then(unwrap),
    ]);

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero profile={profile} />
        <Projects projects={projects} />
        <Experience experience={experience || []} education={education || []} />
        <Skills skills={skills || []} />
        <About profile={profile} />
        <Certifications certifications={certifications || []} />
        <Blog posts={posts || []} />
        <Contact profile={profile} />
      </main>
      <Footer />
    </>
  );
}

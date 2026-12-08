-- ============================================================================
-- Asif AI Portfolio — Supabase schema
-- Run this in the Supabase SQL Editor (Project > SQL Editor > New query)
-- ============================================================================

create extension if not exists "uuid-ossp";

-- ---------------------------------------------------------------------------
-- profile: a single row holding hero/about/contact/social content
-- ---------------------------------------------------------------------------
create table if not exists profile (
  id uuid primary key default uuid_generate_v4(),
  name text not null default 'Asif Haneefa',
  title text not null default 'Junior AI & Python Developer',
  roles text[] not null default array['Junior AI & Python Developer'],
  hero_intro text not null default '',
  about_p1 text not null default '',
  about_p2 text not null default '',
  education_summary text not null default '',
  location text not null default '',
  focus_area text not null default '',
  open_to text not null default '',
  email text not null default '',
  phone text,
  linkedin_url text,
  github_url text,
  twitter_url text,
  avatar_url text,
  resume_url text,
  accent_color text not null default '#ff8a3d',
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- projects
-- ---------------------------------------------------------------------------
create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  tag text not null default '',
  summary text not null default '',
  body text not null default '',
  highlights text[] not null default '{}',
  tech_stack text[] not null default '{}',
  live_url text,
  github_url text,
  image_url text,
  problem text not null default '',
  architecture text[] not null default '{}',
  hard_bug text not null default '',
  limits text[] not null default '{}',
  status text not null default 'shipped', -- shipped | in_progress | archived
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- skills
-- ---------------------------------------------------------------------------
create table if not exists skills (
  id uuid primary key default uuid_generate_v4(),
  category text not null,
  name text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- experience
-- ---------------------------------------------------------------------------
create table if not exists experience (
  id uuid primary key default uuid_generate_v4(),
  role text not null,
  organization text not null,
  start_date date not null,
  end_date date,
  is_current boolean not null default false,
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- education
-- ---------------------------------------------------------------------------
create table if not exists education (
  id uuid primary key default uuid_generate_v4(),
  degree text not null,
  institution text not null,
  start_date date,
  end_date date,
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- certifications
-- ---------------------------------------------------------------------------
create table if not exists certifications (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  issuer text not null,
  issue_date date,
  credential_url text,
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- blog_posts
-- ---------------------------------------------------------------------------
create table if not exists blog_posts (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- Admin allowlist
-- "Authenticated" alone is NOT "admin" — Supabase auth.role() = 'authenticated'
-- is true for ANY signed-in user, including someone who used public sign-up.
-- This table is the single source of truth for who is actually allowed to
-- write. After creating your own account, insert your auth.uid() into it:
--   insert into admins (user_id) values ('<your-auth-user-id>');
-- and disable public sign-ups in Supabase Dashboard > Authentication >
-- Providers > Email > "Allow new users to sign up".
-- ============================================================================
create table if not exists admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table admins enable row level security;
-- No public policies on admins at all — it's only ever read by the
-- is_admin() helper below via SECURITY DEFINER, never queried directly by
-- anon or authenticated roles.

create or replace function is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- ============================================================================
-- Row Level Security
-- Public (anon) can only READ. Only allowlisted admins (see `admins` table
-- above) can INSERT / UPDATE / DELETE.
-- ============================================================================

alter table profile enable row level security;
alter table projects enable row level security;
alter table skills enable row level security;
alter table experience enable row level security;
alter table education enable row level security;
alter table certifications enable row level security;
alter table blog_posts enable row level security;

-- Public read access
create policy "public read profile" on profile for select using (true);
create policy "public read projects" on projects for select using (true);
create policy "public read skills" on skills for select using (true);
create policy "public read experience" on experience for select using (true);
create policy "public read education" on education for select using (true);
create policy "public read certifications" on certifications for select using (true);
create policy "public read published blog posts" on blog_posts for select using (published = true);

-- Admin (allowlisted) full access
create policy "admin write profile" on profile for all using (is_admin()) with check (is_admin());
create policy "admin write projects" on projects for all using (is_admin()) with check (is_admin());
create policy "admin write skills" on skills for all using (is_admin()) with check (is_admin());
create policy "admin write experience" on experience for all using (is_admin()) with check (is_admin());
create policy "admin write education" on education for all using (is_admin()) with check (is_admin());
create policy "admin write certifications" on certifications for all using (is_admin()) with check (is_admin());
create policy "admin read all blog posts" on blog_posts for select using (is_admin());
create policy "admin write blog posts" on blog_posts for insert with check (is_admin());
create policy "admin update blog posts" on blog_posts for update using (is_admin());
create policy "admin delete blog posts" on blog_posts for delete using (is_admin());

-- ============================================================================
-- Storage bucket for images (avatar, resume, project + blog covers)
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/png','image/jpeg','image/webp','image/gif','application/pdf'])
on conflict (id) do update set file_size_limit = 5242880, allowed_mime_types = array['image/png','image/jpeg','image/webp','image/gif','application/pdf'];

create policy "public read media" on storage.objects for select using (bucket_id = 'media');
create policy "admin upload media" on storage.objects for insert with check (bucket_id = 'media' and is_admin());
create policy "admin update media" on storage.objects for update using (bucket_id = 'media' and is_admin());
create policy "admin delete media" on storage.objects for delete using (bucket_id = 'media' and is_admin());

-- ============================================================================
-- Seed data — replace with your own via /admin once logged in
-- ============================================================================
insert into profile (name, title, hero_intro, about_p1, about_p2, education_summary, location, focus_area, open_to, email)
values (
  'Asif Haneefa',
  'Junior AI & Python Developer',
  '2025 graduate in AI & Data Science building offline-capable AI tools — real-time speech interfaces, local-LLM copilots, and retrieval-augmented systems that don''t need the cloud to work.',
  'I build AI systems that work offline-first — pairing local speech recognition and local language models so the tools I ship don''t depend on an internet connection or a metered API to be useful.',
  'My focus right now is generative AI and retrieval-augmented generation — taking a rough enterprise idea and scoping it down into a working prototype I can ship, test, and explain in an interview.',
  E'B.E. AI & Data Science\nVinayaka Mission''s Research Foundation\n2021 – 2025',
  'Dubai, UAE',
  'LLMs, RAG & local-first AI tooling',
  'Data Science · AI/ML · Python Dev roles',
  'asifhaneefa2003@gmail.com'
)
on conflict do nothing;

insert into projects (title, slug, tag, summary, highlights, tech_stack, status, featured, sort_order)
values
(
  'AI Interview Copilot', 'ai-interview-copilot', 'Flagship · Offline AI',
  'A real-time interview practice assistant that runs fully offline — live transcription and coaching hints without sending audio anywhere.',
  array[
    'Faster-Whisper for speech-to-text, Ollama (local LLM, defaulting to llama3.2) for coaching hints',
    'Three-thread architecture — audio capture, transcription, inference — connected by thread-safe producer/consumer queues',
    'Solved Whisper hallucinating on background noise using a VAD filter plus regex cleanup',
    'Streamlit interface with a mic toggle, chat-style transcript, and collapsible settings',
    'Built-in résumé builder: extracts from PDF/DOCX/TXT with layered fallbacks and exports via python-docx'
  ],
  array['Faster-Whisper','Ollama','Streamlit','Python threading'],
  'shipped', true, 1
),
(
  'LexiRAG', 'lexirag', 'In progress · RAG',
  'A scoped-down working prototype of a legal-document question-answering platform, distilled from a larger enterprise spec into something shippable.',
  array[
    'Question-answering over uploaded contracts using retrieval-augmented generation',
    'Local/offline stack — Ollama for both embeddings and the LLM',
    'Built as a portfolio-ready demonstration of scoping a big idea down to a working core'
  ],
  array['Ollama embeddings','Local LLM','RAG pipeline'],
  'in_progress', true, 2
),
(
  'Wayfound', 'wayfound', 'Web app',
  'A travel exploration app with a field-journal feel — describe where you want to go, get destinations, hidden gems, and tiered trip packages back as structured data.',
  array[
    'Single-file React app styled with Tailwind CSS',
    'Anthropic API integration returning structured JSON: destinations, hidden gems, local customs, and tiered travel packages'
  ],
  array['React','Tailwind CSS','Anthropic API'],
  'shipped', true, 3
)
on conflict do nothing;

insert into skills (category, name, sort_order) values
('Core & Data','Python',1),('Core & Data','OOP',2),('Core & Data','SQL',3),
('Core & Data','Pandas',4),('Core & Data','NumPy',5),('Core & Data','Matplotlib',6),
('Generative AI & LLMs','RAG',1),('Generative AI & LLMs','Ollama (local LLMs)',2),
('Generative AI & LLMs','Anthropic API',3),('Generative AI & LLMs','Prompt Engineering',4),
('Speech & NLP','Faster-Whisper',1),('Speech & NLP','NLP',2),('Speech & NLP','Real-time audio pipelines',3),
('Frameworks & Tools','Streamlit',1),('Frameworks & Tools','React',2),
('Frameworks & Tools','Tailwind CSS',3),('Frameworks & Tools','Git',4),
('Document Intelligence','pypdf',1),('Document Intelligence','pdfplumber',2),
('Document Intelligence','Tesseract OCR',3),('Document Intelligence','python-docx',4)
on conflict do nothing;

insert into experience (role, organization, start_date, end_date, description, sort_order) values
('NLP Developer Intern', 'HCL Technologies', '2025-01-01', '2025-04-30',
 'Worked on natural-language processing tasks as part of a 4-month internship, applying core NLP techniques in a production-adjacent environment.', 1),
('Data Science Intern', 'RP2 (Rounded Professional Program)', '2026-02-01', '2026-11-30',
 'Worked on data science projects using SQL.', 0)
on conflict do nothing;

insert into education (degree, institution, start_date, end_date, description, sort_order) values
('B.E. in AI & Data Science', 'Vinayaka Mission''s Research Foundation', '2021-06-01', '2025-05-31',
 'Coursework and independent projects centered on machine learning fundamentals, Python, and applied data science.', 1)
on conflict do nothing;

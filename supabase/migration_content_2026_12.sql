-- ============================================================================
-- Content + project detail fields, December 2026.
-- Review, then run ONCE in Supabase > SQL Editor, BEFORE deploying this branch.
-- Changes show on the live site within about a minute of running.
-- ============================================================================

begin;

-- 1. New project detail fields (empty fields are hidden on the site).
alter table projects add column if not exists problem text not null default '';
alter table projects add column if not exists architecture text[] not null default '{}';
alter table projects add column if not exists hard_bug text not null default '';
alter table projects add column if not exists limits text[] not null default '{}';

-- 2. Profile.
update profile set
  name = 'Asif Haneefa',
  title = 'Junior AI & Python Developer',
  roles = array['Junior AI & Python Developer'],
  location = 'Dubai, UAE',
  -- Draft wording: edit it, or delete this line to keep your current intro.
  hero_intro = 'I build Python and AI applications: speech-to-text, local LLMs and retrieval-augmented generation (RAG).',
  updated_at = now();

-- 3. RP2 internship (skipped if it is already there).
insert into experience (role, organization, start_date, end_date, is_current, description, sort_order)
select 'Data Science Intern', 'RP2 (Rounded Professional Program)', '2026-02-01', '2026-11-30', false,
       'Worked on data science projects using SQL.', 0
where not exists (select 1 from experience where organization ilike 'RP2%');

-- 4. Project text is in migration_projects_2026_12.sql. Run that file after this one.

commit;

-- ============================================================================
-- Migration: replace "any authenticated user is admin" with an explicit
-- admin allowlist.
--
-- Run this once in the Supabase SQL Editor against an EXISTING project that
-- was set up with the old schema.sql (the one whose policies checked
-- auth.role() = 'authenticated'). New projects should just use the current
-- schema.sql instead — it already includes everything below.
-- ============================================================================

-- 1. Create the allowlist table and helper function.
create table if not exists admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table admins enable row level security;

create or replace function is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- 2. Add yourself. Find your user id in Authentication > Users, then:
--    insert into admins (user_id) values ('paste-your-user-id-here');
--    Do this BEFORE running the DROP/CREATE POLICY statements below, or
--    you'll lock yourself out until you insert your row via the SQL Editor
--    (which still works fine — SQL Editor queries run with elevated rights).

-- 3. Replace every policy that trusted auth.role() = 'authenticated' with
--    one that checks is_admin() instead.
drop policy if exists "admin write profile" on profile;
create policy "admin write profile" on profile for all using (is_admin()) with check (is_admin());

drop policy if exists "admin write projects" on projects;
create policy "admin write projects" on projects for all using (is_admin()) with check (is_admin());

drop policy if exists "admin write skills" on skills;
create policy "admin write skills" on skills for all using (is_admin()) with check (is_admin());

drop policy if exists "admin write experience" on experience;
create policy "admin write experience" on experience for all using (is_admin()) with check (is_admin());

drop policy if exists "admin write education" on education;
create policy "admin write education" on education for all using (is_admin()) with check (is_admin());

drop policy if exists "admin write certifications" on certifications;
create policy "admin write certifications" on certifications for all using (is_admin()) with check (is_admin());

drop policy if exists "admin read all blog posts" on blog_posts;
create policy "admin read all blog posts" on blog_posts for select using (is_admin());

drop policy if exists "admin write blog posts" on blog_posts;
create policy "admin write blog posts" on blog_posts for insert with check (is_admin());

drop policy if exists "admin update blog posts" on blog_posts;
create policy "admin update blog posts" on blog_posts for update using (is_admin());

drop policy if exists "admin delete blog posts" on blog_posts;
create policy "admin delete blog posts" on blog_posts for delete using (is_admin());

drop policy if exists "admin upload media" on storage.objects;
create policy "admin upload media" on storage.objects for insert with check (bucket_id = 'media' and is_admin());

drop policy if exists "admin update media" on storage.objects;
create policy "admin update media" on storage.objects for update using (bucket_id = 'media' and is_admin());

drop policy if exists "admin delete media" on storage.objects;
create policy "admin delete media" on storage.objects for delete using (bucket_id = 'media' and is_admin());

-- 4. Add a file-size/type backstop on the media bucket (5MB, images + PDF).
update storage.buckets
set file_size_limit = 5242880,
    allowed_mime_types = array['image/png','image/jpeg','image/webp','image/gif','application/pdf']
where id = 'media';

-- 5. Finally, in Authentication > Providers > Email, turn OFF
--    "Allow new users to sign up." This app only ever needs the one
--    account you already have.

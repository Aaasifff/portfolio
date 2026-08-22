# Asif — AI Engineer Portfolio

A production-ready personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **React Three Fiber**, and **Supabase** (database + auth + storage). Every piece of content — projects, skills, experience, education, certifications, blog posts, résumé, profile photo, and social links — is editable from a password-protected `/admin` dashboard. No code changes needed after launch.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion (scroll reveals, modals), GSAP-ready, native canvas (particles, ripple) |
| 3D | React Three Fiber + drei (hero orb) |
| Database & Auth | Supabase (Postgres + Row Level Security + Auth) |
| File storage | Supabase Storage (`media` bucket) |
| Hosting | Vercel |

## 1. Local setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` (values come from Supabase — see step 2):

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

```bash
npm run dev
```

Visit `http://localhost:3000`. The admin dashboard is at `/admin`.

## 2. Supabase setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to **Project Settings → API** and copy the **Project URL** and **anon public key** into `.env.local`.
3. Go to **SQL Editor → New query**, paste the entire contents of [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates:
   - Tables: `profile`, `projects`, `skills`, `experience`, `education`, `certifications`, `blog_posts`, and `admins`
   - Row Level Security policies (public can read; only users listed in `admins` can write — see below)
   - A public `media` storage bucket with upload policies and a 5MB/image-or-PDF file-type limit
   - Seed data with your current résumé content, so the site isn't empty on first load
4. Go to **Authentication → Users → Add user** and create your own admin account (your email + a strong password).
5. **Add yourself to the admin allowlist** — copy that user's ID from the Users table, then in **SQL Editor** run:
   ```sql
   insert into admins (user_id) values ('paste-your-user-id-here');
   ```
   Being a valid Supabase Auth user is *not* enough to get write access on its own — only user IDs present in this table can write, so this step is required.
6. **Disable public sign-up**: go to **Authentication → Providers → Email** and turn off "Allow new users to sign up." This site only ever needs the one account you just created; leaving sign-up open lets anyone create an account, and if step 5 is ever skipped for a future user that account would still be read-only, but there's no reason to leave the door open at all.
7. That's it — no other backend to run or deploy.

If you already deployed the old version of this schema (where any authenticated user was treated as admin), see [`supabase/migration_admin_allowlist.sql`](./supabase/migration_admin_allowlist.sql) to upgrade an existing project in place.

### Re-running the schema safely

`schema.sql` uses `on conflict do nothing` / `if not exists` where possible, so it's safe to re-run. If you change the seed data, edit it directly in `/admin` instead — re-running the script won't overwrite existing rows.

## 3. Editing content (no code)

Log in at `/admin` with the account you created in step 4 above. From there:

- **Projects** — add/edit/delete, upload a project image, set tech stack, live/GitHub links, and mark one as featured.
- **Skills** — grouped by category; add, rename, reorder, delete.
- **Experience / Education** — timeline entries with dates and descriptions.
- **Certifications** — title, issuer, date, credential link, badge image.
- **Blog** — write posts in the built-in editor; toggle "Published" to make them live. Drafts stay hidden.
- **Profile & Settings** — hero headline, typing roles, about text, contact info, social links, profile photo, résumé PDF, and accent color.

Every save calls `revalidatePath('/')`, so changes appear on the live site within seconds — no rebuild or redeploy required.

## 4. Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Add the same three environment variables from `.env.local` in **Project Settings → Environment Variables** (use your real production Supabase URL/key, and your final domain for `NEXT_PUBLIC_SITE_URL`).
4. Deploy. Vercel auto-detects Next.js — no build configuration needed.
5. (Optional) Add a custom domain under **Project Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` to match and redeploy so Open Graph/SEO tags use the right URL.

Once live, put the URL on LinkedIn, your résumé, and GitHub profile.

## 5. Project structure

```
src/
  app/
    layout.tsx            # fonts, global SEO metadata, mounts global effects
    page.tsx               # homepage — fetches all content server-side
    sitemap.ts / robots.ts / manifest.ts
    blog/[slug]/page.tsx    # public blog post page
    admin/
      login/                # sign-in page + server action
      projects/             # list, new, [id] edit, form, server actions
      blog/                 # same pattern as projects
      skills/               # list + inline add/edit rows
      experience/            "
      education/              "
      certifications/          "
      settings/              # profile/about/contact/social singleton form
  components/
    layout/                # Navbar, Footer
    effects/                # CustomCursor, ParticleField, SignalProgress, Reveal, TiltCard, RippleButton
    three/HeroOrb.tsx       # React Three Fiber hero visual
    sections/               # Hero, About, Skills, Projects, ProjectModal, Experience, Certifications, Blog, Contact
    ui/                     # Button, GlassCard
    admin/                  # ImageUploader, DeleteButton
  lib/
    supabase/client.ts       # browser Supabase client
    supabase/server.ts       # server Supabase client (Server Components/Actions)
    types.ts                # shared TypeScript types matching the DB schema
    utils.ts                # cn(), slugify(), formatDate()
  hooks/useTypingEffect.ts
middleware.ts               # refreshes auth session, protects /admin/*
supabase/schema.sql          # full DB schema, RLS policies, storage bucket, seed data
```

## 6. Animations kept from the original design

- Custom cursor (dot + trailing ring) with hover states
- Ambient particle field with mouse-follow glow
- Scroll-progress "signal" bar
- Glassmorphism cards throughout
- 3D pointer-tilt on project cards
- Water-ripple effect on buttons, cards, and links
- Typing/erasing role rotator in the hero
- Framer Motion scroll reveals on every section
- Animated modal transitions for project detail views
- A lightweight React Three Fiber distorted sphere in the hero

All animations respect `prefers-reduced-motion`.

## 7. Performance & SEO notes

This project is built with Lighthouse-friendly defaults: `next/font` for zero-layout-shift fonts, `next/image` for the avatar, code-split/dynamically-imported 3D scene (`ssr: false`) so Three.js doesn't block first paint, semantic HTML, and generated `sitemap.xml` / `robots.txt` / metadata per page. **An actual 95+ score depends on the images you upload (compress them before uploading), your final hosting region, and real content length** — run `npx lighthouse https://your-domain.com` (or Chrome DevTools → Lighthouse) after deploying and tune image sizes if needed.

## 8. Extending it further (not included, by design, to keep this maintainable)

- **Contact form → inbox**: the Contact section currently links to `mailto:`. To collect messages in a form, add a `messages` table in Supabase and wire a server action, or drop in a service like Resend/Formspree.
- **Full offline PWA**: the manifest is in place; add `next-pwa` if you want an installable, offline-caching app shell.
- **Multi-language**: content is stored as plain text columns — for i18n, either duplicate columns per locale or move to `next-intl` with a `locale` column per table.

## 9. Troubleshooting

- **"Admin" redirects to login in a loop** — double check `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct and that you created a user in Supabase Auth.
- **Images don't load in production** — confirm `next.config.mjs` `remotePatterns` matches your Supabase project's storage hostname (it's already set to `*.supabase.co`, which covers any project).
- **RLS errors on save** — make sure you're logged in *and* that your user ID has been inserted into the `admins` table (step 5 above); being logged in alone no longer grants write access. Anonymous visitors can only read, never write, by design.

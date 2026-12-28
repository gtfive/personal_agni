# Vikas Kumar — Personal Portfolio & Project Showcase

Responsive portfolio website with a Supabase-backed private owner admin panel.

## Included
- Public profile, about, skills, journey, contact and project showcase
- Admin login using Supabase Auth
- Owner-only project add, edit, delete and publish/unpublish
- Row Level Security SQL policies
- Ready for GitHub Pages / other static hosting

## Setup
1. Create a free project at https://supabase.com/.
2. Run `supabase/schema.sql` in Supabase SQL Editor.
3. Copy the Project URL and anon/publishable key from Project Settings → API.
4. Paste them into the constants at the top of both `script.js` and `admin.js`. Never use the service_role key in browser code.
5. In Supabase Authentication → Users, create the owner account.
6. Copy that user's UUID and run this SQL, replacing the placeholder:
   `insert into public.profiles(id,role) values('AUTH-USER-UUID','owner') on conflict(id) do update set role='owner';`
7. Open `admin.html`, sign in and add projects.
8. Edit `SOCIAL_LINKS` in `script.js` with your public profile URLs.

## Deploy free
Enable GitHub Pages in repository Settings → Pages → Deploy from branch → main → /(root). Wait for the Pages URL to appear. Test the public site and `/admin.html`.

## Security
- The admin page URL is public, but access is enforced by Supabase Auth and database RLS.
- Only accounts with `profiles.role = 'owner'` can modify projects.
- Never put service-role keys, passwords, or private data in this repository.
- Project images supplied as external URLs should be public images. Do not link private files.
- Live admin/project data requires completing the Supabase setup; the static design works without it.

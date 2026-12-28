-- Run in Supabase Dashboard > SQL Editor.
create table if not exists public.profiles(
 id uuid primary key references auth.users(id) on delete cascade,
 role text not null default 'visitor' check(role in ('visitor','owner')),
 created_at timestamptz not null default now()
);
create table if not exists public.projects(
 id uuid primary key default gen_random_uuid(),
 title text not null check(char_length(title) between 1 and 90),
 description text not null check(char_length(description) between 1 and 500),
 image_url text,
 project_url text,
 is_published boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
drop policy if exists "Owner reads own profile" on public.profiles;
create policy "Owner reads own profile" on public.profiles for select to authenticated using(id=auth.uid());
drop policy if exists "Read published or owner projects" on public.projects;
create policy "Read published or owner projects" on public.projects for select to anon,authenticated using(is_published=true or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='owner'));
drop policy if exists "Owner inserts projects" on public.projects;
create policy "Owner inserts projects" on public.projects for insert to authenticated with check(exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='owner'));
drop policy if exists "Owner updates projects" on public.projects;
create policy "Owner updates projects" on public.projects for update to authenticated using(exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='owner')) with check(exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='owner'));
drop policy if exists "Owner deletes projects" on public.projects;
create policy "Owner deletes projects" on public.projects for delete to authenticated using(exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='owner'));
-- After creating the owner account in Authentication > Users, copy its UUID and run:
-- insert into public.profiles(id,role) values('AUTH-USER-UUID','owner')
-- on conflict(id) do update set role='owner';
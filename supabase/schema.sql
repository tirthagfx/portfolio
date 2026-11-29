-- Run this script in Supabase SQL Editor.
create table if not exists public.portfolio_content (
 id integer primary key check (id = 1),
 content jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.portfolio_content enable row level security;
drop policy if exists "Public can read portfolio content" on public.portfolio_content;
create policy "Public can read portfolio content" on public.portfolio_content for select using (true);
drop policy if exists "Only portfolio admin can insert" on public.portfolio_content;
create policy "Only portfolio admin can insert" on public.portfolio_content for insert to authenticated with check ((auth.jwt()->>'email') = 'tirthabiswas37@gmail.com');
drop policy if exists "Only portfolio admin can update" on public.portfolio_content;
create policy "Only portfolio admin can update" on public.portfolio_content for update to authenticated using ((auth.jwt()->>'email') = 'tirthabiswas37@gmail.com') with check ((auth.jwt()->>'email') = 'tirthabiswas37@gmail.com');
insert into public.portfolio_content (id, content) values (1, jsonb_build_object(
 'heroKicker','Hello, I'm Tirtha Biswas',
 'heroTitle','I Turn Ideas Into Visual Experiences.',
 'heroDescription','I craft modern, creative and impactful designs that help brands stand out and connect with their audience.',
 'aboutTitle','About Me', 'email','tirthabiswas37@gmail.com',
 'phone','+880 1310-852150', 'accentColor','#287cff',
 'projects','[]'::jsonb, 'services','[]'::jsonb, 'skills','[]'::jsonb
)) on conflict (id) do nothing;

-- Create a private admin user in Supabase Authentication (email: tirthabiswas37@gmail.com).
-- Create a Storage bucket named portfolio-media. Keep uploads private unless you intentionally make it public.

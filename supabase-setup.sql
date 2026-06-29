-- ============================================================
--  Gray Tech Co — Business Cards: Supabase setup
--  Run this ONCE in your Supabase project:
--  Dashboard → SQL Editor → New query → paste → Run.
-- ============================================================

-- 1) Table: one row per card (slug = the ?c= value in the URL)
create table if not exists public.business_card (
  slug        text primary key,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

-- 2) Row Level Security
alter table public.business_card enable row level security;

-- Anyone (your customers) can READ cards
drop policy if exists "public read cards" on public.business_card;
create policy "public read cards"
  on public.business_card for select
  to anon, authenticated
  using (true);

-- Only signed-in admins can WRITE
drop policy if exists "admins write cards" on public.business_card;
create policy "admins write cards"
  on public.business_card for all
  to authenticated
  using (true)
  with check (true);

-- 3) (Optional) seed the two cards so rows exist immediately.
--    The admin page will overwrite these when you hit Save.
insert into public.business_card (slug, data) values
  ('gene',  '{"name":"Gene Gray","title":"Founder","company":"Gray Tech Co","tagline":"Websites & Local SEO for small businesses and trades — nationwide.","phone":"+1 (202) 438-8705","email":"hello@graytechco.com","website":"https://graytechco.com","chips":["Websites","Local SEO","Google Business Profile"],"socials":{"linkedin":"","instagram":"","x":"","facebook":""}}'::jsonb),
  ('kaila', '{"name":"Kaila Gray","title":"Co-Founder","company":"Gray Tech Co","tagline":"Websites & Local SEO for small businesses and trades — nationwide.","phone":"","email":"hello@graytechco.com","website":"https://graytechco.com","chips":["Websites","Local SEO","Google Business Profile"],"socials":{"linkedin":"","instagram":"","x":"","facebook":""}}'::jsonb)
on conflict (slug) do nothing;

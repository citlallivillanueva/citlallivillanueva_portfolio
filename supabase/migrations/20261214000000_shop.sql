-- KnittedbyCitlalli shop: drop sign-ups and custom-order requests.
-- Only the Vercel functions in /api touch these tables, with the service-role key.
-- RLS is on with no policies, so the public anon key can't read or write them.

create extension if not exists citext;

create table if not exists public.drop_signups (
  id uuid primary key default gen_random_uuid(),
  email citext not null unique,
  name text,
  unsubscribe_token uuid not null default gen_random_uuid() unique,
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.custom_orders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email citext not null,
  piece text not null,
  details text not null,
  status text not null default 'new' check (status in ('new', 'replied', 'in_progress', 'done', 'declined')),
  created_at timestamptz not null default now()
);

alter table public.drop_signups enable row level security;
alter table public.custom_orders enable row level security;

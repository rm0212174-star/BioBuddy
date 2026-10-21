-- ==============================================================================
-- BioBuddy — Supabase Admin Analytics & Activity Tracking Migration
-- Project URL: https://ydcksomyjcgpkytgafzn.supabase.co
-- Description: 100% additive & idempotent schema with ZERO DROP statements.
--              Safely creates the user_activity_events table and RLS policies
--              for private, privacy-conscious platform usage analytics.
-- Instructions: Run this script directly in the Supabase Dashboard SQL Editor.
-- ==============================================================================

-- 1. Create Private User Activity Events Table
create table if not exists public.user_activity_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  feature text not null,
  action text not null default 'view',
  created_at timestamptz not null default now()
);

-- 2. Performance & Reporting Indexes
create index if not exists idx_activity_feature_time on public.user_activity_events(feature, created_at desc);
create index if not exists idx_activity_user_time on public.user_activity_events(user_id, created_at desc);
create index if not exists idx_activity_created_at on public.user_activity_events(created_at desc);

-- 3. Enable Row Level Security (RLS)
alter table public.user_activity_events enable row level security;

-- 4. RLS Policies: Safe, additive policy creation without DROP
-- Authenticated users can insert their own activity records
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'user_activity_events' and policyname = 'Users can insert own activity events'
  ) then
    create policy "Users can insert own activity events"
      on public.user_activity_events for insert
      with check (auth.uid() = user_id or user_id is null);
  end if;

  -- Authenticated users can only read their own activity records
  -- Normal students CANNOT inspect other scholars' activity records
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'user_activity_events' and policyname = 'Users can select own activity events'
  ) then
    create policy "Users can select own activity events"
      on public.user_activity_events for select
      using (auth.uid() = user_id);
  end if;
end $$;

-- 5. Explicit Least-Privilege Grants
-- Authenticated scholars can insert and read their own activity events
grant insert, select on public.user_activity_events to authenticated;
-- Anonymous scholars can log feature engagement without personal identifiers
grant insert on public.user_activity_events to anon;

-- ==============================================================================
-- BioBuddy — Administrator Reconciliation & Activity Analytics Migration
-- Project: BioBuddy (https://ydcksomyjcgpkytgafzn.supabase.co)
-- Description: 100% additive, idempotent, and non-destructive.
--              1. Adds email column to public.profiles.
--              2. Creates public.user_activity_events with RLS.
--              3. Creates on_auth_user_created trigger on auth.users.
--              4. Backfills profiles and learning_progress for all existing Auth users.
--              5. Creates secure get_admin_student_directory() RPC for admin portal.
-- Instructions: Run directly in Supabase Dashboard SQL Editor (copy-paste and run).
-- ==============================================================================

-- 1. Ensure email column exists on profiles table
alter table if exists public.profiles 
  add column if not exists email text;

-- 2. Create User Activity Events Table for privacy-conscious feature analytics
create table if not exists public.user_activity_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  feature text not null,
  action text not null default 'view',
  created_at timestamptz not null default now()
);

-- Index activity events for fast aggregation
create index if not exists idx_activity_feature_time 
  on public.user_activity_events (feature, created_at desc);

create index if not exists idx_activity_user_time 
  on public.user_activity_events (user_id, created_at desc);

create index if not exists idx_activity_created_at 
  on public.user_activity_events (created_at desc);

-- Enable RLS on user_activity_events
alter table public.user_activity_events enable row level security;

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

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'user_activity_events' and policyname = 'Users can select own activity events'
  ) then
    create policy "Users can select own activity events"
      on public.user_activity_events for select
      using (auth.uid() = user_id);
  end if;
end $$;

grant insert on public.user_activity_events to anon, authenticated;
grant select on public.user_activity_events to authenticated;

-- 3. Automatic user provisioning trigger on auth.users for all new signups
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public, auth
as $$
declare
  raw_name text;
begin
  raw_name := coalesce(
    nullif(new.raw_user_meta_data->>'full_name', ''),
    nullif(new.raw_user_meta_data->>'name', ''),
    nullif(split_part(new.email, '@', 1), ''),
    'Scholar'
  );

  insert into public.profiles (id, display_name, username, email)
  values (
    new.id,
    raw_name,
    coalesce(nullif(lower(regexp_replace(split_part(new.email, '@', 1), '[^a-zA-Z0-9_]', '_', 'g')), ''), 'scholar'),
    new.email
  )
  on conflict (id) do update set
    email = coalesce(excluded.email, public.profiles.email),
    display_name = case when public.profiles.display_name = 'Scholar' then excluded.display_name else public.profiles.display_name end;

  insert into public.learning_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

-- Register trigger on auth.users
do $$
begin
  if not exists (
    select 1 from pg_trigger
    where tgname = 'on_auth_user_created'
  ) then
    create trigger on_auth_user_created
      after insert on auth.users
      for each row execute function public.handle_new_user();
  end if;
end $$;

-- 4. Backfill existing Supabase Auth users who do not have a public.profiles row
insert into public.profiles (id, display_name, username, email)
select
  u.id,
  coalesce(
    nullif(u.raw_user_meta_data->>'full_name', ''),
    nullif(u.raw_user_meta_data->>'name', ''),
    nullif(split_part(u.email, '@', 1), ''),
    'Scholar'
  ),
  coalesce(nullif(lower(regexp_replace(split_part(u.email, '@', 1), '[^a-zA-Z0-9_]', '_', 'g')), ''), 'scholar'),
  u.email
from auth.users u
where u.id not in (select id from public.profiles)
on conflict (id) do update set
  email = coalesce(excluded.email, public.profiles.email);

-- Ensure learning_progress row exists for all existing users
insert into public.learning_progress (user_id)
select u.id from auth.users u
where u.id not in (select user_id from public.learning_progress)
on conflict (user_id) do nothing;

-- 5. Secure RPC function for authoritative admin dashboard reporting
create or replace function public.get_admin_student_directory()
returns table (
  id uuid,
  email text,
  email_confirmed_at timestamptz,
  created_at timestamptz,
  last_sign_in_at timestamptz,
  display_name text,
  username text,
  avatar text,
  lifetime_points bigint,
  quizzes_completed integer
)
language plpgsql
security definer set search_path = public, auth
as $$
declare
  caller_email text;
begin
  -- Retrieve verified email of caller
  select u.email into caller_email
  from auth.users u
  where u.id = auth.uid();

  -- Strictly enforce administrator allowlist
  if caller_email is null or lower(caller_email) not in ('rm0212174@gmail.com') then
    raise exception 'Access Denied: Administrator privileges required';
  end if;

  return query
  select
    u.id,
    u.email::text,
    u.email_confirmed_at,
    u.created_at,
    u.last_sign_in_at,
    coalesce(nullif(p.display_name, ''), nullif(u.raw_user_meta_data->>'full_name', ''), nullif(u.raw_user_meta_data->>'name', ''), nullif(split_part(u.email, '@', 1), ''), 'Profile incomplete')::text as display_name,
    coalesce(nullif(p.username, ''), nullif(split_part(u.email, '@', 1), ''), 'scholar')::text as username,
    coalesce(p.avatar, '👩‍🔬')::text as avatar,
    coalesce(lp.lifetime_points, 0::bigint) as lifetime_points,
    coalesce(lp.quizzes_completed, 0::integer) as quizzes_completed
  from auth.users u
  left join public.profiles p on p.id = u.id
  left join public.learning_progress lp on lp.user_id = u.id
  order by u.created_at desc;
end;
$$;

-- Grant execution permission strictly to authenticated users (function self-checks admin email)
grant execute on function public.get_admin_student_directory() to authenticated;
grant select, insert, update on public.profiles to anon, authenticated;
grant select, insert, update on public.learning_progress to anon, authenticated;

-- ==============================================================================
-- BioBuddy: Authoritative Student Profile Permissions & Idempotent Row Sync
-- Project URL: https://ydcksomyjcgpkytgafzn.supabase.co
-- Description:
-- 1. Explicitly grants SELECT, INSERT, UPDATE on public.profiles to authenticated & anon.
--    (Resolves Postgres error code 42501 "permission denied for table profiles").
-- 2. Ensures RLS policies allow authenticated users to select, insert, and update their own profile.
-- 3. Idempotently provisions missing profile rows for any existing auth.users (e.g. Ira Goswami).
-- 4. Ensures on_auth_user_created trigger is active for future signups.
-- ==============================================================================

-- 1. Explicit table grants (resolves Postgres 42501 permission denied)
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update on public.profiles to authenticated;
grant select on public.profiles to anon;
grant all on public.profiles to service_role;

-- 2. Enable Row Level Security (RLS) on public.profiles
alter table public.profiles enable row level security;

-- 3. Ensure clean RLS policies without dropping table
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'profiles' and policyname = 'Public profiles are viewable by everyone'
  ) then
    create policy "Public profiles are viewable by everyone"
      on public.profiles for select
      using (true);
  else
    alter policy "Public profiles are viewable by everyone"
      on public.profiles
      using (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'profiles' and policyname = 'Users can insert own profile'
  ) then
    create policy "Users can insert own profile"
      on public.profiles for insert
      with check (auth.uid() = id);
  else
    alter policy "Users can insert own profile"
      on public.profiles
      with check (auth.uid() = id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'profiles' and policyname = 'Users can update own profile'
  ) then
    create policy "Users can update own profile"
      on public.profiles for update
      using (auth.uid() = id)
      with check (auth.uid() = id);
  else
    alter policy "Users can update own profile"
      on public.profiles
      using (auth.uid() = id)
      with check (auth.uid() = id);
  end if;
end $$;

-- 4. Idempotently provision missing profile rows for any existing auth.users
-- This ensures students like Ira Goswami immediately have an authoritative profile row
insert into public.profiles (id, email, display_name, username, avatar, created_at, updated_at)
select
  u.id,
  u.email,
  coalesce(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', split_part(u.email, '@', 1), 'Scholar'),
  coalesce(u.raw_user_meta_data->>'username', split_part(u.email, '@', 1), 'scholar'),
  coalesce(u.raw_user_meta_data->>'avatar', '👩‍🔬'),
  coalesce(u.created_at, now()),
  now()
from auth.users u
where not exists (
  select 1 from public.profiles p where p.id = u.id
)
on conflict (id) do nothing;

-- 5. Auto-sync trigger on auth.users for any future student registrations
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public, auth
as $$
begin
  insert into public.profiles (id, email, display_name, username, avatar)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1), 'Scholar'),
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1), 'scholar'),
    coalesce(new.raw_user_meta_data->>'avatar', '👩‍🔬')
  )
  on conflict (id) do update
  set
    email = excluded.email,
    updated_at = now();
  return new;
end;
$$;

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

-- ==============================================================================
-- BioBuddy â€” Supabase Database Migration (Zero-Drop Edition)
-- Project URL: https://ydcksomyjcgpkytgafzn.supabase.co
-- Description: 100% additive & idempotent schema with ZERO DROP statements.
--              Safely creates or updates tables, RLS policies, and triggers
--              without triggering destructive operation warnings in Supabase.
-- Instructions: Run this script directly in the Supabase Dashboard SQL Editor.
-- ==============================================================================

-- 1. Create Student Profiles Table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text not null default 'Scholar',
  username text not null default 'scholar',
  avatar text not null default 'ðŸ‘©â€ðŸ”¬',
  bio text default '',
  course text default '',
  institution text default '',
  interests text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable RLS on profiles
alter table public.profiles enable row level security;

-- Profiles Policies: Create if missing, or update in-place without DROP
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


-- 2. Create Learning Progress Table
create table if not exists public.learning_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  lifetime_points integer not null default 0,
  weekly_points integer not null default 0,
  streak_days integer not null default 1,
  last_active_date date not null default current_date,
  quizzes_completed integer not null default 0,
  quizzes_correct integer not null default 0,
  quizzes_total_questions integer not null default 0,
  last_studied_subject_id text not null default 'molecular-biology',
  last_studied_subject_name text not null default 'Molecular Biology',
  last_studied_topic_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable RLS on learning_progress
alter table public.learning_progress enable row level security;

-- Learning Progress Policies: Create if missing, or update in-place without DROP
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'learning_progress' and policyname = 'Learning progress is viewable for leaderboard'
  ) then
    create policy "Learning progress is viewable for leaderboard"
      on public.learning_progress for select
      using (true);
  else
    alter policy "Learning progress is viewable for leaderboard"
      on public.learning_progress
      using (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'learning_progress' and policyname = 'Users can insert own learning progress'
  ) then
    create policy "Users can insert own learning progress"
      on public.learning_progress for insert
      with check (auth.uid() = user_id);
  else
    alter policy "Users can insert own learning progress"
      on public.learning_progress
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'learning_progress' and policyname = 'Users can update own learning progress'
  ) then
    create policy "Users can update own learning progress"
      on public.learning_progress for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  else
    alter policy "Users can update own learning progress"
      on public.learning_progress
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;
end $$;


-- 3. Create Quiz Scores Table (Append-Only Anti-Cheating Ledger)
create table if not exists public.quiz_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  attempt_id text not null,
  subject_id text not null,
  mode text not null default 'subject_quiz',
  score integer not null default 0,
  total_questions integer not null default 0,
  duration_seconds numeric not null default 0,
  accuracy_pct numeric not null default 0,
  integrity_flags text not null default '',
  completed_at timestamptz not null default now()
);

-- Index for fast lookup by user and completion time
create index if not exists idx_quiz_scores_user on public.quiz_scores(user_id, completed_at desc);

-- Enable RLS on quiz_scores
alter table public.quiz_scores enable row level security;

-- Quiz Scores Policies: Create if missing, or update in-place without DROP
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'quiz_scores' and policyname = 'Quiz scores are viewable for leaderboard'
  ) then
    create policy "Quiz scores are viewable for leaderboard"
      on public.quiz_scores for select
      using (true);
  else
    alter policy "Quiz scores are viewable for leaderboard"
      on public.quiz_scores
      using (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'quiz_scores' and policyname = 'Users can insert own quiz scores'
  ) then
    create policy "Users can insert own quiz scores"
      on public.quiz_scores for insert
      with check (auth.uid() = user_id);
  else
    alter policy "Users can insert own quiz scores"
      on public.quiz_scores
      with check (auth.uid() = user_id);
  end if;
end $$;


-- 4. Create User Badges & Achievements Table
create table if not exists public.user_badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  badge_id text not null,
  earned_at timestamptz not null default now(),
  constraint unique_user_badge unique(user_id, badge_id)
);

-- Enable RLS on user_badges
alter table public.user_badges enable row level security;

-- User Badges Policies: Create if missing, or update in-place without DROP
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'user_badges' and policyname = 'Users can view own badges'
  ) then
    create policy "Users can view own badges"
      on public.user_badges for select
      using (auth.uid() = user_id);
  else
    alter policy "Users can view own badges"
      on public.user_badges
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'user_badges' and policyname = 'Users can insert own badges'
  ) then
    create policy "Users can insert own badges"
      on public.user_badges for insert
      with check (auth.uid() = user_id);
  else
    alter policy "Users can insert own badges"
      on public.user_badges
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'user_badges' and policyname = 'Users can update own badges'
  ) then
    create policy "Users can update own badges"
      on public.user_badges for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  else
    alter policy "Users can update own badges"
      on public.user_badges
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;
end $$;


-- 5. Auto-provision profile & learning_progress on new user signup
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
    nullif(split_part(new.email, '@', 1), ''),
    'Scholar'
  );

  insert into public.profiles (id, display_name, username)
  values (
    new.id,
    raw_name,
    coalesce(nullif(lower(regexp_replace(raw_name, '[^a-zA-Z0-9_]', '_', 'g')), ''), 'scholar')
  )
  on conflict (id) do nothing;

  insert into public.learning_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

-- Trigger on auth.users after signup (Created only if not already present)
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


-- 6. Explicit Least-Privilege Grants
-- Profiles and leaderboard standings are viewable by all scholars (anon and authenticated).
-- Write permissions are strictly granted only to authenticated scholars and enforced by RLS.
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;

grant select on public.learning_progress to anon, authenticated;
grant insert, update on public.learning_progress to authenticated;

grant select on public.quiz_scores to anon, authenticated;
grant insert on public.quiz_scores to authenticated;

grant select, insert, update on public.user_badges to authenticated;


-- ==============================================================================
-- 7. Persistent AI Chat History (Conversations & Thread Messages)
-- ==============================================================================

-- Conversations metadata table
create table if not exists public.ai_chat_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New Conversation',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for fast user conversation listing
create index if not exists idx_ai_conversations_user on public.ai_chat_conversations(user_id, updated_at desc);

-- Enable RLS on ai_chat_conversations
alter table public.ai_chat_conversations enable row level security;

-- ai_chat_conversations RLS Policies
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'ai_chat_conversations' and policyname = 'Users can select own ai conversations'
  ) then
    create policy "Users can select own ai conversations"
      on public.ai_chat_conversations for select
      using (auth.uid() = user_id);
  else
    alter policy "Users can select own ai conversations"
      on public.ai_chat_conversations
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'ai_chat_conversations' and policyname = 'Users can insert own ai conversations'
  ) then
    create policy "Users can insert own ai conversations"
      on public.ai_chat_conversations for insert
      with check (auth.uid() = user_id);
  else
    alter policy "Users can insert own ai conversations"
      on public.ai_chat_conversations
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'ai_chat_conversations' and policyname = 'Users can update own ai conversations'
  ) then
    create policy "Users can update own ai conversations"
      on public.ai_chat_conversations for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  else
    alter policy "Users can update own ai conversations"
      on public.ai_chat_conversations
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'ai_chat_conversations' and policyname = 'Users can delete own ai conversations'
  ) then
    create policy "Users can delete own ai conversations"
      on public.ai_chat_conversations for delete
      using (auth.uid() = user_id);
  else
    alter policy "Users can delete own ai conversations"
      on public.ai_chat_conversations
      using (auth.uid() = user_id);
  end if;
end $$;


-- Messages content table
create table if not exists public.ai_chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_chat_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'model', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

-- Indexes for fast conversation thread retrieval and user security checks
create index if not exists idx_ai_messages_conv on public.ai_chat_messages(conversation_id, created_at asc);
create index if not exists idx_ai_messages_user on public.ai_chat_messages(user_id);

-- Enable RLS on ai_chat_messages
alter table public.ai_chat_messages enable row level security;

-- ai_chat_messages RLS Policies
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'ai_chat_messages' and policyname = 'Users can select own ai messages'
  ) then
    create policy "Users can select own ai messages"
      on public.ai_chat_messages for select
      using (auth.uid() = user_id);
  else
    alter policy "Users can select own ai messages"
      on public.ai_chat_messages
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'ai_chat_messages' and policyname = 'Users can insert own ai messages'
  ) then
    create policy "Users can insert own ai messages"
      on public.ai_chat_messages for insert
      with check (auth.uid() = user_id);
  else
    alter policy "Users can insert own ai messages"
      on public.ai_chat_messages
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'ai_chat_messages' and policyname = 'Users can update own ai messages'
  ) then
    create policy "Users can update own ai messages"
      on public.ai_chat_messages for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  else
    alter policy "Users can update own ai messages"
      on public.ai_chat_messages
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'ai_chat_messages' and policyname = 'Users can delete own ai messages'
  ) then
    create policy "Users can delete own ai messages"
      on public.ai_chat_messages for delete
      using (auth.uid() = user_id);
  else
    alter policy "Users can delete own ai messages"
      on public.ai_chat_messages
      using (auth.uid() = user_id);
  end if;
end $$;

-- Explicit Least-Privilege Grants for AI Chat
grant select, insert, update, delete on public.ai_chat_conversations to authenticated;
grant select, insert, update, delete on public.ai_chat_messages to authenticated;


-- ==============================================================================
-- 8. Create Electronic Lab Notebook (ELN) Table
-- ==============================================================================
create table if not exists public.lab_notebook_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Untitled Experiment',
  category text not null default 'General Laboratory',
  objectives text default '',
  materials text default '',
  procedure text default '',
  observations text default '',
  conclusions text default '',
  attached_tools jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_eln_entries_user on public.lab_notebook_entries(user_id, created_at desc);
alter table public.lab_notebook_entries enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'lab_notebook_entries' and policyname = 'Users can select own lab notebook entries'
  ) then
    create policy "Users can select own lab notebook entries"
      on public.lab_notebook_entries for select
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'lab_notebook_entries' and policyname = 'Users can insert own lab notebook entries'
  ) then
    create policy "Users can insert own lab notebook entries"
      on public.lab_notebook_entries for insert
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'lab_notebook_entries' and policyname = 'Users can update own lab notebook entries'
  ) then
    create policy "Users can update own lab notebook entries"
      on public.lab_notebook_entries for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'lab_notebook_entries' and policyname = 'Users can delete own lab notebook entries'
  ) then
    create policy "Users can delete own lab notebook entries"
      on public.lab_notebook_entries for delete
      using (auth.uid() = user_id);
  end if;
end $$;

grant select, insert, update, delete on public.lab_notebook_entries to authenticated;


-- ==============================================================================
-- 9. Create GATE XL & CSIR NET Exam Attempts Table
-- ==============================================================================
create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  attempt_id text not null,
  exam text not null default 'gate-xl',
  mode text not null default 'subject_wise',
  subject_codes text[] default '{}'::text[],
  raw_score numeric not null default 0,
  max_score numeric not null default 0,
  accuracy_pct numeric not null default 0,
  duration_seconds integer not null default 0,
  detail_json jsonb default '{}'::jsonb,
  completed_at timestamptz not null default now()
);

create index if not exists idx_exam_attempts_user on public.exam_attempts(user_id, completed_at desc);
create index if not exists idx_exam_attempts_exam on public.exam_attempts(exam, mode);

alter table public.exam_attempts enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'exam_attempts' and policyname = 'Users can select own exam attempts'
  ) then
    create policy "Users can select own exam attempts"
      on public.exam_attempts for select
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'exam_attempts' and policyname = 'Users can insert own exam attempts'
  ) then
    create policy "Users can insert own exam attempts"
      on public.exam_attempts for insert
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'exam_attempts' and policyname = 'Users can update own exam attempts'
  ) then
    create policy "Users can update own exam attempts"
      on public.exam_attempts for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'exam_attempts' and policyname = 'Users can delete own exam attempts'
  ) then
    create policy "Users can delete own exam attempts"
      on public.exam_attempts for delete
      using (auth.uid() = user_id);
  end if;
end $$;

grant select, insert, update, delete on public.exam_attempts to authenticated;


-- ==============================================================================
-- 10. Create Private User Activity Events Table (Privacy-Conscious Analytics)
-- ==============================================================================
create table if not exists public.user_activity_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  feature text not null,
  action text not null default 'view',
  created_at timestamptz not null default now()
);

-- Reporting indexes
create index if not exists idx_activity_feature_time on public.user_activity_events(feature, created_at desc);
create index if not exists idx_activity_user_time on public.user_activity_events(user_id, created_at desc);
create index if not exists idx_activity_created_at on public.user_activity_events(created_at desc);

-- Enable RLS
alter table public.user_activity_events enable row level security;

-- Policies:
-- 1. Authenticated users can insert their own activity records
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

  -- 2. Authenticated users can only read their own activity records (Students CANNOT inspect other students' activity)
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'user_activity_events' and policyname = 'Users can select own activity events'
  ) then
    create policy "Users can select own activity events"
      on public.user_activity_events for select
      using (auth.uid() = user_id);
  end if;
end $$;

-- Explicit Least-Privilege Grants
grant insert, select on public.user_activity_events to authenticated;
grant insert on public.user_activity_events to anon;

-- Universal Table & Schema Permissions for anon & authenticated roles under RLS
grant usage on schema public to anon, authenticated;
grant select, insert, update on all tables in schema public to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
alter default privileges in schema public grant select, insert, update on tables to anon, authenticated;
alter default privileges in schema public grant usage, select on sequences to anon, authenticated;

-- Automatic Account Sync Trigger: When a new user signs up in auth.users, create profiles & learning_progress
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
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
  on conflict (id) do update set
    email = excluded.email,
    display_name = case when public.profiles.display_name = 'Scholar' then excluded.display_name else public.profiles.display_name end,
    updated_at = now();

  insert into public.learning_progress (user_id, lifetime_points, weekly_points, streak_days)
  values (new.id, 0, 0, 1)
  on conflict (user_id) do nothing;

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

-- Retroactive sync for all existing auth.users into profiles and learning_progress
insert into public.profiles (id, email, display_name, username, avatar)
select
  id,
  email,
  coalesce(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name', split_part(email, '@', 1), 'Scholar'),
  coalesce(raw_user_meta_data->>'username', split_part(email, '@', 1), 'scholar'),
  coalesce(raw_user_meta_data->>'avatar', '👩‍🔬')
from auth.users
on conflict (id) do nothing;

insert into public.learning_progress (user_id, lifetime_points, weekly_points, streak_days)
select id, 0, 0, 1 from auth.users
on conflict (user_id) do nothing;

-- Admin Directory RPC function
create or replace function public.get_admin_student_directory()
returns table (
  id uuid,
  email text,
  display_name text,
  username text,
  avatar text,
  email_confirmed_at timestamptz,
  created_at timestamptz,
  last_sign_in_at timestamptz,
  lifetime_points integer,
  quizzes_completed integer
)
language sql
security definer
set search_path = public, auth
as $$
  select
    u.id,
    u.email::text,
    coalesce(p.display_name, u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', split_part(u.email, '@', 1), 'Scholar')::text as display_name,
    coalesce(p.username, u.raw_user_meta_data->>'username', split_part(u.email, '@', 1), 'scholar')::text as username,
    coalesce(p.avatar, '👩‍🔬')::text as avatar,
    u.email_confirmed_at,
    u.created_at,
    u.last_sign_in_at,
    coalesce(lp.lifetime_points, 0)::integer as lifetime_points,
    coalesce(lp.quizzes_completed, 0)::integer as quizzes_completed
  from auth.users u
  left join public.profiles p on p.id = u.id
  left join public.learning_progress lp on lp.user_id = u.id
  order by u.created_at desc;
$$;

grant execute on function public.get_admin_student_directory() to authenticated, anon;



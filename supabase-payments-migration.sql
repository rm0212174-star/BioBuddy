-- ==============================================================================
-- BioBuddy — Daily Paid Custom Practice System (Supabase Migration)
-- File: supabase-payments-migration.sql
--
-- Description: 100% additive & idempotent schema with ZERO DROP statements.
--   - public.payments: Verified & pending Razorpay order/payment records (INR / paise)
--   - public.practice_entitlements: Exam-specific daily passes (expires at midnight IST)
--   - public.payment_webhook_events: Idempotency log for Razorpay webhook events
--
-- Security:
--   - RLS enabled on all three tables.
--   - Authenticated students can ONLY SELECT their own payments & entitlements.
--   - Students can NEVER INSERT, UPDATE, or DELETE payments or entitlements directly.
--   - All writes happen exclusively server-side via SUPABASE_SERVICE_ROLE_KEY.
--
-- Instructions: Run this script in the Supabase Dashboard SQL Editor.
-- ==============================================================================

-- 1. Payments Table
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text not null default '',
  user_name text not null default '',
  gateway text not null default 'razorpay',
  gateway_order_id text not null unique,
  gateway_payment_id text unique,
  gateway_signature text default '',
  amount integer not null check (amount = 2000),
  currency text not null default 'INR' check (currency = 'INR'),
  exam_type text not null check (exam_type in ('csir-net', 'gate-xl')),
  payment_status text not null default 'created'
    check (payment_status in ('created', 'pending', 'authorized', 'captured', 'failed', 'cancelled')),
  payment_method text not null default '',
  ist_date date not null,
  failure_reason text not null default '',
  created_at timestamptz not null default now(),
  verified_at timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists idx_payments_user_created
  on public.payments (user_id, created_at desc);

create index if not exists idx_payments_exam_status
  on public.payments (exam_type, payment_status);

create index if not exists idx_payments_ist_date
  on public.payments (ist_date desc);

-- 2. Practice Entitlements Table (One pass per exam per IST calendar day)
create table if not exists public.practice_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exam_type text not null check (exam_type in ('csir-net', 'gate-xl')),
  payment_id uuid not null unique references public.payments(id) on delete cascade,
  ist_date date not null,
  starts_at timestamptz not null default now(),
  expires_at timestamptz not null,
  status text not null default 'active' check (status in ('active', 'expired', 'revoked')),
  created_at timestamptz not null default now(),
  constraint uq_entitlement_user_exam_ist_date unique (user_id, exam_type, ist_date)
);

create index if not exists idx_entitlements_lookup
  on public.practice_entitlements (user_id, exam_type, ist_date, status);

-- 3. Webhook Event Idempotency Table
create table if not exists public.payment_webhook_events (
  event_id text primary key,
  event_type text not null,
  gateway_order_id text default '',
  gateway_payment_id text default '',
  processed_at timestamptz not null default now()
);

-- 4. Enable Row Level Security (RLS)
alter table public.payments enable row level security;
alter table public.practice_entitlements enable row level security;
alter table public.payment_webhook_events enable row level security;

-- 5. Least-Privilege RLS Policies (Idempotent)
do $$
begin
  -- Students can read ONLY their own payment records
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'payments' and policyname = 'Students can view own payments'
  ) then
    create policy "Students can view own payments"
      on public.payments for select
      to authenticated
      using (auth.uid() = user_id);
  else
    alter policy "Students can view own payments"
      on public.payments
      to authenticated
      using (auth.uid() = user_id);
  end if;

  -- Students can read ONLY their own practice entitlements
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'practice_entitlements' and policyname = 'Students can view own practice entitlements'
  ) then
    create policy "Students can view own practice entitlements"
      on public.practice_entitlements for select
      to authenticated
      using (auth.uid() = user_id);
  else
    alter policy "Students can view own practice entitlements"
      on public.practice_entitlements
      to authenticated
      using (auth.uid() = user_id);
  end if;
end $$;

-- Explicitly revoke direct client writes so students can NEVER self-grant passes
revoke insert, update, delete on public.payments from anon, authenticated;
revoke insert, update, delete on public.practice_entitlements from anon, authenticated;
revoke all on public.payment_webhook_events from anon, authenticated;

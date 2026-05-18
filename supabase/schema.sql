create extension if not exists "uuid-ossp";

create type plan_tier as enum ('free', 'pro', 'enterprise');
create type challenge_status as enum ('active', 'passed', 'failed');
create type emotional_risk as enum ('stable', 'elevated', 'critical');
create type trade_direction as enum ('long', 'short', 'none');
create type bias_type as enum ('bullish', 'bearish', 'neutral', 'no-trade');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  role text not null default 'trader',
  risk_per_trade numeric(5,2) not null default 1.00,
  daily_loss_limit numeric(5,2) not null default 5.00,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan plan_tier not null default 'free',
  stripe_customer_id text,
  stripe_subscription_id text,
  status text not null default 'active',
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);

create table public.api_usage (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade,
  route text not null,
  units integer not null default 1,
  created_at timestamptz not null default now()
);

create table public.market_analyses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete set null,
  symbol text not null,
  bias bias_type not null,
  confidence integer not null check (confidence between 0 and 100),
  analysis jsonb not null,
  ai_brief text,
  created_at timestamptz not null default now()
);

create table public.trade_setups (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade,
  symbol text not null,
  direction trade_direction not null,
  accepted boolean not null default false,
  entry_zone text not null,
  stop_loss numeric not null,
  take_profits numeric[] not null default '{}',
  invalidation_level numeric not null,
  confidence integer not null check (confidence between 0 and 100),
  risk_reward numeric(8,2) not null,
  risk_percent numeric(5,2) not null,
  reasoning jsonb not null,
  created_at timestamptz not null default now()
);

create table public.challenges (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  starting_balance numeric(12,2) not null check (starting_balance between 50 and 500),
  current_balance numeric(12,2) not null,
  target_balance numeric(12,2) not null,
  daily_loss_limit_percent numeric(5,2) not null default 5.00,
  max_drawdown_percent numeric(5,2) not null default 10.00,
  consistency_score numeric(5,2) not null default 100.00,
  emotional_risk emotional_risk not null default 'stable',
  status challenge_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.journal_entries (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  symbol text,
  title text not null,
  notes text,
  emotion text,
  mistakes text[] not null default '{}',
  outcome_r numeric(8,2),
  screenshot_url text,
  ai_insights jsonb,
  created_at timestamptz not null default now()
);

create table public.alerts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  channel text not null check (channel in ('telegram', 'discord', 'browser')),
  symbol text,
  condition jsonb not null,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.admin_audit_logs (
  id uuid primary key default uuid_generate_v4(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index idx_market_analyses_symbol_created on public.market_analyses(symbol, created_at desc);
create index idx_trade_setups_user_created on public.trade_setups(user_id, created_at desc);
create index idx_challenges_user_status on public.challenges(user_id, status);
create index idx_journal_user_created on public.journal_entries(user_id, created_at desc);
create index idx_api_usage_user_created on public.api_usage(user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.api_usage enable row level security;
alter table public.market_analyses enable row level security;
alter table public.trade_setups enable row level security;
alter table public.challenges enable row level security;
alter table public.journal_entries enable row level security;
alter table public.alerts enable row level security;
alter table public.admin_audit_logs enable row level security;

create policy "profiles are user readable" on public.profiles for select using (auth.uid() = id);
create policy "profiles are user writable" on public.profiles for update using (auth.uid() = id);

create policy "subscriptions are user readable" on public.subscriptions for select using (auth.uid() = user_id);
create policy "usage is user readable" on public.api_usage for select using (auth.uid() = user_id);

create policy "analyses are owner readable" on public.market_analyses for select using (auth.uid() = user_id or user_id is null);
create policy "setups are owner readable" on public.trade_setups for select using (auth.uid() = user_id);
create policy "setups are owner insertable" on public.trade_setups for insert with check (auth.uid() = user_id);

create policy "challenges are owner readable" on public.challenges for select using (auth.uid() = user_id);
create policy "challenges are owner writable" on public.challenges for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "journal is owner readable" on public.journal_entries for select using (auth.uid() = user_id);
create policy "journal is owner writable" on public.journal_entries for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "alerts are owner readable" on public.alerts for select using (auth.uid() = user_id);
create policy "alerts are owner writable" on public.alerts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "admin audit readable by admins" on public.admin_audit_logs for select using (
  exists (select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));

  insert into public.subscriptions (user_id, plan)
  values (new.id, 'free');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- VARAD.OS 3.0 starter schema
create table if not exists public.user_workspace (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  workspace_key text not null,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique(user_id, workspace_key)
);
alter table public.user_workspace enable row level security;
create policy "Users can read own workspace" on public.user_workspace
for select using (auth.uid() = user_id);
create policy "Users can insert own workspace" on public.user_workspace
for insert with check (auth.uid() = user_id);
create policy "Users can update own workspace" on public.user_workspace
for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

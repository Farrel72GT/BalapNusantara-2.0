create table public.saves (
  id uuid primary key references auth.users on delete cascade,
  data jsonb not null check (pg_column_size(data) < 500000)
);
alter table public.saves enable row level security;
create policy "data milik sendiri" on public.saves for all to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

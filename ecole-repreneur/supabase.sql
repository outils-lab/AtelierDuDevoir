-- École du repreneur : à exécuter une seule fois dans Supabase
-- (Supabase → SQL Editor → New query → coller → Run). Peut être relancé sans risque.
create table if not exists public.ecole_progression (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null,
  donnees jsonb not null default '{}'::jsonb,
  maj_le timestamptz not null default now(),
  primary key (user_id, id)
);
-- Chaque compte ne voit et ne modifie que ses propres lignes
alter table public.ecole_progression enable row level security;
drop policy if exists "ecole_progression_moi" on public.ecole_progression;
create policy "ecole_progression_moi" on public.ecole_progression
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

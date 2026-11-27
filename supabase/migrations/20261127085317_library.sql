-- Personal game library and its activity history. Every row belongs to one user.

create table public.library_entries (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  game_slug  text        not null check (char_length(game_slug) between 1 and 200),
  status     text        not null check (status in ('backlog', 'playing', 'completed', 'dropped')),
  rating     smallint    check (rating between 1 and 10),
  game       jsonb       not null check (jsonb_typeof(game) = 'object' and octet_length(game::text) <= 4000),
  added_at   timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, game_slug)
);

create table public.library_events (
  id          bigint generated always as identity primary key,
  user_id     uuid        not null references auth.users (id) on delete cascade,
  game_slug   text        not null,
  from_status text,
  to_status   text        not null,
  created_at  timestamptz not null default now()
);

create index library_events_user_recent on public.library_events (user_id, created_at desc);

alter table public.library_entries enable row level security;
alter table public.library_events enable row level security;

-- Signed-out visitors get nothing; signed-in users get only what the policies allow.
revoke all on public.library_entries, public.library_events from anon, authenticated;
grant select, insert, update, delete on public.library_entries to authenticated;
grant select on public.library_events to authenticated;

create policy "Read own entries" on public.library_entries
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add own entries" on public.library_entries
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Change own entries" on public.library_entries
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Remove own entries" on public.library_entries
  for delete to authenticated using ((select auth.uid()) = user_id);
create policy "Read own activity" on public.library_events
  for select to authenticated using ((select auth.uid()) = user_id);

-- History is written by the database only, so it cannot be forged from a browser.
-- The function lives in a schema the Data API does not expose.
create schema if not exists private;

create function private.log_library_status() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.library_events (user_id, game_slug, to_status)
    values (new.user_id, new.game_slug, new.status);
  elsif old.status is distinct from new.status then
    insert into public.library_events (user_id, game_slug, from_status, to_status)
    values (new.user_id, new.game_slug, old.status, new.status);
  end if;
  return null;
end
$$;

revoke execute on function private.log_library_status() from public;

create trigger library_entries_log
  after insert or update on public.library_entries
  for each row execute function private.log_library_status();

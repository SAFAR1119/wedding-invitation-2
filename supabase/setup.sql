-- Full setup for a NEW, empty Supabase project.
-- Run once: Dashboard → SQL Editor → paste all of this → Run.
-- Safe to run again (it skips what already exists).

-- 1) Guest invitations (one row per guest link).
create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  token text not null unique,
  guest_name text not null,
  salutation text not null default 'প্রিয়',
  event_ids text[] not null default '{}',
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists invitations_created_by_idx
  on public.invitations (created_by, created_at desc);

alter table public.invitations enable row level security;

-- Signed-in admins manage only the invitations they created.
drop policy if exists "Admins read own invitations" on public.invitations;
create policy "Admins read own invitations"
  on public.invitations for select to authenticated
  using (created_by = (select auth.uid()));

drop policy if exists "Admins create own invitations" on public.invitations;
create policy "Admins create own invitations"
  on public.invitations for insert to authenticated
  with check (created_by = (select auth.uid()));

drop policy if exists "Admins delete own invitations" on public.invitations;
create policy "Admins delete own invitations"
  on public.invitations for delete to authenticated
  using (created_by = (select auth.uid()));

grant select, insert, delete on public.invitations to authenticated;
-- Guest pages read invitations on the server with the secret key.
grant select, insert, update, delete on public.invitations to service_role;

-- 2) RSVP answers from guests (one row per invitation + event).
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  event_id text not null,
  attending boolean not null,
  updated_at timestamptz not null default now(),
  unique (invitation_id, event_id)
);

alter table public.rsvps enable row level security;

-- Guests write through the server (secret key), so no public insert policy.
drop policy if exists "Admins read their guests' rsvps" on public.rsvps;
create policy "Admins read their guests' rsvps"
  on public.rsvps for select to authenticated
  using (
    exists (
      select 1 from public.invitations i
      where i.id = rsvps.invitation_id
        and i.created_by = (select auth.uid())
    )
  );

grant select, insert, update, delete on public.rsvps to service_role;
grant select on public.rsvps to authenticated;

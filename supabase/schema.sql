-- Reservations table for the China BBQ site.
-- Public (anon) users can only INSERT. Nobody can read reservations from the browser.
create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  reservation_date date not null,
  reservation_time time not null,
  guests int not null check (guests between 1 and 30),
  notes text
);

alter table public.reservations enable row level security;

drop policy if exists "anyone can request a reservation" on public.reservations;
create policy "anyone can request a reservation"
  on public.reservations for insert
  to anon, authenticated
  with check (true);

-- Speeds up "reservations for this day" lookups as the table grows.
create index if not exists reservations_date_idx on public.reservations (reservation_date);

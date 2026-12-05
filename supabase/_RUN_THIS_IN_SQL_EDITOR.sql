-- Tradycja Siedlnica — WKLĘJ CAŁOŚĆ do Supabase → SQL Editor → Run.
-- Idempotentne (można uruchamiać wiele razy). Kolejność: 0002, potem 0003.
--
-- 0002: zdjęcie tablicy rodowodowej konia (naprawia „nie działa rodowód").
alter table public.horse_pedigree
  add column if not exists image_url text,
  add column if not exists image_alt text;
--
-- 0003: płeć to tylko ogier/klacz/wałach (źrebak to wiek, nie płeć).
update public.horses set sex = 'klacz' where sex = 'zrebak' and (name ilike '%iskra%' or name ilike '%klacz%');
update public.horses set sex = 'ogier' where sex = 'zrebak';
alter table public.horses drop constraint if exists horses_sex_check;
alter table public.horses
  add constraint horses_sex_check check (sex in ('ogier','klacz','walach'));
--
-- 0005: tłumaczenia EN/DE (kolumna translations, format { "en": { pole: tekst } }).
alter table public.horses add column if not exists translations jsonb not null default '{}';
alter table public.horse_videos add column if not exists translations jsonb not null default '{}';
alter table public.stallions add column if not exists translations jsonb not null default '{}';
alter table public.legends add column if not exists translations jsonb not null default '{}';
alter table public.offers add column if not exists translations jsonb not null default '{}';
alter table public.albums add column if not exists translations jsonb not null default '{}';
alter table public.timeline_entries add column if not exists translations jsonb not null default '{}';

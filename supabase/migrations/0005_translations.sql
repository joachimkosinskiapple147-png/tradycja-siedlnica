-- Tłumaczenia EN/DE w formacie { "en": { pole: tekst }, "de": { ... } }.
-- Puste = fallback do polskiej wartości. Bez migracji danych.
alter table public.horses add column if not exists translations jsonb not null default '{}';
alter table public.horse_videos add column if not exists translations jsonb not null default '{}';
alter table public.stallions add column if not exists translations jsonb not null default '{}';
alter table public.legends add column if not exists translations jsonb not null default '{}';
alter table public.offers add column if not exists translations jsonb not null default '{}';
alter table public.albums add column if not exists translations jsonb not null default '{}';
alter table public.timeline_entries add column if not exists translations jsonb not null default '{}';

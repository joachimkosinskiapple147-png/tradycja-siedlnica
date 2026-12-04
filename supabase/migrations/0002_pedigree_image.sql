-- 0002: zdjęcie tablicy rodowodowej konia (naprawa „nie działa rodowód")
alter table public.horse_pedigree
  add column if not exists image_url text,
  add column if not exists image_alt text;

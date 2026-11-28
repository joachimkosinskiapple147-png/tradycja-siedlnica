-- ============================================================================
--  Tradycja Siedlnica — migracja 20261128: naprawa zapisu ogierów (stanówka)
--  Uruchom w Supabase → SQL Editor (zaznacz cały plik i kliknij Run).
--
--  PO CO: zakładka Stanówka w panelu zgłaszała „Nie udało się zapisać ogiera".
--  Najczęstsza przyczyna to brak polityk zapisu (RLS) albo brak kolumn
--  dodanych później (gallery/videos/damsire/.../full_name) w starszych bazach.
--  Ten skrypt jest addytywny i idempotentny (bezpieczny do wielokrotnego
--  uruchomienia). NIE usuwa tabel ani wierszy, NIE rusza koni.
-- ============================================================================

-- 1) Kolumny ogierów (jak w supabase/migrations/20261116_profile_galleries.sql
--    + pełna nazwa rodowodowa edytowalna z panelu).
alter table public.stallions
  add column if not exists full_name text,
  add column if not exists gallery jsonb not null default '[]',
  add column if not exists videos jsonb not null default '[]',
  add column if not exists damsire text,
  add column if not exists sire_line text,
  add column if not exists dam_line text,
  add column if not exists pedigree_image_url text,
  add column if not exists pedigree_image_alt text;

-- 2) RLS: pełny CRUD ogierów tylko dla administratorów
--    (wzorzec jak w 20261013_admin_rsl.sql). Publiczny odczyt BEZ ZMIAN.
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'stallions' and policyname = 'stallions_auth_all'
  ) then
    create policy stallions_auth_all on public.stallions
      for all to authenticated using (public.is_admin()) with check (public.is_admin());
  end if;
end $$;

-- 3) Kontrolnie: admin musi istnieć, inaczej panel nie zapisze NICZEGO
--    (koni też nie). Jeśli poniższe zapytanie zwróci 0 wierszy, dodaj siebie:
--      insert into public.admins (user_id)
--      select id from auth.users where email = 'tradycja.siedlnica@gmail.com'
--      on conflict (user_id) do nothing;
select count(*) as admins_count from public.admins;

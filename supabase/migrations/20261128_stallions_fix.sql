-- ============================================================================
--  Tradycja Siedlnica — NAPRAWA ZAPISU panelu (2026-11-28, JEDYNY PLIK DO RUN)
--  Uruchom w Supabase → SQL Editor: wklej CAŁOŚĆ i kliknij Run.
--
--  DLACZEGO: w bazie brakuje dwóch migracji z repo (supabase/migrations/):
--    1) 20261013_admin_rsl.sql — BEZ NIEJ administrator NIE MOŻE NIC zapisać
--       w tabelach riders / stallions / legends (ogiery, jeźdźcy, legendy):
--       dodawanie kończy się błędem, lista jest pusta, edycja daje 404.
--       Konie działają, bo ich uprawnienia przyszły z schema.sql.
--    2) 20261116_profile_galleries.sql — BEZ NIEJ brakuje kolumn
--       gallery / videos / damsire / sire_line / dam_line / pedigree_image_*
--       (panel je obsługuje, baza ich nie ma — sprawdzone 28.11).
--
--  Ten plik zawiera OBIE zaległości w wersji bezpiecznej: addytywny,
--  idempotentny (można klikać Run wiele razy). NIC nie usuwa, NIE rusza koni.
-- ============================================================================

-- ── 1) Brakująca kolumna: telefon jeźdźcy ───────────────────────────────────
alter table public.riders add column if not exists phone text;

-- ── 2) Brakujące kolumny ogierów (galeria / filmy / drzewo rodowodowe) ──────
alter table public.stallions
  add column if not exists gallery jsonb not null default '[]',
  add column if not exists videos jsonb not null default '[]',
  add column if not exists damsire text,
  add column if not exists sire_line text,
  add column if not exists dam_line text,
  add column if not exists pedigree_image_url text,
  add column if not exists pedigree_image_alt text;

-- ── 3) Brakujące kolumny legend (galeria / filmy) ────────────────────────────
alter table public.legends
  add column if not exists gallery jsonb not null default '[]',
  add column if not exists videos jsonb not null default '[]';

-- ── 4) Uprawnienia: pełny CRUD ogierów / jeźdźców / legend dla adminów ───────
--    Publiczny odczyt BEZ ZMIAN (goście widzą tylko opublikowane).
do $$
declare t text;
begin
  foreach t in array array['riders', 'stallions', 'legends'] loop
    execute format('drop policy if exists %I_auth_all on public.%I;', t, t);
    execute format(
      'create policy %I_auth_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin());',
      t, t
    );
  end loop;
end $$;

-- ── 5) Kontrola: administrator musi istnieć ──────────────────────────────────
--    Jeśli poniższe zwróci 0 — panel nie zapisze NICZEGO. Wtedy uruchom:
--      insert into public.admins (user_id)
--      select id from auth.users where email = 'tradycja.siedlnica@gmail.com'
--      on conflict (user_id) do nothing;
select count(*) as admins_count from public.admins;

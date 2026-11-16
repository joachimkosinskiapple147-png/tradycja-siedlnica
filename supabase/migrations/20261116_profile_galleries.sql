-- Galerie, filmy i drzewo genealogiczne dla stanówki i legend.
-- Panel działa też przed zastosowaniem tej migracji: zapis w src/actions/team.ts
-- najpierw próbuje z nowymi kolumnami, a przy błędzie "column"/"schema cache"
-- powtarza zapis bez nich (fallback kompatybilny); odczyt w queries.ts
-- defensywnie obsługuje brak kolumn (puste galerie/filmy, brak pól rodowodu).

alter table stallions
  add column if not exists gallery jsonb not null default '[]',
  add column if not exists videos jsonb not null default '[]',
  add column if not exists damsire text,
  add column if not exists sire_line text,
  add column if not exists dam_line text,
  add column if not exists pedigree_image_url text,
  add column if not exists pedigree_image_alt text;

alter table legends
  add column if not exists gallery jsonb not null default '[]',
  add column if not exists videos jsonb not null default '[]';

-- riders: bez zmian (jedno zdjęcie profilowe).

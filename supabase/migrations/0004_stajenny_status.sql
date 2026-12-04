-- 0004: status „stajenny" — zwykły koń nie na sprzedaż (widoczny w Koniach, nigdy w Na sprzedaż)
alter table public.horses drop constraint if exists horses_status_check;
alter table public.horses
  add constraint horses_status_check check (status in ('na_sprzedaz','zarezerwowany','sprzedany','stajenny','niedostepny'));

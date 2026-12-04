-- 0003: płeć to tylko ogier/klacz/wałach (źrebak to wiek, nie płeć)
-- Najpierw przepnij stare wiersze, potem zaostrz check.
update public.horses set sex = 'klacz' where sex = 'zrebak' and (name ilike '%iskra%' or name ilike '%klacz%');
update public.horses set sex = 'ogier' where sex = 'zrebak';
alter table public.horses drop constraint if exists horses_sex_check;
alter table public.horses
  add constraint horses_sex_check check (sex in ('ogier','klacz','walach'));

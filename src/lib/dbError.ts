/** Wyciąga czytelny tekst błędu z Supabase/PostgREST (zwykłe obiekty, nie Error). */
export function dbErr(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === 'object' && e !== null) {
    const o = e as Record<string, unknown>;
    const parts = [o.message, o.details, o.hint, o.code]
      .filter((x) => typeof x === 'string' && x)
      .join(' · ');
    if (parts) return parts.slice(0, 300);
    try {
      return JSON.stringify(e).slice(0, 300);
    } catch {
      /* fallthrough */
    }
  }
  return String(e).slice(0, 300);
}

/** Mapuje techniczny błąd na podpowiedź po polsku. */
export function dbHint(e: unknown): string {
  const m = dbErr(e);
  if (/row-level security|RLS|policy|42501/i.test(m))
    return 'Baza odrzuciła zapis (uprawnienia RLS). Sprawdź, czy Twoje konto jest w tabeli admins i czy schemat jest aktualny.';
  if (/column|42703|PGRST204|schema cache/i.test(m))
    return 'Baza nie ma takiej kolumny — prawdopodobnie nie uruchomiono migracji (supabase/*.sql).';
  if (/duplicate|23505|already exists/i.test(m))
    return 'Taki wpis już istnieje (duplikat slug/nazwy).';
  if (/bucket|storage|404|not found/i.test(m))
    return 'Problem z magazynem zdjęć (bucket media). Sprawdź Storage w Supabase.';
  if (/network|fetch|Failed to fetch/i.test(m))
    return 'Brak połączenia z bazą. Sprawdź internet i adres Supabase.';
  return '';
}

import { slugify } from './utils';

/**
 * Slug zawsze z nazwy — panel nigdy nie pyta o adres URL.
 * Przy edycji ignoruje własny wiersz, przy kolizji dopina -2, -3...
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function uniqueSlug(supabase: any, table: string, name: string, ignoreId?: string | null): Promise<string> {
  const base = slugify(name) || 'wpis';
  let candidate = base;
  for (let i = 2; i < 200; i++) {
    const { data } = await supabase.from(table).select('id').eq('slug', candidate).limit(2);
    const taken = ((data ?? []) as { id: string }[]).some((r) => r.id !== ignoreId);
    if (!taken) return candidate;
    candidate = `${base}-${i}`;
  }
  return `${base}-${Date.now()}`;
}

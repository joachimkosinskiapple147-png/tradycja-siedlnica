/** Helpery współdzielone przez akcje serwera (bez 'use server' — zwykłe funkcje). */

/** Odczytuje translations_json z formularza (tylko niepuste stringi / listy). */
export function parseTranslationsJson(fd: FormData): Record<string, Record<string, string | string[]>> {
  try {
    const raw = fd.get('translations_json');
    if (typeof raw !== 'string' || !raw.trim()) return {};
    const v = JSON.parse(raw) as unknown;
    if (!v || typeof v !== 'object') return {};
    const out: Record<string, Record<string, string | string[]>> = {};
    for (const lang of ['en', 'de']) {
      const o = (v as Record<string, unknown>)[lang];
      if (o && typeof o === 'object') {
        const clean: Record<string, string | string[]> = {};
        for (const [k, val] of Object.entries(o)) {
          if (typeof val === 'string' && val.trim()) clean[k] = val;
          else if (Array.isArray(val)) {
            const list = (val as unknown[]).filter((x) => typeof x === 'string') as string[];
            if (list.length) clean[k] = list;
          }
        }
        if (Object.keys(clean).length) out[lang] = clean;
      }
    }
    return out;
  } catch {
    return {};
  }
}

/** Czy błąd Supabase oznacza brak kolumny (stara baza bez migracji)? */
export function isMissingColumnErr(e: unknown): boolean {
  const msg = e instanceof Error ? e.message : typeof e === 'object' && e !== null ? JSON.stringify(e) : String(e);
  return /column|schema cache|PGRST204|42703/i.test(msg);
}

/** Odczytuje JSON z ukrytego inputu (słownik en/de do page_content). */
export function parseLangJson(fd: FormData, key: string): Record<string, unknown> {
  try {
    const raw = fd.get(key);
    if (typeof raw !== 'string' || !raw.trim()) return {};
    const v = JSON.parse(raw) as unknown;
    return v && typeof v === 'object' ? (v as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

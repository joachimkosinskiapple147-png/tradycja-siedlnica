import { formatDatePl } from '@/lib/utils';

export interface AchievementEntry {
  /** Data ISO (YYYY-MM-DD) — opcjonalna, ale zalecana. */
  date?: string;
  /** Co się wydarzyło — wymagane. */
  title: string;
  /** Gdzie / szczegóły — opcjonalne. */
  place?: string;
}

/**
 * Osiągnięcia trzymamy w JEDNEJ kolumnie tekstowej jako JSON
 * ([{d,t,p}]) — bez migracji bazy, działa od razu.
 * Stary zwykły tekst (sprzed osi czasu) pokazujemy jako jeden wpis.
 */
export function parseAchievements(raw?: string | null): AchievementEntry[] {
  if (!raw) return [];
  const text = raw.trim();
  if (!text) return [];
  if (text.startsWith('[')) {
    try {
      const arr = JSON.parse(text) as unknown;
      if (Array.isArray(arr)) {
        return arr
          .map((e) => {
            if (typeof e === 'string') return { title: e.trim() };
            if (typeof e === 'object' && e !== null) {
              const o = e as Record<string, unknown>;
              const title = String(o.t ?? o.title ?? '').trim();
              if (!title) return null;
              const date = typeof o.d === 'string' || typeof o.date === 'string' ? String(o.d ?? o.date) : undefined;
              const place = typeof o.p === 'string' || typeof o.place === 'string' ? String(o.p ?? o.place).trim() || undefined : undefined;
              return { date, title, place };
            }
            return null;
          })
          .filter((e): e is AchievementEntry => e !== null);
      }
    } catch {
      /* nie JSON — spadamy do tekstu */
    }
  }
  // Zwykły tekst (także wielolinijkowy): każda niepusta linia to wpis.
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-•*\s]+/, '').trim())
    .filter(Boolean)
    .map((title) => ({ title }));
}

export function serializeAchievements(rows: AchievementEntry[]): string {
  const clean = rows
    .map((r) => ({ d: r.date?.trim() || undefined, t: r.title.trim(), p: r.place?.trim() || undefined }))
    .filter((r) => r.t);
  if (!clean.length) return '';
  // Jeden wpis bez daty i miejsca zapisujemy jako zwykły tekst (czytelny w bazie).
  if (clean.length === 1 && !clean[0].d && !clean[0].p) return clean[0].t;
  return JSON.stringify(clean);
}

export function formatAchievementDate(iso?: string): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return formatDatePl(iso);
}

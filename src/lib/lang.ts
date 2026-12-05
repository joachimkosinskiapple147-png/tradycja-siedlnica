export const LANGS = ['pl', 'en', 'de'] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_LABEL: Record<Lang, string> = { pl: 'Polski', en: 'English', de: 'Deutsch' };
export const LANG_SHORT: Record<Lang, string> = { pl: 'PL', en: 'EN', de: 'DE' };

/** Usuwa prefiks językowy ze ścieżki (do porównań i przełącznika). */
export function stripLang(pathname: string): string {
  const clean = pathname.replace(/^\/(en|de)(?=\/|$)/, '');
  return clean === '' ? '/' : clean;
}

/** Dokleja prefiks językowy do ścieżki wewnętrznej (PL bez prefiksu). */
export function withLang(lang: Lang, href: string): string {
  if (lang === 'pl' || !href.startsWith('/') || href.startsWith('/admin')) return href;
  return href === '/' ? `/${lang}` : `/${lang}${href}`;
}

/** Data urodzenia / wydarzenia w lokalnym formacie. */
export function formatDateLoc(iso: string, lang: Lang): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : lang === 'de' ? 'de-DE' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(d);
  } catch {
    return iso;
  }
}

/** Wiek konia z rocznika — z poprawną odmianą. */
export function ageText(year: number | undefined, lang: Lang): string | null {
  if (!year) return null;
  const age = new Date().getFullYear() - year;
  if (lang === 'en') {
    if (age <= 0) return "this year's foal";
    return age === 1 ? '1 year' : `${age} years`;
  }
  if (lang === 'de') {
    if (age <= 0) return 'Fohlen des Jahrgangs';
    return age === 1 ? '1 Jahr' : `${age} Jahre`;
  }
  if (age <= 0) return 'źrebię tego rocznika';
  if (age === 1) return '1 rok';
  if (age >= 2 && age <= 4) return `${age} lata`;
  return `${age} lat`;
}

/** Dni tygodnia po polsku → lokalna nazwa (zostawia resztę napisu bez zmian). */
export function weekdayLoc(text: string, lang: Lang): string {
  if (lang === 'pl' || !text) return text;
  const en: Record<string, string> = {
    'Poniedziałek': 'Monday', 'Wtorek': 'Tuesday', 'Środa': 'Wednesday', 'Czwartek': 'Thursday',
    'Piątek': 'Friday', 'Sobota': 'Saturday', 'Niedziela': 'Sunday',
    'poniedziałek': 'Monday', 'wtorek': 'Tuesday', 'środa': 'Wednesday', 'czwartek': 'Thursday',
    'piątek': 'Friday', 'sobota': 'Saturday', 'niedziela': 'Sunday',
    'Pn': 'Mon', 'Wt': 'Tue', 'Śr': 'Wed', 'Czw': 'Thu', 'Pt': 'Fri', 'So': 'Sat', 'Nd': 'Sun',
  };
  const de: Record<string, string> = {
    'Poniedziałek': 'Montag', 'Wtorek': 'Dienstag', 'Środa': 'Mittwoch', 'Czwartek': 'Donnerstag',
    'Piątek': 'Freitag', 'Sobota': 'Samstag', 'Niedziela': 'Sonntag',
    'poniedziałek': 'Montag', 'wtorek': 'Dienstag', 'środa': 'Mittwoch', 'czwartek': 'Donnerstag',
    'piątek': 'Freitag', 'sobota': 'Samstag', 'niedziela': 'Sonntag',
    'Pn': 'Mo', 'Wt': 'Di', 'Śr': 'Mi', 'Czw': 'Do', 'Pt': 'Fr', 'So': 'Sa', 'Nd': 'So',
  };
  const map = lang === 'en' ? en : de;
  return text.replace(/[A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ]+/g, (w) => map[w] ?? w);
}
export function photosCount(n: number, lang: Lang): string {
  if (lang === 'en') return n === 1 ? '1 photo' : `${n} photos`;
  if (lang === 'de') return n === 1 ? '1 Foto' : `${n} Fotos`;
  if (n === 1) return '1 zdjęcie';
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} zdjęcia`;
  return `${n} zdjęć`;
}

import { headers } from 'next/headers';
import type { Lang } from './lang';

/** Język bieżącego żądania (ustawia middleware przez nagłówek x-lang). */
export function getLang(): Lang {
  try {
    const h = headers().get('x-lang');
    if (h === 'en' || h === 'de') return h;
  } catch {
    /* render statyczny / brak nagłówków — domyślnie polski */
  }
  return 'pl';
}

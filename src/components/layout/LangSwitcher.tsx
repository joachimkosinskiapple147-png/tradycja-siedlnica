'use client';

import { useEffect, useState } from 'react';
import { LANGS, LANG_SHORT, type Lang } from '@/lib/lang';
import { cn } from '@/lib/utils';

/** Przełącznik PL / EN / DE — ta sama podstrona w innym języku. */
export function LangSwitcher({ className }: { className?: string }) {
  const [path, setPath] = useState('/');
  useEffect(() => {
    setPath(window.location.pathname);
  }, []);
  const clean = path.replace(/^\/(en|de)(?=\/|$)/, '') || '/';

  const hrefFor = (lang: Lang) => (lang === 'pl' ? clean : clean === '/' ? `/${lang}` : `/${lang}${clean}`);
  const active: Lang = path.startsWith('/en') && (path === '/en' || path.startsWith('/en/'))
    ? 'en'
    : path.startsWith('/de') && (path === '/de' || path.startsWith('/de/'))
      ? 'de'
      : 'pl';

  return (
    <nav aria-label="Language / Język / Sprache" className={cn('flex items-center gap-0.5 rounded-full border border-navy/15 p-0.5', className)}>
      {LANGS.map((lang) => (
        <a
          key={lang}
          href={hrefFor(lang)}
          aria-current={active === lang ? 'true' : undefined}
          aria-label={lang === 'pl' ? 'Polski' : lang === 'en' ? 'English' : 'Deutsch'}
          className={cn(
            'rounded-full px-2 py-1 text-[0.68rem] font-bold tracking-wide2 transition-colors',
            active === lang ? 'bg-navy text-ivory' : 'text-navy/60 hover:text-navy'
          )}
        >
          {LANG_SHORT[lang]}
        </a>
      ))}
    </nav>
  );
}

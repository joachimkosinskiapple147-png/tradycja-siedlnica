'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { stripLang, withLang } from '@/lib/lang';
import { navItems } from '@/lib/dict';
import type { Lang } from '@/lib/lang';
import { t } from '@/lib/dict';
import { cn } from '@/lib/utils';
import { LangSwitcher } from './LangSwitcher';
import type { NavVisibility } from './Header';

export default function MobileNav({ open, onClose, phone, phoneHref, visibility, lang }: { open: boolean; onClose: () => void; phone: string; phoneHref: string; visibility?: NavVisibility; lang: Lang }) {
  const items = navItems(lang, visibility);
  const d = t(lang);
  const rawPath = usePathname();
  const current = stripLang(rawPath ?? '/');
  // Gdy adres się zmieni (nawigacja, wstecz), panel na pewno się zamyka.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
      window.addEventListener('keydown', onKey);
      return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
    }
  }, [open, onClose]);

  return (
    <div className={cn('fixed inset-0 z-[60] lg:hidden', open ? 'pointer-events-auto' : 'pointer-events-none')} aria-hidden={!open}>
      <button type="button" aria-label={d.menu.closeMenu} onClick={onClose}
        className={cn('absolute inset-0 bg-navy/60 backdrop-blur-[2px] transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')} />
      <div role="dialog" aria-modal="true" aria-label={d.menu.menu}
        className={cn('absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col rounded-l-3xl bg-navy text-ivory shadow-2xl transition-transform duration-400 ease-editorial', open ? 'translate-x-0' : 'translate-x-full')}>
        <div className="flex items-center justify-between border-b border-ivory/15 px-5 py-4">
          <span className="font-display text-xl font-medium">{d.menu.menu}</span>
          <button type="button" onClick={onClose} aria-label={d.menu.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory/80 hover:text-ivory">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav aria-label={d.menu.mobile} className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="space-y-1">
            {items.map((item, i) => (
              <li key={item.href}>
                <Link href={withLang(lang, item.href)} onClick={onClose}
                  className={cn('flex items-center gap-3 rounded-2xl px-3 py-3 font-display text-[1.35rem] font-medium transition-colors',
                    item.href === '/stanowka' ? 'bg-brass/15 text-brass-soft' : 'text-ivory/90 hover:bg-ivory/10 hover:text-ivory')}>
                  <span className="text-[0.65rem] font-sans tabular-nums text-brass-soft">{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2.5 border-t border-ivory/15 px-5 py-5">
          <div className="grid grid-cols-2 gap-2.5">
            <Link href={withLang(lang, "/konie")} onClick={onClose} className="btn-primary w-full !px-3 text-center">{d.nav.horses}</Link>
            <Link href={withLang(lang, "/stanowka")} onClick={onClose} className="btn-brass w-full !px-3 text-center">{d.nav.stallions}</Link>
          </div>
          <div className="flex justify-center">
            <LangSwitcher className="border-ivory/20 [&_a]:text-ivory/60" />
          </div>
          <a href={`tel:${phoneHref}`} className="block rounded-2xl bg-ivory/8 px-4 py-3 text-center">
            <span className="text-[0.65rem] uppercase tracking-eyebrow text-brass-soft">{d.forms.phone}</span>
            <span className="mt-0.5 block font-display text-xl font-medium">{phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

'use client';

import { LangLink } from '@/components/ui/LangLink';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function MobileCTA({ phoneHref }: { phoneHref: string }) {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (pathname?.startsWith('/admin')) return null;
  return (
    <div className={cn('fixed inset-x-3 bottom-3 z-40 transition-transform duration-500 ease-editorial md:hidden', shown ? 'translate-y-0' : 'translate-y-[140%]')}>
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-2 rounded-2xl border border-navy/10 bg-ivory/95 p-2 shadow-[0_16px_40px_-16px_rgba(16,26,36,0.5)] backdrop-blur-md">
        <a href={`tel:${phoneHref}`} className="flex items-center justify-center gap-1.5 rounded-xl py-3 text-[0.72rem] font-bold uppercase tracking-wide2 text-navy active:scale-[0.97]">
          Zadzwoń
        </a>
        <LangLink href="/konie" className="flex items-center justify-center rounded-xl bg-navy py-3 text-[0.72rem] font-bold uppercase tracking-wide2 text-ivory active:scale-[0.97]">
          Konie
        </LangLink>
        <LangLink href="/stanowka" className="flex items-center justify-center rounded-xl bg-brass py-3 text-[0.72rem] font-bold uppercase tracking-wide2 text-navy active:scale-[0.97]">
          Stanówka
        </LangLink>
      </div>
    </div>
  );
}

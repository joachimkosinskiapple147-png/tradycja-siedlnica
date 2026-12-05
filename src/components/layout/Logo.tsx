import Image from 'next/image';
import { SITE } from '@/lib/constants';

export default function Logo({ variant = 'light' }: { variant?: 'dark' | 'light' }) {
  const src = variant === 'light' ? '/images/brand/logo-badge-navy.png' : '/images/brand/logo-mark-cream.png';
  const textColor = variant === 'light' ? 'text-navy' : 'text-ivory';
  return (
    <span className="flex min-w-0 items-center gap-2 sm:gap-2.5">
      <Image src={src} alt="" width={52} height={52} className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-brass/30 sm:h-12 sm:w-12" priority />
      <span className={`flex min-w-0 flex-col leading-none ${textColor}`}>
        <span className="truncate font-display text-[1.02rem] font-semibold tracking-tight sm:text-[1.32rem]">Tradycja Siedlnica</span>
        <span className="mt-1 text-[0.55rem] font-semibold uppercase tracking-eyebrow opacity-70 sm:text-[0.6rem]">od {SITE.foundedYear}</span>
      </span>
    </span>
  );
}

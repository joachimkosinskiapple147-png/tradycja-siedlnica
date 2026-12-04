'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export type HeroSlide = {
  src: string;
  srcMobile?: string;
  alt: string;
  /** pozycja kadru przy object-cover, np. '50% 30%' żeby nie uciąć głowy */
  position?: string;
};

const DOT_LABELS = ['1', '2', '3', '4'];

/**
 * Kinowy slider hero: crossfade + powolny zoom (Ken Burns), kropki,
 * pauza przy reduced-motion i po najechaniu. Czysty CSS + jeden timer.
 */
export default function HeroSlider({
  slides,
  intervalMs = 6500,
}: {
  slides: HeroSlide[];
  intervalMs?: number;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (dir: number) => setActive((a) => (a + dir + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => go(1), intervalMs);
    return () => clearInterval(t);
  }, [paused, go, intervalMs, slides.length]);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {slides.map((s, i) => {
        const on = i === active;
        return (
          <div
            key={s.src}
            aria-hidden={!on}
            className={cn(
              'absolute inset-0 transition-opacity duration-[1400ms] ease-out',
              on ? 'z-[1] opacity-100' : 'z-0 opacity-0'
            )}
          >
            {/* Mobilna miniatura: lżejszy plik na iPhone, ten sam kadr */}
            <Image
              src={s.srcMobile ?? s.src}
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover md:hidden"
              style={{ objectPosition: s.position ?? '50% 35%' }}
            />
            <div className={cn('absolute inset-0 hidden md:block', on && 'animate-ken-burns')}>
              <Image
                src={s.src}
                alt={on ? s.alt : ''}
                fill
                sizes="100vw"
                priority={i === 0}
                className="object-cover"
                style={{ objectPosition: s.position ?? '50% 35%' }}
              />
            </div>
          </div>
        );
      })}
      {/* Kropki postępu */}
      {slides.length > 1 && (
        <div className="absolute bottom-16 left-1/2 z-[3] flex -translate-x-1/2 items-center gap-2 md:bottom-8">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Slajd ${DOT_LABELS[i] ?? i + 1}: ${s.alt}`}
              aria-current={i === active}
              className={cn(
                'h-2 rounded-full transition-all duration-500',
                i === active ? 'w-8 bg-ivory' : 'w-2 bg-ivory/50 hover:bg-ivory/80'
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type HeroSlide = {
  src: string;
  srcMobile?: string;
  alt: string;
  /** pozycja kadru przy object-cover, np. '50% 30%' żeby nie uciąć głowy */
  position?: string;
};

/**
 * Kinowy slider hero: <picture> serwuje lekki plik na iPhone, pełny na
 * MacBooka — jedna wersja na slajd, zero podwójnego pobierania.
 * Crossfade + powolny zoom, kropki, swipe, pauza na hover.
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
      role="region"
      aria-roledescription="karuzela"
      aria-label="Weronika Kosińska w akcji"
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
            <div className={cn('absolute inset-0', on && 'animate-ken-burns')}>
              <picture>
                {s.srcMobile && <source media="(max-width: 767px)" srcSet={s.srcMobile} />}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={on ? s.alt : ''}
                  sizes="100vw"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  decoding="async"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: s.position ?? '50% 35%' }}
                />
              </picture>
            </div>
          </div>
        );
      })}
      {slides.length > 1 && (
        <div className="absolute bottom-16 left-1/2 z-[3] flex -translate-x-1/2 items-center gap-2 md:bottom-8">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Slajd ${i + 1}: ${s.alt}`}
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

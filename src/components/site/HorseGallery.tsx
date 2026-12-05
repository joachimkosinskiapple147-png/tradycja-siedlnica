'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import type { HorseImage } from '@/lib/types';
import type { Lang } from '@/lib/lang';
import { t } from '@/lib/dict';
import { cn } from '@/lib/utils';
import Lightbox from '@/components/ui/Lightbox';

export default function HorseGallery({ images, name, lang }: { images: HorseImage[]; name: string; lang: Lang }) {
  const d = t(lang);
  const [active, setActive] = useState(0);
  const [box, setBox] = useState<number | null>(null);
  const startX = useRef(0);

  if (!images.length) return null;
  const main = images[active];
  const go = (dir: number) => setActive((a) => (a + dir + images.length) % images.length);

  return (
    <div>
      <div
        className="group relative block aspect-[3/2] w-full touch-pan-y select-none overflow-hidden bg-beige-soft"
        aria-label={d.gallery.swipeHint}
        onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 45 && images.length > 1) go(dx < 0 ? 1 : -1);
        }}
      >
        <button
          type="button"
          onClick={() => setBox(active)}
          className="absolute inset-0 h-full w-full"
          aria-label={d.gallery.enlarge}
        >
        <Image
          src={main.url}
          alt={main.alt || name}
          fill
          priority
          sizes="(max-width:1024px) 100vw, 60vw"
          className="img-fade object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
        />
          <span className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-navy opacity-0 transition-opacity group-hover:opacity-100">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
        </button>
        {/* Strzałki na mobile — duże cele dotykowe */}
        {images.length > 1 && (
          <>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label={d.gallery.prev}
              className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy/45 text-ivory backdrop-blur active:bg-navy/65 sm:opacity-0 sm:group-hover:opacity-100">‹</button>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label={d.gallery.next}
              className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy/45 text-ivory backdrop-blur active:bg-navy/65 sm:opacity-0 sm:group-hover:opacity-100">›</button>
            <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, i) => (
                <span key={i} className={i === active ? 'h-1.5 w-5 rounded-full bg-ivory' : 'h-1.5 w-1.5 rounded-full bg-ivory/55'} />
              ))}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={d.gallery.showPhoto(i + 1)}
              className={cn(
                'relative aspect-square overflow-hidden bg-beige-soft transition-opacity',
                i === active ? 'ring-2 ring-brass ring-offset-2 ring-offset-ivory' : 'opacity-70 hover:opacity-100'
              )}
            >
              <Image
                src={img.thumb || img.url}
                alt={img.alt || `${name} ${i + 1}`}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <Lightbox
        images={images.map((i) => ({ url: i.url, alt: i.alt || name, caption: i.caption }))}
        index={box}
        onClose={() => setBox(null)}
        rotateHint
        lang={lang}
      />
    </div>
  );
}

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Ornament } from '@/components/ui/Ornament';
import type { Lang } from '@/lib/lang';
import { t } from '@/lib/dict';
import Lightbox from '@/components/ui/Lightbox';
import type { Pedigree } from '@/lib/types';

type PedigreeWithImage = Pedigree & { image_url?: string; image_alt?: string };

function Branch({
  label,
  value,
  line,
}: {
  label: string;
  value?: string;
  line?: string;
}) {
  if (!value && !line) return null;
  return (
    <div className="flex h-full flex-col rounded-3xl border border-navy/10 bg-ivory p-5 shadow-[0_18px_45px_-30px_rgba(16,26,36,0.35)]">
      <div className="text-[0.62rem] font-bold uppercase tracking-eyebrow text-brass-deep">{label}</div>
      <div className="mt-2 font-display text-[1.35rem] font-bold leading-snug text-navy">
        {value || '—'}
      </div>
      {line && (
        <p className="mt-3 border-t border-navy/10 pt-3 text-[0.95rem] font-medium leading-relaxed text-charcoal/75">
          {line}
        </p>
      )}
    </div>
  );
}

export default function PedigreeDisplay({ pedigree, lang }: { pedigree?: Pedigree; lang: Lang }) {
  const d = t(lang);
  const [open, setOpen] = useState(false);
  const withImage = (pedigree ?? {}) as PedigreeWithImage;
  const imageUrl = withImage.image_url?.trim();
  // Rodowód wyświetlamy także gdy jest SAMO zdjęcie tablicy (bez tekstu).
  if (!pedigree || (!pedigree.sire && !pedigree.dam && !pedigree.damsire && !pedigree.notes && !imageUrl)) return null;
  const imageAlt = withImage.image_alt?.trim() || d.pedigree.pedigreeChart;

  return (
    <div className="rounded-3xl border border-brass/25 bg-cream p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.66rem] font-bold uppercase tracking-eyebrow text-brass-deep">
          {d.pedigree.tree}
        </span>
        <Ornament className="w-20" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Branch label={d.pedigree.father} value={pedigree.sire} line={pedigree.sire_line} />
        <Branch label={d.pedigree.mother} value={pedigree.dam} line={pedigree.dam_line} />
        <Branch label={d.pedigree.damsire} value={pedigree.damsire} />
      </div>

      {pedigree.notes && (
        <div className="mt-4 rounded-3xl border-l-4 border-brass/60 bg-ivory px-5 py-4">
          <p className="font-display text-[1.08rem] font-semibold italic leading-relaxed text-navy/90">
            {pedigree.notes}
          </p>
        </div>
      )}

      {imageUrl && (
        <figure className="-mx-5 mt-5 overflow-hidden border-y border-navy/10 bg-ivory sm:mx-0 sm:rounded-3xl sm:border">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group relative block aspect-[4/3] w-full touch-manipulation select-none sm:aspect-[16/10]"
            aria-label={d.pedigree.openFullscreen}
          >
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              sizes="(max-width:1024px) 100vw, 60vw"
              className="object-contain bg-ivory transition-transform duration-500 group-active:scale-[0.99]"
            />
            <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-navy/70 px-4 py-2 text-[0.7rem] font-bold uppercase tracking-wide2 text-ivory backdrop-blur active:bg-navy/85">
              {d.pedigree.tapToEnlarge}
            </span>
          </button>
          <div className="space-y-3 px-5 py-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="btn-brass w-full !py-4 text-[0.85rem] active:scale-[0.99]"
            >
              {d.pedigree.seeFullscreen} →
            </button>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[0.82rem] font-semibold text-charcoal/60">{imageAlt}</span>
              <a
                href={imageUrl}
                download
                className="link-underline text-[0.74rem] font-bold uppercase tracking-wide2 text-charcoal/50"
              >
                {d.pedigree.downloadFile}
              </a>
            </div>
          </div>
        </figure>
      )}

      <Lightbox
        images={imageUrl ? [{ url: imageUrl, alt: imageAlt }] : []}
        index={open ? 0 : null}
        onClose={() => setOpen(false)}
        rotateHint
        lang={lang}
      />
    </div>
  );
}

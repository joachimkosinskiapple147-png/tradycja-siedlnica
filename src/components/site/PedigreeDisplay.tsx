import Image from 'next/image';
import { Ornament } from '@/components/ui/Primitives';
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
      <div className="mt-2 font-display text-xl font-bold leading-snug text-navy">
        {value || '—'}
      </div>
      {line && (
        <p className="mt-3 border-t border-navy/10 pt-3 text-[0.9rem] font-medium leading-relaxed text-charcoal/75">
          {line}
        </p>
      )}
    </div>
  );
}

export default function PedigreeDisplay({ pedigree }: { pedigree?: Pedigree }) {
  if (!pedigree || (!pedigree.sire && !pedigree.dam && !pedigree.notes)) return null;
  const withImage = pedigree as PedigreeWithImage;
  const imageUrl = withImage.image_url?.trim();
  const imageAlt = withImage.image_alt?.trim() || 'Tablica rodowodowa';

  return (
    <div className="rounded-3xl border border-brass/25 bg-cream p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.66rem] font-bold uppercase tracking-eyebrow text-brass-deep">
          Drzewo genealogiczne
        </span>
        <Ornament className="w-20" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Branch label="Ojciec" value={pedigree.sire} line={pedigree.sire_line} />
        <Branch label="Matka" value={pedigree.dam} line={pedigree.dam_line} />
        <Branch label="Ojciec matki" value={pedigree.damsire} />
      </div>

      {pedigree.notes && (
        <div className="mt-4 rounded-3xl border-l-4 border-brass/60 bg-ivory px-5 py-4">
          <p className="font-display text-[1.02rem] font-semibold italic leading-relaxed text-navy/90">
            {pedigree.notes}
          </p>
        </div>
      )}

      {imageUrl && (
        <figure className="mt-5 overflow-hidden rounded-3xl border border-navy/10 bg-ivory">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              sizes="(max-width:1024px) 100vw, 60vw"
              className="object-contain bg-ivory"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3">
            <span className="text-[0.78rem] font-semibold text-charcoal/60">{imageAlt}</span>
            <a
              href={imageUrl}
              download
              className="link-underline text-[0.72rem] font-bold uppercase tracking-wide2 text-navy"
            >
              Pobierz
            </a>
          </figcaption>
        </figure>
      )}
    </div>
  );
}

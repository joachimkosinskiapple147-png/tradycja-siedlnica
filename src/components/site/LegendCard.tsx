import { LangLink } from '@/components/ui/LangLink';
import Image from 'next/image';
import type { Legend } from '@/lib/types';
import { Ornament } from '@/components/ui/Primitives';
import type { Lang } from '@/lib/lang';
import { t } from '@/lib/dict';

export default function LegendCard({ legend, priority = false, lang }: { legend: Legend; priority?: boolean; lang: Lang }) {
  const d = t(lang);
  return (
    <LangLink href={`/legendy/${legend.slug}`} className="group block animate-pop">
      <article className="card-app card-lift flex h-full flex-col !rounded-3xl !border-brass/50 ring-1 ring-inset ring-brass/30">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
          <Image src={legend.image.url} alt={legend.image.alt || legend.name} fill priority={priority}
            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.05]" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/65 to-transparent" aria-hidden="true" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-navy/85 px-3 py-1 text-[0.64rem] font-bold uppercase tracking-wide2 text-brass-soft backdrop-blur">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-brass-soft" />
            {d.pages.legend.cardBadge}
          </span>
          {legend.where_now && (
            <span className="absolute bottom-3 left-3 right-3 truncate rounded-2xl bg-ivory/90 px-3 py-1.5 text-[0.72rem] font-bold text-navy backdrop-blur">
              {d.pages.legend.cardToday} {legend.where_now}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="font-display text-[1.9rem] font-bold leading-none text-navy group-hover:text-forest">{legend.name}</h3>
          <p className="mt-1.5 text-[0.82rem] font-bold text-charcoal/60">
            {[legend.breed, legend.birth_year ? `${d.cards.bornAbbr} ${legend.birth_year}` : null].filter(Boolean).join(' · ')}
          </p>
          {legend.achievements && (
            <div className="mt-2">
              <Ornament className="w-20" />
              <p className="mt-1 line-clamp-2 text-[0.86rem] font-bold text-brass-deep">{legend.achievements}</p>
            </div>
          )}
          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-[0.72rem] font-bold uppercase tracking-wide2 text-navy/60">{legend.years_at_stable ?? d.pages.legend.cardBredHere}</span>
            <span className="link-underline text-[0.72rem] font-bold uppercase tracking-wide2 text-navy">{d.pages.legend.cardStory} →</span>
          </div>
        </div>
      </article>
    </LangLink>
  );
}

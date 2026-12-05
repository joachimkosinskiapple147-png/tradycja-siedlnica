import { notFound } from 'next/navigation';
import { LangLink } from '@/components/ui/LangLink';
import Image from 'next/image';
import { getLegends, getLegendBySlug } from '@/lib/data/queries';
import { isAdmin } from '@/lib/supabase/admin';
import PreviewBanner from '@/components/admin/PreviewBanner';
import { buildMetadata } from '@/lib/seo';
import { Breadcrumbs, Ornament } from '@/components/ui/Primitives';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';
import HorseGallery from '@/components/site/HorseGallery';
import AchievementsTimeline from '@/components/site/AchievementsTimeline';
import VideoEmbed from '@/components/site/VideoEmbed';
import type { HorseVideo, Legend } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const list = await getLegends();
  return list.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const lang = getLang();
  const d = t(lang);
  const l = await getLegendBySlug(params.slug);
  if (!l) return {};
  return buildMetadata({ title: d.pages.legend.metaTitle(l.name), description: l.story ?? l.achievements ?? d.pages.legend.metaDescFallback(l.name), path: `/legendy/${l.slug}`, lang });
}

type LegendWithVideos = Legend & { videos?: HorseVideo[] };

export default async function LegendPage({ params }: { params: { slug: string } }) {
  let l = await getLegendBySlug(params.slug);
  let preview = false;
  if ((!l || l.publish !== 'opublikowany') && (await isAdmin())) {
    const p = await getLegendBySlug(params.slug, { preview: true });
    if (p) {
      l = p;
      preview = true;
    }
  }
  if (!l || (!preview && l.publish !== 'opublikowany')) notFound();
  const lang = getLang();
  const d = t(lang);

  const withVideos = l as LegendWithVideos;
  const gallery = l.gallery?.length ? l.gallery : [l.image];
  const vids = withVideos.videos ?? [];

  return (
    <>
      {preview && <PreviewBanner editHref={`/admin/legendy/${l.id}`} label={`Szkic „${l.name}”`} />}
      <section className="relative flex min-h-[46vh] items-end overflow-hidden bg-navy pt-[68px]">
        <Image src={l.image.url} alt={l.image.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-photo-scrim" aria-hidden="true" />
        <div className="shell-wide relative z-10 pb-10 pt-8 text-ivory">
          <Breadcrumbs items={[{ name: d.home.legendsTitle, path: '/legendy' }, { name: l.name, path: `/legendy/${l.slug}` }]} tone="light" />
          <span className="eyebrow mt-4 flex items-center gap-3 text-brass-soft">
            {d.home.legendsEyebrow} <Ornament className="w-20 text-brass-soft" />
          </span>
          <h1 className="mt-3 font-display text-display-lg font-bold text-ivory text-shadow-hero">{l.name}</h1>
          {l.years_at_stable && <p className="mt-2 font-display text-lg font-semibold text-ivory/85">{d.pages.legend.inStable}: {l.years_at_stable}</p>}
        </div>
      </section>

      <section className="bg-ivory py-section">
        <div className="shell grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="space-y-5">
            <div className="card-app animate-rise overflow-hidden !rounded-3xl">
              <HorseGallery images={gallery} name={l.name} lang={lang} />
            </div>

            <div className="card-app animate-rise !rounded-3xl p-5 sm:p-7">
              <div className="flex flex-wrap gap-2">
                {l.breed && <span className="chip">{l.breed}</span>}
                {l.birth_year && <span className="chip">{d.cards.bornAbbr} {l.birth_year}</span>}
                {l.color && <span className="chip">{l.color}</span>}
              </div>
              <Ornament className="mt-5" />
              {l.story && (
                <p className="mt-4 whitespace-pre-line font-display text-[1.15rem] font-semibold leading-relaxed text-navy/95">
                  {l.story}
                </p>
              )}
              {l.achievements && (
                <div className="mt-5">
                  <AchievementsTimeline raw={l.achievements} lang={lang} />
                </div>
              )}
            </div>

            {vids.length > 0 && (
              <div className="card-app animate-rise !rounded-3xl p-5 sm:p-6">
                <span className="eyebrow text-brass-deep">{d.home.videoEyebrow}</span>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy">{d.pages.horse.videosTitle}</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {vids.map((v) => (<VideoEmbed key={v.id} video={v} lang={lang} />))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <div className="card-app overflow-hidden !rounded-3xl">
              {l.where_now && (
              <div className="bg-navy p-5 text-ivory">
                <div className="text-[0.68rem] font-bold uppercase tracking-eyebrow text-brass-soft">{d.pages.legend.today}</div>
                <div className="mt-1 font-display text-xl font-bold">{l.where_now}</div>
                <Ornament className="mt-3 w-20 text-brass-soft" />
              </div>
              )}
              <div className="space-y-2 p-4">
                <LangLink href="/konie" className="btn-primary w-full">{d.pages.legend.seeCurrent}</LangLink>
                <LangLink href="/legendy" className="btn-ghost w-full">← {d.pages.legend.allLegends}</LangLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

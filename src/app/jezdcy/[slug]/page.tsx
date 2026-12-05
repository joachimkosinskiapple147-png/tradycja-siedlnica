import { notFound } from 'next/navigation';
import { LangLink } from '@/components/ui/LangLink';
import Image from 'next/image';
import { getRiders, getRiderBySlug } from '@/lib/data/queries';
import { isAdmin } from '@/lib/supabase/admin';
import PreviewBanner from '@/components/admin/PreviewBanner';
import { buildMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Primitives';
import AchievementsTimeline from '@/components/site/AchievementsTimeline';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const riders = await getRiders();
  return riders.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const r = await getRiderBySlug(params.slug);
  if (!r) return {};
  return buildMetadata({ title: `${r.name} — ${r.role}`, description: r.description ?? r.specialty ?? r.name, path: `/jezdcy/${r.slug}` });
}

export default async function RiderPage({ params }: { params: { slug: string } }) {
  let rider = await getRiderBySlug(params.slug);
  let preview = false;
  if ((!rider || rider.publish !== 'opublikowany') && (await isAdmin())) {
    const p = await getRiderBySlug(params.slug, { preview: true });
    if (p) {
      rider = p;
      preview = true;
    }
  }
  if (!rider || (!preview && rider.publish !== 'opublikowany')) notFound();
  return (
    <>
      {preview && <PreviewBanner editHref={`/admin/jezdcy/${rider.id}`} label={`Szkic „${rider.name}”`} />}
      <section className="bg-navy pb-10 pt-[96px] text-ivory">
        <div className="shell-wide">
          <Breadcrumbs items={[{ name: 'Jeźdźcy', path: '/jezdcy' }, { name: rider.name, path: `/jezdcy/${rider.slug}` }]} tone="light" />
        </div>
      </section>

      <section className="bg-ivory py-section">
        <div className="shell grid gap-6 lg:grid-cols-[380px_1fr]">
          <div className="card-app animate-rise overflow-hidden !rounded-3xl">
            <div className="relative aspect-[3/4] w-full bg-beige-soft">
              <Image
                src={rider.image.url}
                alt={rider.image.alt || rider.name}
                fill
                priority
                sizes="(max-width:1024px) 100vw, 380px"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <span className="inline-block rounded-full bg-navy px-3 py-1 text-[0.64rem] font-bold uppercase tracking-wide2 text-brass-soft">
                {rider.role}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-navy">{rider.name}</h1>
              {rider.specialty && <p className="mt-1 text-[0.86rem] font-bold text-brass-deep">{rider.specialty}</p>}
            </div>
          </div>

          <div className="space-y-5">
            <div className="card-app animate-rise !rounded-3xl p-5 sm:p-7">
              <span className="eyebrow">Profil jeźdźca</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {rider.experience && <span className="chip">{rider.experience}</span>}
              </div>
              {rider.description && <p className="prose-lux mt-4 whitespace-pre-line font-medium !text-navy/90">{rider.description}</p>}
              {rider.achievements && (
                <div className="mt-5">
                  <AchievementsTimeline raw={rider.achievements} lang="pl" />
                </div>
              )}
            </div>

            <div className="card-app !rounded-3xl p-5">
              <h2 className="font-display text-xl font-bold text-navy">Kontakt</h2>
              <p className="mt-2 text-sm font-medium text-charcoal/70">Lekcje, treningi i prezentacje koni — umów się telefonicznie.</p>
              <a href="tel:+48881293333" className="btn-primary mt-4 w-full">881 293 333</a>
              <LangLink href="/jezdcy" className="btn-ghost mt-2 w-full">Wszyscy jeźdźcy</LangLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

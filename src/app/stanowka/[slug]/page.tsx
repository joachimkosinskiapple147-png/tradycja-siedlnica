import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getStallions, getStallionBySlug } from '@/lib/data/queries';
import { isAdmin } from '@/lib/supabase/admin';
import PreviewBanner from '@/components/admin/PreviewBanner';
import { buildMetadata } from '@/lib/seo';
import { Breadcrumbs, Ornament } from '@/components/ui/Primitives';
import HorseGallery from '@/components/site/HorseGallery';
import PedigreeDisplay from '@/components/site/PedigreeDisplay';
import VideoEmbed from '@/components/site/VideoEmbed';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const list = await getStallions();
  return list.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const s = await getStallionBySlug(params.slug);
  if (!s) return {};
  return buildMetadata({ title: `${s.name} — ogier na stanówce`, description: s.description ?? s.breed ?? s.name, path: `/stanowka/${s.slug}` });
}

export default async function StallionPage({ params }: { params: { slug: string } }) {
  let s = await getStallionBySlug(params.slug);
  let preview = false;
  if ((!s || s.publish !== 'opublikowany') && (await isAdmin())) {
    const p = await getStallionBySlug(params.slug, { preview: true });
    if (p) {
      s = p;
      preview = true;
    }
  }
  if (!s || (!preview && s.publish !== 'opublikowany')) notFound();

  const gallery = s.gallery?.length ? s.gallery : [s.image];
  const vids = s.videos ?? [];

  return (
    <>
      {preview && <PreviewBanner editHref={`/admin/stanowka/${s.id}`} label={`Szkic „${s.name}”`} />}
      <section className="relative flex min-h-[46vh] items-end overflow-hidden bg-navy pt-[68px]">
        <Image src={s.image.url} alt={s.image.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-photo-scrim" aria-hidden="true" />
        <div className="shell-wide relative z-10 pb-10 pt-8 text-ivory">
          <Breadcrumbs items={[{ name: 'Stanówka', path: '/stanowka' }, { name: s.name, path: `/stanowka/${s.slug}` }]} tone="light" />
          <span className="eyebrow mt-4 text-brass-soft">Ogier na stanówce · {s.breed ?? 'hodowla własna'}</span>
          <h1 className="mt-3 font-display text-display-lg font-semibold text-ivory text-shadow-hero">{s.name}</h1>
          {s.full_name && s.full_name !== s.name && (
            <p className="mt-1 font-display text-xl font-medium text-ivory/80">{s.full_name}</p>
          )}
        </div>
      </section>

      <section className="bg-ivory py-section">
        <div className="shell grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="space-y-5">
            <div className="card-app animate-rise overflow-hidden !rounded-3xl">
              <HorseGallery images={gallery} name={s.name} />
            </div>

            <div className="card-app animate-rise !rounded-3xl p-5 sm:p-7">
              <div className="flex flex-wrap gap-2">
                {s.birth_year && <span className="chip">ur. {s.birth_year}</span>}
                {s.color && <span className="chip">{s.color}</span>}
                {s.height_cm && <span className="chip">{s.height_cm} cm</span>}
                {s.semen && <span className="chip !border-brass/40 !text-brass-deep">nasienie: {s.semen}</span>}
              </div>
              {s.description && <p className="prose-lux mt-4 whitespace-pre-line font-medium !text-navy/90">{s.description}</p>}
              {s.achievements && (
                <div className="mt-4 rounded-3xl border border-brass/30 bg-brass/8 p-4">
                  <Ornament />
                  <p className="mt-2 font-display text-[1.02rem] font-bold leading-snug text-brass-deep">{s.achievements}</p>
                </div>
              )}
            </div>

            {s.pedigree && (s.pedigree.sire || s.pedigree.dam || s.pedigree.notes) && (
              <div className="card-app animate-rise !rounded-3xl p-5 sm:p-6">
                <span className="eyebrow">Rodzice · hodowla</span>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy">Rodowód</h2>
                <div className="mt-3"><PedigreeDisplay pedigree={s.pedigree} /></div>
              </div>
            )}

            {vids.length > 0 && (
              <div className="card-app animate-rise !rounded-3xl p-5 sm:p-6">
                <span className="eyebrow text-brass-deep">Zobacz w ruchu</span>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy">Filmy</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {vids.map((v) => (<VideoEmbed key={v.id} video={v} />))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <div className="card-app overflow-hidden !rounded-3xl">
              <div className="bg-navy p-5 text-ivory">
                <div className="text-[0.68rem] font-bold uppercase tracking-eyebrow text-brass-soft">Stanówka 2026</div>
                <div className="mt-1 font-display text-2xl font-bold">{s.covering_price ?? 'Cena na zapytanie'}</div>
                <div className="mt-1 text-[0.8rem] font-medium text-ivory/70">{s.season ?? 'luty – lipiec'} · {s.station ?? 'Siedlnica'}</div>
              </div>
              <div className="space-y-2 p-4">
                <a href="tel:+48881293333" className="btn-brass w-full">Zadzwoń o krycie</a>
                <Link href="/kontakt" className="btn-ghost w-full">Napisz wiadomość</Link>
                <Link href="/stanowka" className="btn-ghost w-full !border-transparent">← Wszystkie ogiery</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

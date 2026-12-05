import { notFound } from 'next/navigation';
import { LangLink } from '@/components/ui/LangLink';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getHorseBySlug, getSimilarHorses, getSiteSettings } from '@/lib/data/queries';
import { isAdmin } from '@/lib/supabase/admin';
import PreviewBanner from '@/components/admin/PreviewBanner';
import { buildMetadata } from '@/lib/seo';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';
import { ageText, formatDateLoc } from '@/lib/lang';
import { Breadcrumbs, StatusPill } from '@/components/ui/Primitives';
import HorseGallery from '@/components/site/HorseGallery';
import PedigreeDisplay from '@/components/site/PedigreeDisplay';
import VideoEmbed from '@/components/site/VideoEmbed';
import HorseCard from '@/components/site/HorseCard';
import AchievementsTimeline from '@/components/site/AchievementsTimeline';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const lang = getLang();
  const d = t(lang);
  const notFound = lang === 'en' ? 'Horse not found' : lang === 'de' ? 'Pferd nicht gefunden' : 'Nie znaleziono konia';
  const horse = await getHorseBySlug(params.slug);
  if (!horse) return buildMetadata({ title: notFound, noIndex: true, lang });
  const cover = horse.images.find((i) => i.is_cover) ?? horse.images[0];
  return buildMetadata({
    title: horse.seo_title ?? horse.name,
    description:
      horse.seo_description ??
      d.pages.horse.metaDesc(
        `${horse.name} — ${[d.sex[horse.sex], horse.breed, horse.birth_year ? `${d.cards.bornAbbr} ${horse.birth_year}` : null].filter(Boolean).join(', ')}`,
        horse.price && horse.price !== 'Cena na zapytanie' ? horse.price : d.cards.priceOnAsk
      ),
    path: `/konie/${horse.slug}`,
    image: cover?.url,
    lang,
  });
}

function Spec({ label, value }: { label: string; value?: string | number | null }) {
  if (value === null || value === undefined || value === '') return null;
  return (
    <div className="flex justify-between gap-4 border-b border-navy/10 py-2">
      <dt className="text-[0.72rem] font-bold uppercase tracking-wide2 text-charcoal/55">{label}</dt>
      <dd className="text-right text-[0.95rem] font-semibold text-navy">{value}</dd>
    </div>
  );
}

export default async function HorsePage({ params }: { params: { slug: string } }) {
  let horse = await getHorseBySlug(params.slug);
  // Podgląd roboczy dla administratora: szkic też da się obejrzeć (z bannerem).
  // Gość bez sesji admina widzi tu nadal 404 — tak jak dotychczas.
  let preview = false;
  if ((!horse || horse.publish !== 'opublikowany') && (await isAdmin())) {
    const p = await getHorseBySlug(params.slug, { preview: true });
    if (p) {
      horse = p;
      preview = true;
    }
  }
  if (!horse || (!preview && horse.publish !== 'opublikowany')) notFound();

  const lang = getLang();
  const d = t(lang);
  const similar = await getSimilarHorses(horse, 3);
  const settings = await getSiteSettings();
  const waNumber = settings.phone_href.replace(/[^0-9]/g, '');
  const waText = encodeURIComponent(d.pages.horse.waText(horse.name));
  const waHref = `https://wa.me/${waNumber}?text=${waText}`;
  const visibleVideos = horse.videos.filter((v) => v.publish);
  const cover = horse.images.find((i) => i.is_cover) ?? horse.images[0];
  const crumbs = [
    { name: d.nav.horses, path: '/konie' },
    { name: horse.name, path: `/konie/${horse.slug}` },
  ];

  const specs = [
    { label: d.pages.horse.specBirthYear, value: horse.birth_year },
    { label: d.pages.horse.specBirthDate, value: horse.birth_date ? formatDateLoc(horse.birth_date, lang) : undefined },
    { label: d.pages.horse.specAge, value: ageText(horse.birth_year, lang) ?? undefined },
    { label: d.pages.horse.specSex, value: d.sex[horse.sex] },
    { label: d.pages.horse.specBreed, value: horse.breed },
    { label: d.pages.horse.specColor, value: horse.color },
    { label: d.pages.horse.specHeight, value: horse.height_cm ? `${horse.height_cm} cm` : undefined },
    { label: d.pages.horse.specOrigin, value: horse.origin },
    { label: d.pages.horse.specDiscipline, value: horse.discipline },
    { label: d.pages.horse.specLevel, value: horse.training_level },
    { label: d.pages.horse.specCharacter, value: horse.temperament },
    { label: d.pages.horse.specTraining, value: horse.training_state },
  ];

  return (
    <>
      {preview && <PreviewBanner editHref={`/admin/konie/${horse.id}`} label={`Szkic „${horse.name}”`} />}
      {/* HERO profilu */}
      <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-navy pt-[68px]">
        {cover && <Image src={cover.url} alt={cover.alt || horse.name} fill priority sizes="100vw" className="object-cover" />}
        <div className="absolute inset-0 bg-photo-scrim" aria-hidden="true" />
        <div className="shell-wide relative z-10 w-full pb-8 pt-8 text-ivory">
          <Breadcrumbs items={crumbs} tone="light" />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <StatusPill status={horse.status} />
            {horse.featured && <span className="rounded-full bg-brass/25 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-wide2 text-brass-soft backdrop-blur">{d.pages.horse.featured}</span>}
          </div>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-display-lg font-semibold text-ivory text-shadow-hero">{horse.name}</h1>
              <p className="mt-2 font-medium text-ivory/85">
                {[d.sex[horse.sex], horse.breed, horse.birth_year ? `${d.cards.bornAbbr} ${horse.birth_year}` : null].filter(Boolean).join(' · ')}
              </p>
            </div>
            <div className="card-app !border-ivory/20 !bg-ivory/10 shrink-0 !p-4 backdrop-blur-md">
              <div className="text-[0.66rem] font-bold uppercase tracking-eyebrow text-brass-soft">{d.pages.horse.price}</div>
              <div className="font-display text-2xl font-semibold text-ivory">{horse.price && horse.price !== 'Cena na zapytanie' ? horse.price : d.cards.priceOnAsk}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="#zapytanie" className="btn-brass !py-2 text-[0.7rem]">{d.pages.horse.ask} →</a>
                <a href={`tel:${settings.phone_href}`} className="btn-ghost-light !py-2 text-[0.7rem]">{d.common.call}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROFIL */}
      <section className="bg-ivory py-section">
        <div className="shell grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="space-y-5">
            <div className="card-app animate-rise overflow-hidden !rounded-3xl">
              <HorseGallery images={horse.images} name={horse.name} lang={lang} />
            </div>
            {horse.description && (
              <div className="card-app animate-rise !rounded-3xl p-5 sm:p-6">
                <span className="eyebrow">{d.pages.horse.aboutHorse}</span>
                <p className="prose-lux mt-3 whitespace-pre-line font-medium !text-navy/90">{horse.description}</p>
              </div>
            )}
            {horse.achievements && (
              <div className="card-app animate-rise !rounded-3xl p-5 sm:p-6">
                <span className="eyebrow">{d.pages.horse.results}</span>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy">{d.pages.horse.achievements}</h2>
                <div className="mt-4"><AchievementsTimeline raw={horse.achievements} lang={lang} /></div>
              </div>
            )}
            {horse.pedigree && (horse.pedigree.sire || horse.pedigree.dam || horse.pedigree.damsire || horse.pedigree.notes || horse.pedigree.image_url) && (
              <div className="card-app animate-rise !rounded-3xl p-5 sm:p-6">
                <span className="eyebrow">{d.pages.horse.parents}</span>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy">{d.pages.horse.pedigree}</h2>
                <div className="mt-3"><PedigreeDisplay pedigree={horse.pedigree} lang={lang} /></div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <div className="card-app animate-rise !rounded-3xl p-5 lg:sticky lg:top-24">
              <h2 className="font-display text-xl font-bold text-navy">{d.pages.horse.profile}</h2>
              <dl className="mt-3 font-medium">
                {specs.map((s) => (<Spec key={s.label} label={s.label} value={s.value} />))}
              </dl>
              <div className="mt-4 space-y-2">
                <a href="#zapytanie" className="btn-primary w-full">{d.pages.horse.askHorse}</a>
                <LangLink href="/konie" className="btn-ghost w-full">← {d.pages.horse.backAllHorses}</LangLink>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {visibleVideos.length > 0 && (
        <section className="bg-cream py-section">
          <div className="shell">
            <span className="eyebrow text-brass-deep">{d.home.videoEyebrow}</span>
            <h2 className="mt-3 font-display text-display-sm font-semibold text-navy">{d.pages.horse.videosTitle}</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {visibleVideos.map((v) => (<VideoEmbed key={v.id} video={v} lang={lang} />))}
            </div>
          </div>
        </section>
      )}

      <section id="zapytanie" className="scroll-mt-24 bg-navy py-section text-ivory">
        <div className="shell grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div>
              <span className="eyebrow text-brass-soft">{d.pages.horse.inquiryEyebrow}</span>
              <h2 className="mt-3 font-display text-display-md font-semibold !text-ivory">{d.pages.horse.askAbout(horse.name)}</h2>
              <p className="prose-lux mt-3 !text-ivory/80">{d.pages.horse.inquiryText}</p>
              <a href={`tel:${settings.phone_href}`} className="mt-4 inline-block font-display text-3xl font-semibold text-ivory">{settings.phone}</a>
            </div>
          </Reveal>
          <div className="card-app !p-5 sm:!p-6">
            <span className="eyebrow">{d.pages.horse.quickContact}</span>
            <p className="prose-lux mt-3 !text-[1rem] text-navy/80">
              {d.pages.horse.quickText(horse.name)}
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a href={`tel:${settings.phone_href}`} className="btn-brass w-full !py-4 text-[0.85rem] active:scale-[0.99]">
                <span className="pulse-dot mr-1 inline-block h-2 w-2 rounded-full bg-navy" aria-hidden="true" />
                {d.pages.horse.callWith} {settings.phone}
              </a>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full !py-4 text-[0.8rem] active:scale-[0.99]">
                {d.pages.horse.whatsapp(horse.name)}
              </a>
              <a href={`mailto:${settings.email}?subject=${encodeURIComponent(`Zapytanie o konia ${horse.name}`)}`} className="btn-ghost w-full !py-4 text-[0.8rem] active:scale-[0.99]">
                {settings.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="bg-cream py-section">
          <div className="shell">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="font-display text-display-sm font-semibold text-navy">{d.pages.horse.similar}</h2>
              <LangLink href="/konie" className="btn-ghost self-start !py-2.5 md:self-auto">{d.home.all}</LangLink>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {similar.map((h, i) => (<Reveal key={h.id} delay={i * 70}><HorseCard horse={h} /></Reveal>))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

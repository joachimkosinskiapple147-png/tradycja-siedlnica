import Image from 'next/image';
import { LangLink } from '@/components/ui/LangLink';
import { getAboutContent, getTimeline, getFeaturedRiders, getFeaturedHorses, getPageHeaders } from '@/lib/data/queries';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';
import { buildMetadata } from '@/lib/seo';
import { PageHero, SectionHeader, Ornament } from '@/components/ui/Primitives';
import { Timeline } from '@/components/site/Cards';
import HorseCard from '@/components/site/HorseCard';
import Reveal from '@/components/ui/Reveal';

export async function generateMetadata() {
  const lang = getLang();
  const d = t(lang);
  return buildMetadata({ title: d.pages.stable.metaTitle, description: d.pages.stable.metaDesc, path: '/nasza-stajnia', lang });
}

export const dynamic = 'force-dynamic';

export default async function StablePage() {
  const lang = getLang();
  const d = t(lang);
  const [timeline, about, riders, horses, headers] = await Promise.all([getTimeline(), getAboutContent(), getFeaturedRiders(4), getFeaturedHorses(3), getPageHeaders()]);
  const aboutParagraphs = about.intro_text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const values = about.values;

  return (
    <>
      <PageHero
        eyebrow={d.pages.stable.heroEyebrow}
        title={d.pages.stable.metaTitle}
        intro={d.pages.stable.heroIntro}
        image={headers.nasza_stajnia.image_url}
        imageAlt={headers.nasza_stajnia.image_alt}
        crumbs={[{ name: d.pages.stable.metaTitle, path: '/nasza-stajnia' }]}
      />

      {/* Wstęp */}
      <section className="bg-ivory py-section">
        <div className="shell-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeader eyebrow={d.pages.stable.whoEyebrow} title={d.pages.stable.whoTitle} />
              <div className="prose-lux mt-6 space-y-4">
                {aboutParagraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <Ornament className="mt-8" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image src={about.intro_image_url} alt={about.intro_image_alt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Wartości */}
      <section className="bg-forest py-section text-ivory">
        <div className="shell">
          <Reveal>
            <SectionHeader eyebrow={d.pages.stable.philosophyEyebrow} title={d.pages.stable.philosophyTitle} tone="light" align="center" />
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={i} delay={(i % 2) * 90}>
                <div className="border-t border-ivory/20 pt-6">
                  <h3 className="font-display text-2xl text-ivory">{v.t}</h3>
                  <p className="prose-lux mt-3 text-ivory/70">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sport: konie (jeźdźcy ukryci 12.2026 — sekcja riders nie renderuje się) */}
      {(horses.length > 0) && (
      <section className="bg-cream py-section">
        <div className="shell">
          <Reveal><SectionHeader eyebrow={d.pages.stable.sportEyebrow} title={d.pages.stable.sportTitle} intro={d.pages.stable.sportIntro} /></Reveal>
          {/* Ukryte 12.2026: {riders.length} jeźdźców nie pokazujemy. Aby przywrócić, odkomentuj blok poniżej.
          {riders.length > 0 && (
            <>
              <div className="mt-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <h3 className="font-display text-2xl text-navy">Top jeźdźcy</h3>
                <LangLink href="/jezdcy" className="btn-ghost self-start !py-2.5 md:self-auto">Wszyscy jeźdźcy</LangLink>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                {riders.map((r, i) => (<Reveal key={r.id} delay={(i % 4) * 70}><RiderCard rider={r} /></Reveal>))}
              </div>
            </>
          )} */}
          
          {void riders}
          {horses.length > 0 && (
            <>
              <div className="mt-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <h3 className="font-display text-2xl text-navy">{d.pages.stable.ourHorses}</h3>
                <LangLink href="/konie" className="btn-ghost self-start !py-2.5 md:self-auto">{d.pages.stable.allHorsesBtn}</LangLink>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {horses.map((h, i) => (<Reveal key={h.id} delay={(i % 3) * 70}><HorseCard horse={h} priority={i === 0} /></Reveal>))}
              </div>
            </>
          )}
        </div>
      </section>
      )}

      {/* Obiekty — pasek zdjęć */}
      <section className="bg-ivory py-section">
        <div className="shell">
          <Reveal><SectionHeader eyebrow={d.pages.stable.objectsEyebrow} title={d.pages.stable.objectsTitle} /></Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.obiekty.map((im, i) => (
              <Reveal key={`${im.url}-${i}`} delay={(i % 3) * 80}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-beige-soft">
                  <Image src={im.url} alt={im.alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[900ms] ease-editorial hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Oś czasu */}
      <section className="bg-cream py-section">
        <div className="shell">
          <Reveal><SectionHeader eyebrow={d.pages.stable.historyEyebrow} title={d.pages.stable.historyTitle} /></Reveal>
          <div className="mt-14">
            <Timeline entries={timeline} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-section text-ivory">
        <div className="shell text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-display-md font-light">{d.pages.stable.ctaTitle}</h2>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LangLink href="/konie" className="btn-brass">{d.pages.stable.ctaHorses}</LangLink>
              <LangLink href="/kontakt" className="btn-ghost-light">{d.pages.stable.ctaVisit}</LangLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import {
  getAlbums, getFeaturedHorses, getHomeContent, getHorseBySlug, getHorses,
  getOffers, getSiteSettings,
  getFeaturedRiders, getStallions, getLegends, getTimeline,
} from '@/lib/data/queries';
import { STANOWKA_INFO } from '@/lib/data/stallions';
import Reveal from '@/components/ui/Reveal';
import Magnetic from '@/components/ui/Magnetic';
import Parallax from '@/components/ui/Parallax';
import HeroSlider from '@/components/site/HeroSlider';
import WeronikaGallery from '@/components/site/WeronikaGallery';
import CountUp from '@/components/site/CountUp';
import { SectionHeader, Ornament } from '@/components/ui/Primitives';
import HorseCard from '@/components/site/HorseCard';
import RiderCard from '@/components/site/RiderCard';
import StallionCard from '@/components/site/StallionCard';
import LegendCard from '@/components/site/LegendCard';
import { OfferCard, GalleryAlbumCard, Timeline } from '@/components/site/Cards';
import VideoEmbed from '@/components/site/VideoEmbed';
import type { Album } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [content, settings, offers, albums, allHorses, riders, stallions, legends, timeline] = await Promise.all([
    getHomeContent(), getSiteSettings(), getOffers(), getAlbums(), getHorses(),
    getFeaturedRiders(4), getStallions(), getLegends(), getTimeline(),
  ]);

  const featured = await getFeaturedHorses(3, content.featured_horse_ids);
  const galleryAlbums: Album[] = content.featured_album_ids.length
    ? content.featured_album_ids.map((id) => albums.find((a) => a.id === id)).filter((a): a is Album => Boolean(a))
    : albums.slice(0, 3);
  const videoHorse = content.video_horse_slug ? await getHorseBySlug(content.video_horse_slug) : allHorses.find((h) => h.videos.some((v) => v.publish));
  const demoVideo = videoHorse?.videos.find((v) => v.publish);
  const heroBtn1 = (content.hero_button1_label || 'Zobacz konie').replace(/ na sprzedaż/gi, '');
  const visible = (key: string) => content.sections.find((s) => s.key === key)?.visible ?? true;
  // Ukryte na życzenie (2026-12): galeria / oferta / jeźdźcy nie renderują się
  // na stronie głównej, nawet gdy w bazie mają visible=true. Usuń filtr, aby przywrócić.
  const HIDDEN_HOME_SECTIONS = new Set(['riders', 'offers', 'gallery']);
  void riders; void offers; void albums;
  const order = content.sections
    .filter((s) => s.key !== 'hero' && s.visible && !HIDDEN_HOME_SECTIONS.has(s.key))
    .map((s) => s.key);

  const sectionRenderers: Record<string, React.ReactNode> = {
    intro: (
      <section key="intro" className="bg-ivory py-section">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow eyebrow--center justify-center text-brass-deep">{content.intro_eyebrow}</span>
              <p className="mt-3 font-display text-display-sm font-semibold leading-tight text-navy">{content.intro_text}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-5 grid grid-cols-2 gap-3 border-y border-navy/10 py-4 md:grid-cols-4">
              {content.stats.map((s) => (
                <div key={s.label} className="chip-stat card-lift">
                  <div className="font-display text-4xl font-semibold tabular-nums text-navy md:text-5xl"><CountUp value={s.number} /></div>
                  <div className="mx-auto mt-1 max-w-[14ch] text-[0.68rem] font-bold uppercase tracking-wide2 text-charcoal/80">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    ),
    horses: featured.length > 0 && (
      <section key="horses" className="bg-cream py-section">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeader eyebrow="Wybrane konie" title="Konie sportowe" index="01" />
              <div className="flex flex-wrap gap-2">
                <Link href="/konie" className="btn-ghost !py-2.5">Wszystkie</Link>
                <Link href="/stanowka" className="btn-brass !py-2.5">Stanówka →</Link>
              </div>
            </div>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {featured.map((h, i) => (<Reveal key={h.id} delay={i * 70}><HorseCard horse={h} priority={i === 0} /></Reveal>))}
          </div>
        </div>
      </section>
    ),
    riders: riders.length > 0 && (
      <section key="riders" className="bg-ivory py-section">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeader eyebrow="Ludzie stajni" title="Jeźdźcy" index="04" intro="Trenerzy i zawodnicy, którzy przygotowują nasze konie." />
              <Link href="/jezdcy" className="btn-ghost self-start !py-2.5 md:self-auto">Wszyscy jeźdźcy</Link>
            </div>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {riders.map((r, i) => (<Reveal key={r.id} delay={(i % 4) * 70}><RiderCard rider={r} /></Reveal>))}
          </div>
        </div>
      </section>
    ),
    legends: legends.length > 0 && (
      <section key="legends" className="bg-cream py-section">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeader eyebrow="Wyhodowane u nas" title="Nasze legendy" index="02" intro="Konie z naszej hodowli, dziś w sporcie i hodowli." />
              <Link href="/legendy" className="btn-ghost self-start !py-2.5 md:self-auto">Wszystkie legendy</Link>
            </div>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {legends.slice(0, 3).map((l, i) => (<Reveal key={l.id} delay={(i % 3) * 70}><LegendCard legend={l} /></Reveal>))}
          </div>
        </div>
      </section>
    ),
    stallions: (
      <section key="stallions" className="bg-navy py-section text-ivory">
        <div className="shell">
          <Reveal>
            <div className="card-app !border-ivory/15 !bg-ivory/5 flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="eyebrow !text-brass-soft">Hodowla · krycie</span>
                <h2 className="mt-2 font-display text-display-sm font-semibold !text-ivory">{STANOWKA_INFO.title}{stallions.length > 0 ? ` — ${stallions.length} ogiery` : ''}</h2>
                <p className="mt-2 max-w-xl text-[0.92rem] font-medium text-ivory/90">{STANOWKA_INFO.intro}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link href="/stanowka" className="btn-brass">Ogiery →</Link>
                <a href="tel:+48881293333" className="btn-ghost-light">Zadzwoń</a>
              </div>
            </div>
          </Reveal>
          {stallions.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {stallions.slice(0, 3).map((s, i) => (<Reveal key={s.id} delay={(i % 3) * 70}><StallionCard stallion={s} /></Reveal>))}
          </div>
          )}
        </div>
      </section>
    ),
    success: settings.show_success && timeline.length > 0 && (
      <section key="success" className="bg-ivory py-section">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeader eyebrow="Nasze wyniki" title="Sukcesy" intro="Medale, finały i wychowankowie naszej hodowli." />
              <Link href="/sukcesy" className="btn-ghost self-start !py-2.5 md:self-auto">Wszystkie sukcesy</Link>
            </div>
          </Reveal>
          <div className="mt-10">
            <Timeline entries={timeline.slice(0, 6)} />
          </div>
        </div>
      </section>
    ),
    about: (
      <section key="about" className="bg-navy py-section text-ivory">
        <div className="shell-wide grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal variant="clip">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[4/5]">
              <Image src={content.about_image_url} alt={content.about_image_alt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <span className="eyebrow text-brass-soft">{content.about_eyebrow}</span>
              <h2 className="mt-3 font-display text-display-md font-semibold !text-ivory">{content.about_heading}</h2>
              <div className="prose-lux mt-4 space-y-3 !text-ivory/90">
                {content.about_text.split(/\n{2,}/).map((p, i) => <p key={i}>{p.trim()}</p>)}
              </div>
              <Ornament className="mt-5 text-brass-soft" />
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/nasza-stajnia" className="btn-ghost-light">Nasza historia</Link>
                <Link href="/konie" className="btn-brass">Zobacz konie →</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    ),
    offers: offers.length > 0 && (
      <section key="offers" className="bg-ivory py-section">
        <div className="shell">
          <Reveal><SectionHeader eyebrow="Czym się zajmujemy" title="Oferta" align="center" index="02" /></Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
            {offers.slice(0, 6).map((o, i) => (<Reveal key={o.id} delay={(i % 3) * 70}><OfferCard offer={o} /></Reveal>))}
          </div>
        </div>
      </section>
    ),
    gallery: settings.show_gallery && galleryAlbums.length > 0 && (
      <section key="gallery" className="bg-ivory py-section">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeader eyebrow="Fotografie" title="Galeria" index="03" />
              <Link href="/galeria" className="btn-ghost self-start !py-2.5 md:self-auto">Galeria</Link>
            </div>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {galleryAlbums.map((a, i) => (<Reveal key={a.id} delay={i * 70}><GalleryAlbumCard album={a} /></Reveal>))}
          </div>
        </div>
      </section>
    ),
    video: demoVideo && (
      <section key="video" className="bg-forest py-section text-ivory">
        <div className="shell grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div>
              <span className="eyebrow text-brass-soft">Zobacz w ruchu</span>
              <h2 className="mt-3 font-display text-display-md font-semibold !text-ivory">Konie w pracy</h2>
              <p className="prose-lux mt-3 !text-ivory/90">Krótkie filmy pokazują ruch, charakter i przygotowanie konia. Filmy znajdziesz w profilach koni.</p>
              <Link href="/konie" className="btn-ghost-light mt-5">Przejdź do koni</Link>
            </div>
          </Reveal>
          <Reveal delay={100}><VideoEmbed video={demoVideo} /></Reveal>
        </div>
      </section>
    ),
    contact_cta: (
      <section key="contact_cta" className="relative overflow-hidden bg-navy py-section text-ivory">
        <Image src="/images/weronika/silesia-derka.webp" alt="" fill sizes="100vw" loading="lazy" className="object-cover opacity-30" style={{ objectPosition: '50% 30%' }} />
        <div className="shell relative z-10 text-center">
          <Reveal>
            <span className="eyebrow eyebrow--center justify-center text-brass-soft">Kontakt</span>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-display-md font-semibold !text-ivory text-shadow-hero">{content.cta_heading}</h2>
            <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <Magnetic><a href={`tel:${settings.phone_href}`} className="btn-brass"><span className="pulse-dot mr-1 inline-block h-2 w-2 rounded-full bg-navy" aria-hidden="true" />Zadzwoń: {settings.phone}</a></Magnetic>
              <Link href="/kontakt" className="btn-ghost-light">Napisz</Link>
              <Link href="/konie" className="btn-ghost-light">Konie</Link>
            </div>
          </Reveal>
        </div>
      </section>
    ),
  };

  return (
    <>
      {visible('hero') && (
        <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-navy md:min-h-[96svh]">
          <HeroSlider
            slides={[
              { src: '/images/weronika/hero-pomorskie.webp', srcMobile: '/images/weronika/hero-pomorskie-m.webp', alt: 'Weronika Kosińska na siwym koniu w skoku na hali', position: '50% 28%' },
              { src: '/images/weronika/hero-pko.webp', srcMobile: '/images/weronika/hero-pko-m.webp', alt: 'Skok nad przeszkodą PKO Bank Polski na hali Cavaliada', position: '50% 32%' },
              { src: '/images/weronika/hero-folk.webp', srcMobile: '/images/weronika/hero-folk-m.webp', alt: 'Siwy koń w locie nad przeszkodą w ludowe wzory', position: '50% 38%' },
              { src: '/images/weronika/hero-blekit.webp', srcMobile: '/images/weronika/hero-blekit-m.webp', alt: 'Weronika Kosińska w skoku na siwym koniu, błękitny czaprak', position: '50% 30%' },
            ]}
          />
          <div className="absolute inset-0 z-[2] bg-photo-scrim-strong" aria-hidden="true" />
          <div className="shell-wide relative z-10 w-full pb-16 pt-[100px] text-ivory">
            <div className="max-w-2xl">
              <span className="hero-badge hero-line animate-float" style={{ animationDelay: '0.05s' }}><span className="dot" />Stajnia sportowa · hodowla i trening</span>
              <span className="eyebrow hero-line mt-4 !text-brass-soft" style={{ animationDelay: '0.15s' }}>{content.hero_eyebrow}</span>
              <h1 className="hero-line mt-4 text-balance font-display text-display-xl font-semibold !text-ivory text-shadow-hero" style={{ animationDelay: '0.25s' }}>{content.hero_heading}</h1>
              <p className="prose-lux hero-line mt-4 max-w-xl !text-ivory/90 text-shadow-hero" style={{ animationDelay: '0.35s' }}>{content.hero_description}</p>
              <div className="hero-line mt-6 flex flex-col gap-2 sm:flex-row sm:items-center" style={{ animationDelay: '0.45s' }}>
                <Magnetic><Link href={content.hero_button1_href} className="btn-brass">{heroBtn1} →</Link></Magnetic>
                <Link href={content.hero_button2_href} className="btn-ghost-light">{content.hero_button2_label}</Link>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {stallions.length > 0 && (<Link href="/stanowka" className="chip !border-brass/50 !bg-brass/20 !text-brass-soft">Stanówka: {stallions.length} ogiery →</Link>)}
              </div>
              <dl className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.7rem] font-bold uppercase tracking-wide2 text-ivory/90 text-shadow-hero">
                <div className="flex items-center gap-2"><span className="inline-block h-1 w-1 rounded-full bg-brass-soft" />35+ lat hodowli</div>
                <div className="flex items-center gap-2"><span className="inline-block h-1 w-1 rounded-full bg-brass-soft" />Trening i sprzedaż</div>
                <div className="flex items-center gap-2"><span className="inline-block h-1 w-1 rounded-full bg-brass-soft" />Siedlnica · lubuskie</div>
              </dl>
            </div>
          </div>
          <a href="#oferta-start" aria-hidden="true" tabIndex={-1} className="scroll-hint absolute bottom-5 right-6 z-10 hidden -translate-x-0 flex-col items-center gap-1 text-ivory/90 md:flex">
            <span className="text-[0.6rem] font-bold uppercase tracking-eyebrow">Przewiń</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </section>
      )}

      {/* Wstęga premium — czysty CSS */}
      <div id="oferta-start" className="marquee scroll-mt-24 border-y border-brass/25 bg-navy py-3.5" aria-hidden="true">
        <div className="marquee-track gap-0">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0 items-center">
              {['Hodowla', 'Trening', 'Sprzedaż', 'Tradycja Siedlnica', 'od 1989', 'Siedlnica · lubuskie'].map((w) => (
                <span key={w} className="flex items-center">
                  <span className="px-6 font-display text-lg font-semibold uppercase tracking-eyebrow text-brass-soft">{w}</span>
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-brass/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {order.map((key) => sectionRenderers[key] ?? null)}

      {/* Weronika — 14 oryginalnych kadrów: sport + emocje, zawsze widoczne */}
      <WeronikaGallery />

      {/* Baner pełnoekranowy: jezioro — oddech, natura, wielkość miejsca */}
      <section className="relative flex min-h-[72svh] items-center overflow-hidden bg-navy text-ivory md:min-h-[86svh]" aria-label="Stajnia nad wodą">
        <Parallax speed={0.12} className="absolute inset-0">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/weronika/jezioro-m.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/weronika/jezioro.webp"
              alt="Weronika Kosińska na kasztanowym koniu nad jeziorem wśród zieleni"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
              style={{ objectPosition: '50% 60%' }}
            />
          </picture>
        </Parallax>
        <div className="absolute inset-0 bg-photo-scrim-strong" aria-hidden="true" />
        <div className="shell relative z-10 py-16">
          <Reveal>
            <span className="eyebrow eyebrow--light">Natura · spokój · przestrzeń</span>
            <h2 className="mt-4 max-w-2xl font-display text-display-lg font-semibold !text-ivory text-shadow-hero">
              Wielka stajnia to wielki oddech
            </h2>
            <p className="prose-lux mt-4 max-w-xl !text-ivory/90 text-shadow-hero">
              Tereny, woda, las — konie rosną tu w równowadze. Trening łączy się
              z naturą, a natura z wynikami na parkurze.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Magnetic><Link href="/nasza-stajnia" className="btn-brass">Poznaj naszą stajnię →</Link></Magnetic>
              <Link href="/konie" className="btn-ghost-light">Zobacz konie</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

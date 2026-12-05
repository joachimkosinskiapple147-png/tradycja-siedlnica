// ─────────────────────────────────────────────────────────────────────────────
//  Wartości domyślne treści edytowalnych w panelu (Strona główna, Ustawienia).
//  Używane, dopóki administrator nie zapisze własnej wersji w bazie — dzięki
//  temu strona wygląda identycznie zanim ktokolwiek cokolwiek zmieni.
// ─────────────────────────────────────────────────────────────────────────────

import type { AboutContent, HomeContent, PageHeaders, PageHeadersKey, PageHeaderSlot, SiteSettings } from '@/lib/types';
import { SITE } from '@/lib/constants';

export const DEFAULT_HOME_CONTENT: HomeContent = {
  hero_eyebrow: `Hodowla koni sportowych · od ${SITE.foundedYear}`,
  hero_heading: 'Tradycja, doświadczenie i pasja do koni',
  hero_description: SITE.description,
  hero_image_url: '/images/weronika/hero-pomorskie.webp',
  hero_image_alt: 'Weronika Kosińska na siwym koniu w skoku na hali — Samorząd Województwa Pomorskiego',
  hero_button1_label: 'Zobacz konie',
  hero_button1_href: '/konie',
  hero_button2_label: 'Poznaj naszą stajnię',
  hero_button2_href: '/nasza-stajnia',
  intro_eyebrow: 'Nasza stajnia',
  intro_text:
    'Od 1989 roku prowadzimy hodowlę, trening i sprzedaż koni sportowych — z doświadczeniem przekazywanym przez lata i szacunkiem do każdego konia.',
  stats: [
    { number: '1989', label: 'Rok założenia' },
    { number: '35+', label: 'Lat doświadczenia' },
    { number: '~100', label: 'Koni w stajni' },
    { number: '3', label: 'Filary: hodowla · trening · sprzedaż' },
  ],
  about_eyebrow: 'Rodzinny charakter',
  about_heading: 'Miejsce tworzone przez pokolenia',
  about_text:
    'Tradycja Siedlnica to stajnia budowana konsekwentnie od 1989 roku. Przez ponad trzy dekady zdobywaliśmy wiedzę, którą dziś wykorzystujemy w hodowli, treningu i przygotowaniu koni do sprzedaży.\n\nDo każdego konia podchodzimy indywidualnie — z cierpliwością i szacunkiem. Wierzymy, że spokojna, uczciwa praca daje konie zrównoważone, zdrowe i chętne do współpracy.',
  about_image_url: '/images/weronika/czulosc.webp',
  about_image_alt: 'Weronika Kosińska przytula gniadego konia — bliskość i zaufanie w stajni Tradycja Siedlnica',
  video_horse_slug: null,
  cta_heading: 'Szukasz odpowiedniego konia? Porozmawiajmy.',
  cta_bg_image_url: '/images/weronika/silesia-derka.webp',
  cta_bg_image_alt: 'Weronika Kosińska w rundzie honorowej w derce Silesia Equestrian',
  lake_image_url: '/images/weronika/jezioro.webp',
  lake_image_alt: 'Weronika Kosińska na kasztanowym koniu nad jeziorem wśród zieleni',
  featured_horse_ids: [],
  featured_event_ids: [],
  featured_album_ids: [],
  sections: [
    { key: 'hero', visible: true },
    { key: 'intro', visible: true },
    { key: 'horses', visible: true },
    { key: 'riders', visible: false },
    { key: 'legends', visible: true },
    { key: 'stallions', visible: true },
    { key: 'success', visible: false },
    { key: 'about', visible: true },
    { key: 'offers', visible: false },
    { key: 'events', visible: false },
    { key: 'gallery', visible: false },
    { key: 'video', visible: true },
    { key: 'contact_cta', visible: true },
  ],
};

export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  intro_text:
    'Tradycja Siedlnica to stajnia prowadzona przez Sylwestra Kosińskiego, działająca nieprzerwanie od 1989 roku. Dziś opiekujemy się stadem liczącym około stu koni — od źrebiąt, przez młodzież hodowlaną, po konie pracujące pod siodłem.\n\nZajmujemy się hodowlą, treningiem oraz sprzedażą koni sportowych. Łączymy wieloletnie doświadczenie z codzienną, spokojną pracą przy koniach.',
  intro_image_url: '/images/full/wega-okragla-ujezdzalnia.webp',
  intro_image_alt: 'Ujeżdżalnia i padoki stajni',
  values: [
    { t: 'Indywidualne podejście', d: 'Każdy koń pracuje we własnym tempie. Obserwujemy, słuchamy i dobieramy metody do charakteru zwierzęcia.' },
    { t: 'Wiedza przekazywana przez lata', d: 'Doświadczenie budowane od 1989 roku pozwala odpowiedzialnie planować hodowlę i trening.' },
    { t: 'Uczciwość i wiarygodność', d: 'Konie opisujemy zgodnie z prawdą. Zależy nam na dobrych dopasowaniach jeźdźca i konia.' },
    { t: 'Szacunek do konia', d: 'Spokojna praca, dobre warunki i troska o zdrowie to fundament wszystkiego, co robimy.' },
  ],
  obiekty: [
    { url: '/images/full/stajnia-korytarz.webp', alt: 'Korytarz stajni' },
    { url: '/images/full/wega-padok.webp', alt: 'Padoki' },
    { url: '/images/full/konie-nad-woda.webp', alt: 'Wodopój i pastwiska' },
    { url: '/images/full/stajnia-pielegnacja.webp', alt: 'Codzienna pielęgnacja koni' },
    { url: '/images/full/cyprian-stado.webp', alt: 'Konie na pastwisku' },
    { url: '/images/full/wega-okragla-ujezdzalnia.webp', alt: 'Okrągła ujeżdżalnia' },
    { url: '/images/weronika/trener-zielony.webp', alt: 'Codzienna praca z końmi' },
    { url: '/images/weronika/jezioro.webp', alt: 'Jazda w naturze nad jeziorem' },
  ],
};

export const DEFAULT_PAGE_HEADERS: PageHeaders = {
  konie: { image_url: '/images/weronika/hero-blekit.webp', image_alt: 'Weronika Kosińska na siwym koniu w skoku' },
  stanowka: { image_url: '/images/weronika/powrot.webp', image_alt: 'Weronika Kosińska na gniadym koniu po przejeździe' },
  na_sprzedaz: { image_url: '/images/weronika/skok-czerwien.webp', image_alt: 'Skok gniadego konia z zawodniczką w czerwonym fraku' },
  legendy: { image_url: '/images/weronika/mistrzyni.webp', image_alt: 'Weronika Kosińska z szarfą Halowej Mistrzyni Polski' },
  kontakt: { image_url: '/images/weronika/czulosc.webp', image_alt: 'Weronika Kosińska przytula gniadego konia' },
  nasza_stajnia: { image_url: '/images/weronika/trener-zielony.webp', image_alt: 'Siwy koń z trenerem w zieleni stajni' },
  sukcesy: { image_url: '/images/weronika/mistrzyni.webp', image_alt: 'Weronika Kosińska z szarfą mistrzowską na koniu' },
};

export function mergePageHeaders(partial: Partial<Record<PageHeadersKey, Partial<PageHeaderSlot>>> | null | undefined): PageHeaders {
  if (!partial) return DEFAULT_PAGE_HEADERS;
  const out = { ...DEFAULT_PAGE_HEADERS };
  (Object.keys(DEFAULT_PAGE_HEADERS) as PageHeadersKey[]).forEach((k) => {
    out[k] = { ...DEFAULT_PAGE_HEADERS[k], ...(partial[k] ?? {}) };
  });
  return out;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phone: SITE.phone,
  phone_href: SITE.phoneHref,
  email: SITE.email,
  address_label: SITE.address.label,
  address_full: SITE.address.full,
  map_query: SITE.mapEmbedQuery,
  hours: [
    { day: 'Poniedziałek – Piątek', hours: '9:00 – 18:00' },
    { day: 'Sobota', hours: '9:00 – 16:00' },
    { day: 'Niedziela', hours: 'po wcześniejszym umówieniu' },
  ],
  hours_note: 'Wizyty najlepiej umawiać telefonicznie z wyprzedzeniem.',
  social_facebook: SITE.social.facebook,
  social_instagram: SITE.social.instagram,
  social_youtube: SITE.social.youtube,
  seo_title: SITE.name,
  seo_description: SITE.description,
  footer_text:
    'Hodowla, trening i sprzedaż koni sportowych. Ponad 35 lat doświadczenia i szacunku do każdego konia.',
  show_gallery: false,
  show_events: false,
  show_success: false,
};

export function mergeHomeContent(partial: Partial<HomeContent> | null | undefined): HomeContent {
  if (!partial) return DEFAULT_HOME_CONTENT;
  return {
    ...DEFAULT_HOME_CONTENT,
    ...partial,
    stats: partial.stats?.length ? partial.stats : DEFAULT_HOME_CONTENT.stats,
    sections: partial.sections?.length ? partial.sections : DEFAULT_HOME_CONTENT.sections,
    featured_horse_ids: partial.featured_horse_ids ?? [],
    featured_event_ids: partial.featured_event_ids ?? [],
    featured_album_ids: partial.featured_album_ids ?? [],
  };
}

export function mergeSiteSettings(partial: Partial<SiteSettings> | null | undefined): SiteSettings {
  if (!partial) return DEFAULT_SITE_SETTINGS;
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...partial,
    hours: partial.hours?.length ? partial.hours : DEFAULT_SITE_SETTINGS.hours,
    show_gallery: partial.show_gallery ?? false,
    show_events: partial.show_events ?? false,
    show_success: partial.show_success ?? false,
  };
}

export function mergeAboutContent(partial: Partial<AboutContent> | null | undefined): AboutContent {
  if (!partial) return DEFAULT_ABOUT_CONTENT;
  return { ...DEFAULT_ABOUT_CONTENT, ...partial };
}

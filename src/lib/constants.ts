// Domyślne dane strony. W produkcji nadpisywane przez tabelę `site_settings`
// (edytowalne w panelu administratora → Ustawienia).

export const SITE = {
  name: 'Tradycja Siedlnica',
  ownerName: 'Sylwester Kosiński',
  legalName: 'Tradycja Siedlnica – Sylwester Kosiński',
  foundedYear: 1989,
  tagline: 'Tradycja, doświadczenie i pasja do koni od 1989 roku',
  description:
    'Hodowla, trening i sprzedaż koni sportowych w stajni tworzonej z doświadczeniem i szacunkiem do każdego konia.',
  phone: '881 293 333',
  phoneHref: '+48881293333',
  email: 'tradycja.siedlnica@gmail.com',
  address: {
    label: 'Siedlnica, woj. lubuskie',
    full: 'Siedlnica, 67-410 Siedlnica',
  },
  mapEmbedQuery: 'Siedlnica, Polska',
  social: { facebook: '', instagram: '', youtube: '' },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tradycja-siedlnica.pl',
  locale: 'pl_PL',
} as const;

// WAŻNE (2026-12): zakładki Galeria / Oferta / Jeźdźcy są tymczasowo ukryte
// na życzenie właściciela. Strony i panel admina nadal istnieją (da się je
// przywrócić jednym wpisem poniżej), ale nie ma ich w nawigacji, stopce,
// sitemap ani na stronie głównej.
export const NAV = [
  { label: 'Strona główna', href: '/' },
  { label: 'Nasza stajnia', href: '/nasza-stajnia' },
  { label: 'Konie', href: '/konie' },
  { label: 'Na sprzedaż', href: '/na-sprzedaz' },
  { label: 'Stanówka', href: '/stanowka' },
  { label: 'Legendy', href: '/legendy' },
  { label: 'Sukcesy', href: '/sukcesy' },
  { label: 'Kontakt', href: '/kontakt' },
] as const;
// Aby przywrócić ukryte zakładki, dodaj z powrotem:
//   { label: 'Jeźdźcy', href: '/jezdcy' },
//   { label: 'Oferta', href: '/oferta' },
// oraz GALLERY_NAV w visibleNav (Header/MobileNav/Footer).

export const GALLERY_NAV = { label: 'Galeria', href: '/galeria' } as const;

// Wersja panelu — widoczna na dole paska admina, żeby od razu było widać,
// czy to jest nowe wdrożenie. Podbijaj przy każdej paczce zmian w panelu.
export const ADMIN_VERSION = '2.4';

export const HORSE_STATUS = {
  na_sprzedaz: { label: 'Na sprzedaż', dot: 'bg-forest', tone: 'border-forest/40 text-forest' },
  zarezerwowany: { label: 'Zarezerwowany', dot: 'bg-brass', tone: 'border-brass/50 text-brass-deep' },
  sprzedany: { label: 'Sprzedany', dot: 'bg-navy/40', tone: 'border-navy/25 text-navy/55' },
  stajenny: { label: 'Stajenny', dot: 'bg-navy', tone: 'border-navy/30 text-navy/80' },
  niedostepny: { label: 'Niedostępny', dot: 'bg-charcoal/40', tone: 'border-charcoal/25 text-charcoal/55' },
} as const;

export type HorseStatus = keyof typeof HORSE_STATUS;

export const SEX_LABEL: Record<string, string> = {
  ogier: 'Ogier', klacz: 'Klacz', walach: 'Wałach',
};

export const VIDEO_CATEGORY_LABEL: Record<string, string> = {
  przejazd: 'Przejazd', trening: 'Trening', skoki: 'Skoki',
  ujezdzenie: 'Ujeżdżenie', zawody: 'Zawody', prezentacja: 'Prezentacja', inne: 'Inne',
};

export const VIDEO_CATEGORIES = Object.keys(VIDEO_CATEGORY_LABEL) as (keyof typeof VIDEO_CATEGORY_LABEL)[];

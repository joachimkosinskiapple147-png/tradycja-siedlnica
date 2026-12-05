import type { Metadata } from 'next';
import { SITE } from './constants';
import { t } from './dict';
import type { Lang } from './lang';

export function buildMetadata(opts: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  lang?: 'pl' | 'en' | 'de';
}): Metadata {
  const lang = opts.lang ?? 'pl';
  const dd = t(lang as Lang);
  const title = opts.title ? `${opts.title} | ${SITE.name}` : `${SITE.name} — ${dd.site.tagline}`;
  const description = opts.description ?? dd.site.description;
  const url = `${SITE.url}${opts.path ?? ''}`;
  const image = opts.image ?? '/images/weronika/hero-pomorskie.webp';
  const withPrefix = (l: string, p: string) => `${SITE.url}${l === 'pl' ? '' : `/${l}`}${p}`;
  const path = opts.path ?? '';

  return {
    title,
    description,
    alternates: {
      canonical: withPrefix(lang, path),
      languages: {
        pl: withPrefix('pl', path),
        en: withPrefix('en', path),
        de: withPrefix('de', path),
      },
    },
    robots: opts.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: lang === 'en' ? 'en_GB' : lang === 'de' ? 'de_DE' : SITE.locale,
      alternateLocale: ['pl_PL', 'en_GB', 'de_DE'].filter((l) => l !== (lang === 'en' ? 'en_GB' : lang === 'de' ? 'de_DE' : SITE.locale)),
      type: 'website',
      images: [{ url: image, width: 1200, height: 800, alt: SITE.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export function localBusinessJsonLd(overrides?: { phoneHref?: string; email?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE.legalName,
    description: SITE.description,
    foundingDate: String(SITE.foundedYear),
    telephone: overrides?.phoneHref ?? SITE.phoneHref,
    email: overrides?.email ?? SITE.email,
    url: SITE.url,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Siedlnica',
      addressCountry: 'PL',
    },
    image: `${SITE.url}/images/weronika/hero-pomorskie.webp`,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}

export function eventJsonLd(e: {
  title: string;
  date: string;
  location?: string;
  description: string;
  image?: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.title,
    startDate: e.date,
    eventStatus: 'https://schema.org/EventScheduled',
    description: e.description,
    ...(e.image ? { image: [`${SITE.url}${e.image}`] } : {}),
    location: {
      '@type': 'Place',
      name: e.location ?? SITE.name,
      address: { '@type': 'PostalAddress', addressLocality: 'Siedlnica', addressCountry: 'PL' },
    },
    url: `${SITE.url}${e.path}`,
    organizer: { '@type': 'Organization', name: SITE.legalName, url: SITE.url },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

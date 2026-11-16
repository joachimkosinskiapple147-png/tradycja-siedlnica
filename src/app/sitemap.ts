import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/constants';
import { getHorses, getEvents, getAlbums, getRiders, getStallions, getLegends, getOffers, getSiteSettings } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [horses, events, albums, riders, stallions, legends, offers, settings] = await Promise.all([getHorses(), getEvents(), getAlbums(), getRiders(), getStallions(), getLegends(), getOffers(), getSiteSettings()]);

  const staticRoutes = [
    '',
    '/nasza-stajnia',
    '/konie',
    '/na-sprzedaz',
    ...(settings.show_success ? ['/sukcesy'] : []),
    ...(settings.show_gallery ? ['/galeria'] : []),
    ...(settings.show_events ? ['/wydarzenia'] : []),
    '/oferta',
    '/jezdcy',
    '/stanowka',
    '/legendy',
    '/kontakt',
    '/polityka-prywatnosci',
  ].map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.7,
  }));

  const horseRoutes = horses.map((h) => ({
    url: `${SITE.url}/konie/${h.slug}`,
    lastModified: h.updated_at ? new Date(h.updated_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const eventRoutes = settings.show_events ? events.map((e) => ({
    url: `${SITE.url}/wydarzenia/${e.slug}`,
    lastModified: new Date(e.date),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  })) : [];

  const albumRoutes = settings.show_gallery ? albums.map((a) => ({
    url: `${SITE.url}/galeria/${a.slug}`,
    lastModified: a.date ? new Date(a.date) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.4,
  })) : [];

  const riderRoutes = riders.map((r) => ({ url: `${SITE.url}/jezdcy/${r.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 }));
  const stallionRoutes = stallions.map((s) => ({ url: `${SITE.url}/stanowka/${s.slug}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 }));
  const legendRoutes = legends.map((l) => ({ url: `${SITE.url}/legendy/${l.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 }));
  const offerRoutes = offers.map((o) => ({ url: `${SITE.url}/oferta/${o.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 }));
  return [...staticRoutes, ...horseRoutes, ...riderRoutes, ...stallionRoutes, ...legendRoutes, ...offerRoutes, ...eventRoutes, ...albumRoutes];
}

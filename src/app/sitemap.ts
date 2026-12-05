import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/constants';
import { getHorses, getAlbums, getRiders, getStallions, getLegends, getOffers, getSiteSettings } from '@/lib/data/queries';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [horses, albums, riders, stallions, legends, offers, settings] = await Promise.all([getHorses(), getAlbums(), getRiders(), getStallions(), getLegends(), getOffers(), getSiteSettings()]);

  // Ukryte na życzenie (2026-12): /oferta, /jezdcy, /galeria nie trafiają do sitemap.
  const staticRoutes = [
    '',
    '/nasza-stajnia',
    '/konie',
    '/na-sprzedaz',
    ...(settings.show_success ? ['/sukcesy'] : []),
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

  const albumRoutes: MetadataRoute.Sitemap = [];

  const riderRoutes: MetadataRoute.Sitemap = [];
  const stallionRoutes = stallions.map((s) => ({ url: `${SITE.url}/stanowka/${s.slug}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 }));
  const legendRoutes = legends.map((l) => ({ url: `${SITE.url}/legendy/${l.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 }));
  const offerRoutes: MetadataRoute.Sitemap = [];
  void offers; void riders; void albums;
  const allRoutes = [...staticRoutes, ...horseRoutes, ...riderRoutes, ...stallionRoutes, ...legendRoutes, ...offerRoutes, ...albumRoutes];
  // Wersje językowe pod prefiksami /en i /de (kanonicznie wskazuje hreflang w metadanych).
  const localized: MetadataRoute.Sitemap = [];
  for (const prefix of ['/en', '/de']) {
    for (const r of allRoutes) {
      try {
        const u = new URL(r.url);
        localized.push({ ...r, url: `${SITE.url}${prefix}${u.pathname === '/' ? '' : u.pathname}` });
      } catch {
        /* pomijamy nieprawidłowe URL-e */
      }
    }
  }
  return [...allRoutes, ...localized];
}

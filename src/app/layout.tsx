import type { Metadata, Viewport } from 'next';
// Czcionki hostowane lokalnie (bez zależności od Google w czasie działania).
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-ext-700.css';
import '@fontsource/cormorant-garamond/latin-ext-500.css';
import '@fontsource/cormorant-garamond/latin-ext-600.css';
import '@fontsource-variable/mulish/wght.css';
import './globals.css';
import { SITE } from '@/lib/constants';
import { JsonLd, localBusinessJsonLd } from '@/lib/seo';
import { getSiteSettings } from '@/lib/data/queries';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';

export const dynamic = 'force-dynamic';

// Panel CMS + treści z bazy muszą być zawsze świeże: żadnego cache'owania
// wyników fetch (supabase-js) z czasu builda ani pomiędzy żądaniami.
// Bez tego edycja w /admin nie byłaby widoczna od razu, a po wdrożeniu
// strona mogłaby pokazywać stan tabel sprzed builda.
export const fetchCache = 'force-no-store';

export async function generateMetadata(): Promise<Metadata> {
  const lang = getLang();
  const d = t(lang);
  const settings = await getSiteSettings();
  const title = settings.seo_title || SITE.name;
  const description = settings.seo_description || d.site.description;
  const ogLocale = lang === 'en' ? 'en_GB' : lang === 'de' ? 'de_DE' : SITE.locale;
  return {
    metadataBase: new URL(SITE.url),
    title: { default: title, template: `%s | ${SITE.name}` },
    description,
    alternates: {
      canonical: SITE.url,
      languages: { pl: SITE.url, en: `${SITE.url}/en`, de: `${SITE.url}/de` },
    },
    openGraph: {
      title,
      description,
      url: SITE.url,
      siteName: SITE.name,
      locale: ogLocale,
      alternateLocale: ['pl_PL', 'en_GB', 'de_DE'].filter((l) => l !== ogLocale),
      type: 'website',
      images: [{ url: '/images/weronika/hero-pomorskie.webp', width: 1440, height: 971, alt: SITE.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/weronika/hero-pomorskie.webp'] },
    icons: {
      icon: [{ url: '/images/brand/favicon-64.png', type: 'image/png' }],
      apple: '/images/brand/logo-badge-navy.png',
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#101A24',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const lang = getLang();
  const skipLabel = lang === 'en' ? 'Skip to content' : lang === 'de' ? 'Zum Inhalt springen' : 'Przejdź do treści';
  return (
    <html lang={lang}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-navy focus:px-4 focus:py-2 focus:text-ivory"
        >
          {skipLabel}
        </a>
        <Header phone={settings.phone} phoneHref={settings.phone_href} visibility={{ showGallery: settings.show_gallery, showSuccess: settings.show_success }} lang={lang} />
        <main id="main">{children}</main>
        <Footer settings={settings} lang={lang} />
        <JsonLd data={localBusinessJsonLd({ phoneHref: settings.phone_href, email: settings.email })} />
      </body>
    </html>
  );
}

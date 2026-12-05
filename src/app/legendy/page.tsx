import { getLegends, getPageHeaders } from '@/lib/data/queries';
import { getLang } from '@/lib/i18n';
import { t } from '@/lib/dict';
import { buildMetadata } from '@/lib/seo';
import { PageSlim, EmptyState } from '@/components/ui/Primitives';
import LegendCard from '@/components/site/LegendCard';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';
export async function generateMetadata() {
  const lang = getLang();
  const d = t(lang);
  return buildMetadata({ title: d.pages.legendsMeta.metaTitle, description: d.pages.legendsMeta.metaDesc, path: '/legendy', lang });
}

export default async function LegendsPage() {
  const lang = getLang();
  const d = t(lang);
  const [list, headers] = await Promise.all([getLegends(), getPageHeaders()]);
  return (
    <>
      <PageSlim eyebrow={d.home.legendsEyebrow} title={d.home.legendsTitle}
        crumbs={[{ name: d.home.legendsTitle, path: '/legendy' }]}
        bg={headers.legendy.image_url} />
      <section className="bg-ivory py-section">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {list.map((l, i) => (<Reveal key={l.id} delay={(i % 3) * 70}><LegendCard legend={l} lang={lang} /></Reveal>))}
          </div>
          {list.length === 0 && (
            <EmptyState
              title={d.pages.legendsList.emptyTitle}
              message={d.pages.legendsList.emptyMsg}
              action={{ label: d.pages.legendsList.meetStable, href: '/nasza-stajnia' }}
            />
          )}
        </div>
      </section>
    </>
  );
}

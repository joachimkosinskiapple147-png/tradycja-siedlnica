import { getLegends, getPageHeaders } from '@/lib/data/queries';
import { buildMetadata } from '@/lib/seo';
import { PageSlim, EmptyState } from '@/components/ui/Primitives';
import LegendCard from '@/components/site/LegendCard';
import Reveal from '@/components/ui/Reveal';

export const dynamic = 'force-dynamic';
export const metadata = buildMetadata({ title: 'Legendy — wyhodowane u nas', description: 'Konie wyhodowane i wyszkolone w Siedlnicy, dziś w sporcie i hodowli. Nasze legendy.', path: '/legendy' });

export default async function LegendsPage() {
  const [list, headers] = await Promise.all([getLegends(), getPageHeaders()]);
  return (
    <>
      <PageSlim eyebrow="Wyhodowane u nas" title="Legendy"
        crumbs={[{ name: 'Legendy', path: '/legendy' }]}
        bg={headers.legendy.image_url} />
      <section className="bg-ivory py-section">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {list.map((l, i) => (<Reveal key={l.id} delay={(i % 3) * 70}><LegendCard legend={l} /></Reveal>))}
          </div>
          {list.length === 0 && (
            <EmptyState
              title="Legendy już wkrótce"
              message="Historie koni wyhodowanych w naszej stajni są w przygotowaniu. Zajrzyj tu ponownie wkrótce."
              action={{ label: 'Poznaj stajnię', href: '/nasza-stajnia' }}
            />
          )}
        </div>
      </section>
    </>
  );
}
